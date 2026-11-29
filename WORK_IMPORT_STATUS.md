# Work-Import-Status

Stand: 2026-11-29 (UTC)  
Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)

## Verifizierter GitHub-Stand

- `main`: [e1640209d68023debd37823e1564784b2b641b62](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62).
- [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12): offen, **Draft**, nicht gemergt. Branch `codex/offer-feed-integration`; PR-Head vor diesem Dokumentationsupdate: [abd4fbe2a73824cc529a0ecc053eef15ac3a51cd](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/abd4fbe2a73824cc529a0ecc053eef15ac3a51cd). Die beiden letzten Commits `f1e7413…` und `abd4fbe…` änderten nur diese Statusdatei; Parser-/Testcode wurde nicht geändert. PR-Basis ist `main` bei `e164020…`.
- CI-Lauf [46205238349](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46205238349) auf dem vorherigen Head: Workflow „Tests“ erfolgreich. Die Job-Schritte belegen `npm ci --no-audit --no-fund` und `npm test`; sie belegen weder Konfigurationsvalidierung noch Feed-Verify oder Markt-Vollständigkeit. Lauf [46205980096](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46205980096) auf Head `abd4fbe…` ist inzwischen ebenfalls erfolgreich; Job-Schritte bestätigen `npm ci` und `npm test`.
- Die vollständige Fünf-Markt-Abnahme fehlt laut PR-Beschreibung weiterhin. PR #12 bleibt Draft, bis sie separat belegt ist.
- `WORK_IMPORT_STATUS.md` war auf `main` bei `e164020…` nicht vorhanden. Dieses Register liegt auf dem PR-Branch.

## Verbindliche Entscheidungen für den nächsten Arbeitsstand

- Zielmärkte: ALDI SÜD Zellingen, Lidl Zellingen, EDEKA Zellingen, Netto Marken-Discount Thüngersheim und **Kaufland Nürnberger Straße 12, 97076 Würzburg-Grombühl**.
- Für Kaufland ist ausschließlich die Nürnberger Straße zulässig. Lengfeld/Industriestraße ist eine andere Filiale und darf nicht als Ersatz oder Ziel verwendet werden. Adresse oder eindeutige Filialkennung müssen sichtbar belegt sein; sonst `unknown`/`mismatch`, keine übernommenen Angebote.
- `planningStatus=ready` verlangt `classification=food` und hohe Konfidenz. Kategoriezugehörigkeit allein reicht nicht; unklare Karten bleiben prüfpflichtig. Erzeugung und Verify müssen dieselbe Regel nutzen.
- Kein Teilfeed, Fixturefeed oder ungeprüfter Feed darf veröffentlicht werden. Bei fehlender Ausgabe bleibt der letzte geprüfte Feed erhalten; Abrufdatum und Unvollständigkeit müssen sichtbar sein.
- Prospektabdeckung und Angebotsabdeckung sind getrennte Kennzahlen. Eine vollständige Erfassung ist erst nach Prüfung aller relevanten Seiten und Karten belegbar.
- Produktspezifische Payback-Punkte und einkaufsweite Punkteaktionen sind getrennte, bedingte Vorteile. Punkte werden nicht stillschweigend in Euro umgerechnet und nie vom Angebotspreis abgezogen.

## Konfliktregister: Remote, PR und lokale Checkouts

1. **Kaufland-Filiale – Entscheidung ersetzt ältere Annahmen.** `main` enthält nur `city: Würzburg` und eine Suche um Zellingen; damit ist keine Filiale fest gebunden. Der PR-Head hat dieselbe ungenaue Kaufland-Konfiguration. Ein lokaler, uncommitteter Konfigurationsstand benennt ausdrücklich Würzburg-Lengfeld, Industriestraße 3–5. Beides widerspricht der jetzt verbindlichen Nürnberger Straße. Bis zur gezielten Konfigurations-, Suchtreffer-, Karten- und Feed-Prüfung ist Kaufland für das Ziel **nicht abgenommen**. [main-Konfiguration](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/e1640209d68023debd37823e1564784b2b641b62/kaufda-parser.config.json), [PR-Branch-Konfiguration](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/abd4fbe2a73824cc529a0ecc053eef15ac3a51cd/kaufda-parser.config.json)

2. **Food-Sicherheitsfix.** PR #12 verlangt für planungsbereite Angebote Food-Klassifikation mit hoher Konfidenz und fügt Regressionen hinzu. Der aktuelle PR-CI-Lauf ist erfolgreich, aber der Fix ist nicht auf `main`, nicht gemergt und noch nicht durch die Fünf-Markt-Abnahme freigegeben. Keine Testklassifikation ohne sichtbaren Produktbeleg ändern.

3. **Lokaler Integrationscheckout weicht von GitHub ab.** `/workspace/kaufda-offer-evidence` steht lokal auf `codex/offer-feed-integration`, Commit `6d4671f1672b946b1f1f4f75d9c6dbb187464a79`, mit gestagten, unstaged und untracked Änderungen. Das ist nicht der GitHub-Head `deafb45…`. Lokale Änderungen umfassen unter anderem CLI/Workflow/Parser/Tests sowie neue `src/aldi-official.mjs`-, `src/market-selection.mjs`- und Testdateien. Der Shell-Fetch zu GitHub war nicht erreichbar; deshalb ist die lokale Branchhistorie nicht frisch abgeglichen. Nichts davon gilt als remote integriert.

4. **Zweiter lokaler Checkout.** `/workspace/kaufda-parser` steht auf `main`, Commit `f60678849ebc724edfaacd7442754329bc791f7a`, mit Änderungen an Workflow, HANDOFF, README, Konfiguration, Schema, CLI, OCR, Parser und Tests sowie neuer `src/cli-args.mjs`. Die lokale Remote-Tracking-Angabe „34 Commits hinter origin/main“ beruht auf möglicherweise veralteten Referenzen und ist **nicht als aktueller GitHub-Abstand bestätigt**. Lokale Änderungen bleiben erhalten und ungeprüft.

5. **Lokale Prüfungen (nur dirty checkout `/workspace/kaufda-offer-evidence`, Commit `6d4671f…`).** `node src/cli.mjs validate --config kaufda-parser.config.json` meldete fünf Märkte gültig. `npm test`: 78 bestanden, 2 fehlgeschlagen: Lidl-Alternativgrößen-Test und Gesamtprüfung-Test erwarten `ready`, erhalten aber `needs-review`. Das ist kein GitHub-CI-Ergebnis. `verify generated/offers.json --date 2026-11-30` schlägt für den historischen Feed mit Food-/Gültigkeitsfehlern fehl; der Feed wurde nicht verändert. Exakte lokale Fehlerzahlen aus älteren Läufen sind nicht als aktueller GitHub-Befund bestätigt.

6. **Zieldatum.** Der PR-Head hat keine nachgewiesene `--date`-Eingabe. Eine lokale, uncommittete Implementierung ist vorhanden, aber noch nicht als Remote-Änderung geprüft. Die Angebotswoche muss überall dasselbe explizite Datum in `Europe/Berlin` verwenden.

7. **Händlerquellen und Erfassung.** Für den PR-Head ist keine erfolgreiche offizielle Händlerquellenintegration belegt; die Konfiguration verweist auf KaufDA. Ein lokaler ALDI-Adapterprototyp ist uncommittiert und sein kompletter Weg von Quellenwahl bis Feed nicht bestätigt. Lidl, EDEKA, Netto und Kaufland sind ebenfalls noch nicht nachgewiesen auf offiziellen Quellen verarbeitet. KaufDA-Fallback muss als solcher gekennzeichnet bleiben.

8. **Nichtverfügbarkeit und technische Fehler.** Der PR-Head unterscheidet laut geprüftem Quellstand nicht nachweislich einen fachlichen Status „Prospekt im Zielzeitraum nicht verfügbar“ von Abruf-/Navigations-/Parserfehlern. Regressionen und Entscheidung, dass ein unvollständiger Gesamtlauf nicht veröffentlicht wird, bleiben offen.

9. **Kartenbelege und Vollständigkeit.** Es gibt keinen im aktuellen PR-CI belegten Seiten-/Kartenabgleich für die fünf Zielmärkte. Erforderlich sind erwartete/gelesene Seiten, erkannte/verworfene/review-Karten, übersehene Angebote, Fehlergründe, Quelle und Laufzeit sowie manuelle Referenzseiten je Markt.

10. **Payback-Vertrag – abgestimmter späterer Ausbau.** Produktspezifische Payback-Punkte mit Berechnungsbasis/Beleg und einkaufsweite Korbaktionen sind gewünscht. Das v1-Schema deckt diese Details nicht belegt ab. Der Ausbau ist für die Grundfeed-Abnahme nicht erforderlich und blockiert sie nicht. Bei späterer Umsetzung: Schema, Verify und PWA-Kompatibilität gemeinsam prüfen; keine unbelegte Euro-Umrechnung, Punkte nicht vom Angebotspreis abziehen.

## Neue getrennte Umsetzung: Kaufland-Zielbindung

- [PR #13](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/13) ist offen und **Draft**, Basis `main` bei `e164020…`, Branch `codex/kaufland-nuernberger-binding`, Head [`59aed24541f82511c7c8904d30cebb2a64f40bf6`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/59aed24541f82511c7c8904d30cebb2a64f40bf6). Geändert wurden Konfiguration, Standortvergleich und Regressionstests.
- CI-Lauf [46206376011](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46206376011) auf diesem Head ist erfolgreich; `npm ci` und `npm test` bestanden.
- Der PR bindet die Konfiguration an Nürnberger Straße 12 und lehnt Lengfeld sowie falsche/fehlende Hausnummern im Adressvergleich ab. Das beweist noch nicht, dass KaufDA im Live-Lauf die richtige Filiale anzeigt oder Angebote liefert. PR #13 bleibt Draft bis zu dieser Live-Prüfung und dem Feed-Abgleich.

## Offene Abnahme

- Vollständiger Referenzabgleich für alle fünf Märkte, inklusive App-/Kartenpreisen, Varianten/Packungen, Mehrfachkäufen und benachbarten Preisschildern.
- Prüfen und korrigieren der Kaufland-Zieladresse in Konfiguration und Laufzeitbelegen; andere Würzburger Filialen strikt ablehnen.
- Ausführen der vorgesehenen Tests, Konfigurationsvalidierung, Feed-Verify und `all-check` ohne Veröffentlichung auf einem aktuellen, sauberen Integrationsstand.
- Belegen offizieller Quellen, Prospektgültigkeit, Seitenabdeckung, Kartenzuordnung und Laufzeiten pro Filiale; fehlende Live-Quellen ausdrücklich offen lassen.
- Verifizieren, dass kein Nonfood/uncertain als `ready` freigegeben wird und Verify dieselbe Freigaberegel wie der Erzeuger verwendet.
- Feed nicht veröffentlichen, solange Quellen- oder Vollständigkeitsprüfungen fehlen. Payback-Punktefelder und Korbaktionen sind ein abgestimmter späterer Ausbau, kein Blocker dieser Grundabnahme.

## Quellenbelege

- [main, Commit e164020…](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62)
- [PR #12, Draft](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12)
- [CI-Lauf 46205980096](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46205980096)
- [PR-Head-Konfiguration](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/deafb45c56bb69cdf4b235c23b50feb04f4573af/kaufda-parser.config.json)
