# Bei AION mitwirken

[English](CONTRIBUTING.md) · [Roadmap](ROADMAP.de.md)

Prüfe für Fehler oder Vorschläge zuerst die [offenen Issues](https://github.com/J3lackRiisk/AION-Developer-Toolkit/issues). Beschreibe das betroffene Verhalten, das erwartete Ergebnis und einen kleinen reproduzierbaren Ablauf. Gib Version, Betriebssystem und beim Chat das Ollama-Modell an. Melde vermutete Schwachstellen über [den privaten Meldeweg](SECURITY.de.md).

1. Lege einen Feature-Branch an und halte die Änderung auf einen nachvollziehbaren Arbeitsablauf begrenzt.
2. Nutze synthetische Eingaben und ein isoliertes Profil. Bewahre private Daten, Zugangsdaten und Modelle außerhalb des Repositories auf.
3. Führe die [lokalen Tests](docs/DEVELOPMENT.de.md) aus. Ergänze bei Änderungen an Datenspeicherung oder Berechtigungsprüfung einen gezielten Regressionstest.
4. Beschreibe im Pull Request die Änderung, ihre Auswirkungen auf Daten und Berechtigungen und die getesteten Plattformen. Aktualisiere die betroffenen deutschen und englischen Seiten gemeinsam.

Neue Abhängigkeiten, Netzwerkverbindungen und Browserberechtigungen brauchen im Pull Request eine Begründung. Erweiterungen sollen ihre Seiteneffekte, Abhängigkeiten und Datenverarbeitung offenlegen.
