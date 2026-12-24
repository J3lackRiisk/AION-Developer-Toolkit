# AION installieren und aktualisieren

[English](INSTALL.md) · [Projektübersicht](../README.de.md)

Wähle im [GitHub-Release](https://github.com/J3lackRiisk/AION-Developer-Toolkit/releases/tag/v0.1.0) das Windows-x64-Paket, das portable Paket oder den Quellcode. Windows x64 wurde lokal getestet. Für das portable Paket brauchst du die passende .NET-Laufzeit. Der Chat setzt bei allen Varianten ein separat installiertes Ollama voraus.

| Ausgabe | Voraussetzung | Start im entpackten Ordner |
| --- | --- | --- |
| Windows x64 | Windows x64 und Browser. Die .NET-Laufzeit ist enthalten. | `Aion.exe` |
| Portabel | .NET 10 ASP.NET Core Runtime für Betriebssystem und Architektur | `dotnet Aion.dll` |
| Quellcode | .NET 10 SDK und Git oder das entpackte Quellarchiv | `dotnet run --project src/Aion -c Release` |

## Prüfen und starten

1. Lade das ZIP und `SHA256SUMS.txt` vom selben Release. Vergleiche die Prüfsumme. Verwende unter Windows `Get-FileHash -Algorithm SHA256 <Archiv>`, unter Linux `sha256sum <Archiv>` und unter macOS `shasum -a 256 <Archiv>`.
2. Entpacke das Archiv in einen beschreibbaren Ordner. Das optionale `install.ps1` im Windows-Paket kopiert AION in einen versionsbezogenen Ordner unter `%LOCALAPPDATA%/Programs/MKI/AION-Community`.
3. Installiere und starte [Ollama](https://ollama.com/download). `ollama list` zeigt deine Modelle. Lade bei Bedarf ein für deinen Einsatzzweck lizenziertes Chatmodell, zum Beispiel mit `ollama pull qwen2.5:3b`. Reine Embedding-Modelle können keine Chatnachrichten beantworten.
4. Starte AION und öffne [127.0.0.1:17433](http://127.0.0.1:17433/). Wähle dein Chatmodell aus. Lass den AION-Prozess während der Nutzung geöffnet.
5. Bitte das Modell zum Einstieg um drei Überschriften für eine Projekt-README. Mit Strg+C im Terminal hältst du den Dienst an. Beim Schließen des Browsers läuft der Dienst weiter.

Wähle bei knappem Speicher ein kleines quantisiertes Chatmodell. **CPU only** fordert bei Ollama null GPU-Schichten an. Ollama legt die Gerätenutzung anhand von Modell, Treiber und Konfiguration fest. Die Speicheranzeige in AION beschreibt das .NET-Speicherbudget. Sie misst keinen GPU-Speicher.

## Eigenen Arbeitsbereich konfigurieren

| Umgebungsvariable | Standard | Wirkung |
| --- | --- | --- |
| `AION_PORT` | `17433` | Browser- und API-Port auf 127.0.0.1, zulässig sind 1024 bis 65535. |
| `AION_OLLAMA_URL` | `http://127.0.0.1:11434/` | Lokale Ollama-Adresse auf IPv4-Loopback. |
| `AION_DATA_DIR` | `LocalApplicationData/MKI/AION-Community` | Ordner für das Profil und seine Sperrdatei. |

Setze die Variablen im Terminal vor dem Start. Die [.env-Beispieldatei](../.env.example) dient als Referenz. Unter Windows liegt das Standardprofil normalerweise unter `%LOCALAPPDATA%`. Auf Linux und macOS verwendet AION den von .NET gelieferten Pfad. Parallele Instanzen brauchen eigene Ports und Profilordner. Verwende dafür keinen gemeinsam genutzten oder über das Web erreichbaren Ordner.

## Sichern, aktualisieren und entfernen

Beende AION, bevor du den Community-Datenordner kopierst. Sichere `workspace.json` vor einem Versionswechsel. Entpacke die neue Version in einen frischen Ordner und starte sie mit deinem vorhandenen Profil. Behalte für einen Rückwechsel den alten Programmordner und die Sicherung von vor dem Update. Zum Deinstallieren stoppst du AION und entfernst den Programmordner. Das Profil kannst du nach der Sicherung getrennt löschen. Ollama und seine Modelle werden separat verwaltet.

[Zur Fehlerbehebung](TROUBLESHOOTING.de.md), wenn Start, Modellwahl oder das Laden des Profils fehlschlagen.
