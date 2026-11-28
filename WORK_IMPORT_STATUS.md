# Vorratskompass Angebotsfeed – Übergabe an Work

Stand: 2026-11-29  
Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)  
Branch dieser Statusdatei: `codex/offer-feed-status` (vom aktuellen `main` abgezweigt)  
Lokaler Integrationsarbeitsstand: `/workspace/kaufda-offer-evidence`, Branch `codex/offer-feed-integration`, HEAD `6d4671f1672b946b1f1f4f75d9c6dbb187464a79`.

> Diese Datei ist die kompakte, importierbare Status- und Fehlerübersicht. Sie ist kein Nachweis, dass die Parseränderungen bereits in GitHub integriert oder die Abnahme abgeschlossen sind. Keine privaten Chat- oder Referenzdateien wurden hier abgelegt.

## Ziel und Filialabgrenzung

Feed für eine ausgewählte Angebotswoche der fünf Filialen: ALDI SÜD Zellingen, Lidl Zellingen, EDEKA Zellingen, Netto Marken-Discount Thüngersheim und Kaufland Würzburg-Lengfeld. Kaufland-Ziel laut Entwicklungsbranch: Industriestraße 3–5, 97076 Würzburg. Ein Prospekt der Nürnberger Straße gilt als andere Filiale und darf nicht übernommen werden.

## Ausgangslage und belegte Fehler

- GitHub `main`: `e1640209d68023debd37823e1564784b2b641b62`.
- GitHub `codex/parser-regression-cycle`: Vergleich mit `main` ergibt `diverged`, 18 Commits voraus und 6 zurück; Merge-Basis `a64a81bc0f2be6b3a00a0999f6d6e881d17dbfdb`.
- Das lokale Arbeitsverzeichnis hat keine ungelösten Index-/Mergekonflikte. Es basiert jedoch auf einem älteren lokalen Feature-Stand und ist nicht identisch mit dem aktuellen GitHub-Branch; vor einem gemeinsamen Code-PR ist daher eine gezielte Integration in den aktuellen `main`-Stand erforderlich.
- Veröffentlichter Feed vom 28.11.2026, `fetchedAt=2026-11-28T08:44:50.213Z`: 456 Angebote. Darunter 18 `nonfood/ready` und 253 `uncertain/ready`. Das sind 271 unzulässige Freigaben; im Feed liegen außerdem 179 `food/ready`, 5 `uncertain/needs-review` und 1 `food/needs-review`.
- CLI-Verify auf diesem Feed mit dem geänderten lokalen Validator schlägt fehl; die Freigabe `ready` verlangt jetzt `classification=food` und `confidence=high`. Der Feed ist zusätzlich zeitlich veraltet und kein aktueller Wochenfeed.
- Im GitHub-Workflowlauf `46191466851` scheiterten Kaufland, ALDI und Netto: Kaufland wegen widersprüchlicher Ready-Evidenz; ALDI ohne KaufDA-Suchergebnis; Netto ohne passenden lokal gültigen und belegten Treffer. Lidl und EDEKA liefen durch. Das ist ein früherer Lauf und keine aktuelle Marktabnahme.

## Lokal umgesetzte Änderungen (noch nicht nach GitHub übertragen)

Im Arbeitsverzeichnis wurden Änderungen an folgenden Dateien vorgenommen:

- `.github/workflows/kaufda-offers.yml`: optionale Prospekt-Spread-Diagnose und längere Artefaktaufbewahrung.
- `kaufda-parser.config.json`: Prospektmodus für die fünf Märkte, explizite Kaufland-Filiale Lengfeld.
- `src/index.mjs`: räumlich mehrdeutige OCR-Zeilen werden nicht willkürlich Nachbarkarten zugeteilt; Markt-/Gültigkeitsauswahl ausgelagert; Erzeugung und Verify benutzen dieselbe Food-/High-Confidence-Regel; klare Nonfood-Angebote werden auch im KaufDA-Lebensmittel-Reiter ausgeschlossen; Netto-Fehlerdiagnosen enthalten begrenzte Kandidatenbelege.
- `src/market-selection.mjs`: gemeinsame Datums-/Gültigkeits- und Suchtrefferauswahl.
- `src/aldi-official.mjs`: offizieller ALDI-Prospektadapter als lokaler Baustein.
- `tests/parser.test.mjs`, `tests/market-selection.test.mjs`, `tests/aldi-official.test.mjs`: Regressionen für OCR-Kartenzuordnung, Freigabe/Verify, Filialauswahl und ALDI-Adapter.

Der ALDI-Adapter ist derzeit nicht als vollständiger offizieller Quellenpfad in den CLI-Lauf integriert. Die Arbeit belegt noch nicht, dass alle fünf Märkte bereits aus Händlerprospekten extrahiert werden.

## Lokale Prüfungen

- `npm test`: bestanden, 3 Testdateien, keine fehlgeschlagenen Tests.
- `node src/cli.mjs validate --config kaufda-parser.config.json`: bestanden, 5 Märkte.
- `node src/cli.mjs verify --config kaufda-parser.config.json --input generated/offers.json --allow-empty`: erwartungsgemäß fehlgeschlagen wegen ungültiger Ready-Freigaben im alten Feed.
- Live-CLI-Einstieg für ALDI wurde versucht, startete aber nicht: In der Runtime fehlt das Playwright-Chromium-Binary (`chromium_headless_shell-1255`). Damit sind Live-Quellen hier nicht überprüft.
- Aktueller GitHub-`all-check`, manuelle vollständige Referenzseiten je Markt und Vergleich mit dem Original der privaten Lebensmittelreferenz sind noch nicht nachgewiesen. Die verfügbaren GitHub-Werkzeuge bieten keinen Workflow-Dispatch-Aufruf.

## Offene Punkte und nächster Schritt

1. Aktuellen GitHub-`main` und den Branch `codex/parser-regression-cycle` gezielt zusammenführen; Änderungen nicht blind über ältere Dateien kopieren.
2. Lebensmittel-Freigabe einschließlich Kaufland-Regressionsfall in den zusammengeführten Stand übernehmen.
3. Zielwoche/-datum in `Europe/Berlin` über CLI/Workflow zuverlässig auswählbar machen.
4. CLI-/Workflowlauf für alle fünf Märkte als `all-check` ohne Veröffentlichung ausführen; bestehende geprüfte Ausgabe bei Quellenausfall behalten.
5. Pro Markt Quelle, Filialtreffer, Laufzeit, Seitenabdeckung sowie erkannte/übersehene und prüfpflichtige Karten belegen. Keine Vollständigkeit ohne konkrete Seitennachweise behaupten.
6. Fehler nach gemeinsamer Ursache beheben, Tests ergänzen und erst dann einen Code-PR gegen `main` erstellen.

## Import in Work

Work kann diese Datei direkt über den öffentlichen GitHub-Pfad lesen:  
[`WORK_IMPORT_STATUS.md`](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/codex/offer-feed-status/WORK_IMPORT_STATUS.md)

