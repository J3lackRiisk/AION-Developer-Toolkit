# AION Developer Toolkit · Community Edition

[English](README.md) · [Download 0.1.0](https://github.com/J3lackRiisk/AION-Developer-Toolkit/releases/tag/v0.1.0) · [Installation](docs/INSTALL.de.md) · [M&K Industries](https://mk-industries.eu)

AION ist ein MIT-lizenzierter Arbeitsbereich für den Einsatz lokaler KI in der Softwareentwicklung. Die Browseroberfläche verbindet Ollama-Chats, freigegebene Wissensnotizen, Projektaufgaben und die Prüfung selbst ausgewählter Quelltexte. AION läuft auf deinem Rechner mit den Ollama-Modellen, die du selbst installierst. Für die Nutzung brauchst du kein M&K-Konto.

![AION-Chatansicht](docs/screenshots/AION-Chats.jpg)

## Was du mit AION machen kannst

| Bereich | Arbeitsablauf |
| --- | --- |
| Chats | Zwischen installierten Modellen wechseln, Gespräche wieder öffnen, Text- und Codeentwürfe anfragen oder eine Antwort abbrechen. Über **Review draft** kannst du eingegebenen Text vom Modell kritisch prüfen lassen. |
| Wissen | Notizen vor dem Speichern prüfen und freigeben. **Use approved notes** nimmt bis zu drei passende Auszüge in die Chat-Anfrage auf. |
| Projekte | Projekte mit Ziel anlegen, Aufgaben erfassen und ihren Status verfolgen. Siehe die [Projektansicht](docs/screenshots/AION-Projects.jpg). |
| Entwicklerwerkzeuge | Eine Textdatei auswählen und Zeilenanzahl, lange Zeilen, TODOs und mögliche Merge-Marker prüfen. Das Werkzeug erstellt seinen Bericht aus dem ausgewählten Text. |
| System und Aktivität | Prozessarchitektur, logische Prozessoren, das .NET-Speicherbudget und die letzten Arbeitsvorgänge nachsehen. |

AION eignet sich etwa für erste Implementierungsskizzen, Dokumentationsentwürfe und die Planung kleiner Entwicklungsaufgaben. Notizen, Projekte und Textprüfung sind auch mit ausgeschaltetem Ollama verfügbar. Für Chat-Antworten brauchst du Ollama und ein chatfähiges Modell.

## Schnellstart

1. [Windows-x64-ZIP oder portables ZIP](https://github.com/J3lackRiisk/AION-Developer-Toolkit/releases/tag/v0.1.0) laden und mit den veröffentlichten SHA-256-Prüfsummen abgleichen.
2. [Ollama](https://ollama.com/download) installieren und starten. Wähle ein Chatmodell, das zur Hardware passt. Unter Windows wurde `qwen2.5:3b` verwendet.
3. Das Archiv entpacken. Auf Windows x64 `Aion.exe` öffnen. Das portable Paket mit der .NET 10 ASP.NET Core Runtime über `dotnet Aion.dll` starten.
4. [AION auf deinem Rechner öffnen](http://127.0.0.1:17433/), Modell auswählen und eine Nachricht senden.

Windows x64 wurde lokal getestet. Linux und macOS können das portable Paket mit passender .NET-Laufzeit verwenden. Tests mit echtem Ollama auf diesen Systemen stehen noch aus. Version 0.1.0 ist eine **Vorabversion**. Die [Installationsanleitung](docs/INSTALL.de.md) erklärt Quellcode-Start, Modellwahl, CPU-Modus, Updates und Datensicherung.

## Architektur und Datenfluss

```mermaid
flowchart LR
    Browser[Lokaler Browser] -->|Loopback HTTP| Dienst[.NET-Dienst]
    Dienst -->|Modell und Chatkontext| Ollama[Lokales Ollama]
    Dienst --> Profil[Community-Profil]
    Dienst --> Pruefung[Lesende Textprüfung]
```

Der .NET-Dienst stellt Oberfläche und API auf IPv4-Loopback bereit. Ollama übernimmt Inferenz, Modell-Downloads und die Nutzung der GPU. AION kann CPU-Modus anfordern und bei HTTP 500 oder 503 während einer Generierung einmal im CPU-Modus erneut anfragen. Das Community-Profil speichert Gespräche, freigegebene Notizen, Projekte, Aufgaben und Aktivitäten getrennt von den Programmdateien.

Die Wissenssuche gleicht Wörter lokal ab. Wenn du sie für eine Nachricht aktivierst, gehen ausgewählte Notizauszüge als Kontext an das lokale Modell. Ergebnisse und Modellkritik solltest du selbst prüfen. Details stehen in der [Entwicklerdokumentation](docs/DEVELOPMENT.de.md).

## Dokumentation

- [Installation, Einstellungen, Sicherung und Updates](docs/INSTALL.de.md)
- [Durchgängiger Beispielablauf](examples/WORKFLOW.de.md)
- [Architektur, lokale API, Erweiterungen und Tests](docs/DEVELOPMENT.de.md)
- [Fehlerbehebung](docs/TROUBLESHOOTING.de.md)
- [Mitwirken](CONTRIBUTING.de.md) und [Verhaltenskodex](CODE_OF_CONDUCT.de.md)
- [Private Sicherheitsmeldungen](SECURITY.de.md)
- [Versionsverlauf](CHANGELOG.de.md) und [Roadmap](ROADMAP.de.md)

Das lokale Profil nutzt die Dateiberechtigungen des Betriebssystems. AION verschlüsselt das Profil auf Anwendungsebene nicht. Das Modell hat keinen Shell-Zugriff über AION. Die Dateiprüfung liest den Text, den du selbst auswählst. Weitere Angaben stehen in der [Sicherheitsdokumentation](SECURITY.de.md).

## Lizenz

M&K Industries entwickelt AION Community Edition und veröffentlicht sie unter [MIT](LICENSE). [NOTICE](NOTICE) dokumentiert Urheberangaben und Umfang. Für Ollama und Modellgewichte gelten deren eigene Bedingungen.
