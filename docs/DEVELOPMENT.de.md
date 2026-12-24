# Architektur und Entwicklung

[English](DEVELOPMENT.md) · [Projektübersicht](../README.de.md)

## Komponenten und Datenfluss

| Komponente | Aufgabe |
| --- | --- |
| [Program.cs](../src/Aion/Program.cs) | Startet Kestrel auf Loopback, schützt zustandsändernde Aufrufe und stellt die lokale API bereit. |
| [wwwroot](../src/Aion/wwwroot) | Liefert die Browseroberfläche aus HTML, CSS und JavaScript. |
| [Ollama.cs](../src/Aion/Ollama.cs) | Liest die Modellliste, sendet Chat-Anfragen und behandelt eine begrenzte Wiederholung im CPU-Modus. |
| [LocalStore.cs](../src/Aion/LocalStore.cs) | Speichert Profildaten und Aktivität als JSON. Eine exklusive Sperre verhindert, dass zwei AION-Prozesse dasselbe Profil schreiben. |
| [Toolkit.cs](../src/Aion/Toolkit.cs) | Prüft übergebenen Text und definiert die Schnittstelle für eigene Prüfregeln. |

Eine Chat-Anfrage nutzt höchstens die letzten vier Wechsel der gewählten Unterhaltung. Bei aktivierten Notizen wählt AION bis zu drei freigegebene Treffer nach Wortübereinstimmung. Die Notizauszüge werden als Kontext an Ollama übergeben. Ein Abbruch im Browser beendet die zugehörige HTTP-Anfrage und reicht die Abbruchanforderung an Ollama weiter. Der Profilspeicher prüft den Abbruch vor dem Speichern der Antwort.

## Lokale API

| Methode | Pfad | Aufgabe |
| --- | --- | --- |
| GET | `/api/state` | Community-Profil lesen. |
| GET | `/api/models` | Installierte Ollama-Modelle ermitteln. |
| GET | `/api/system` | Laufzeitinformationen lesen. |
| POST | `/api/chat` | Chat-Antwort oder Entwurfskritik anfragen. |
| POST | `/api/notes` | Notiz mit expliziter Freigabe speichern. |
| POST | `/api/projects` | Projekt anlegen. |
| POST | `/api/tasks` | Aufgabe hinzufügen. |
| POST | `/api/tasks/{id}` | Aufgabenstatus ändern. |
| POST | `/api/toolkit/inspect` | Ausgewählten Text prüfen. |

Für POST-Aufrufe gelten JSON, exakter `Origin` der AION-Adresse und `X-AION-Request: 1`. Ein paralleler Chat wird mit 409 abgewiesen. Die API hat den Versionsstand der Community-Anwendung und ist für lokale Verwendung vorgesehen.

## Erweiterungen und Tests

Implementiere `ISourceInspector` für zusätzliche Textprüfungen. Die Schnittstelle übernimmt Dateiname und Text und liefert einen `SourceReport`. Passe die Instanziierung im Startcode an und baue AION neu. Der Inspector läuft mit den Rechten der Anwendung. Halte Erweiterungen deterministisch und dokumentiere ihren Datenzugriff.

```sh
dotnet run --project tests/Aion.Tests -c Release
dotnet publish src/Aion -c Release --self-contained false -o artifacts/app
node tests/integration.mjs artifacts/app
node scripts/audit.mjs
```

Der Integrationstest nutzt standardmäßig ein frisches Profil und einen lokalen Ollama-Testdienst. Setze `AION_TEST_REAL_MODEL` auf ein installiertes Chatmodell, um ein laufendes Ollama zu prüfen. Der Test sendet synthetische Eingaben. Dokumentiere bei einem Release Betriebssystem, Architektur, Modellmodus und Prüfsummen getrennt. Nutze eine jeweils neue Versionsnummer und einen neuen Tag.
