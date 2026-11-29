# Parser-Integration – Work-Übergabe

GitHub-Prüfstand: **2026-11-29 07:45 UTC**
Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)
Statusbranch: `codex/offer-feed-status`

## GitHub-Stand

`main` steht auf [`e1640209d68023debd37823e1564784b2b641b62`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62). Die PRs #12–#23 sind offen und Draft; die zuletzt abgefragten PR-CI-Läufe sind erfolgreich.

| PR | Head-SHA | erfolgreicher PR-Lauf |
|---|---|---|
| [#12 Food-Sicherheitsfix](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12) | `fa01e6aab1f9bbc26a523760fdede0603a3afe54` | [46217811367](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46217811367) |
| [#13 Kaufland-Zieladresse](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/13) | `59aed24541f82511c7c8904d30cebb2a64f40bf6` | [46206376011](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46206376011) |
| [#14 Planungstag](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/14) | `5213b542d2e12fb842f95257f4c13a52e6befda4` | [46225885620](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46225885620) |
| [#15 ALDI-Prospektwahl](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/15) | `4834e6e7d3dd3efb32bcc82dfe17cffb5360e68f` | [46212014801](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46212014801) |
| [#16 ALDI-Prospektpilot](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/16) | `89e6a26cc5b249fb1e8cd8029d1e07cf11293d15` | [46215899063](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46215899063) |
| [#17 EDEKA-Angebotsquelle](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/17) | `611f0253d2c519db4227ae2f7925fcddca836794` | [46226707959](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46226707959) |
| [#18 Kaufland-Standortguard](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/18) | `2f6afb8322cba99d959f757cd8deb7ba47efb5e9` | [46219401022](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46219401022) |
| [#19 Kaufland-Metadatenindex](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/19) | `6b0e030efa8f476689da6406f9ad3b57a8eeb226` | [46222241985](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46222241985) |
| [#20 Teilfeed-Sperre](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/20) | `8a1ffe0c7ad939996709ddfd448d22bc9baea91b` | [46222634535](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46222634535) |
| [#21 Lebensmittel-Pluralformen](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/21) | `4f54c141b8c0e2da06d03c1a00a7303f746ceacd` | [46223916444](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46223916444) |
| [#22 Lidl-Prospektpilot](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/22) | `19493e3d96e406a51eee38758020343d3dd8d6a1` | [46237059922](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46237059922) |
| [#23 gemeinsame Integration](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23) | `d1d1d7c2fbc37e2a67106a92a8dcfc25933feff1` | [46239404766](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46239404766) |

## Integrationsstand und Änderungen

Ein isolierter Branch `codex/offer-feed-unified` wurde aus `main` aufgebaut. Er enthält die Änderungen aus PR #12–#22 in Abhängigkeitsreihenfolge, mit gezielter Zusammenführung überlappender Kaufland-Konfigurationen und ohne doppelte Übernahme. Der Integrationsbranch ist auf GitHub veröffentlicht und steht als [Draft-PR #23](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23) auf Head [`d1d1d7c2fbc37e2a67106a92a8dcfc25933feff1`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/d1d1d7c2fbc37e2a67106a92a8dcfc25933feff1); PR-CI-Lauf [46239404766](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46239404766) ist erfolgreich. GitHub meldet den PR als mergebar, aber die fachliche Abnahme fehlt. Die älteren Arbeitsstände in `/workspace/kaufda-parser` und `/workspace/kaufda-lidl-official-prospect` wurden nicht überschrieben; deren lokale Änderungen sind noch nicht in diesen Integrationsbranch übernommen.

- `src/prospect-pdf.mjs` vereinheitlicht PDF-Textextraktion samt Seitenmaßen und Textkoordinaten; ALDI und Lidl nutzen sie.
- Unveränderte offizielle ALDI-/Lidl-PDFs können per SHA-256 verifiziertem URL-Cache wiederverwendet werden. Der Workflow cached pro Markt; Cachetreffer, PDF-Hash und Abruf-/Extraktionszeiten werden ausgegeben. Eine Live-Zeitersparnis wurde noch nicht gemessen.
- `src/lidl-official.mjs` erkennt regelmäßige Kartenraster dynamisch aus Preisanker-Geometrie, unabhängig von der Seitennummer. Unbekannte und unregelmäßige Seiten bleiben unvollständig und ihre Preisanker ungeordnet. Ein unabhängiges synthetisches 2×2-Layout und die Golden-Seiten 17–19 sind Regressionstests.
- Lidl-Seite 20 und 22 werden von der neuen allgemeinen Erkennung derzeit bewusst als unbekannt ausgewiesen; ihre älteren manuell geprüften Extraktoren bleiben nur als Tests erhalten. Für diese Layouts ist noch eine allgemeine Erkennung nötig. Rasterseiten mit Bildtext erhalten noch keine gezielte PDF-OCR.
- Kaufland nutzt derzeit den offiziellen Metadatenindex ohne PDF-Text-/Kartenextraktion. Die Grombühl-Prospektkennung 5103 ist konfiguriert; Detail-Produktlinks mit abweichender Kennung sowie der sichtbare Filialbeleg bleiben ungeklärt.
- Der bestehende manuelle `all-check`-Scope wählt alle fünf Märkte und setzt `publish=false`; nur `all` bzw. Schedule darf veröffentlichen. Metriken je Markt sind in GitHub-Step-Summaries vorgesehen. Ein neuer Live-`all-check` wurde nicht gestartet; die verfügbare Actions-Schnittstelle bot keinen Dispatch-Aufruf und das lokale `gh`-Token war ungültig.

## Regeln, die erhalten bleiben

- Märkte: ALDI SÜD Zellingen, Lidl Zellingen, EDEKA Zellingen, Netto Thüngersheim und Kaufland Nürnberger Straße 12, 97076 Würzburg-Grombühl.
- Würzburg-Lengfeld/Industriestraße ist das falsche Kaufland-Ziel. Andere oder nicht eindeutig bestätigte Filialen dürfen nicht übernommen werden.
- `planningStatus=ready` erfordert `classification=food` mit hoher Konfidenz; Erzeugung und Verify nutzen dieselbe Freigabe.
- Offizielle Händlerquellen haben Vorrang, KaufDA bleibt gekennzeichneter Fallback.
- `--date YYYY-MM-DD` gilt durch Auswahl, Extraktion, Merge und Verify in `Europe/Berlin`.
- Unvollständige Feeds werden nicht veröffentlicht. Der historische Feed bleibt unverändert und darf nicht als aktuell gelten.
- Produktspezifische Payback-Punkte und einkaufsweite Punkteaktionen bleiben späterer Funktionsausbau.

## Prüfstand und offene Abnahmen

- Auf dem Integrationsbranch bestanden `npm test` (alle sechs Testdateien), `node src/cli.mjs validate --config kaufda-parser.config.json` und `git diff --check`.
- Der CLI-Verify des eingecheckten historischen `generated/offers.json` mit Zieldatum 30.11.2026 schlägt erwartungsgemäß fehl: abgelaufene Angebote, `nonfood`/`uncertain` mit `ready` sowie falsche bzw. unbelegte Kaufland-Zuordnungen. Der Feed wurde nicht geändert oder ersetzt.
- ALDI: dokumentiert sind 34/34 bzw. 35/35 gelesene Seiten und eine manuell geprüfte Referenzseite; vollständige Angebotskartenabdeckung ist nicht belegt.
- Lidl: der frühere Pilotlauf las 78/78 PDF-Seiten und glich 40 Lebensmittel-/Getränkekarten auf fünf Seiten gegen manuelle Referenzen ab; 72 Seiten blieben ohne Kartenprüfung. Der neue dynamische Integrationslauf wurde live nicht gestartet. Filialzuordnung bleibt `unknown`.
- EDEKA: offizielle strukturierte Angebote für Markt-ID 023738 liegen vor; 248 Karten wurden berichtet, aber ohne vollständigen Prospektseitenabgleich.
- Netto: die konkrete Zielausgabe für Thüngersheim und ihre Gültigkeit sind noch nicht belegt.
- Kaufland: die offizielle Ausgabe 5103 passt zum Zielstandort; PDF-Seiten-/Kartenabgleich und widersprüchliche Produktlinks bleiben offen.
- Kein unabhängiger zweiter ALDI- oder Lidl-Prospekt wurde für Regressionen ausgewertet. Die fünf vollständigen Marktvergleiche, Feed-Verifikation und Live-Standortbelege fehlen. Kein vollständiger `all-check` ist nachgewiesen.
- PRs #12–#23 bleiben Draft. Kein Angebotsfeed wurde veröffentlicht.

Work kann diese Datei über GitHub importieren: [WORK_IMPORT_STATUS.md](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/codex/offer-feed-status/WORK_IMPORT_STATUS.md).
