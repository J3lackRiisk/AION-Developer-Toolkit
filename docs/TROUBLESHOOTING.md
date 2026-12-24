# Troubleshooting

[Deutsch](TROUBLESHOOTING.de.md) · [Installation](INSTALL.md)

| Symptom | Checks |
| --- | --- |
| Browser cannot connect | Keep AION running and use the exact IPv4 URL printed by the process. Use the configured port if you changed it. Check the terminal for a port already in use. |
| Models are missing | Start Ollama, run `ollama list` and select **Reload models** in AION. Verify the loopback port if you use a custom address. |
| The model does not answer | Select a chat model. Embedding models produce vectors and cannot answer. If inference is slow, use a smaller quantised model or try **CPU only**. AION sets a three-minute chat timeout. |
| A chat is already running | Use **Stop** in the tab that started the request, or wait for generation to finish. AION allows one active generation per service. |
| Workspace is in use | Stop the other AION process before selecting the same data directory. Give separate instances their own ports and data directories. |
| Workspace cannot be read | Stop AION and keep a copy of the current data directory. Restore a known good `workspace.json`, or start with a clean directory to check whether the installation runs. |
| Source inspection rejects a file | Choose a text file of at most 100,000 characters. Break larger text into specific files you want to inspect. |

When opening an [issue](https://github.com/J3lackRiisk/AION-Developer-Toolkit/issues), include the AION version, OS, process architecture, Ollama version, chat model, CPU setting, exact error and a small case using synthetic input. Keep personal notes, conversations and credentials out of the report. Send suspected vulnerabilities through [private reporting](../SECURITY.md).
