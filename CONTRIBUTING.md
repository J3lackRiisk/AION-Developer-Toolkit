# Contributing to AION

[Deutsch](CONTRIBUTING.de.md) · [Roadmap](ROADMAP.md)

Check the [issue tracker](https://github.com/J3lackRiisk/AION-Developer-Toolkit/issues) before opening a bug or feature request. Describe the affected workflow, the expected result and a small reproduction. Include the release, platform and Ollama model if generation is involved. Report suspected vulnerabilities through the [private security channel](SECURITY.md).

1. Create a feature branch and keep the change focused on a verifiable workflow.
2. Use synthetic input and a fresh local profile. Keep private data, credentials and model weights outside Git history.
3. Run the [local checks](docs/DEVELOPMENT.md). Add a focused regression check when changing security or persistence behaviour.
4. In the pull request, explain the change, how it affects data and permissions, and where you tested it. Update affected German and English guides together.

Explain new dependencies, network destinations and browser permissions in the pull request. Document extension dependencies, side effects and data handling.
