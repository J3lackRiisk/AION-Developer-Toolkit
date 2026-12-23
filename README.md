# AION Developer Toolkit

[Deutsch](README.de.md) · [M&K Industries](https://mk-industries.eu) · [Installation](docs/INSTALL.md) · [Security](SECURITY.md)

AION Community Edition is a local workspace for conversations with installed Ollama models, approved knowledge notes, project tasks and user-directed source inspection. It runs in a browser against a service bound to the local computer. Its main workflows do not require a separate online account.

## Interface

![AION chat workspace](docs/screenshots/AION-Chats.jpg)

[AION projects and tasks](docs/screenshots/AION-Projects.jpg)

## Quick start

1. Install the [.NET 10 SDK](https://dotnet.microsoft.com/download/dotnet/10.0) and [Ollama](https://ollama.com/download).
2. Start Ollama and install a chat-capable model that you are allowed to use. For example, run `ollama pull qwen2.5:3b`.
3. Run `dotnet run --project src/Aion -c Release` in the repository. Open [AION on loopback](http://127.0.0.1:17433/).
4. Select an installed model and send a message. The CPU checkbox requests zero GPU layers. Use **Stop** to cancel a generation in progress.

## What you can do

| Area | Capability |
| --- | --- |
| Chats | Choose an installed model, reload the list, open recent conversations, generate text or code drafts, request a critique and stop an active request. |
| Knowledge | Review notes before saving and opt in to retrieving the most relevant local notes for a message. |
| Projects | Create a project, add tasks and mark or reopen completed tasks. |
| Developer tools | Inspect a selected local source file for line counts, long lines, TODO markers and likely merge markers. |
| System | Display runtime architecture and available memory budget, inspect local activity and choose model execution mode. |

## Architecture

```mermaid
flowchart LR
    Browser[Local browser] -->|Loopback HTTP| Service[.NET local service]
    Service -->|Loopback model requests| Ollama[Ollama]
    Service --> Store[Community profile]
    Service --> Toolkit[Read-only text inspection]
```

The app has no package dependencies beyond the .NET shared framework. Ollama is installed independently and owns model loading, GPU offload and model storage. AION discovers models through its local API. A recoverable HTTP 500 or 503 during generation triggers one CPU-mode retry. Model names are not tied to particular hardware. Start with a small quantised chat model if memory is limited. The displayed memory figure is the .NET runtime budget. Actual VRAM use and GPU compatibility depend on Ollama, model size and the installed driver.

## Development and security

- [Build, configuration and uninstall](docs/INSTALL.md)
- [Architecture, API and extension interface](docs/DEVELOPMENT.md)
- [Troubleshooting](docs/TROUBLESHOOTING.md)
- [Known work](ROADMAP.md) and [change history](CHANGELOG.md)
- [Contributing](CONTRIBUTING.md) and [security reporting](SECURITY.md)

AION performs no shell execution from the model. File inspection starts from a file selected by the user. Source text is processed for the report and is excluded from the activity log. Conversations, approved notes and tasks are stored in the separate Community profile. The profile uses OS file permissions and is not encrypted by AION.

## Release and licence

Developed by M&K Industries. Copyright © 2026 M&K Industries. See [LICENSE](LICENSE) and [NOTICE](NOTICE) for scope and attribution. Ollama and model weights are distributed separately under their own terms.
