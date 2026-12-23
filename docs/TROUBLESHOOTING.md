# Troubleshooting

| Result | What to check |
| --- | --- |
| Browser has no connection | Keep the AION terminal open. Browse to 127.0.0.1 on its configured port. |
| Ollama unavailable | Start Ollama. Check ollama list and the local listen port. Reload models in AION. |
| No chat model available | Install a chat-capable model separately. An embedding model cannot answer chats. |
| Model times out | Try a smaller model or CPU mode. AION limits each generation to three minutes. |
| Workspace already open | Stop the other AION process before reusing the same profile. Use separate ports and data directories for side-by-side runs. |
| Unreadable profile | Stop AION and restore a recent workspace.json from your own backup. AION does not overwrite an invalid profile at startup. |
| Mac or Linux behaviour differs | Include OS, architecture, Ollama version, the selected model and a synthetic reproduction in the issue. |
