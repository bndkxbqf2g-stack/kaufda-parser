# Work-Import-Status

GitHub-Prüfsnapshot vor diesem Statusupdate: 2026-11-29 (UTC)  
Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)

## Aktueller GitHub-Stand

- main: [e1640209d68023debd37823e1564784b2b641b62](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62), bestätigt als jüngster main-Commit. Der kombinierte Statuscheck lieferte keine Einzelchecks.
- [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12): offen, **Draft**, Head beim Snapshot [eb1c854cd8aa17df88120f2341ece58504d5e624](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/eb1c854cd8aa17df88120f2341ece58504d5e624). Testlauf [46209034378](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46209034378) erfolgreich. Enthält den Food-Sicherheitsfix; nicht in main.
- [PR #13](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/13): offen, **Draft**, Head [59aed24541f82511c7c8904d30cebb2a64f40bf6](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/59aed24541f82511c7c8904d30cebb2a64f40bf6). CI-Lauf [46206376011](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46206376011) erfolgreich.
- [PR #14](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/14): offen, **Draft**, gestapelt auf PR #12; Head [8ee8fbcf63631016c220df37c43cc377a696729e](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/8ee8fbcf63631016c220df37c43cc377a696729e). Testlauf [46210716501](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46210716501) erfolgreich. Enthält `--date YYYY-MM-DD` durch Auswahl, Erzeugung, Merge und Verify.
- [PR #15](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/15): offen, **Draft**, gestapelt auf PR #14; Head beim Statusdokument-Commit [ec55a8c09bd2c18cd32b4127b98bd1f55beef316](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/ec55a8c09bd2c18cd32b4127b98bd1f55beef316). Testlauf [46211843566](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46211843566): npm test-Schritt erfolgreich; GitHub-Job führte beim Snapshot noch Abschluss-/Cleanup-Schritte aus. Enthält nur die Erkennung des offiziellen ALDI-Prospekts nach ISO-Zielwoche und Viewer-Metadaten; keine Angebots-/PDF-Zuordnung im Parserlauf.

## Festgelegte Regeln

- Zielmärkte: ALDI SÜD Zellingen, Lidl Zellingen, EDEKA Zellingen, Netto Marken-Discount Thüngersheim und Kaufland Nürnberger Straße 12, 97076 Würzburg-Grombühl.
- Würzburg-Lengfeld/Industriestraße ist ausdrücklich das falsche Kaufland-Ziel und darf nicht als Ersatz verwendet werden.
- ready erfordert Lebensmittelklassifikation mit hoher Konfidenz; Erzeugung und Verify teilen dieselbe Regel.
- Offizielle Händlerquellen haben Vorrang; KaufDA ist ein gekennzeichneter Fallback.
- Kein Teil-, Fixture- oder ungeprüfter Feed wird veröffentlicht. Der historische Feed bleibt unverändert und darf nicht als aktuell gelten.
- Vollständigkeit verlangt Prospektseiten- und Angebotskartenabgleich je Markt.
- „Prospekt nicht verfügbar“ und technische Fehler sind getrennte Zustände.
- --date YYYY-MM-DD gilt durchgängig in Europe/Berlin; ohne Angabe bleibt das bisherige Standardverhalten.
- Produktspezifische Payback-Vorteile und einkaufsweite Punkteaktionen sind abgestimmter späterer Ausbau, kein Blocker der Grundfeed-Abnahme.

## Offene Konflikte und nächste Schritte

1. **Kaufland-Filialbeleg (Punkt 8):** Kaufland Nürnberger Straße ist in PR #13 konfiguriert und durch CI getestet; Live-Abgleich der Filiale, Angebotskarten und Feedzuordnung ist noch offen. Würzburg-Lengfeld/Industriestraße ist das falsche Ziel. Ohne sichtbare Nürnberger-Straße-Adresse oder eindeutige Filialkennung keine Kaufland-Angebote für das Ziel übernehmen.
2. **Lokale Änderungen ungeprüft/nicht übernommen:** Der Checkout `/workspace/kaufda-offer-evidence` steht auf `6d4671f1672b946b1f1f4f75d9c6dbb187464a79` mit staged, unstaged und untracked Änderungen. Der Commit entfernt die Packungs-Deduplizierung und zwei Regressionserwartungen. Die verbleibenden Dirty-Diffs in `src/index.mjs`/`tests/parser.test.mjs` lockern den PR-12-Food-Schutz (category-scoped `uncertain/ready`, Nonfood-/Verify-Guards entfernt). Diese Änderungen wurden nicht in PR #14 übernommen. `/workspace/kaufda-parser` bleibt ein zweiter dirty Checkout auf `f60678849ebc724edfaacd7442754329bc791f7a`; seine Diffs sind hier nicht erneut einzeln geprüft.
3. **Planungstag:** `--date YYYY-MM-DD` ist in Draft-PR #14 implementiert: kalendertagsgenau, Europe/Berlin, konsistent durch Auswahl, Angebotserzeugung, Merge und Verify; der Workflow fixiert das Datum einmal pro Lauf. Lokale Tests und CI #46210538727 sind erfolgreich. Noch nicht in main; keine Fünf-Markt-Live-Abnahme.
4. **Quellen- und Angebotsabdeckung:** Für keinen der fünf Märkte liegt ein vollständiger offizieller Quellenlauf samt Seiten-/Karteninventar und manueller Referenzprüfung vor. PR #15 ergänzt nur die ALDI-Ausgaben-Erkennung nach Zielwoche und Viewer-Metadaten. Produktkarten-/Preiseinlesung und Integration in den normalen Lauf fehlen. Danach weitere Märkte marktweise abdecken und Seiten/Karten, Lücken sowie Laufzeit belegen.
5. **ALDI-Prospekt nicht Ende-zu-Ende geprüft:** Die öffentliche [ALDI-SÜD-Prospektseite](https://www.aldi-sued.de/prospekte) wählt für 2026-11-30 die Ausgabe [kw49-26-op-mp](https://prospekt.aldi-sued.de/kw49-26-op-mp). Der Viewer meldet 34 Seiten, einen offiziellen PDF-Link sowie Angebotsdaten für 2026-11-30, 2026-12-03, 2026-12-04 und 2026-12-05. Der Quellenfinder ist in Draft-PR #15 getestet; die PDF-Seiten, Produkt-/Preiszuordnung und konkrete Filialgeltung sind offen. Bis zur Integration und manuellen Seitenprüfung keine ALDI-Live-Abnahme behaupten.
6. **Nichtverfügbarkeit und technische Fehler:** Im Remote-Stand ist die getrennte Statusbehandlung nicht nachgewiesen. Eigene Statuswerte und Regressionen ergänzen; jeder unvollständige Lauf muss Veröffentlichung verhindern und den letzten geprüften Feed samt Abrufdatum erhalten.
7. **Feed-/PWA-Abnahme:** Der historische Feed ist laut bisheriger Prüfung ungültig/abgelaufen und bleibt unverändert. Nach vollständigem Quellenlauf sind Tests, Konfigurationsvalidierung, Verify, all-check ohne Veröffentlichung und Vertragskompatibilität offen. Bis dahin keinen Feed veröffentlichen und keine Vollständigkeit behaupten.

## Lokaler Prüfstand

Die Datumsänderung auf PR #14 (Head `8ee8fbc…`) bestand lokal `npm test`, Konfigurationsvalidierung (5 Märkte), `git diff --check` und den ungültigen-Datum-CLI-Smokecheck; CI #46210716501 ist erfolgreich. ALDI-Quellenfinder auf PR #15 bestand lokal `npm test` (79 Tests), Konfigurationsvalidierung (5 Märkte), `git diff --check` und den öffentlichen Live-Metadaten-Smokecheck für Zieltag 2026-11-30. Im CI-Lauf #46211843566 war der npm-test-Schritt erfolgreich; der Jobabschluss lief beim Snapshot noch. Der separate dirty Checkout `/workspace/kaufda-offer-evidence` ist nicht integriert und seine Safety-Diffs bleiben offen. Der historische Feed scheiterte laut früherer Prüfung an Food-/Gültigkeitsfehlern und bleibt unverändert.

## Abnahme

Offen sind vollständige Referenzprüfung aller fünf Märkte, der Kaufland-Live-Abgleich, Live-Filialbelege, Seiten- und Kartenabdeckung sowie Feed-Verify und vollständiger all-check. PR #12, #13, #14 und #15 bleiben Draft; PR #15 baut auf PR #14 auf. Kein Feed wurde veröffentlicht. Payback-Ausbau bleibt außerhalb dieser Grundabnahme.
