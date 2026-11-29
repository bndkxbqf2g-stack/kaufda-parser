# Work-Import-Status

GitHub-Prüfsnapshot vor diesem Statusupdate: 2026-11-29 (UTC)  
Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)

## Aktueller GitHub-Stand

- main: [e1640209d68023debd37823e1564784b2b641b62](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62), bestätigt als jüngster main-Commit. Der kombinierte Statuscheck lieferte keine Einzelchecks.
- [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12): offen, **Draft**, Head zum Prüfzeitpunkt [c3e632ecdc24b84f7d8ac7f3e55aae14f289f409](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/c3e632ecdc24b84f7d8ac7f3e55aae14f289f409). CI-Lauf [46208322650](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46208322650) erfolgreich (npm ci, npm test). PR #12 enthält den Food-Sicherheitsfix, ist noch nicht in main und bleibt Draft bis zur vollständigen Fünf-Markt-Abnahme.
- [PR #13](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/13): offen, **Draft**, Head [59aed24541f82511c7c8904d30cebb2a64f40bf6](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/59aed24541f82511c7c8904d30cebb2a64f40bf6). CI-Lauf [46206376011](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46206376011) erfolgreich.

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
2. **Lokale Änderungen ungeprüft:** /workspace/kaufda-offer-evidence steht lokal auf codex/offer-feed-integration, Commit 6d4671f1672b946b1f1f4f75d9c6dbb187464a79, mit staged/unstaged/untracked Änderungen. Die lokale Konfiguration ist inzwischen auf Kaufland Nürnberger Straße 12 korrigiert und der Standortmatcher getestet, aber beides ist uncommittet und nicht im GitHub-PR. /workspace/kaufda-parser steht auf lokalem main, Commit f60678849ebc724edfaacd7442754329bc791f7a, ebenfalls dirty. Die lokalen Zustände wurden nicht frisch per Git-Fetch abgeglichen; keine lokalen Änderungen gelten als integriert. Diffs müssen einzeln gegen die aktuellen GitHub-Dateien geprüft werden.
3. **Planungstag:** Auf den geprüften Remote-Heads ist --date nicht belegt. Nächster Schritt: Datumseingabe und Europe/Berlin-Auswertung durch Auswahl, Extraktion, Merge und Verify führen; ohne Option das bisherige Standardverhalten erhalten.
4. **Quellen- und Angebotsabdeckung:** Für keinen der fünf Märkte liegt ein vollständiger offizieller Quellenlauf samt Seiten-/Karteninventar und manueller Referenzprüfung vor. Der lokale ALDI-Adapterprototyp ist uncommittiert und unvalidiert. ALDI Ende-zu-Ende mit offizieller Ausgabe prüfen, dann die weiteren Märkte marktweise abdecken und Seiten/Karten, Lücken sowie Laufzeit belegen.
5. **ALDI-Prospekt nicht Ende-zu-Ende geprüft:** Die offizielle [ALDI-SÜD-Prospektseite](https://www.aldi-sued.de/prospekte) verlinkt die nächste Ausgabe [kw49-26-op](https://prospekt.aldi-sued.de/kw49-26-op); die öffentliche Viewer-Konfiguration meldet 34 Seiten. Produktkarten, Preise, Gültigkeit und Angebotszuordnung sind noch nicht ausgelesen. Der lokale Chromium-Lauf scheitert an ERR_CERT_AUTHORITY_INVALID; die öffentliche HTML-Seite ist per Node-Fetch lesbar. Nächster Schritt: Viewer mit korrekt vertrauter TLS-Kette sichtbar laden und Seiten-/Produktbelege erfassen. Bis dahin keine ALDI-Live-Abnahme behaupten.
6. **Nichtverfügbarkeit und technische Fehler:** Im Remote-Stand ist die getrennte Statusbehandlung nicht nachgewiesen. Eigene Statuswerte und Regressionen ergänzen; jeder unvollständige Lauf muss Veröffentlichung verhindern und den letzten geprüften Feed samt Abrufdatum erhalten.
7. **Feed-/PWA-Abnahme:** Der historische Feed ist laut bisheriger Prüfung ungültig/abgelaufen und bleibt unverändert. Nach vollständigem Quellenlauf sind Tests, Konfigurationsvalidierung, Verify, all-check ohne Veröffentlichung und Vertragskompatibilität offen. Bis dahin keinen Feed veröffentlichen und keine Vollständigkeit behaupten.

## Lokaler Prüfstand (nicht GitHub-CI)

Auf dem dirty Checkout /workspace/kaufda-offer-evidence, Basiscommit 6d4671f…, bestanden nach den lokalen Änderungen npm test (3 Testdateien), die Konfigurationsvalidierung (5 Märkte) und git diff --check. Diese lokalen Änderungen sind nicht durch GitHub-CI bestätigt. Der historische Feed scheiterte laut früherer Prüfung an Food-/Gültigkeitsfehlern und bleibt unverändert.

## Abnahme

Offen sind vollständige Referenzprüfung aller fünf Märkte, der Kaufland-Live-Abgleich, Live-Filialbelege, Seiten- und Kartenabdeckung, Prüfung übersehener Angebote sowie npm test, Konfigurationsprüfung und Feed-Verify. Ein vollständiger all-check ist nicht belegt. PR #12 und PR #13 bleiben Draft bis zu den jeweiligen Abnahmen. Payback-Ausbau bleibt außerhalb dieser Grundabnahme.
