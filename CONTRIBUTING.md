# Contributing

Use a feature branch of the public repository. Describe the affected workflow and run the unit checks, isolated integration run and release audit before opening a PR. Document OS and model versions when reporting runtime behaviour. Add a focused regression check when changing security or persistence behaviour.

Keep changes local-first. Use synthetic examples, keep credentials and private data out of history, and preserve model independence. Extensions must document side effects, dependencies and data handling. Do not add a package, browser permission or network service without an explicit explanation in the PR.
