# AION Developer Toolkit

AION Community Edition verbindet einen lokalen Browser-Arbeitsbereich mit den installierten Ollama-Modellen. Du kannst Gespräche führen und abbrechen, freigegebene Wissensnotizen wiederfinden, Projekte und Aufgaben organisieren und ausgewählte Quelltextdateien lokal prüfen.

## Oberfläche

![AION-Chat](docs/screenshots/AION-Chats.jpg)

[AION-Projekte und Aufgaben](docs/screenshots/AION-Projects.jpg)

## Schnellstart

1. [.NET-10-SDK](https://dotnet.microsoft.com/download/dotnet/10.0) und [Ollama](https://ollama.com/download) installieren.
2. Ollama starten. Falls nötig, ein für deine Hardware geeignetes Chatmodell installieren, zum Beispiel mit `ollama pull qwen2.5:3b`.
3. Im Repository `dotnet run --project src/Aion -c Release` ausführen und [AION öffnen](http://127.0.0.1:17433/).
4. Modell auswählen. Bei knapper GPU-Kapazität kannst du explizit den CPU-Modus wählen. **Stop** bricht die laufende Anfrage ab.

Windows wurde lokal getestet. Linux und macOS nutzen denselben .NET-Webdienst. Die plattformübergreifende Abnahme steht im jeweiligen CI-Status. Modellgewichte sind separat erhältlich. Die lokale Distribution enthält keine aus den privaten Installationen übernommenen Profile oder Verlaufsdaten.

[Installation](docs/INSTALL.md) · [Entwicklung](docs/DEVELOPMENT.md) · [Sicherheit](SECURITY.md) · [M&K Industries](https://mk-industries.eu)
