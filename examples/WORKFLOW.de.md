# Beispiel · Eine kleine Dokumentationsänderung vorbereiten

[English](WORKFLOW.md) · [Installation](../docs/INSTALL.de.md)

Das Beispiel nutzt synthetische Daten. Starte AION und Ollama mit einem installierten Chatmodell.

1. Lege unter **Projects** das Projekt *Dokumentation* mit dem Ziel *Den ersten Start nachvollziehbar machen* an. Erfasse die offene Aufgabe *Installationsanleitung prüfen*.
2. Erstelle unter **Knowledge** die Notiz *Release-Ziel*. Trage *Das Beispiel verwendet eine lokale Installation auf Loopback* ein und bestätige das Speichern.
3. Aktiviere im Chat **Use approved notes** und frage *Was ist das Release-Ziel?*. In der Rückmeldung sollte die passende Notiz erscheinen. Vergleiche den Inhalt der Antwort mit dem tatsächlichen Notiztext.
4. Bitte um eine Installationsanleitung mit drei Schritten. Füge den Entwurf in das Eingabefeld ein und wähle **Review draft**. Gleiche die vorgeschlagenen Schritte mit der tatsächlichen Bedienung ab.
5. Öffne [sample.txt](sample.txt) unter **Developer tools** und vergleiche Zeilenanzahl und Marker mit der Datei.
6. Markiere die Aufgabe als erledigt. Beende AION und starte es erneut mit demselben Profil. Prüfe, dass Unterhaltung, Notiz und Aufgabe erhalten sind.

Verwende für eine Wiederholung mit leerem Profil einen eigenen Pfad in `AION_DATA_DIR`.
