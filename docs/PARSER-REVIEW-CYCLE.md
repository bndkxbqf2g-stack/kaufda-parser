# Täglicher Parser-Review-Zyklus

## Review-Artefakt

Der bestehende Fünf-Märkte-Workflow erzeugt zusätzlich das GitHub-Artefakt `parser-review-<run-id>` mit `parser-review.json`. Der Bericht wird sieben Tage aufbewahrt und enthält Berichtsschema, Parserpaketversion und Commit, Planungstag, Workflow-Lauf, Marktstatus, offizielle Prospekt-/Quellenmetadaten, Seitenzahlen, Fehler, Warnungen und deduplizierte Review-Kandidaten.

Die Marktparser erhalten für diesen Lauf `--review-limit 5000`. Die Berichtserstellung erkennt fehlende Marktergebnisse und eine weiterhin abgeschnittene Review-Liste. In beiden Fällen steht `reviewDataComplete` auf `false`; der Bericht darf dann keine automatische Fehlerkorrektur auslösen. Einzelne fehlende Quellen oder unbestätigte Marktzuordnungen erscheinen zusätzlich als konkrete Markt-Blocker, damit sie keinen gültigen Befund aus den anderen Märkten verwerfen. Kandidaten werden nicht in der Länge gekürzt. Geheimnisverdächtige URL-Parameter und Feldwerte werden vor dem Artefakt redigiert.

## Geplanter ChatGPT-Ablauf

Nach einem erfolgreich abgeschlossenen täglichen Workflow soll eine tägliche ChatGPT-Aufgabe den neuesten abgeschlossenen Lauf und dessen Review-Artefakt lesen. Sie darf nur bei `reviewDataComplete: true` fortfahren.

1. Kandidaten anhand ihres Fingerprints im Bericht und gegen bereits offene oder abgeschlossene Korrektur-PRs deduplizieren.
2. Jeden Kandidaten ausschließlich am verlinkten offiziellen Prospekt und der angegebenen Seite prüfen. Produkt, Preis, Packung, Markt und Gültigkeit müssen dort reproduzierbar belegt sein.
3. Nur klare Parserfehler mit einer Regression gegen die konkrete offizielle Quelle auf einem isolierten Branch korrigieren.
4. Vorhandene relevante Parserprüfungen ausführen und einen PR zur Prüfung öffnen. Nicht mergen, den Feed nicht veröffentlichen und nichts deployen.
5. Unbekannte Layouts, fehlende Originalquellen, abgeschnittene Berichte oder mehrdeutige Produkt-/Preisbindungen als konkrete Blocker melden. Keine Werte erraten und keinen Parserlauf manuell starten.

## Aktivierungsgrenze

Der GitHub-Workflow erzeugt nur das Review-Artefakt. Der tägliche ChatGPT-Abruf muss separat als Automation eingerichtet werden, die den erfolgreich abgeschlossenen Fünf-Märkte-Lauf abwartet und dessen Artefakt liest. Diese Automation ist nötig, damit Fehleranalyse und PR-Erstellung anschließend ohne manuellen Zwischenabruf starten können.
