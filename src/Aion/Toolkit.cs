namespace Aion;

public sealed record SourceReport(int Lines, int NonEmpty, int Characters, string[] Observations);

/// <summary>Trusted extensions process user-selected text without shell or filesystem access from the app.</summary>
public interface ISourceInspector
{
    SourceReport Inspect(string name, string text);
}

internal sealed class SourceInspector : ISourceInspector
{
    public SourceReport Inspect(string name, string text)
    {
        string[] lines = text.ReplaceLineEndings("\n").Split('\n');
        List<string> findings = [];
        if (lines.Any(line => line.Length > 120)) findings.Add("At least one line exceeds 120 characters.");
        if (lines.Any(line => line.Contains("TODO", StringComparison.OrdinalIgnoreCase))) findings.Add("TODO markers are present.");
        if (lines.Any(line => line.StartsWith("<<<<<<< ", StringComparison.Ordinal))) findings.Add("Possible unmended merge conflict.");
        if (string.IsNullOrWhiteSpace(Path.GetExtension(name))) findings.Add("The supplied filename does not specify a format.");
        return new(lines.Length, lines.Count(line => !string.IsNullOrWhiteSpace(line)), text.Length, findings.ToArray());
    }
}
