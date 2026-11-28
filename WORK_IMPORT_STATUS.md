# Vorratskompass Angebotsfeed – Übergabe an Work

Stand: 2026-11-28 (aktualisiert nach Zieltermin-Implementierung)  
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

## Änderungen und PR-Status

Der Sicherheitsfix ist gegen den aktuellen GitHub-`main` in einem prüfbaren Draft-PR enthalten: [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12), Branch `codex/offer-feed-integration`, Head `5d26e8e1420562f81bfd440a6800e96602980d64`. Er ändert `src/index.mjs` und `tests/parser.test.mjs`: `ready` setzt nun überall `classification=food` und hohe Konfidenz voraus; Nonfood wird auch im Lebensmittel-Kategorieumfang abgewiesen; Tests decken Kategorieunsicherheit und Kaufland Verify ab. Der PR ist Draft, weil die vollständige Fünf-Markt-Abnahme noch aussteht.

Weitere Arbeiten aus dem älteren lokalen Integrationsstand liegen weiterhin lokal und sind noch nicht in PR #12 enthalten:

- `.github/workflows/kaufda-offers.yml` (lokal): manueller Standard `all-check`; Push-Prüfung auf dem Parserbranch; optionale Eingaben für Spread-Diagnose und Zieltermin; Zieltermin wird an Parse, Merge und Verify weitergegeben; Marktlogs, Review-Fälle und Debugbilder als länger verfügbare Artefakte.
- `kaufda-parser.config.json`: alle fünf Märkte auf Prospekterfassung umgestellt; Kaufland ausdrücklich auf Würzburg-Lengfeld, Industriestraße 3–5, 97076 gesetzt; Nürnberger Straße ausgeschlossen.
- `src/index.mjs` (lokaler Zusatzstand): explizites Ziel-Datum wird für Prospekt-/Netto-Auswahl, Angebotsgültigkeit und Vollfeed-Verify benutzt; Location Matching um Straße/Hausnummer erweitert; mehrdeutige OCR-Zeilen an Kartenkanten werden verworfen; OCR-/Prospekt-Debugauswahl erweitert; Netto-Kandidatenfehler erhalten begrenzte Text-/Gültigkeitsbelege; Netto-Gültigkeitsauswertung zentralisiert; Lidl-Plus-Preisblöcke und starke Packungs-/Grundpreiswidersprüche werden zur Prüfung gehalten; doppelte identische Packungsvarianten werden entdoppelt; eigenständige Prospektpreise werden nur bei eindeutiger OCR-Zuordnung übernommen.
- `src/cli.mjs` und `src/market-selection.mjs` (lokal): `--date YYYY-MM-DD` akzeptiert nur echte Kalendertage; Parse, Merge und Verify nutzen denselben Planungstag. Kommenden Wochenstart kann man so explizit auswählen.
- `src/market-selection.mjs`: Datums- und Gültigkeitsparsing in Europe/Berlin, nächste Einkaufsmöglichkeit am Wochenende, Auswahl und Scoring von KaufDA-Treffern zentralisiert.
- `src/aldi-official.mjs`: sicherer ALDI-Hostfilter, Auswahl des sichtbaren Prospekts der nächsten Woche, Viewer-Metadaten, Produkt-Hotspots, Seitenrouten und aus dem DOM gelesene Popup-Preise; noch nicht in den CLI-Erfassungslauf integriert.
- Lokale Tests: `tests/parser.test.mjs`, `tests/market-selection.test.mjs`, `tests/aldi-official.test.mjs` decken zusätzlich Nachbarkarten-OCR, Datums-/Markttrefferauswahl, Preis-/Packungskonflikte und ALDI-Adapterfunktionen ab. Die zusätzlichen Tests/Adapter liegen nicht im Draft-PR.
## Lokale Prüfungen

- `npm test`: nach Ziel-Datum-Änderung bestanden, 3 Testdateien, keine fehlgeschlagenen Tests.
- `node src/cli.mjs validate --config kaufda-parser.config.json`: bestanden, 5 Märkte.
- `node src/cli.mjs verify --config kaufda-parser.config.json --input generated/offers.json --allow-empty`: erwartungsgemäß fehlgeschlagen wegen ungültiger Ready-Freigaben im alten Feed.
- Live-CLI-Einstieg für ALDI wurde versucht, startete aber nicht: In der Runtime fehlt das Playwright-Chromium-Binary (`chromium_headless_shell-1255`). Damit sind Live-Quellen hier nicht überprüft.
- Aktueller GitHub-`all-check`, manuelle vollständige Referenzseiten je Markt und Vergleich mit dem Original der privaten Lebensmittelreferenz sind noch nicht nachgewiesen. Die verfügbaren GitHub-Werkzeuge bieten keinen Workflow-Dispatch-Aufruf.

## Offene Punkte und nächster Schritt

1. PR #12 ist ein Draft gegen den aktuellen `main` und enthält den Food-/Confidence-Guard samt Kaufland-Regression; er hat noch keine CI-Checks. Der Workflow auf `main` hat keinen Pull-Request-Trigger; aus dieser Runtime gibt es keinen Dispatch-Aufruf.
2. Explizites `--date YYYY-MM-DD` für Parse, Merge und Verify plus Workflow-Eingabe ist im älteren lokalen Integrationsstand umgesetzt und lokal getestet, aber noch nicht in PR #12 übertragen.
3. Die weiteren lokalen Prospect-, OCR-, Preis- und ALDI-Adapteränderungen stammen von einem älteren Feature-Stand. Sie müssen nach aktuellem Datei-/Commitvergleich gezielt auf einen aktuellen Integrationsbranch portiert werden; nicht blind die alten Voll-Dateien ersetzen.
4. Danach einen manuellen GitHub-Workflowlauf `all-check` ohne Veröffentlichung ausführen. Bei Quellenausfall muss der letzte geprüfte Feed erhalten bleiben und sein Abrufdatum sichtbar bleiben.
5. Für jeden Markt Quelle, Ziel-Filiale, Laufzeit, Seitenabdeckung, erkannte/übersehene Angebotskarten und prüfpflichtige Zuordnungen belegen. Bestehende manuelle Audits wiederverwenden; keine Vollständigkeit ohne konkrete Seitennachweise behaupten.
6. Originale digitale Händlerprospekte, Schema-/Quellenvertrag und Kompatibilität der Feed-Leser fehlen noch als abgeschlossene Prüfung.

## Import in Work

Work kann diese Datei direkt über den öffentlichen GitHub-Pfad lesen:  
[`WORK_IMPORT_STATUS.md`](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/codex/offer-feed-status/WORK_IMPORT_STATUS.md)

