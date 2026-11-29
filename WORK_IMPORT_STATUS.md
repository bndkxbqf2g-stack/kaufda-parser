# Work-Import-Status

Stand: 2026-11-29 (UTC)  
Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)

## Aktueller GitHub-Stand

- `main`: Commit [e1640209d68023debd37823e1564784b2b641b62](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62). Derselbe SHA ist die Basis von PR #12.
- [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12): offen, **Draft**, nicht gemergt; Branch `codex/offer-feed-integration`, Head im geprüften GitHub-Snapshot [7d1a0aa7a0293238e89afa6aa3d3e6a7dfad95fd](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/7d1a0aa7a0293238e89afa6aa3d3e6a7dfad95fd). Der PR umfasst 10 Commits und 3 Dateien: `src/index.mjs`, `tests/parser.test.mjs`, diese Statusdatei. Dieser Snapshot gilt unmittelbar vor dem folgenden Statusdatei-Commit; Parser- und Testdateien wurden bei der Aktualisierung nicht geändert.
- Neuester auf dem geprüften PR-Head gefundener CI-Lauf: [#46205001185](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46205001185), Workflow „Tests“, Run 154, abgeschlossen mit Erfolg. Job `test`: `npm ci --no-audit --no-fund` erfolgreich; `npm test` erfolgreich, 72 Tests bestanden, 0 fehlgeschlagen.
- Der Lauf #46205001185 enthält **keine** Schritte für Konfigurationsvalidierung, Feed-Verify oder einen Fünf-Markt-Lauf. Diese Prüfungen sind durch diesen CI-Lauf nicht belegt.
- PR-Beschreibung bestätigt: Die vollständige manuelle Fünf-Markt-Abnahme ist noch offen. PR #12 bleibt bis dahin Draft.

## Änderungen in PR #12

Der PR verlangt für `planningStatus=ready` eine Klassifikation `food` mit hoher Konfidenz und weist `nonfood` aus dem Lebensmittelfeed zurück. Die Tests prüfen unter anderem die Lidl-Karten Hirschbraten, Smoothie und Bio-Gurken sowie die gemeinsame Freigabe durch Erzeugung und Verify.

Belege: [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12), [Quellcode auf main/e164020…](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/src/index.mjs), [Tests auf geprüftem PR-Head](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/7d1a0aa7a0293238e89afa6aa3d3e6a7dfad95fd/tests/parser.test.mjs).

## Offene Punkte

1. **Fünf-Markt-Abnahme fehlt.** PR #12 nennt sie ausdrücklich als ausstehend. Benötigt werden vollständige, belegte Referenzvergleiche je Markt, bevor der Draft abgeschlossen wird. [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12)

2. **Konfigurationsvalidierung fehlt im jüngsten PR-CI-Lauf.** Lauf #46205001185 enthält laut Job-Schritten nur Installation und `npm test`; ein `validate`-Schritt ist nicht enthalten. Ein aktueller, auf GitHub belegter separater Validierungslauf wurde in diesem Prüfschritt nicht gefunden. [Run #46205001185](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46205001185)

3. **Feed-Verify fehlt im jüngsten PR-CI-Lauf.** Ein Verify-Erfolg für den aktuellen PR-Head ist nicht belegt. Das auf main veröffentlichte HANDOFF dokumentiert als älteren Stand einen fehlgeschlagenen Verify wegen des ausgefallenen Marktes Kaufland und den abgebrochenen Workflow [#45525048828](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/45525048828); es belegt keinen aktuellen Feedzustand. [HANDOFF.md auf main/e164020…](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/HANDOFF.md)

4. **Food-Sicherheitsfix ist noch nicht auf main.** PR #12 ist offen und Draft; main steht weiterhin auf Basis-SHA `e164020…`. Bis Integration und Abnahme ist die neue Freigabe nicht als main-Stand verfügbar. [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12)

5. **Offizielle Händlerquellen sind im Hauptpfad nicht belegt.** Die main-Konfiguration enthält KaufDA-Such-URLs; der Kollektor verwendet standardmäßig `tiles`. Ein erfolgreicher offizieller Händlerquellenlauf ist in den hier geprüften GitHub-Belegen nicht enthalten. [Konfiguration](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/kaufda-parser.config.json), [Kollektor](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/src/index.mjs)

6. **Fehlendes Prospekt wird als Fehler ausgelöst.** Der main-Code wirft bei fehlendem Suchergebnis oder unsichtbarem Prospekt-Tab einen Fehler. Ein eigener erfolgreicher Status „nicht verfügbar“ ist in diesem Codepfad nicht belegt. [src/index.mjs auf main/e164020…](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/src/index.mjs)

7. **Explizites Zieldatum im CLI ist nicht belegt.** Die auf main liegende CLI liest keine dokumentierte `--date`-Option aus; eine Auswahl der Angebotswoche für ein konkretes Europe/Berlin-Zieldatum ist daher im aktuellen CLI-Stand offen. [src/cli.mjs](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/src/cli.mjs), [src/cli-args.mjs](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/src/cli-args.mjs)

8. **Kaufland-Filialbindung ist nicht exakt.** Die main-Konfiguration führt nur die Stadt Würzburg als Filialort und verwendet eine KaufDA-Suche mit Zellingen als Zentrum. Die Branchhistorie dokumentiert Lengfeld, Industriestraße 3–5, als Ziel; eine verifizierte Abgrenzung zur Nürnberger Straße ist hier nicht belegt. [Konfiguration](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/kaufda-parser.config.json), [PR #6](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/6)

9. **Punktewert je Produkt ist im Schema nicht abgebildet.** Das Schema enthält Programm- und Aktivierungsfelder, aber keine Felder für erhaltene Payback-Punkte oder ihren berechneten Euro-Wert. [Schema](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/schemas/vorratskompass-offers-v1.schema.json)

10. **Einkaufsweite Punkteaktionen sind im Schema nicht abgebildet.** Im aktuellen Angebotsvertrag ist kein Feld für Warenkorb-Aktionen oder deren Multiplikator enthalten. Eine solche Berechnung ist durch den Feed-Vertrag nicht belegt. [Schema](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/schemas/vorratskompass-offers-v1.schema.json)

## Nicht durch den aktuellen GitHub-Stand bestätigt

- Frühere lokale Verify-Zahlen wie 271 Klassifikationsverstöße, 18 Nonfood-Karten und 448 abgelaufene Angebote sind nicht im jüngsten PR-CI-Lauf oder einem hier geprüften GitHub-Artefakt enthalten. Sie bleiben **unverifiziert** und dürfen nicht als aktueller Feedbefund gelten.
- Frühere Aussagen zum lokalen Checkout und dessen Testresultaten sind durch GitHub nicht verifizierbar. Sie bleiben **offen** und werden nicht als aktueller Repository- oder CI-Status übernommen.

## Verifizierungsgrenze

Der jüngste erfolgreiche CI-Lauf belegt nur `npm test` am PR-Head. Er belegt weder Feed-Verify noch aktuelle Angebotsdaten oder die vollständige Fünf-Markt-Abnahme. Es wurde in dieser Statusaktualisierung kein Angebotsfeed erzeugt oder veröffentlicht.
