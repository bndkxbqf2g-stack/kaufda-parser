# Täglicher Parser-Review-Zyklus

## Review-Artefakt

Der bestehende Fünf-Märkte-Workflow erzeugt zusätzlich das GitHub-Artefakt `parser-review-<run-id>` mit `parser-review.json`. Der Bericht wird sieben Tage aufbewahrt und enthält Berichtsschema, Parserpaketversion und Commit, Planungstag, Workflow-Lauf, Marktstatus, offizielle Prospekt-/Quellenmetadaten, Seitenzahlen, Fehler, Warnungen und deduplizierte Review-Kandidaten.

Die Marktparser erhalten für diesen Lauf `--review-limit 5000`. Die Berichtserstellung erkennt fehlende Marktergebnisse und eine weiterhin abgeschnittene Review-Liste. In beiden Fällen steht `reviewDataComplete` auf `false`; der Bericht darf dann keine automatische Fehlerkorrektur auslösen. Einzelne fehlende Quellen oder unbestätigte Marktzuordnungen erscheinen zusätzlich als konkrete Markt-Blocker, damit sie keinen gültigen Befund aus den anderen Märkten verwerfen. Kandidaten werden nicht in der Länge gekürzt. Anonyme Einträge werden nur bei identischer Quell- und Evidenzsignatur dedupliziert; unterschiedliche Preisanker derselben Seite bleiben erhalten. `reviewItemsIncluded` und `reviewItemsDeduplicatedCount` weisen die eindeutigen und exakt zusammengeführten Einträge getrennt aus. Geheimnisverdächtige URL-Parameter und Feldwerte werden vor dem Artefakt redigiert.

Zusätzlich enthält jeder Markt `reviewBlockers` als strukturierte Liste. Unbekannte Seitenlayouts werden mit Typ `unknown-layout`, konkreter Seite und Quellenanker aufgeführt. Nicht eindeutig gebundene Preisanker/Karten sowie widersprüchliche Packungs-/Preisbelege erhalten eigene Typen, Kandidaten-Fingerprint und denselben Seitenbeleg wie der Kandidat. `reviewBlockerCount` zählt diese Befunde; `blockerCount` fasst technische und inhaltliche Blocker zusammen. Warnungen und Kandidaten bleiben erhalten, werden durch diese Blockerliste aber nicht ersetzt.

## Lernen aus bestätigten Fehlalarmen

Ein bestätigter Fehlalarm wird nur anhand einer konkret geprüften Originalseite korrigiert. Die Regel bleibt möglichst eng, wird mit Quelle/Prospektversion und einem Regressionstest dokumentiert und lässt nicht abgedeckte oder mehrdeutige Fälle weiterhin in `needs-review`. Der Parser darf weder ganze Fehlertypen ausblenden noch nur die Anzeige eines Blockers unterdrücken. Kandidaten und Prüfhistorie bleiben maschinenlesbar erhalten; nach einer Korrektur zeigt ein neuer nicht veröffentlichender Lauf, ob genau dieser Befund verschwunden ist und andere Unsicherheiten sichtbar bleiben.

## Geplanter ChatGPT-Ablauf

Die tägliche ChatGPT-Aufgabe soll nach Abschluss des regulären, geplanten Fünf-Märkte-Laufs den neuesten passenden Lauf und dessen Review-Artefakt abrufen. Sie verarbeitet Märkte einzeln: Ein fehlendes Ergebnis setzt `reviewDataComplete` für den Gesamtbericht auf `false`, darf aber belegte Kandidaten aus anderen vollständigen Marktartefakten nicht pauschal blockieren.

Für jeden Lauf und Markt gelten diese Schranken:

1. Lauf-ID, Commit, Datum, erwartete fünf Markt-Schlüssel und Berichtsschema prüfen. Bericht und Workflow-Commit müssen übereinstimmen. Fehlt der Bericht, ist er unlesbar oder sind Kandidaten abgeschnitten, keine Kandidaten aus dem betroffenen Bericht automatisch bearbeiten.
2. Jeden Markt separat bewerten. Nur wenn `resultAvailable=true`, `reviewItemsTruncated=false` und eine passende offizielle Prospekt-/Quellenversion vorliegt, dürfen dessen Review-Kandidaten untersucht werden. Ein fehlendes Marktergebnis, eine fehlende offizielle Quelle oder ein nicht bestätigter Standort blockiert diesen Markt und wird mit dem konkreten Fehler aus `errors`/ `blockers` gemeldet. Andere Märkte bleiben prüfbar.
3. Kandidaten nach `fingerprint` deduplizieren und gegen bestehende offene oder abgeschlossene Korrektur-PRs prüfen.
4. Produkt, Preis, Packung, Markt, Gültigkeit und Seite ausschließlich anhand des verlinkten offiziellen Originalprospekts oder der offiziellen Angebotsquelle verifizieren. Fehlt eine Originalquelle, passen Quelle und Filiale nicht zusammen oder ist die Bindung mehrdeutig, nichts erraten und den Kandidaten als Blocker melden.
5. Nur reproduzierbare Parserfehler mit einer fokussierten Regression gegen dieselbe konkrete Quelle auf einem frischen, isolierten Branch korrigieren. Vor der Änderung den Repository-Branch und Git-Status prüfen; vorhandene fremde oder uncommittete Änderungen bewahren und nicht überschreiben.
6. Relevante vorhandene Prüfungen ausführen und einen Draft-PR zur Prüfung bereitstellen. Keine neuen Parserläufe aus der täglichen ChatGPT-Aufgabe starten. Kein Feed-Publish, kein Merge und kein Deployment.
7. Kurz berichten: Lauf/Commit, Berichtsvollständigkeit, geprüfte und deduplizierte Kandidaten je Markt, bestätigte Parserfehler mit PR/Testbelegen und konkrete offene Blocker. Wenn nichts reproduzierbar falsch ist, keine Änderung erzeugen.

### Aufgabenprompt für die tägliche Automation

> Prüfe den neuesten abgeschlossenen, regulär geplanten Fünf-Märkte-Lauf von `bndkxbqf2g-stack/kaufda-parser` und lade dessen `parser-review-<run-id>`-Artefakt. Wende die Prüf- und Sicherheitsregeln aus `docs/PARSER-REVIEW-CYCLE.md` an. Verifiziere jeden Markt und jeden bearbeitbaren Kandidaten einzeln anhand der verlinkten offiziellen Originalquelle. Ein unvollständiger Gesamtbericht darf vollständige, nicht abgeschnittene Marktartefakte nicht blockieren; ein fehlendes Ergebnis oder eine fehlende Quelle blockiert nur den betroffenen Markt/Kandidaten. Dedupliziere anhand der Fingerprints und bestehender Korrektur-PRs. Behebe ausschließlich klar reproduzierbare Parserfehler mit fokussierten Regressionstests auf einem frischen isolierten Branch und öffne einen Draft-PR. Verarbeite zusätzlich `reviewBlockers` je Markt. Unbekannte Layouts sowie mehrdeutige Produkt-/Preisbindungen sind anhand von Typ, Detail, Fingerprint und Quellen-/Seitenbeleg als konkrete Blocker zu prüfen und niemals zu erraten. Starte keinen Parserlauf, veröffentliche keinen Feed, merge nicht und deploye nicht. Melde Lauf-ID, Commit, Marktstatus, bestätigte Änderungen samt Tests/PR sowie offene Blocker.

## Aktivierungsgrenze

Der GitHub-Workflow erzeugt das Review-Artefakt; eine tägliche ChatGPT-Automation muss separat eingerichtet werden und nach dem geplanten Lauf starten. Die Automation braucht Zugriff auf den verbundenen GitHub-Connector, um den abgeschlossenen Lauf und sein Artefakt zu lesen. Die Anleitung oben enthält den ausführbaren Aufgabenprompt; ohne eingerichtete Automation findet der Abruf nicht automatisch statt.
