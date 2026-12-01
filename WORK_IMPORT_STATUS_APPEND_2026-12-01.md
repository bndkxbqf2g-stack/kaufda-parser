# WORK_IMPORT_STATUS append-only – 2026-12-01

Repository: bndkxbqf2g-stack/kaufda-parser
Branch: codex/offer-feed-unified
PR: #23 (Draft, nicht mergebar)
Remote-Head: 670705ed7a23311e7bdbdfbcc997e2cead389181

## Sicher belegter Stand

- Für den aktuellen PR-Head ist kein PR-CI-Lauf belegt.
- Frühere erfolgreiche Tests-Läufe: #46509991417 und #46510053387; sie gehören zu früheren Push-Heads.
- Lokale gezielte Prüfung im ungesyncten Checkout: npm test 9/9, Konfiguration gültig, git diff --check erfolgreich.
- Die vorhandenen Original-PDFs, Soll-Listen, Fixtures und Regressionen reichen für unabhängige Parserentwicklung. Alle fünf neuen Marktartefakte sind erst für die vollständige Gesamt-Abnahme erforderlich.

## Verbleibende externe Nachweise

- ALDI: vollständige Kartenabdeckung; vorhandene Seiten-5-/24-Lücken bleiben needs-review.
- Lidl: unbekannte Layoutseiten und belastbarer Filialnachweis.
- EDEKA: physischer Prospektseiten-/Karten-Denominator.
- Netto: PDF wiederverwendbar (83 Seiten, storeid 4371, SHA-256 0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c), aber keine sicheren PDF-Kartenanker im Artefakt.
- Kaufland: DE5103/Nürnberger Straße bestätigt; vollständige 57-Seiten-Karten-/Preisabdeckung fehlt.

## Dokumentationsschutz

Die Aktualisierung von WORK_IMPORT_STATUS.md wurde wegen GitHub-Risikoablehnung nicht ausgeführt. Der bestehende Inhalt wurde nicht überschrieben oder gekürzt. Diese Datei ist der sichere append-only Nachtrag.

Kein all-check, kein Merge und kein Feed-Publish.


## Nachtrag 2026-12-01 – Lidl-Seitenpakete und Statusschutz

- Unabhängig aus dem offiziellen Lidl-PDF (SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`) geprüft: Seiten 39–42 sowie 50, 65–66, 70–71 und 77 enthalten 0 Foodkarten. Details stehen in den verlinkten Ereignissen unter `manual-audit/events/` und in der Abnahmedatei.
- Tests [#46612659244](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46612659244), [#46613765532](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46613765532) und [#46613920399](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46613920399) waren erfolgreich; sie enthalten keine Marktartefakte und belegen keine Vollständigkeit.
- Der Vollupdate-Versuch von `WORK_IMPORT_STATUS.md` wurde von GitHub als riskant abgewiesen. Es wurde nichts überschrieben; dieser Nachtrag bleibt append-only.
- PR #23 bleibt Draft, die vollständige Lidl- und Fünf-Markt-Abnahme ist offen. Kein All-check, kein Merge und kein Feed-Publish.


## Netto-Seiten 1–3 – unabhängige Sollkarten (2026-12-01)

- Offizielles PDF für `storeid=4371`, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, 83 Seiten, Gültigkeit 30.11.–05.12.2026.
- Unabhängig abgegrenzt: 15 Lebensmittel-/Getränke-Angebotsblöcke auf PDF-Seiten 1–3; zwei PAYBACK-Warengruppenaktionen als separate bedingte Korbaktionen; Persil und Alcojet als Nonfood. Ereignis: [Netto-Seiten-1–3](manual-audit/events/2026-12-01-netto-pages1-3-independent-cards.json).
- App-/Normalpreispaare und Mehrfachpreisanker mit unklarer räumlicher Bindung bleiben `needs-review`; 0 neue `ready`-Angebote. Aktuelles Netto-Marktartefakt für den Parserabgleich fehlt.
- Die große Acceptance-Datei wurde für dieses Paket nicht überschrieben; ihr Vollupdate wurde vom GitHub-Risikoschutz abgewiesen. Dieser Nachtrag bleibt append-only.


## Netto-Seiten 4–7 – unabhängige Frischekarten (2026-12-01)

- Offizielles PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, Seiten 4–7 unabhängig inventarisiert: 16 Foodkarten (Seite 4 sieben Obstkarten, Seite 5 sieben Gemüse-/Frischekarten, Seite 6 Grapefruit 3er-Netz, Seite 7 Clementinen 2,3-kg-Steige). Ereignis: [Netto-Seiten 4–7](manual-audit/events/2026-12-01-netto-pages4-7-independent-cards.json).
- Kein aktuelles Netto-Marktartefakt für den Parserabgleich verfügbar; 0 neue `ready`-Angebote und keine Vollständigkeitsbehauptung. Netto bleibt `incomplete`.


## Aktueller Head und CI – 2026-12-01

- PR-Head: `e1e93b178e67b88306230f39327da3195cb707c9`, Draft, nicht mergebar.
- Doku-/Testlauf [#46614841660](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46614841660) erfolgreich; er prüft nur den Dokumentationscommit, nicht die fachliche Marktvollständigkeit.
- Netto-Ereignisse für PDF-Seiten 1–3 und 4–7 sind append-only vorhanden. Ein aktuelles Netto-Marktartefakt für den Kartenabgleich fehlt.
- Keine Änderung an Parser- oder Sicherheitsregeln; kein All-check, kein Merge und kein Feed-Publish.


## Netto-Seiten 8–9 – unabhängige Fleisch-/Wurstkarten (2026-12-01)

- Offizielles PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`: Seiten 8–9 unabhängig inventarisiert, insgesamt 16 Foodkarten (je acht Fleisch-/Wurstkarten). Südtiroler Markenspeck und Tulip Frühstücksfleisch führen Extra°Punkte als separate Bedingung; sie werden nicht vom Preis abgezogen. Ereignis: [Netto-Seiten 8–9](manual-audit/events/2026-12-01-netto-pages8-9-independent-cards.json).
- Kein aktuelles Netto-Marktartefakt für den Parserabgleich verfügbar; 0 neue `ready`-Angebote. Netto bleibt `incomplete`.


## Netto-Einzellauf Seiten 1–9 – Dispatch-Blocker (2026-12-01)

- Geprüfter PR-Head: `cd9ad57daf5625286b10aa7096ca72aaea0f71e1`, PR #23 Draft/nicht mergebar.
- Workflow `.github/workflows/kaufda-offers.yml` akzeptiert ausdrücklich `scope=netto` und `target_date=2026-11-30`; der Lauf würde keinen Feed-Zusammenbau und kein Publish auslösen.
- Der Start wurde nicht durchgeführt, weil in der aktuellen Ausführungsumgebung kein GitHub-App-Secret verfügbar ist. Es fehlen `GITHUB_APP_ID`, `GITHUB_APP_INSTALLATION_ID` und `GITHUB_APP_PRIVATE_KEY`. Keine Secretwerte wurden geloggt.
- Daher existiert kein gleich-headiges Netto-Marktartefakt für Seiten 1–9. Die erwarteten 47 unabhängigen Food-Angebotsblöcke bleiben ohne Parserabgleich.
- Ereignis: [Dispatch-Blocker](manual-audit/events/2026-12-01-netto-pages1-9-dispatch-blocked.json). Kein Parsercode, kein All-check, kein Publish und kein Merge.
