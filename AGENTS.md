# Repository instructions

The public repository contains only the Community Edition. Keep personal profiles, model binaries, proprietary modules, keys, credential stores and local release backups outside this tree. Use an isolated AION_DATA_DIR and synthetic prompts for automated runs. Keep the app and Ollama on loopback. Do not introduce model-driven shell execution or automatic external transfers.

Run the .NET unit harness, the Node integration test and scripts/audit.mjs before publishing. Release notes must distinguish tested runtime platforms from built packages.
