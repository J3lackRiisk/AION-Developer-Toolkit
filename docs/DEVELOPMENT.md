# Development

The web frontend uses standard HTML, CSS and JavaScript. Kestrel serves the frontend and API on a fixed loopback address. LocalStore uses one exclusive writer, atomic snapshots and a bounded activity list. The code creates a new Community profile on its first mutation. The existing lexical scorer matches up to three approved notes and only passes them to Ollama when the user requests it. Notes are excerpts, not model training data.

## Local API

| Endpoint | Method | Purpose |
| --- | --- | --- |
| /api/models | GET | Discover locally installed models. |
| /api/system | GET | Read host runtime characteristics. |
| /api/state | GET | Read the local workspace. |
| /api/chat | POST | Generate a reply or review a draft. |
| /api/notes | POST | Save a reviewed note with explicit confirmation. |
| /api/projects | POST | Create a project. |
| /api/tasks | POST | Add a task to a project. |
| /api/tasks/{id} | POST | Set the completion state. |
| /api/toolkit/inspect | POST | Inspect an explicitly submitted source file. |

POST requests use JSON and require an Origin equal to the AION URL and X-AION-Request set to 1. Browser cancellation aborts the HTTP request and the linked Ollama call. Store mutations check cancellation before persisting a chat. The CPU retry uses num_gpu=0. The Ollama model service is not configured or restarted by AION.

## Inspection extensions

ISourceInspector takes a filename and its text and returns a SourceReport. Implement that interface in a trusted source module and replace the registration in Program.cs, then rebuild. Extensions run in-process with the application's rights. There is no untrusted plugin loader. Keep inspectors deterministic and document their access to the supplied data.

## Verification

```sh
dotnet run --project tests/Aion.Tests -c Release
dotnet publish src/Aion -c Release --self-contained false -o artifacts/app
node tests/integration.mjs artifacts/app
node scripts/audit.mjs
```

The integration command starts its own local fixture and uses a fresh temporary profile. Set AION_TEST_REAL_MODEL to an installed chat model to exercise a running Ollama server on port 11434. The test only sends synthetic content. Public CI uses the fixture to avoid model downloads. For release builds, verify the checksums in an isolated installation, use a new version/tag, and derive release notes from the tested code.
