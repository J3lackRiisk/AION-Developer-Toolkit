# AION Developer Toolkit · Community Edition

[Deutsch](README.de.md) · [Download 0.1.0](https://github.com/J3lackRiisk/AION-Developer-Toolkit/releases/tag/v0.1.0) · [Installation](docs/INSTALL.md) · [M&K Industries](https://mk-industries.eu)

AION is an MIT-licensed workspace for using local AI in everyday development. It brings Ollama conversations, approved reference notes, project tasks and user-selected source inspection together in one browser interface. AION runs on your computer and uses the Ollama models you install yourself. You can try it without an M&K account.

![AION chat workspace](docs/screenshots/AION-Chats.jpg)

## What you can do

| Workspace | Workflow |
| --- | --- |
| Chats | Switch between installed models, reopen a conversation, request a text or code draft and stop a generation. Use **Review draft** to request a critique of the text you provide. |
| Knowledge | Save a note after reviewing its contents. Turn on **Use approved notes** for a chat when you want up to three relevant excerpts included. |
| Projects | Create a project with a goal, record tasks and track completion. See the [project workspace](docs/screenshots/AION-Projects.jpg). |
| Developer tools | Select a text file and inspect line counts, long lines, TODO markers and likely merge markers. The tool reads the submitted text and returns a report. |
| System & activity | Check the process architecture, logical processor count, .NET memory budget and recent workspace events. |

AION suits tasks such as outlining a small feature, drafting documentation, comparing implementation options and keeping the resulting notes with your project. You can use the notes, project and inspection panels while Ollama is offline. Chat generation requires a running Ollama server and a chat-capable model.

## Start here

1. Download the [Windows x64 ZIP or portable ZIP](https://github.com/J3lackRiisk/AION-Developer-Toolkit/releases/tag/v0.1.0) and check the archive against the published SHA-256 sums.
2. Install and start [Ollama](https://ollama.com/download). Choose a chat model that fits your hardware. The Windows test used `qwen2.5:3b`.
3. Extract the archive. Run `Aion.exe` on Windows x64, or run `dotnet Aion.dll` with the .NET 10 ASP.NET Core Runtime for the portable build.
4. Open [AION on this computer](http://127.0.0.1:17433/), select your chat model and send a message.

Windows x64 was locally tested. Linux and macOS can run the portable package with a matching .NET runtime. Real Ollama testing on those systems is still open. Version 0.1.0 is a **pre-release**. See the [installation guide](docs/INSTALL.md) for running from source, choosing a model, using CPU mode, updating and protecting the workspace profile.

## How AION works

```mermaid
flowchart LR
    Browser[Local browser] -->|Loopback HTTP| Kestrel[.NET service]
    Kestrel -->|Selected model and chat context| Ollama[Local Ollama]
    Kestrel --> Workspace[Community workspace]
    Kestrel --> Inspector[Read-only text inspection]
```

The .NET service serves the UI and API on IPv4 loopback. Ollama handles inference, downloads and GPU offload. AION can request CPU mode and make one CPU retry after HTTP 500 or 503 during generation. The Community profile stores conversations, approved notes, projects, tasks and activity separately from program files.

The note filter matches words locally. When you enable notes for a message, the selected excerpts are sent to the local model as context. Model output and draft critiques still need human review. See the [architecture and API guide](docs/DEVELOPMENT.md) for limits and data flow.

## Documentation

- [Installation, settings, backups and updates](docs/INSTALL.md)
- [A complete example workflow](examples/WORKFLOW.md)
- [Architecture, local API, extensions and tests](docs/DEVELOPMENT.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Contributing](CONTRIBUTING.md) and [code of conduct](CODE_OF_CONDUCT.md)
- [Private security reporting](SECURITY.md)
- [Changelog](CHANGELOG.md) and [roadmap](ROADMAP.md)

AION uses operating-system file permissions for its local workspace. It does not encrypt the workspace itself. The model cannot invoke a shell from AION. The bundled toolkit inspects only the text you select. See the [security policy](SECURITY.md) for the trust boundary.

## Licence

AION Community Edition is developed by M&K Industries and released under [MIT](LICENSE). See [NOTICE](NOTICE) for attribution and scope. Ollama and model weights are distributed separately under their own terms.
