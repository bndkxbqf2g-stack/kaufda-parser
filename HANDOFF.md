# Übergabeprotokoll: kaufDA-Parser / Vorratskompass

Stand: 25.11.2026  
Lokaler Pfad: `/workspace/kaufda-parser`  
GitHub: `https://github.com/bndkxbqf2g-stack/kaufda-parser`  
Branch: `main`  
Status: Remote-`main` enthält PR #2 und PR #3; lokale Workspace-Kopie kann noch auf `f606788` stehen und Änderungen als uncommitted anzeigen. Vor weiteren Änderungen zuerst den Stand abgleichen und lokale Diffs bewahren.

## Aktuelle Betriebsregel (ersetzt ältere Veröffentlichungsangaben)

Der auf `main` bestätigte Produktentscheid erlaubt validierte Teilfeeds: mindestens ein erfolgreich validierter Markt und mindestens ein gültiges Lebensmittelangebot reichen zur Veröffentlichung. Fehlende, fehlgeschlagene oder unvollständige Märkte werden mit Abdeckungsstatus ausgewiesen und gelten nicht als negative Angebotsauskunft. Einzelangebote müssen weiterhin ihre eigene Quellen-, Produkt-, Preis-, Packungs-, Standort- und Gültigkeitsprüfung bestehen; zweifelhafte Karten bleiben `needs-review`. Bei vollständig fehlgeschlagenem Lauf, ungültigem Dokument oder null validierten Angeboten bleibt der letzte Feed bestehen. Der kombinierte tägliche Review-/Veröffentlichungslauf ist auf 08:15 Europe/Berlin ausgelegt; Details und aktuelle Grenzen stehen im README und in den Repository-Regeln.

## Ziel

Der Parser liest sichtbare öffentliche KaufDA-Angebote für fünf Märkte und veröffentlicht täglich `generated/offers.json` als maschinenlesbaren Vorschlagsfeed für Vorratskompass.

Der Feed-Vertrag lautet:

- `schemaVersion`: `kaufda-offers/v2`
- `contractVersion`: `vorratskompass-offers/v1`

Angebote sind ausschließlich Vorschläge. Sie dürfen nie automatisch als gekauft, eingelagert, als Rezeptfreigabe oder als Bring!-Eintrag behandelt werden.

## Umgesetzte Änderungen

1. Rabattpreise korrigiert. Getrennte DOM-Preiszeilen werden zusammengeführt; ein allein stehender `sparen!`-Betrag wird nicht mehr als Angebotspreis verwendet.
2. Geräte-Fehlklassifikationen reduziert. Begriffe wie Toaster, Wasserkocher und Kaffeemaschinen werden nicht mehr als Lebensmittel veröffentlicht.
3. Feed-Validierung verschärft. Geprüft werden nun Schema-/Vertragsversion, Zeitstempel, Summenkonsistenz, Preis, Status, Marktstandort, KaufDA-Quelle, Datumsfelder und Planungsstatus.
4. JSON-Schema ergänzt: `schemas/vorratskompass-offers-v1.schema.json`.
5. GitHub Actions gehärtet: Actions auf feste Commit-SHAs gepinnt, Konfiguration wird vor dem Live-Lauf validiert und Playwright wird mit `npx --no-install` gestartet.
6. Regressionstests für Rabattzeilen, Geräteklassifikation und Vertragsfehler ergänzt.
7. Historischer Feed-Stand: `generated/offers.json` kann eine alte Ausgabe enthalten und ist erst nach erfolgreicher Verifikation ein aktueller Feed-Nachweis.
8. Angebotsausgabe auf eine feste Feld-Whitelist begrenzt: sichtbare Produktbeschreibung, aktuelle/alte Preiswerte, Rabatt, Packung, Grundpreis, Gültigkeit sowie Markt-/Quellen- und Sicherheitsstatus; `rawText`, `imageUrl`, `category`, `priceEvidence` und internes `validity` werden nicht veröffentlicht.
9. Mengen normalisiert: `10 x 20 g` wird als `200 g` mit `packCount: 10` ausgegeben; Varianten wie `40/45/55 g` bleiben `needs-review`.
10. KaufDA-Weiterleitungen, fehlende Händlerergebnisse und fehlgeschlagene Marktaktionen werden als Fehler behandelt; Teilfeeds mit einem ausgefallenen Markt werden nicht geschrieben.
11. Einzelmarktläufe dürfen `generated/offers.json` nicht überschreiben.
12. OCR-Bilder werden nur über HTTPS vom freigegebenen Bonial-Bildhost geladen; Weiterleitungen, Antworttyp, Laufzeit und Größe sind begrenzt.
13. Feed-Läufe starten über Zeitplan oder manuell, nicht durch Code-Pushes; Test-CI nutzt feste Action-SHAs und `npm ci`.

## Verifikation

Stand 25.11.2026:

- `npm test`: erfolgreich; gezielte Regressionstests ebenfalls erfolgreich.
- GitHub-Testworkflow für PR #3: erfolgreich.
- Konfigurationsprüfung: erfolgreich, fünf Märkte.
- Feed-Verifikation: **nicht erfolgreich**, weil `generated/offers.json` weiterhin den fehlgeschlagenen Markt `Kaufland Würzburg` enthält. Die Datei wurde in diesem Arbeitslauf nicht geändert; aktueller Blob-SHA: `89206af7ce2e7b98e7c2a8e74817e5e6bb51a596`.
- Workflow #45525048828 wurde am 25.11. um 01:44 UTC abgebrochen; der Feed blieb unverändert.
- Ein vorheriger Feature-Branch-Lauf konnte fünf Märkte parsen und den Feed verifizieren, aber der anschließende Push scheiterte mit `fetch first`; das erzeugte Ergebnis wurde nicht veröffentlicht.
- `npm audit --include=dev` konnte wegen einer vom Netzwerkproxy abgewiesenen Anfrage an `registry.npmjs.org` (403 `Domain forbidden`) nicht abgeschlossen werden. Es gibt daher keinen aktuellen Audit-Nachweis.

## Vorratskompass-Importregeln

Die PWA soll:

- ausschließlich `offers` als Vorschlagsdaten lesen;
- nur `status: "verified"`, `planningStatus: "ready"` und `marketLocationStatus: "matched"` automatisch als Planungsvorschlag verwenden;
- alle anderen Angebote als `needs-review` anzeigen;
- `summary.completenessStatus`, `summary.planningCompletenessStatus` und `fetchedAt` sichtbar machen;
- den zuletzt validierten Feed offline als last-known-good-Version behalten und veraltete Daten kennzeichnen;
- `product`, `productDescription` und `sourceUrl` als untrusted input behandeln, nicht per `innerHTML` rendern und nur HTTPS-Links öffnen;
- niemals automatisch Bestände, Einkaufslisten oder Rezeptfreigaben verändern.

## Wichtige Dateien

- `src/index.mjs`: Parser, Klassifikation, Feed-Erzeugung und Verifikation
- `src/cli.mjs`: CLI und generiertes Workflow-Template
- `tests/parser.test.mjs`: Unit- und Regressionstests
- `generated/offers.json`: aktueller öffentlicher Feed
- `schemas/vorratskompass-offers-v1.schema.json`: strukturelles Vertragsschema
- `.github/workflows/kaufda-offers.yml`: täglicher Live-Workflow
- `README.md`: Vertrag und PWA-Importdokumentation

## Bekannte Grenze

Die eigentliche Vorratskompass-PWA ist nicht in diesem Repository enthalten. Der öffentliche Auftritt unter `https://vorratskompass.de/` verweist derzeit auf App Store und Google Play. Für ein vollständiges PWA-Audit oder Änderungen an Service Worker, Manifest, Offline-Cache, UI und App-API wird das separate PWA-Repository oder die konkrete App-URL benötigt.

## Empfohlene nächste Schritte

1. Lokale Workspace-Kopie mit Remote-Branch `main` abgleichen; lokale Änderungen bewahren.
2. Die nächste reguläre Angebotsausführung beobachten. Ein manueller Lauf, der `generated/offers.json` ersetzt, braucht eine ausdrückliche Freigabe.
3. Feed nur akzeptieren, wenn `node src/cli.mjs verify --config kaufda-parser.config.json --input generated/offers.json` erfolgreich ist.
4. Abhängigkeitsaudit erneut ausführen, sobald `registry.npmjs.org` aus der Umgebung erreichbar ist.
5. Für ein PWA-Audit das separate Vorratskompass-PWA-Repository verbinden.

## Lidl-Prospektpilot (29.11.2026)

Der Adaptercode in PR #22 (`codex/lidl-official-prospect`, Code-Commit `3e73290ab9431d230e31ba84aaeaa54d8ba19386`; PR bleibt Draft) liest für den expliziten Planungstag den offiziellen nationalen Lidl-Prospekt als PDF und segmentiert sichtbare Angebotskarten anhand ihrer Seitenpositionen. Golden Fixtures decken die Seiten 17–20 und 22 ab: 40 manuell erwartete Lebensmittel-/Getränkekarten und drei getrennte Nonfood-/Tierfutter-Nachbarkarten. Seite 20 nutzt wegen ihres abweichenden Layouts eigene Kartenfelder; mehrere Packungsgrößen auf Milka- und Aoste-Karten bleiben prüfpflichtig. Seite 21 wurde visuell geprüft und enthält Lidl-Plus-Tank-/Mitgliedsvorteile statt Lebensmittelangebote. Auf Seite 19 ist die nur im Packungsbild sichtbare Thomy-Promotion `+20% GRATIS` weiterhin nicht zuverlässig als Text belegt.

Ein Live-CLI-Einzelmarktlauf für den 30.11.2026 las 78/78 PDF-Seiten, segmentierte 43 Kartenfelder auf den fünf Prospektseiten und erkannte dort 40/40 erwartete Lebensmittel-/Getränkekarten; drei benachbarte Nonfood-/Tierfutter-Karten wurden ausgeschlossen. Seite 21 wurde zusätzlich manuell als Nicht-Lebensmittelvorteilsseite geprüft. 11 Fälle wurden als `food`, 29 als `uncertain` eingestuft; 0 sind planungsbereit. Die übrigen 72 Seiten sind noch nicht auf Angebotskarten geprüft. Der nationale Prospekt bestätigt außerdem nicht die Filiale Am Güßgraben 2, sodass der Standort `unknown` und die Gesamtabdeckung `incomplete` bleibt. Es wurde kein Gesamtfeed erzeugt oder veröffentlicht.

Auf Code-Commit `3e73290ab9431d230e31ba84aaeaa54d8ba19386` bestanden 105 Tests, die Konfigurationsvalidierung und CI-Lauf #46236943303. Dieser Pilot ist keine vollständige Lidl- oder Fünf-Markt-Abnahme. Die 209 Einträge aus `flyer.products` sind Online-Shop-Katalogprodukte ohne belastbare Zuordnung zu sichtbaren Prospektkarten und werden dafür nicht verwendet.

## Integrationsstand PR #23 (29.11.2026)

Der gemeinsame Branch `codex/offer-feed-unified` steht auf Commit `17d55508271352e655228c3e288501cee71315d3` (PR #23 bleibt Draft; dieser Head ändert nur die Übergabedokumente). Workflow #46241912100 wurde anhand aller fünf Marktartefakte geprüft. ALDI und EDEKA nutzten den gekennzeichneten KaufDA-Fallback nach HTTP 403 der offiziellen Quelle; Kaufland nutzte den offiziellen Viewerindex 5103; Netto war `incomplete`; Lidl brach bei `offers[29]` an einer widersprüchlichen Lidl-Plus-Preisrelation ab. Die ursprünglichen Verify-Fehler für ALDI/EDEKA/Kaufland waren Schemaabweichungen der neuen Quellwerte.

In den Commits `e35ac39` und `8ffa6bd` sind die Quellwerte und Kaufland-Hosts im Schema freigegeben, Fallback-/Primärquelle in `sourceProvenance` vereinheitlicht, ALDI/EDEKA ohne Kartenabdeckung gegen `complete` gesperrt, der Lidl-Plus-Fall als `needs-review` abgesichert und die Marktartefakte für den Merge unter `generated/parts`/`generated/diagnostics` korrekt strukturiert. `npm test`, Konfigurationsvalidierung und `git diff --check` waren lokal erfolgreich; CI-Lauf [#46243792801](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46243792801) war erfolgreich. Ein vollständiger `all-check` für `2026-11-30` ist noch nicht verifiziert; kein Feed wurde veröffentlicht.

## Lokale Prüfkommandos

```sh
cd /workspace/kaufda-parser
npm ci
npm test
node src/cli.mjs validate --config kaufda-parser.config.json
node src/cli.mjs verify --config kaufda-parser.config.json --input generated/offers.json
```
