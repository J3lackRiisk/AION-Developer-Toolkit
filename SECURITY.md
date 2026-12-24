# Security policy

[Deutsch](SECURITY.de.md)

Report suspected vulnerabilities through the repository's [private vulnerability reporting page](https://github.com/J3lackRiisk/AION-Developer-Toolkit/security/advisories/new) when enabled. If private GitHub reporting is unavailable, contact M&K Industries via the [official support page](https://mk-industries.eu/support/). Include a version and compact reproduction details with synthetic data. Keep credentials and personal information out of public issues.

AION accepts browser requests only on the configured loopback IP and checks Origin on state-changing requests. Ollama requests use a loopback URL, no HTTP proxy and no redirects. AION does not isolate malicious software already running as the same user. Run it in a trusted local session. Model answers and imported text are untrusted. Source inspection never executes source code or shell commands. Chat and notes remain in the local profile, which uses filesystem permissions.
