# Work-Import-Status

GitHub-Prüfsnapshot unmittelbar vor diesem Statuscommit: 2026-11-29 (UTC)  
Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)

## Aktueller GitHub-Stand

- main: [e1640209d68023debd37823e1564784b2b641b62](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62), bestätigt als jüngster main-Commit. Der kombinierte Statuscheck lieferte keine Einzelchecks.
- [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12): offen, **Draft**, Head zum Prüfzeitpunkt [ca365eb4fc6e0081740e3c6ed0c5acbb46bac5a0](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/ca365eb4fc6e0081740e3c6ed0c5acbb46bac5a0). CI-Lauf [46207124377](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46207124377) war beim Abruf noch in Bearbeitung. Der vorherige Lauf [46206949099](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46206949099) auf dem vorherigen Code-Head bestand. PR #12 enthält den Food-Sicherheitsfix, ist noch nicht in main und bleibt Draft bis zur vollständigen Fünf-Markt-Abnahme.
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
2. **Lokale Änderungen ungeprüft:** /workspace/kaufda-offer-evidence steht lokal auf codex/offer-feed-integration, Commit 6d4671f1672b946b1f1f4f75d9c6dbb187464a79, mit staged/unstaged/untracked Änderungen. /workspace/kaufda-parser steht auf lokalem main, Commit f60678849ebc724edfaacd7442754329bc791f7a, ebenfalls dirty. Die lokalen Zustände wurden nicht frisch per Git-Fetch abgeglichen; keine lokalen Änderungen gelten als integriert. Diffs müssen einzeln gegen die aktuellen GitHub-Dateien geprüft werden.
3. **Planungstag:** Auf den geprüften Remote-Heads ist --date nicht belegt. Nächster Schritt: Datumseingabe und Europe/Berlin-Auswertung durch Auswahl, Extraktion, Merge und Verify führen; ohne Option das bisherige Standardverhalten erhalten.
4. **Quellen- und Angebotsabdeckung:** Für keinen der fünf Märkte liegt ein vollständiger offizieller Quellenlauf samt Seiten-/Karteninventar und manueller Referenzprüfung vor. Der lokale ALDI-Adapterprototyp ist uncommittiert und unvalidiert. ALDI Ende-zu-Ende mit offizieller Ausgabe prüfen, dann die weiteren Märkte marktweise abdecken und Seiten/Karten, Lücken sowie Laufzeit belegen.
5. **Nichtverfügbarkeit und technische Fehler:** Im Remote-Stand ist die getrennte Statusbehandlung nicht nachgewiesen. Eigene Statuswerte und Regressionen ergänzen; jeder unvollständige Lauf muss Veröffentlichung verhindern und den letzten geprüften Feed samt Abrufdatum erhalten.
6. **Feed-/PWA-Abnahme:** Der historische Feed ist laut bisheriger Prüfung ungültig/abgelaufen und bleibt unverändert. Nach vollständigem Quellenlauf sind Tests, Konfigurationsvalidierung, Verify, all-check ohne Veröffentlichung und Vertragskompatibilität offen. Bis dahin keinen Feed veröffentlichen und keine Vollständigkeit behaupten.

## Lokaler Prüfstand (nicht GitHub-CI)

Auf dem dirty Checkout /workspace/kaufda-offer-evidence, Commit 6d4671f…, wurde zuvor validate für fünf Märkte bestanden; npm test ergab 78 bestanden und zwei Lidl-bezogene needs-review-Abweichungen. Der historische Feed scheiterte an Food-/Gültigkeitsprüfungen. Diese Ergebnisse beziehen sich nur auf diesen damaligen lokalen Stand.

## Abnahme

Offen sind vollständige Referenzprüfung aller fünf Märkte, Live-Filialbelege, Seiten- und Kartenabdeckung, Prüfung übersehener Angebote sowie npm test, Konfigurationsprüfung, Feed-Verify und all-check ohne Veröffentlichung. PR #12 bleibt Draft bis zum Beleg der Fünf-Markt-Abnahme. Payback-Ausbau bleibt außerhalb dieser Grundabnahme.
