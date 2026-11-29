# Vorratskompass-Angebotsfeed – Work-Übergabe

GitHub-Prüfstand: **2026-11-29 04:06 UTC**

Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)

Statusdatei liegt auf Branch `codex/offer-feed-status`.

## GitHub-Status

`main`: [`e1640209d68023debd37823e1564784b2b641b62`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62). GitHub lieferte für diesen Commit keine Einzelchecks. Ein vollständiger `all-check` ist nicht belegt.

Die folgenden PRs sind offen und **Draft**. Ihre genannten Tests-Läufe waren erfolgreich:

| PR | Head | CI-Lauf |
|---|---|---|
| [#12 Food-Sicherheitsfix](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12) | [`fa01e6aab1f9bbc26a523760fdede0603a3afe54`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/fa01e6aab1f9bbc26a523760fdede0603a3afe54) | [#46217811367](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46217811367) |
| [#13 Kaufland-Zieladresse](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/13) | [`59aed24541f82511c7c8904d30cebb2a64f40bf6`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/59aed24541f82511c7c8904d30cebb2a64f40bf6) | [#46206376011](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46206376011) |
| [#14 Planungstag](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/14) | [`8ee8fbcf63631016c220df37c43cc377a696729e`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/8ee8fbcf63631016c220df37c43cc377a696729e) | [#46210716501](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46210716501) |
| [#15 ALDI-Prospektwahl](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/15) | [`4834e6e7d3dd3efb32bcc82dfe17cffb5360e68f`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/4834e6e7d3dd3efb32bcc82dfe17cffb5360e68f) | [#46212014801](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46212014801) |
| [#16 ALDI-Prospektpilot](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/16) | [`89e6a26cc5b249fb1e8cd8029d1e07cf11293d15`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/89e6a26cc5b249fb1e8cd8029d1e07cf11293d15) | [#46215899063](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46215899063) |
| [#17 EDEKA-Angebotsquelle](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/17) | [`d845133b422db677e9e3deac85674993971f0d0e`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/d845133b422db677e9e3deac85674993971f0d0e) | [#46217732006](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46217732006) |
| [#18 Kaufland-Standortguard](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/18) | [`2f6afb8322cba99d959f757cd8deb7ba47efb5e9`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/2f6afb8322cba99d959f757cd8deb7ba47efb5e9) | [#46219401022](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46219401022) |
| [#19 Kaufland-Metadatenindex](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/19) | [`6b0e030efa8f476689da6406f9ad3b57a8eeb226`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/6b0e030efa8f476689da6406f9ad3b57a8eeb226) | [#46222241985](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46222241985) |
| [#20 Teilfeed-Sperre](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/20) | [`8a1ffe0c7ad939996709ddfd448d22bc9baea91b`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/8a1ffe0c7ad939996709ddfd448d22bc9baea91b) | [#46222634535](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46222634535) |

PR #12 enthält den Food-Sicherheitsfix, ist nicht in `main` und bleibt bis zur Fünf-Markt-Abnahme Draft. PR #14 wird von GitHub derzeit als nicht mergebar markiert; die konkreten Konfliktdateien sind nicht bestätigt.

## Festgelegte Regeln

- Zielmärkte: ALDI SÜD Zellingen, Lidl Zellingen, EDEKA Zellingen, Netto Marken-Discount Thüngersheim und Kaufland Nürnberger Straße 12, 97076 Würzburg-Grombühl.
- Würzburg-Lengfeld/Industriestraße ist das falsche Kaufland-Ziel. Andere oder nicht eindeutig bestätigte Standorte dürfen nicht übernommen werden.
- `ready` verlangt `classification=food` mit hoher Konfidenz. Erzeugung und Verify verwenden dieselbe Freigabe.
- Offizielle Händlerquellen haben Vorrang; KaufDA bleibt ein gekennzeichneter Fallback.
- `--date YYYY-MM-DD` gilt durch Auswahl, Extraktion, Merge und Verify in `Europe/Berlin`; ohne Angabe bleibt das bisherige Standardverhalten.
- Teil- oder ungeprüfte Feeds werden nicht veröffentlicht. Der historische Feed bleibt unverändert und gilt nicht als aktuell.
- Produktspezifische Payback-Punkte und einkaufsweite Punkteaktionen sind späterer Funktionsausbau, kein Blocker der Grundfeed-Abnahme.

## Offene Punkte

1. **Fünf-Markt-Abnahme:** Für jeden Markt fehlen vollständiger Seiten-/Kartenabgleich, manuelle Referenzseite und Zählung übersehener Karten. ALDI-PR #16 meldet 34/34 Prospektseiten und einen manuellen Abgleich für Seite 4; die vollständige Kartenabnahme fehlt. EDEKA-PR #17 meldet 248 geladene Karten, aber keine manuell bestätigte Prospektabdeckung. Vollständige Abnahmen für Lidl, Netto und Kaufland fehlen. Im aktuellen Arbeitsbereich liegen Original-PDFs für ALDI und Kaufland, aber keine Prospekt-PDFs für Lidl, EDEKA oder Netto; diese drei Märkte können daher hier nicht seitenweise am Original abgeglichen werden.
2. **Kaufland-Quelle und Filialbeleg:** PR #13 konfiguriert die Nürnberger Straße; PR #18 prüft die genaue Adresse gegen sichtbare Standortdaten und lehnt Lengfeld ab. Die offizielle Viewer-API mit Kennung `DE_de_KDZ1_5103_D49` enthält 59 Einträge: 57 `STANDARD`-Seiten und 2 `PROMOTION`-Bilder ohne Produktlinks; sie listet 457 Produktlinks. Das PDF hat 57 Seiten, der Viewer zählt 60. Die zwei Promotions erklären, warum das PDF weniger Seiten als die Viewer-Seitenliste enthält; ein weiterer Viewer-Eintrag bleibt ungeklärt. API-Regionen nennen 4873 und 5103, während einzelne Produktlinks `storeName=DE4873` enthalten. Die Adresse der Ziel-Filiale, Produkt-Preis-Zuordnung und Kartenabdeckung sind noch nicht durchgehend belegt. PR #19 ergänzt einen optionalen, review-only CLI-Index ohne Preise; sein Live-Abruf war im aktuellen Executor wegen fehlender Netzverbindung blockiert. Der vorherige Head `593d50be…` bestand CI-Lauf [#46221913960](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46221913960); der aktuelle Head `6b0e030…` bestand Lauf [#46222241985](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46222241985). Quelle: [offizielle Kaufland-Viewer-API](https://endpoints.leaflets.schwarz/v4/flyer?flyer_identifier=DE_de_KDZ1_5103_D49), geprüft am 2026-11-29; dies ist Live-Quellenrecherche, kein CI-Nachweis.
3. **Marktquellen, Fehler und Veröffentlichung:** Die offizielle [Netto-Filialseite](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371) bestätigt Thüngersheim, Am Straßacker 1, Filial-ID 4371. Sie zeigte beim Abruf noch Angebote 23.–28.11. und verwies auf den Prospekt ab 30.11.; die vollständige Ausgabe für die Zielwoche wurde nicht verifiziert. Die [Lidl-Prospektseite](https://www.lidl.de/c/online-prospekte/s10005610) listet 30.11.–05.12.; Zuordnung zur Ziel-Filiale und vollständige Extraktion bleiben offen. Die getrennten Zustände „Prospekt nicht verfügbar“ und technischer Abruf-/Parserfehler sowie ihre Sperre gegen Feed-Veröffentlichung sind noch nachzuweisen. PR #20 blockiert vollständige Feed-Verifikation und Merge, falls ein Markt unvollständig ist; CI-Lauf [#46222634535](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46222634535) ist erfolgreich. Feed-Verify, PWA-Vertragskompatibilität und ein vollständiger `all-check` ohne Veröffentlichung bleiben offen.
4. **Lokale Änderungen:** `/workspace/kaufda-offer-evidence` steht dirty auf `codex/offer-feed-integration`, Commit `6d4671f1672b946b1f1f4f75d9c6dbb187464a79`. `/workspace/kaufda-parser` steht dirty auf `main`, Commit `f60678849ebc724edfaacd7442754329bc791f7a`, 40 Commits hinter `origin/main`. Nichts aus diesen Checkouts gilt als integriert. Der aktive PR-18-Checkout steht auf `2f6afb8`; zwei unversionierte OCR-Trainingsdateien sind nicht Teil des PRs.

## Veröffentlichung

Kein neuer Angebotsfeed wurde veröffentlicht. PR #12–#20 bleiben Draft; die vollständige Fünf-Markt-Abnahme fehlt.

Work kann diese Datei über GitHub importieren: [WORK_IMPORT_STATUS.md](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/codex/offer-feed-status/WORK_IMPORT_STATUS.md).
