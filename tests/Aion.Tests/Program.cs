using Aion;
using System.Net;
using System.Text;
using System.Text.Json;

int passed = 0;
void Require(bool condition, string name)
{
    if (!condition) throw new Exception(name);
    Console.WriteLine("PASS " + name);
    passed++;
}

Require(Ollama.LocalAddress("http://127.0.0.1:11434/").Port == 11434, "loopback model URL accepted");
foreach (string address in new[] { "https://127.0.0.1/", "http://localhost/", "http://example.test/", "http://127.0.0.1/a", "http://127.0.0.1/?x=y", "http://test@127.0.0.1/" })
{
    bool blocked = false;
    try { Ollama.LocalAddress(address); }
    catch (ArgumentException) { blocked = true; }
    Require(blocked, "non-approved model URL rejected: " + address);
}
string directory = Path.Combine(Path.GetTempPath(), "aion-test-" + Guid.NewGuid().ToString("N"));
try
{
    using (var store = new LocalStore(directory))
    {
        Require(store.Read().Notes.Length == 0, "fresh workspace has no private data");
        store.Change("note-approved", current => current with
        {
            Notes = [new(Guid.NewGuid(), "Bildbearbeitung", "Zuschneiden, Ebenen und Masken", DateTimeOffset.UtcNow),
                new(Guid.NewGuid(), "Hardware", "Speicher und Grafikkarte", DateTimeOffset.UtcNow)]
        });
        Require(LocalStore.RelevantNotes(store.Read(), "Wie funktioniert Bildbearbeitung?").Single().Title == "Bildbearbeitung", "existing German relevance scorer");
        bool duplicate = false;
        try { using var other = new LocalStore(directory); }
        catch (IOException) { duplicate = true; }
        Require(duplicate, "second writer prevented");
        bool cancelled = false;
        try { store.Change("cancelled", state => state, new CancellationToken(canceled: true)); }
        catch (OperationCanceledException) { cancelled = true; }
        Require(cancelled && store.Read().Activity.Length == 1, "cancelled operation does not commit");
    }
    using var restored = new LocalStore(directory);
    Require(restored.Read().Notes.Length == 2, "state survives restart");
}
finally { if (Directory.Exists(directory)) Directory.Delete(directory, recursive: true); }

var inspection = new SourceInspector().Inspect("source.cs", "// TODO something\n<<<<<<< branch\n\n");
Require(inspection.Lines == 4 && inspection.Observations.Length == 2, "source inspection");
var transport = new FakeOllama();
using var http = new HttpClient(transport) { BaseAddress = new Uri("http://127.0.0.1:11434/") };
var client = new Ollama(http);
Require((await client.Models(default)).Single().Name == "test-small", "installed models discovered");
Reply reply = await client.Chat("test-small", [new("user", "say hello")], cpu: false, default);
Require(reply.CpuRetry && transport.Attempts == 2 && reply.Text == "hello", "GPU failure retries on CPU once");
Reply forceCpu = await client.Chat("test-small", [new("user", "say hello")], cpu: true, default);
Require(!forceCpu.CpuRetry && transport.Attempts == 3, "explicit CPU mode");
Console.WriteLine($"{passed} checks passed");

file sealed class FakeOllama : HttpMessageHandler
{
    public int Attempts { get; private set; }
    protected override async Task<HttpResponseMessage> SendAsync(HttpRequestMessage request, CancellationToken ct)
    {
        if (request.RequestUri!.AbsolutePath == "/api/tags")
            return Json(HttpStatusCode.OK, """{"models":[{"name":"test-small","size":100}]}""");
        Attempts++;
        using var body = JsonDocument.Parse(await request.Content!.ReadAsStringAsync(ct));
        if (!body.RootElement.GetProperty("options").TryGetProperty("num_gpu", out JsonElement gpu) || gpu.GetInt32() != 0)
            return Json(HttpStatusCode.InternalServerError, "{}");
        return Json(HttpStatusCode.OK, """{"message":{"content":"hello"}}""");
    }

    private static HttpResponseMessage Json(HttpStatusCode status, string body) =>
        new(status) { Content = new StringContent(body, Encoding.UTF8, "application/json") };
}
