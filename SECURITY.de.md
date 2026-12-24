# Sicherheitsmeldungen

[English](SECURITY.md)

Melde vermutete Schwachstellen über die [private GitHub-Schwachstellenmeldung](https://github.com/J3lackRiisk/AION-Developer-Toolkit/security/advisories/new). Nutze den [M&K-Support](https://mk-industries.eu/support/), falls der private GitHub-Kanal nicht verfügbar ist. Gib Version, Plattform, Auswirkung und einen kleinen Ablauf mit synthetischen Daten an. Zugangsdaten, Modellgespräche und private Projektdateien gehören nicht in öffentliche Issues.

AION akzeptiert Browseranfragen auf der konfigurierten Loopback-Adresse. Zustandsändernde Aufrufe prüfen Herkunft und einen zusätzlichen Header. Auch die Ollama-Adresse ist auf IPv4-Loopback begrenzt. Die Schnittstelle zur Textprüfung führt weder Quelltext noch Shell-Befehle aus.

Nutze AION in einer vertrauenswürdigen lokalen Sitzung. Das Workspace-Profil wird durch Dateiberechtigungen des Betriebssystems geschützt. Auf Anwendungsebene ist es unverschlüsselt. Andere Software mit denselben Benutzerrechten kann darauf zugreifen. Behandle Modellantworten und importierte Texte als Eingaben, die du selbst prüfen musst.
