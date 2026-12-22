# kaufda-parser

Konfigurierbarer Browser-Parser für sichtbare, öffentliche Lebensmittelangebote auf KaufDA. Der Parser verwendet Playwright ausschließlich für die konfigurierten KaufDA-Webseiten. Er nutzt keine KaufDA-Logins, keine undokumentierten Endpunkte, keine Zugriffsschutz-Umgehung und keine Bring!-API.

Das Repository veröffentlicht täglich einen maschinenlesbaren Angebotsfeed unter `generated/offers.json`. Der Feed ist für eine lokale PWA wie Vorratskompass gedacht: Angebote bleiben Vorschläge und Prüfobjekte. Sie werden nie automatisch als gekauft, als Vorrat, als Rezeptfreigabe oder als Bring!-Eintrag behandelt.

Die vorhandene Datei im Ausgangsstand kann noch eine historische Ausgabe des alten Parsers enthalten. Die dortige Angebotszahl ist bis zum ersten erfolgreichen v2-Workflow-Lauf ausdrücklich kein aktueller Live-Nachweis.

## Schnellstart

Voraussetzung: Node.js 20 oder neuer.

```powershell
git clone https://github.com/bndkxbqf2g-stack/kaufda-parser.git
cd kaufda-parser
npm install
npx playwright install chromium
node src/cli.mjs validate --config kaufda-parser.config.json
node src/cli.mjs parse --config kaufda-parser.config.json --output generated/offers.json
node src/cli.mjs verify --config kaufda-parser.config.json --input generated/offers.json
```

Für die sichtbare Fehlersuche kann `--headed` ergänzt werden. Ein einzelner Markt lässt sich mit `--market <key>` prüfen, ohne alle Märkte erneut zu starten.
Mit `--date YYYY-MM-DD` lässt sich ein expliziter Planungstag in Europe/Berlin festlegen. Derselbe Tag muss bei `parse`, `merge` und `verify` mitgegeben werden, damit Gültigkeitsgrenzen einheitlich geprüft werden. Ohne Angabe bleibt das bisherige Standardverhalten bestehen.

```sh
node src/cli.mjs parse --config kaufda-parser.config.json --date 2026-11-30 --output generated/offers.json
node src/cli.mjs merge --config kaufda-parser.config.json --date 2026-11-30 --input-dir generated/parts --output generated/offers.next.json
node src/cli.mjs verify --config kaufda-parser.config.json --date 2026-11-30 --input generated/offers.next.json
```

## Konfigurierte Bezugsquellen

Die Konfiguration enthält die gewünschten öffentlichen Suchseiten für:

- Lidl Zellingen
- ALDI SÜD Zellingen
- EDEKA Zellingen
- Netto Thüngersheim
- Kaufland Würzburg als Bezugsquelle im Würzburger Raum

Die tatsächliche KaufDA-Quelle, der sichtbare Standort, die Entfernung und die Filialadresse werden pro Lauf im Marktstatus gespeichert. Eine konfigurierte Suchseite ist deshalb kein Beweis, dass in jedem Lauf eine passende Filiale oder ein vollständiger Prospekt geladen wurde. Das Ergebnis bleibt bei fehlendem Standortbezug unvollständig und wird nicht als vollständig ausgegeben.

### ALDI-SÜD-Prospektauflösung

ALDI SÜD wird über die offizielle Prospektübersicht nach der Ausgabe der Ziel-ISO-Woche aufgelöst. Die Viewerbeschreibung kann einzelne Starttage der Angebote aufzählen, ohne den vollständigen Zeitraum abzubilden. Deshalb bestätigt sie nur die passende Ausgabewoche; die Gültigkeit wird anschließend aus den gedruckten Datumsangaben der PDF-Seiten ermittelt. Karten ohne eindeutigen Zeitraum bleiben prüfpflichtig.

### Lidl-Prospektpilot

Für Lidl Zellingen ist ein offizieller Prospekt-Pilot über die öffentliche Schwarz-Übersichts-API konfiguriert. Der Lauf wählt für den Planungstag genau eine nationale Ausgabe, bestätigt Datum und PDF-Metadaten und liest die PDF-Textpositionen aller Seiten. Die nationale Ausgabe ist noch keiner einzelnen Lidl-Filiale zugeordnet; deshalb bleibt der Filialstatus `unknown` und es werden aus diesem Pilotlauf keine planungsbereiten Angebote erzeugt. Gelesene Seiten sind ausdrücklich kein Nachweis vollständiger Angebotskarten-Erfassung. Regionale oder mehrdeutige Ausgaben werden nicht ersatzweise ausgewählt.

### Netto-Prospektauflösung

Für Netto Thüngersheim wird die Prospektkennung nicht fest in der Konfiguration gespeichert. Der Parser verwendet die offizielle Filial-ID `4371`, bestimmt die ISO-Kalenderwoche des Prüftags und liest den dazugehörigen öffentlichen Publitas-Routingindex, den auch der Netto-Prospektviewer verwendet. Er bevorzugt einen eindeutigen Indexeintrag oder einen aktuellen Prospektlink von der offiziellen Filialseite mit derselben Filial-ID. Wenn der gültige Index die Filial-ID nicht enthält und die Filialseite nicht abrufbar ist, prüft er zusätzlich den offiziellen Standardpfad `hz<week>_kisa`; der Viewer muss dabei dieselbe Filial-ID, PDF-Adresse, Seitenzahl und sichtbare Gültigkeit für den Prüftag bestätigen. Dieser Standardpfad weist die Ausgabe, aber nicht eigenständig die konkrete Filiale nach: bis ein expliziter Filialroutennachweis vorliegt, bleibt der Standort `unknown`. Eine alte Ausgabe wird nicht wiederverwendet. Der PDF-Host und die Viewer-Domain bleiben auf die bestehenden Netto-/Publitas-Quellen begrenzt.

### Einheitlicher Kartenlauf

Der Parser öffnet jede KaufDA-Quelle standardmäßig mit einer reproduzierbaren Browserbreite (`870 × 675`). In dieser Breite zeigt KaufDA vier gut lesbare Angebotskacheln nebeneinander. Nach dem Reiter **Angebote** wird zusätzlich die sichtbare Kategorie **Lebensmittel und Getränke** ausgewählt. Dadurch werden die Angebotskacheln über alle Märkte mit demselben Kartenlayout eingesammelt.

Wenn eine Suchseite mehrere Prospekte desselben Händlers liefert, wählt der Parser den aktuellen Treffer mit der Markierung **NEU** und kurzer Gültigkeit. Dadurch wird nicht versehentlich eine separate Online-/Nebenbroschüre geöffnet, die deutlich weniger oder andere Angebotskacheln enthalten kann.

Der gewählte Browserkontext bleibt während des kompletten Markt- und Detailansicht-Laufs aktiv; die Cloud-Browser-Simulation im Codex ist davon getrennt. Eine mobile Breite wie `430 × 932` kann pro Markt weiterhin getestet oder überschrieben werden. Wenn eine Quelle den Kategoriechip nicht anbietet, läuft die bestehende Lebensmittelklassifikation als Sicherheitsfilter weiter und der Marktstatus enthält eine sichtbare Warnung.

Die globale Einstellung kann in `kaufda-parser.config.json` angepasst werden:

```json
{
  "browser": {
    "viewport": { "width": 870, "height": 675 },
    "isMobile": false,
    "hasTouch": false,
    "deviceScaleFactor": 1
  },
  "offerCategory": "Lebensmittel und Getränke",
  "offerCategoryMode": "include-all",
  "imageOcr": {
    "enabled": true,
    "required": true,
    "blockPlanning": false
  }
}
```

Ein einzelner Markt darf `browser` oder `offerCategory` überschreiben, wenn KaufDA dort eine abweichende Darstellung verwendet. Der Vergleich der EDEKA-Quelle zeigte bei `870 × 675` vier Kacheln mit ungefähr 197 Pixel Kartenbreite; `390 × 844` zeigte zwei schmalere Kacheln.

Wenn die Kategorie **Lebensmittel und Getränke** erfolgreich ausgewählt wurde, ist sie der Umfangsfilter. Alle sichtbaren Karten mit Produkt und Preis werden als `offers` übernommen. Die Wortlistenklassifikation bleibt als `classification` und Qualitätswarnung erhalten, entfernt eine Karte in diesem Kategorieumfang aber nicht nochmals. Ist der Kategoriechip nicht verfügbar, fällt der Parser aus Sicherheitsgründen auf die Lebensmittelklassifikation zurück.

Die Produktbezeichnung wird zusätzlich global aus dem Originalbild jeder Angebotskachel per lokaler OCR gelesen. Die kleine Rastervorschau wird dafür nicht verwendet; die `main.jpg`-Quelle wird ohne KaufDA-Login verarbeitet. Der sichtbare Kartenname wird über `fieldStatus.imageProduct` als `verified`, `unverified` oder `failed` dokumentiert. Im ausgewählten Kategorieumfang ist OCR standardmäßig nur eine Warnung (`blockPlanning: false`); die Karte bleibt planungsrelevant, wenn Produkt, Preis, Quelle und Marktstandort vorhanden sind. Im strengeren Fallback ohne Kategoriechip kann OCR weiterhin die Planung blockieren.

Die OCR läuft lokal mit Tesseract.js im GitHub-Runner. Es werden keine Bilder an einen externen KI-Dienst übertragen. `fieldStatus.imageProduct` dokumentiert `verified`, `unverified`, `failed`, `missing` oder `not-required`; die technischen OCR-Texte und Bild-URLs werden nicht veröffentlicht.

## Angebotsvertrag für Vorratskompass

Das aktuelle Format ist `kaufda-offers/v2` mit `contractVersion: vorratskompass-offers/v1`.

Jedes übernommene Lebensmittelangebot wird aus einer festen Veröffentlichungs-Whitelist erzeugt. Aus der sichtbaren KaufDA-Karte bzw. Detailansicht werden nur diese Angebotsfelder veröffentlicht:

- `product` und `productDescription`;
- `price`, `priceLabel`, `discountAmount`, `basePrice`, `previousPrice` und `priceType`;
- `pack`, `packSize`, `packSizeValue`, `packSizeUnit` und `packCount`;
- `unitPrice`, `unitPriceUnit` und `unitPriceText`;
- `validFrom`, `validUntil` und `validTo`;
- Markt-/Quellenfelder (`market`, `marketKey`, `store`, `sourceUrl`, `source`, `sourceId`).

Zusätzlich bleiben nur die für den sicheren Vertrag erforderlichen technischen Felder erhalten: `id`, `currency`, `capturedAt`, `fetchedAt`, `classification`, `fieldStatus`, `marketLocationStatus`, `status`, `reviewStatus` und `planningStatus`. Nicht veröffentlicht werden unter anderem `rawText`, `imageUrl`, `category`, `priceEvidence` und das interne `validity`-Objekt.

Die Mengen werden semantisch normalisiert: Bei `10 x 20 g = 200-g-Packung` ist `packSizeValue` `200`, `packSizeUnit` `g` und `packCount` `10`. Bei Varianten wie `40-, 45- bzw. 55-g-Packung` bleibt der Wert `null`, `fieldStatus.packSize` wird `ambiguous` und das Angebot bleibt `planningStatus: needs-review`.

Zusätzliche Qualitätsfelder:

- `fieldStatus`: getrennt sichtbare, fehlende oder mehrdeutige Werte für Produkt, Beschreibung, Preis, Packung, Grundpreis, Gültigkeit und Quelle;
- `classification`: `food`, `nonfood` oder `uncertain` mit Gründen und Merkmalen;
- `status`/`reviewStatus`: `verified` sobald Produkt, aktueller Angebotspreis, Quelle und Marktstandort für die Kategorieplanung vorliegen; fehlende oder mehrdeutige Mengen bleiben über `fieldStatus.packSize` sichtbar;
- `capturedAt`, `fetchedAt`, Markt, Quelle und Gültigkeitszeitraum;
- `marketLocationStatus` sowie der Marktstatus mit sichtbarer Adresse, damit falsch aufgelöste KaufDA-Orte nicht in den PWA-Feed gelangen;
- stabile IDs, die Markt, Quelle, Produkt, Preis, Packungsgröße und Gültigkeit berücksichtigen.
- Preiszeilen werden semantisch getrennt: `price` ist der aktuelle Angebotspreis, `discountAmount` ein sichtbarer „sparen!“-Betrag und `basePrice`/`previousPrice` der durchgestrichene Regelpreis. Ein allein stehender `sparen!`-Betrag wird niemals als Angebotspreis veröffentlicht.
- Relative Hinweise wie „Endet morgen“ werden anhand von `capturedAt` in ein absolutes `validUntil` überführt. Nach Ablauf fällt der Aktionspreis aus der aktiven Planung; ein gespeicherter durchgestrichener regulärer Preis bleibt als Normalpreis erhalten.

Wenn der Kategoriechip erfolgreich ausgewählt wurde, werden auch Karten mit unsicherer Wortlistenklassifikation als Kategorieangebote veröffentlicht. `classification` dokumentiert diese Unsicherheit weiterhin; fehlende Pflichtfelder führen zu `planningStatus: needs-review`. Nur wenn KaufDA den Kategoriechip nicht anbietet, greift die strengere Lebensmittelklassifikation als Ausschlussfilter. Die Zusammenfassung unterscheidet ausdrücklich:

- geladene KaufDA-Karten;
- erkannte Karten mit Produkt und Preis;
- übernommene Kategorieangebote aus „Lebensmittel und Getränke";
- unsichere, verworfene und nicht erkennbare Einträge;
- Fehler, Warnungen und `completenessStatus`.

`targetReached` wird nur gesetzt, wenn die sichtbare KaufDA-Zielzahl vorhanden ist und die erfassten Karten diese Zielzahl tatsächlich erreichen. Eine Kartenanzahl ist nicht automatisch eine Zahl gültiger Lebensmittelangebote.

Wenn KaufDA nur eine Anzeige wie `1 / 37` liefert, wird sie als `targetPageCount` mit `expectedCountKind: prospect-pages` gespeichert. Prospektseiten werden niemals als Angebotskarten gezählt.

## Belegter Live-Test

Der verifizierte Live-Lauf der sichtbaren öffentlichen Seiten wurde am `2026-11-20T11:02:05Z` abgeschlossen. Alle fünf Quellen lieferten ohne Marktfehler einen sichtbaren Standort. Für erkannte Lebensmittelkandidaten wurden die verlinkten öffentlichen KaufDA-Detailansichten nachgeladen.

| Markt | sichtbarer Standort | Karten geladen / erkannt | Lebensmittel | unsicher | verworfen | Prospektseiten |
|---|---|---:|---:|---:|---:|---:|
| Lidl Zellingen | Am Güßgraben 2, 97225 Zellingen-Retzbach | 172 / 172 | 94 | 67 | 11 | 42 |
| ALDI SÜD Zellingen | Würzburger Straße 74, 97225 Zellingen-Gemarkung Zellingen | 200 / 199 | 65 | 101 | 33 | 37 |
| EDEKA Zellingen | Würzburger Straße 100, 97225 Zellingen | 183 / 183 | 52 | 123 | 8 | 42 |
| Netto Thüngersheim | Am Straßacker 1, 97291 Thüngersheim | 197 / 197 | 56 | 124 | 17 | 74 |
| Kaufland Würzburg | Nürnberger Straße 12, 97076 Würzburg-Grombühl | 118 / 118 | 0 | 108 | 10 | 28 |

Gesamt: 870 geladene Karten, 869 mit Produkt und Preis erkannt, 267 Lebensmittelangebote übernommen, 523 unsichere und 79 verworfene Karten. Dieser historische Lauf stammt noch aus der strengeren Klassifikationsstrecke vor dem Kategorieumfang. Kein Markt erreichte eine belastbare Kartenzielzahl; die Marktabdeckung bleibt deshalb `incomplete`. Davon sind 224 Angebote planungsbereit und 43 prüfpflichtig. Packungsgröße und Gültigkeit können bei anderen Karten `null` bleiben. `Kaufland Würzburg` lieferte in diesem Lauf keine als Lebensmittel bestätigten Angebote.

Ein weiterer Kachellauf vom `2026-11-26` für dieselbe sichtbare Kaufland-Filiale (`Nürnberger Straße 12, 97076 Würzburg-Grombühl`) lud 129 Karten; der Reiter **Angebote** und die Kategorie **Lebensmittel und Getränke** waren sichtbar ausgewählt. Alle 129 Karten wurden erkannt und in den Kategorieumfang übernommen. Einzelne Kacheln enthielten mehrdeutige Packungs- oder Nachbarbeschreibungstexte. Kaufland-Karten bleiben deshalb nur dann planungsbereit, wenn die Packungsgröße eindeutig ist und die Lebensmittelklassifikation hohe Sicherheit erreicht; erkannte Preise und Belege werden dadurch nicht verändert. Der Prospekt-OCR-Pfad bleibt für gezielte Diagnosen erhalten, ist aber nicht die reguläre Kaufland-Quelle.

## Täglicher kostenloser Workflow

`.github/workflows/kaufda-offers.yml` startet täglich einen kombinierten Fünf-Markt-Review- und Feedlauf um 08:15 Europe/Berlin. Da GitHub-Cron UTC verwendet, lösen 06:15 und 07:15 UTC den Lauf aus; `select-workflow-scope.mjs` prüft die Berliner Uhrzeit und lässt pro Datum genau den passenden Trigger weiterlaufen. Der Lauf erzeugt `parser-review-<run-id>` mit `workflow.purpose=daily-review-and-publish` und `workflow.publishEnabled=true`. Der Bericht enthält je Quelle die offizielle Ausgabe-ID, Gültigkeit und PDF-Prüfsumme, soweit der Händler diese bereitstellt. EDEKA verwendet eine offizielle Markt-Angebotsseite statt eines Prospektviewers; dafür dokumentiert `sourceVersion` den SHA-256 des abgerufenen Seiten-Snapshots und dessen ausgewiesenen Angebotszeitraum. Manuelle Prüfungen lassen sich über **Actions → KaufDA-Angebote aktualisieren → Run workflow** starten.

Der Workflow:

Der Workflow startet ausschließlich über Zeitplan oder `workflow_dispatch`; Push-Events lösen keinen Angebotslauf aus.

1. startet die fünf Marktjobs unmittelbar nach der Scope-Auswahl parallel zum separaten Test-, Konfigurations- und Abhängigkeitsauditjob; der Prüfjob bleibt Freigabebedingung für eine Veröffentlichung;
2. stellt npm- und Playwright-Browser-Caches wieder her und installiert nur fehlende Chromium-Dateien; Live-Verifikation prüft zusätzlich, dass `fetchedAt` höchstens einen Kalendertag hinter dem Berliner Planungstag liegt;
3. liest die sichtbaren Angebotskacheln im reproduzierbaren Browserlayout und bestätigt den Produktnamen zusätzlich per OCR aus dem Originalbild;
4. öffnet für erkannte Kategorie-Karten die verlinkte öffentliche KaufDA-Detailansicht;
5. übernimmt daraus ausschließlich die vereinbarten Produkt-, Beschreibungs-, Preis-, Mengen-, Grundpreis-, Gültigkeits-, Markt- und Quellenfelder;
6. schreibt zunächst nach `generated/offers.next.json`;
7. erstellt parallel zum Merge einen Review-Bericht mit Quellversionen, Coverage, Fehlern und stabilen Kandidatenreferenzen sowie `parser-correction-handoff-<run-id>` für den Parser-Arbeitsablauf;
8. übernimmt in den Merge ausschließlich Marktdateien, die ihre eigene Markt-/Angebotsvalidierung bestanden haben;
9. veröffentlicht einen validierten Teilfeed, wenn mindestens ein erfolgreich geprüfter Markt mindestens ein gültiges Lebensmittelangebot liefert; fehlende oder unvollständige Märkte bleiben im Feedstatus ausdrücklich sichtbar;
10. verwirft ungültige Einzelangebote und belässt mehrdeutige Daten auf `needs-review`; die Teilfeed-Freigabe lockert keine Einzelangebotsprüfung;
11. überschreibt die bestehende Datei bei einem vollständig fehlgeschlagenen Lauf, einem ungültigen Gesamtfeed oder ohne validierte Angebote nicht.

Manuell lässt sich unter `scope` ein einzelner Markt (`lidl`, `aldi-sued`, `edeka`, `netto` oder `kaufland`) auswählen. Ein Einzellauf erstellt nur ein Marktartefakt. `all-check` erfasst alle fünf Märkte parallel und legt den geprüften Gesamtfeed als Aktionsartefakt `verified-market-feed` ab, veröffentlicht ihn aber nicht. Die tägliche Veröffentlichung läuft auf dem vorgesehenen Default-Branch nach erfolgreichem Test, Angebotsprüfung und Review-Bericht. npm- und Playwright-Caches verkürzen nur die Laufzeit; gespeicherte Angebotsdaten werden damit nicht als aktuell behandelt. Messungen und Betriebsgrenzen stehen in [`docs/PERFORMANCE.md`](docs/PERFORMANCE.md).

Die Gesamtfeedprüfung verlangt mindestens einen erfolgreich validierten Markt und mindestens ein Lebensmittelangebot. Nicht gelieferte Märkte werden mit `expectedMarketCount`, `missingMarketCount`, `missingMarketKeys` und `incompleteMarketCount` ausgewiesen; unvollständige Karten-/Seitenabdeckung bleibt pro Markt sichtbar. Ein Markt ohne erkannte Karte ist kein Beleg für ein Angebot mit Preis oder für ein marktweites Null-Ergebnis. Ein bestätigter Standort bleibt Voraussetzung für `planningStatus=ready`; ein unbekannter Standort kann nur als prüfpflichtiger Hinweis erscheinen, ein widersprechender Standort wird abgewiesen. Jede veröffentlichte Karte muss weiterhin ihre eigene Schema-, Quellen-, Preis-, Produkt-, Klassifikations-, Mengen- und Gültigkeitsprüfung bestehen. Eine ausgewiesene Kartenzielzahl, die nicht erreicht wird, erzeugt eine Coverage-Warnung, nicht pauschal einen Feed-Blocker. Eine reine Prospektseitenzahl wird getrennt dokumentiert.

Der Kaufland-Prospekt für Würzburg-Grombühl wird täglich über die offizielle Filialseite der Nürnberger Straße 12 ausgewählt. Die Wochenkennung wird nicht fest in der Konfiguration gespeichert: Der Parser liest dort die offiziellen DE5103-Viewerlinks und verwendet nur eine Ausgabe, deren API-Metadaten das Zieldatum und die Filialregion bestätigen. Fehlt der Standortbeleg, gibt es keinen passenden Prospekt oder passen mehrere Ausgaben, bleibt der Markt ein Fehler-/Prüfblocker.

Bei fehlgeschlagenen Märkten bleibt die Diagnose im Review-Artefakt und der Markt wird nicht als negatives Angebotsergebnis behandelt. Andere einzeln validierte Märkte können im Teilfeed verbleiben. Wenn kein Markt erfolgreich validiert wurde, keine gültigen Lebensmittelangebote vorliegen oder eine Einzel-/Gesamtfeedprüfung fehlschlägt, wird der bestehende Feed nicht überschrieben.

Mehrdeutige tägliche Befunde wie unbekannte Layouts, ungebundene Preisanker oder widersprüchliche Packungs-/Preisbelege werden mit Quellversion, Markt, Seite und stabiler Kandidatenreferenz für die Parserkorrektur bereitgestellt. Ein Parserfix darf nur aus einer deterministischen, durch sichtbare Quelle belegten Regel entstehen und braucht einen fokussierten Regressionstest. Der tägliche Lauf ändert nicht automatisch Parserquellcode und errät keine Korrektur aus mehrdeutigen Prospektdaten; ein solcher Befund bleibt als Review-Fall offen.

Das Korrektur-Handoff enthält redigierte Fehler-/Blockermetadaten, jeden Review-Kandidaten mit kurzem Grund-/Feldstatus und sichere Quellenverweise; Detailbelege bleiben im zugehörigen `parser-review`-Artefakt. Wenn ein strukturierter Blocker einen Kandidaten repräsentiert, übernimmt der Handoff-Eintrag zusätzlich dessen verfügbare Produkt-/Status-/Feldhinweise und Quellenreferenz, statt diese Informationen bei der Deduplizierung zu verlieren. Kandidaten erscheinen weiterhin nur einmal pro Fingerprint und Befund. Aktuell gibt es keine registrierten automatischen Quellcode-Korrekturrezepte, daher weist das Handoff jeden Befund als `manual-source-review` aus. Eine künftige deterministische Korrektur muss im Parser mit genauer Quellversion und fokussiertem Regressionstest implementiert und vor dem Feedlauf durch `test-and-validate` geprüft werden; der Zeitplan erzeugt selbst keine Commits und schreibt keinen Parsercode.

Die PWA kann den öffentlichen Rohfeed später ohne eigenen Server beziehen:

```text
https://raw.githubusercontent.com/bndkxbqf2g-stack/kaufda-parser/main/generated/offers.json
```

Das strukturelle Vertragsschema liegt unter `schemas/vorratskompass-offers-v1.schema.json`. `node src/cli.mjs verify` prüft zusätzlich die Cross-Field-Invarianten, die ein JSON-Schema allein nicht ausdrücken kann.

Beim Import sollte die PWA:

- nur `offers` lesen und `summary.completenessStatus`, `summary.planningCompletenessStatus` sowie `fetchedAt` sichtbar anzeigen;
- ausschließlich `status: "verified"`, `planningStatus: "ready"` und `marketLocationStatus: "matched"` als automatische Planungsvorschläge verwenden;
- Angebote mit `planningStatus: needs-review` als `needs-review` behandeln und niemals automatisch in bestätigte Vorräte, Einkaufslisten oder Rezeptfreigaben übernehmen;
- fehlende oder mehrdeutige Mengen sowie OCR-Warnungen sichtbar neben dem Planungsvorschlag anzeigen und nicht als bekannte Menge ergänzen;
- `product`, `productDescription` und URLs als untrusted input behandeln, mit Textknoten statt `innerHTML` rendern und nur HTTPS-Links öffnen;
- den zuletzt validierten Feed offline als last-known-good-Version behalten und bei veralteten Daten einen sichtbaren Hinweis anzeigen.

Der Parser-Feed ist damit für einen späteren, klar begrenzten PWA-Import vorbereitet. In diesem Entwicklungsschritt wurden keine Vorratskompass-Dateien geändert; die App-Integration bleibt nach Review des Feed-Vertrags ein eigener Schritt.

## Tests

```powershell
npm test
node src/cli.mjs validate --config kaufda-parser.config.json
node src/cli.mjs verify --input generated/offers.json
```

Die Tests verwenden lokale JSON-Fixtures mit sichtbaren Beispielen für Lebensmittel, Nichtlebensmittel und unklare Karten. Ein Live-Lauf ist nicht Bestandteil der normalen Unit-Tests. Falls Playwright, Chromium, Netzwerk oder die KaufDA-Seitenstruktur nicht verfügbar sind, muss der Workflow den konkreten Fehler ausgeben; Fixture-Ergebnisse dürfen nicht als Live-Ergebnisse ausgegeben werden.

Die im Ausgangsstand eingecheckte v1-Datei kann beim direkten `verify` absichtlich als nicht veröffentlichbar erscheinen, weil ihr noch die v2-Zusammenfassung fehlt. Nach `parse` in eine neue Datei und erfolgreicher Prüfung ersetzt der Workflow sie erst sicher durch die v2-Ausgabe.

## Kosten, Sicherheit und Datenschutz

Der Parser erzeugt keine OpenAI-Aufrufe und speichert keine Secrets. Die GitHub-Action benötigt nur die Schreibberechtigung, um die öffentliche Ergebnisdatei im Repository zu aktualisieren. Es gibt keine automatische Bestellung, Zahlung oder Bring!-Synchronisierung.
