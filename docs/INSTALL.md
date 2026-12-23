# Installation and configuration

## Windows package

Extract the Windows x64 ZIP to a directory you can write to. Start Ollama and make a chat model available. Run Aion.exe from the extracted directory and open http://127.0.0.1:17433/. The Windows x64 package contains the .NET runtime. It does not contain Ollama or model weights. If you prefer a per-user installation, run install.ps1 from the extracted package after unblocking it through your normal Windows policy.

## Source and portable package

Install the .NET 10 SDK to build from source. To run the framework-dependent package, install the .NET 10 ASP.NET Core Runtime. From the extracted package run dotnet Aion.dll. From source run dotnet run --project src/Aion -c Release. Both provide the same loopback URL. Use Ctrl+C in the terminal to stop the server. Closing the browser alone leaves the server running.

Run ollama list to check your model inventory. Start Ollama with its normal desktop app or with ollama serve if its server is not running. AION expects the IPv4 loopback endpoint. Install a model yourself after reviewing its terms.

## Configuration and data locations

| Environment variable | Default | Purpose |
| --- | --- | --- |
| AION_PORT | 17433 | Browser service port on 127.0.0.1. |
| AION_OLLAMA_URL | http://127.0.0.1:11434/ | Local Ollama endpoint on loopback. |
| AION_DATA_DIR | Per-user LocalApplicationData/MKI/AION-Community | Separate workspace files and local activity. |

Windows typically stores workspace data below %LOCALAPPDATA%/MKI/AION-Community. Linux and macOS use .NET's LocalApplicationData directory. Set AION_DATA_DIR to an exact path if needed. Do not select a directory from another AION installation. Use an account with normal filesystem protection. .env.example is for reference. Export environment variables before starting the process.

## Updates and uninstall

Stop AION before backing up your separate Community data directory. Extract each new build to a fresh directory, or use the versioned Windows install script. Launch the version you want with the same Community data directory. Uninstall by stopping AION and removing that version's app directory. The workspace files remain in the separate profile. You can manually remove the Community profile after exporting or backing up the files you want to keep. Ollama and model weights have their own uninstall procedure.
