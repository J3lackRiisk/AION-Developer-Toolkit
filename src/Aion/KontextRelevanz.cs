using System.Text.RegularExpressions;

namespace AION.Core;

internal static class KontextRelevanz
{
    private static readonly HashSet<string> Fuellwoerter = new(
        ("aber alle allen alles also agent agenten einmal frage fragen gesagt gerne gerade heute immer jeder jetzt " +
         "kann kannst könnte mein meine mich mir möchte noch oder bitte seid sich sind soll sollen sonst über " +
         "unser unsere und unter viel vom von vor wann warum was weil welche welcher welches wenn werden wie wieder " +
         "will wird wissen wollt würde wäre zum zur dazu damit das dass dein deine dich die dieses du euch euchs " +
         "euer euren für habt haben ihr ich ihnen idee ideen braucht nötig benötigen brauchtet programmieren " +
         "einprogrammieren einzeln selbst antwort antworten geantwortet nehmt gelernt lernen nutze benutzt anwenden " +
         "team eigene eigenen reihe neunzehn neun ganz gibt schon nach können durch nicht nichts sieht ohne früh " +
         "einem eine einen eines hinweis aufgabe aufgaben stand status gerade arbeiten arbeit vorschlag vorschläge " +
         "vergleich neuen einfach zuletzt aktuell alten letzte letzten kinder wünsche ideen aktuellen derzeitigen " +
         "bereits bereit statusmeldung sprecht spricht spreche stellvertretend entgegennehmen anweisungen names namen." ).TrimEnd('.').Split(' '),
        StringComparer.Ordinal);

    internal static string[] Begriffe(string text, int limit=16) =>
        Regex.Matches(text.ToLowerInvariant(), @"[\p{L}\p{N}]{2,36}")
            .Select(m=>m.Value)
            .Where(w=>!Fuellwoerter.Contains(w) && (w.Length>=4 || w is "ki" or "css" or "dom" or "dns" or "tls" or "sql" or "rag"))
            .Distinct(StringComparer.Ordinal).Take(limit).ToArray();

    internal static int Treffer(IReadOnlyCollection<string> frage,string text)
    {
        if(frage.Count==0)return 0;
        var woerter=Regex.Matches(text.ToLowerInvariant(),@"[\p{L}\p{N}]{2,36}").Select(m=>m.Value).ToArray();
        return frage.Count(w=>woerter.Any(v=>w==v || (w.Length>=5 && v.Length>=5 &&
            (w.StartsWith(v,StringComparison.Ordinal) || v.StartsWith(w,StringComparison.Ordinal)))));
    }

    internal static bool IstAnschluss(string text) => Regex.IsMatch(text,
        @"\A\s*(?:(?:und|also)\s+)?(?:was meinst du damit|wie meinst du das|wie findest du das|wie siehst du das|warum(?: (?:das|denn))?(?=[?.!\s]*$)|und jetzt|(?:mach|formulier|schreib)(?:e)? (?:es|das) (?:bitte )?anders|das (?:habe|hab) ich dir doch|(?:erklär|erläutere) (?:das|es)|(?:was|wie)\b[^.!?]{0,60}\b(?:dazu|damit|daraus|davon)\b)",
        RegexOptions.IgnoreCase|RegexOptions.CultureInvariant) && text.Length<=150;
}
