# Work-Import-Status

GitHub-Prüfsnapshot vor diesem Statusupdate: 2026-11-29 (UTC)  
Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)

## Aktueller GitHub-Stand

- main: [e1640209d68023debd37823e1564784b2b641b62](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62), bestätigt als jüngster main-Commit. Der kombinierte Statuscheck lieferte keine Einzelchecks.
- [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12): offen, **Draft**, Head beim Snapshot [eb1c854cd8aa17df88120f2341ece58504d5e624](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/eb1c854cd8aa17df88120f2341ece58504d5e624). Testlauf [46209034378](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46209034378) erfolgreich. Enthält den Food-Sicherheitsfix; nicht in main.
- [PR #13](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/13): offen, **Draft**, Head [59aed24541f82511c7c8904d30cebb2a64f40bf6](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/59aed24541f82511c7c8904d30cebb2a64f40bf6). CI-Lauf [46206376011](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46206376011) erfolgreich.
- [PR #14](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/14): offen, **Draft**, gestapelt auf PR #12; Head beim Snapshot [758988b3a026233781011c986e81fd279471372f](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/758988b3a026233781011c986e81fd279471372f). Testlauf [46210538727](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46210538727) erfolgreich. Enthält `--date YYYY-MM-DD` durch Auswahl, Erzeugung, Merge und Verify.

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
4. **Quellen- und Angebotsabdeckung:** Für keinen der fünf Märkte liegt ein vollständiger offizieller Quellenlauf samt Seiten-/Karteninventar und manueller Referenzprüfung vor. Der lokale ALDI-Adapterprototyp ist uncommittiert und unvalidiert. ALDI Ende-zu-Ende mit offizieller Ausgabe prüfen, dann die weiteren Märkte marktweise abdecken und Seiten/Karten, Lücken sowie Laufzeit belegen.
5. **ALDI-Prospekt nicht Ende-zu-Ende geprüft:** Die offizielle [ALDI-SÜD-Prospektseite](https://www.aldi-sued.de/prospekte) verlinkt die nächste Ausgabe [kw49-26-op](https://prospekt.aldi-sued.de/kw49-26-op); die öffentliche Viewer-Konfiguration meldet 34 Seiten. Produktkarten, Preise, Gültigkeit und Angebotszuordnung sind noch nicht ausgelesen. Der lokale Chromium-Lauf scheitert an ERR_CERT_AUTHORITY_INVALID; die öffentliche HTML-Seite ist per Node-Fetch lesbar. Nächster Schritt: Viewer mit korrekt vertrauter TLS-Kette sichtbar laden und Seiten-/Produktbelege erfassen. Bis dahin keine ALDI-Live-Abnahme behaupten.
6. **Nichtverfügbarkeit und technische Fehler:** Im Remote-Stand ist die getrennte Statusbehandlung nicht nachgewiesen. Eigene Statuswerte und Regressionen ergänzen; jeder unvollständige Lauf muss Veröffentlichung verhindern und den letzten geprüften Feed samt Abrufdatum erhalten.
7. **Feed-/PWA-Abnahme:** Der historische Feed ist laut bisheriger Prüfung ungültig/abgelaufen und bleibt unverändert. Nach vollständigem Quellenlauf sind Tests, Konfigurationsvalidierung, Verify, all-check ohne Veröffentlichung und Vertragskompatibilität offen. Bis dahin keinen Feed veröffentlichen und keine Vollständigkeit behaupten.

## Lokaler Prüfstand

Die Datumsänderung auf Branch `codex/explicit-planning-date` (Code-Commit `758988b…`) bestand lokal `npm test`, Konfigurationsvalidierung (5 Märkte), `git diff --check` und den ungültigen-Datum-CLI-Smokecheck; CI #46210538727 ist erfolgreich. Der separate dirty Checkout `/workspace/kaufda-offer-evidence` ist nicht integriert und seine Safety-Diffs bleiben offen. Der historische Feed scheiterte laut früherer Prüfung an Food-/Gültigkeitsfehlern und bleibt unverändert.

## Abnahme

Offen sind vollständige Referenzprüfung aller fünf Märkte, der Kaufland-Live-Abgleich, Live-Filialbelege, Seiten- und Kartenabdeckung, Prüfung übersehener Angebote sowie npm test, Konfigurationsprüfung und Feed-Verify. Ein vollständiger all-check ist nicht belegt. PR #12 und PR #13 bleiben Draft bis zu den jeweiligen Abnahmen; PR #14 bleibt Draft und baut auf PR #12 auf. Payback-Ausbau bleibt außerhalb dieser Grundabnahme.
