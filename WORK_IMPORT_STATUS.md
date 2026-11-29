# Work-Import-Status

Stand: 2026-11-29 (UTC)  
Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)

## Verifizierter GitHub-Stand

- [main](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62): e1640209d68023debd37823e1564784b2b641b62.
- [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12): offen, **Draft**, Head [554533ecde039a218231c4946741a91f7559154f](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/554533ecde039a218231c4946741a91f7559154f). CI-Lauf [46206565265](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46206565265) erfolgreich (npm ci, npm test). Food-Sicherheitsfix damit CI-geprüft, aber noch nicht in main; Fünf-Markt-Abnahme fehlt.
- [PR #13](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/13): offen, **Draft**, Head [59aed24541f82511c7c8904d30cebb2a64f40bf6](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/59aed24541f82511c7c8904d30cebb2a64f40bf6). CI-Lauf [46206376011](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46206376011) erfolgreich. Er bindet Kaufland an Nürnberger Straße 12 und lehnt abweichende/fehlende Adressen im Matcher ab; Live-Ausgabe und Prospektbelege sind dadurch nicht nachgewiesen.
- Dieses Statusdokument liegt auf codex/offer-feed-integration; main enthält es nicht.

## Festgelegte Regeln

- Zielmärkte: ALDI SÜD Zellingen, Lidl Zellingen, EDEKA Zellingen, Netto Marken-Discount Thüngersheim sowie Kaufland **Nürnberger Straße 12, 97076 Würzburg-Grombühl**. Lengfeld ist ausgeschlossen.
- ready erfordert Lebensmittelklassifikation mit hoher Konfidenz; Erzeugung und Verify teilen dieselbe Regel.
- Offizielle Händlerquellen haben Vorrang; KaufDA ist ein gekennzeichneter Fallback.
- Keine Veröffentlichung eines Teil-, Fixture- oder ungeprüften Feeds. Der historische Feed bleibt unverändert und darf nicht als aktuell gelten.
- Vollständigkeit verlangt Prospektseiten- und Angebotskartenabgleich je Markt.
- „Prospekt nicht verfügbar“ und technische Fehler sind getrennte Zustände.
- --date YYYY-MM-DD gilt durchgängig in Europe/Berlin; ohne Angabe bleibt das bisherige Standardverhalten.
- Produktspezifische Payback-Vorteile und einkaufsweite Punkteaktionen sind abgestimmter späterer Ausbau, kein Blocker der Grundfeed-Abnahme.

## Offene Konflikte und nächste Schritte

1. **Kaufland-Ziel noch nicht im Grundstand integriert.** PR #13 ist separat und Draft; PR #12 sowie main sind damit noch nicht durchgehend an die Zieladresse gebunden. Nächster Schritt: Standortänderung kontrolliert integrieren und in einem Live-/Quellbeleg Nürnberger Straße 12 bestätigen. Ohne sichtbare Adresse oder eindeutige Filialkennung keine Kaufland-Angebote übernehmen.
2. **Lokale Änderungen ungeprüft.** Der Checkout /workspace/kaufda-offer-evidence steht auf codex/offer-feed-integration, Commit 6d4671f1672b946b1f1f4f75d9c6dbb187464a79, mit staged/unstaged/untracked Änderungen. /workspace/kaufda-parser steht auf lokalem main, Commit f60678849ebc724edfaacd7442754329bc791f7a, ebenfalls dirty. Beide Checkouts konnten nicht frisch per Git-Fetch abgeglichen werden; keine ihrer lokalen Änderungen gilt als integriert. Nächster Schritt: Diffs gegen aktuelle GitHub-Dateien einzeln zuordnen, erhalten und gezielt übernehmen.
3. **Planungstag fehlt im geprüften Remote-Stand.** Auf den geprüften PR-Heads ist --date nicht belegt. Nächster Schritt: Datumseingabe samt Kalendertagsvalidierung und Europe/Berlin-Auswertung durch Auswahl, Extraktion, Merge und Verify führen; Standard ohne Option erhalten.
4. **Quellen- und Angebotsabdeckung nicht belegt.** Für keinen der fünf Märkte liegt hier ein vollständiger offizieller Quellenlauf samt Seiten-/Karteninventar und manueller Referenzprüfung vor. Ein lokaler ALDI-Adapterprototyp ist uncommittiert und unvalidiert. Nächster Schritt: ALDI Ende-zu-Ende mit offizieller Ausgabe prüfen, dann Verfahren marktweise erweitern und für jeden Markt erwartete/gelesene Seiten, Karten, Lücken und Laufzeit belegen.
5. **Nichtverfügbarkeit und technische Fehler nicht nachgewiesen getrennt.** Nächster Schritt: eigene Statuswerte und Regressionen ergänzen; jeder unvollständige Lauf muss Veröffentlichung verhindern und den letzten geprüften Feed mit Abrufdatum erhalten.
6. **Feed-/PWA-Abnahme offen.** Historischer Feed ist laut bisheriger Prüfung ungültig/abgelaufen und bleibt unverändert. Nächster Schritt: nach vollständigem Quellenlauf Tests, Konfigurationsvalidierung, Verify, all-check ohne Veröffentlichung sowie Vertragskompatibilität prüfen. Bis dahin kein neuer Feed und keine Vollständigkeitsbehauptung.

## Lokaler Prüfstand (nicht GitHub-CI)

Auf dirty /workspace/kaufda-offer-evidence Commit 6d4671f… wurde zuvor validate für fünf Märkte bestanden; npm test ergab 78 bestanden und 2 Lidl-bezogene needs-review-Abweichungen. Der historische Feed scheiterte an Food-/Gültigkeitsprüfungen. Diese Befunde gelten nur für den damaligen lokalen Stand und ersetzen keine aktuelle Remote- oder Markt-Abnahme.

## Abnahme

Offen: vollständige Referenzprüfung aller fünf Märkte, passende Live-Filialbelege, Seiten- und Kartenabdeckung, Prüfung übersehener Angebote sowie erfolgreicher npm test, Konfigurationsprüfung, Feed-Verify und all-check ohne Veröffentlichung. PR #12 bleibt Draft, bis die Fünf-Markt-Abnahme belegt ist. Payback-Ausbau bleibt außerhalb dieser Grundabnahme.
