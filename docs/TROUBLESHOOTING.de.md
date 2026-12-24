# Fehlerbehebung

[English](TROUBLESHOOTING.md) · [Installation](INSTALL.de.md)

| Symptom | Prüfung |
| --- | --- |
| Der Browser verbindet sich nicht | Stelle sicher, dass AION läuft, und nutze die genaue IPv4-Adresse aus der Terminalausgabe. Bei einem Konflikt prüfe, ob der Port schon belegt ist. |
| Modelle fehlen | Starte Ollama, prüfe `ollama list` und lade die Liste in AION über **Reload models** neu. Prüfe bei eigener Konfiguration den Loopback-Port. |
| Das Modell antwortet nicht | Wähle ein Chatmodell. Embedding-Modelle erzeugen Vektoren und beantworten keine Prompts. Probiere bei Wartezeiten ein kleineres quantisiertes Modell oder **CPU only**. Chat-Anfragen haben ein Zeitlimit von drei Minuten. |
| Ein Chat läuft bereits | Drücke **Stop** im Tab der aktiven Anfrage oder warte auf das Ende. Pro AION-Dienst läuft höchstens eine Generierung gleichzeitig. |
| Profil ist belegt | Beende den anderen AION-Prozess, bevor du dasselbe Profil erneut öffnest. Nutze für parallele Instanzen eigene Ports und Profilordner. |
| Profil ist nicht lesbar | Beende AION und sichere zuerst den aktuellen Datenordner. Stelle eine intakte `workspace.json` wieder her oder prüfe die Anwendung mit einem neuen Ordner. |
| Textprüfung weist die Datei zurück | Wähle eine Textdatei mit höchstens 100.000 Zeichen. Prüfe bei größerem Code gezielt einzelne Dateien. |

Gib bei einem [Fehlerbericht](https://github.com/J3lackRiisk/AION-Developer-Toolkit/issues) AION-Version, Betriebssystem, Architektur, Ollama-Version, Modell, CPU-Einstellung und genaue Fehlermeldung an. Verwende ein kleines Beispiel mit synthetischen Daten. Melde vermutete Schwachstellen [privat](../SECURITY.de.md).
