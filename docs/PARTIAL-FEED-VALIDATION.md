# Teilfeed-Validierung

Ein fehlgeschlagener Markt mit vorliegendem Ergebnis bleibt mit Status im Feed
sichtbar. Seine Angebote und Prüfkandidaten werden ausgeschlossen. Fehlt im
Workflow das geprüfte Marktartefakt, wird der Markt als fehlend ausgewiesen.
Fehlerdetails ausgefallener Quellen und freie Marktwarnungen werden vor der
Feed-Ausgabe ersetzt.

Ein Teilfeed benötigt mindestens ein aktuell gültiges, verifiziertes
Lebensmittelangebot mit bestätigtem Markt und belegter Packung. Die
Zusammenführung und das Veröffentlichungsgate prüfen diese Bedingung.
Kategoriezuordnung und aus einem Grundpreis abgeleitete Einheiten ersetzen
keinen Packungsbeleg. Bei vollständigem Ausfall oder ungültigem Gesamtfeed
bleibt der bisherige Feed erhalten.

Die Regressionstests decken Marktausfall, falsche Standorte, fehlende
Packungsbelege und ausschließlich unsichere Karten ab. Die Offline-Prüfung
belegt keine vollständige Abdeckung aktueller Prospekte.
