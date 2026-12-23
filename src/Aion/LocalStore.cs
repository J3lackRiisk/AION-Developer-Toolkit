using System.Text.Json;
using AION.Core;

namespace Aion;

internal sealed record Note(Guid Id, string Title, string Text, DateTimeOffset SavedAt);
internal sealed record Project(Guid Id, string Name, string Goal);
internal sealed record WorkItem(Guid Id, Guid ProjectId, string Text, bool Done);
internal sealed record Exchange(Guid ConversationId, string Prompt, string Reply, string Model, DateTimeOffset SavedAt);
internal sealed record Event(string Action, DateTimeOffset Time);
internal sealed record Workspace(Note[] Notes, Project[] Projects, WorkItem[] Tasks, Exchange[] Chat, Event[] Activity)
{
    public static Workspace Empty { get; } = new([], [], [], [], []);
}

internal sealed class LocalStore : IDisposable
{
    private static readonly JsonSerializerOptions Json = new(JsonSerializerDefaults.Web);
    private readonly string file;
    private readonly FileStream lease;
    private readonly object gate = new();
    private Workspace workspace;

    public LocalStore(string directory)
    {
        Directory.CreateDirectory(directory);
        file = Path.Combine(directory, "workspace.json");
        lease = new FileStream(Path.Combine(directory, "workspace.lock"), FileMode.OpenOrCreate, FileAccess.ReadWrite, FileShare.None);
        try
        {
            workspace = File.Exists(file)
                ? JsonSerializer.Deserialize<Workspace>(File.ReadAllText(file), Json) ?? throw new InvalidDataException("Workspace is empty.")
                : Workspace.Empty;
            if (workspace is not { Notes: not null, Projects: not null, Tasks: not null, Chat: not null, Activity: not null })
                throw new InvalidDataException("Unrecognised workspace schema.");
        }
        catch { lease.Dispose(); throw; }
    }

    public Workspace Read() { lock (gate) return workspace; }

    public Workspace Change(string action, Func<Workspace, Workspace> mutate, CancellationToken cancellation = default)
    {
        lock (gate)
        {
            cancellation.ThrowIfCancellationRequested();
            Workspace next = mutate(workspace);
            next = next with { Activity = [.. next.Activity.TakeLast(99), new(action, DateTimeOffset.UtcNow)] };
            string staging = Path.Combine(Path.GetDirectoryName(file)!, Guid.NewGuid().ToString("N") + ".tmp");
            try
            {
                using (var stream = new FileStream(staging, FileMode.CreateNew, FileAccess.Write, FileShare.None))
                {
                    if (!OperatingSystem.IsWindows()) File.SetUnixFileMode(staging, UnixFileMode.UserRead | UnixFileMode.UserWrite);
                    JsonSerializer.Serialize(stream, next, Json);
                    stream.Flush(flushToDisk: true);
                }
                File.Move(staging, file, overwrite: true);
                workspace = next;
                return next;
            }
            finally { if (File.Exists(staging)) File.Delete(staging); }
        }
    }

    public static Note[] RelevantNotes(Workspace state, string query)
    {
        string[] words = KontextRelevanz.Begriffe(query);
        return state.Notes.Select(note => (note, score: KontextRelevanz.Treffer(words, note.Title + " " + note.Text)))
            .Where(item => item.score > 0).OrderByDescending(item => item.score)
            .ThenByDescending(item => item.note.SavedAt).Take(3).Select(item => item.note).ToArray();
    }

    public void Dispose() => lease.Dispose();
}
