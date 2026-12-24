# Install and update AION

[Deutsch](INSTALL.de.md) · [Project overview](../README.md)

Choose the [Windows x64, portable or source package](https://github.com/J3lackRiisk/AION-Developer-Toolkit/releases/tag/v0.1.0). Windows x64 was tested locally. Use a matching .NET runtime for your platform with the portable package. Every option uses a separately installed Ollama server for chat.

| Distribution | Requirement | Start from the extracted folder |
| --- | --- | --- |
| Windows x64 | Windows x64 and a browser. The .NET runtime is included. | `Aion.exe` |
| Portable | .NET 10 ASP.NET Core Runtime for your OS and architecture | `dotnet Aion.dll` |
| Source | .NET 10 SDK and Git, or the extracted source archive | `dotnet run --project src/Aion -c Release` |

## Verify and start

1. Download the ZIP and `SHA256SUMS.txt` from the same release. Compare the ZIP hash. On Windows run `Get-FileHash -Algorithm SHA256 <archive>` in PowerShell. On Linux use `sha256sum <archive>`. On macOS use `shasum -a 256 <archive>`.
2. Extract into a directory your account can write to. In the Windows package, `install.ps1` optionally copies the application to a versioned folder under `%LOCALAPPDATA%/Programs/MKI/AION-Community`.
3. Install and start [Ollama](https://ollama.com/download). Run `ollama list` to see your models. If needed, download a chat model whose terms allow your use, for example `ollama pull qwen2.5:3b`. Embedding-only models do not answer chat messages.
4. Start AION and open [127.0.0.1:17433](http://127.0.0.1:17433/). Select an installed chat model. Keep the AION process running while you use the browser.
5. For a first check, ask it to propose three headings for a project README. To stop the service, use Ctrl+C in its terminal. Closing the browser alone leaves the service active.

Use a smaller quantised chat model if inference is slow or memory is limited. The **CPU only** checkbox requests zero GPU layers from Ollama. Ollama decides device placement based on its configuration, driver and model. AION's memory display is a .NET runtime figure, not a VRAM measurement.

## Configure an independent workspace

| Environment variable | Default | Effect |
| --- | --- | --- |
| `AION_PORT` | `17433` | Browser and API port on 127.0.0.1, from 1024 to 65535. |
| `AION_OLLAMA_URL` | `http://127.0.0.1:11434/` | Local Ollama endpoint on IPv4 loopback. |
| `AION_DATA_DIR` | `LocalApplicationData/MKI/AION-Community` | Directory containing the workspace and lock. |

Set variables in the terminal before starting AION. The [.env example](../.env.example) lists values for reference. On Windows the default data root normally resolves under `%LOCALAPPDATA%`. On Linux and macOS AION uses the path returned by .NET. A separate instance needs a separate port and profile directory. Avoid using a shared or publicly served folder.

## Back up, update and remove

Stop AION before copying the Community data directory. Keep a backup of `workspace.json` before an upgrade. Extract the new build to a fresh folder and start it with your existing profile. Keep the earlier program folder and a pre-upgrade profile copy if you need to roll back. To uninstall, stop AION and remove its program folder. Removing the Community profile is a separate action. Back up any workspace data you want to keep first. Ollama and its models have their own storage and uninstall process.

[Visit troubleshooting](TROUBLESHOOTING.md) if startup, model selection or the workspace fails.
