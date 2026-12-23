using System.Net;
using System.Text.Json;

namespace Aion;

internal sealed record Message(string Role, string Content);
internal sealed record Model(string Name, long Size);
internal sealed record Reply(string Text, bool CpuRetry);

internal sealed class Ollama(HttpClient client)
{
    public static Uri LocalAddress(string value)
    {
        if (!Uri.TryCreate(value, UriKind.Absolute, out Uri? address) ||
            address.Scheme != "http" || address.Host != "127.0.0.1" ||
            address.AbsolutePath != "/" || address.Query.Length != 0 ||
            address.Fragment.Length != 0 || address.UserInfo.Length != 0)
            throw new ArgumentException("AION_OLLAMA_URL must be a plain http://127.0.0.1:PORT/ address.");
        return address;
    }

    public async Task<Model[]> Models(CancellationToken ct)
    {
        using var limit = CancellationTokenSource.CreateLinkedTokenSource(ct);
        limit.CancelAfter(TimeSpan.FromSeconds(8));
        using var response = await client.GetAsync("api/tags", limit.Token);
        response.EnsureSuccessStatusCode();
        using var result = JsonDocument.Parse(await response.Content.ReadAsStringAsync(limit.Token));
        return result.RootElement.GetProperty("models").EnumerateArray()
            .Where(item => item.TryGetProperty("name", out _))
            .Select(item => new Model(item.GetProperty("name").GetString() ?? "",
                item.TryGetProperty("size", out var size) && size.TryGetInt64(out long n) ? n : 0))
            .Where(item => item.Name.Length > 0).OrderBy(item => item.Size).Take(128).ToArray();
    }

    public async Task<Reply> Chat(string model, IReadOnlyList<Message> messages, bool cpu, CancellationToken ct)
    {
        using var limit = CancellationTokenSource.CreateLinkedTokenSource(ct);
        limit.CancelAfter(TimeSpan.FromMinutes(3));
        try { return new(await Send(model, messages, cpu, limit.Token), false); }
        catch (HttpRequestException ex) when (!cpu && !limit.IsCancellationRequested &&
            ex.StatusCode is HttpStatusCode.InternalServerError or HttpStatusCode.ServiceUnavailable)
        {
            return new(await Send(model, messages, true, limit.Token), true);
        }
    }

    private async Task<string> Send(string model, IReadOnlyList<Message> messages, bool cpu, CancellationToken ct)
    {
        var options = new Dictionary<string, object> { ["num_ctx"] = 4096, ["num_predict"] = 768 };
        if (cpu) options["num_gpu"] = 0;
        using var response = await client.PostAsJsonAsync("api/chat",
            new { model, messages, stream = false, think = false, keep_alive = "2m", options }, ct);
        response.EnsureSuccessStatusCode();
        using var result = JsonDocument.Parse(await response.Content.ReadAsStringAsync(ct));
        string? text = result.RootElement.GetProperty("message").GetProperty("content").GetString();
        return !string.IsNullOrWhiteSpace(text) ? text : throw new InvalidDataException("Ollama returned an empty answer.");
    }
}
