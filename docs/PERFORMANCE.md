# Laufzeit und Betriebsgrenzen

Stand: 22.12.2026. Ziel ist, die fünf konfigurierten Märkte nach Beginn der Verarbeitung innerhalb von 30 Sekunden zu erfassen und vollständig zu validieren. Die Messung trennt diese Verarbeitungszeit von Scheduler- und Runner-Anlaufzeit.

## Architekturänderung

Der Workflow startet die fünf Marktprozesse parallel auf einem GitHub-hosted Runner. Zuvor lagen die Märkte auf fünf Matrix-Jobs; dadurch kamen Runner-Zuteilung und unterschiedliche Setup-Zeiten zur kritischen Pfadzeit hinzu. Jetzt teilen die Prozesse npm-/Chromium-Setup und laufen gleichzeitig. Tests, Konfigurationsprüfung und `npm audit` laufen parallel zur Marktphase. Ein gemeinsamer PDF-Cache kann bei einem warmen Lauf bereits geladene Quelldateien wiederverwenden; Cacheinhalt ersetzt keine Prüfung von Quelle, Standort, Ausgabe und Gültigkeit.

Für Netto bestimmt der Parser den Pfad je Planungstag. Er berechnet die passende HZ-Woche, fragt Routingindex und konfigurierte offizielle Filialseite parallel ab und versucht anschließend mit Playwright dieselbe Filialseite. Wenn der gültige Routingindex keine spezielle Filialroute enthält, wird der offizielle Standardpfad `hz<week>_kisa` geprüft. Der Viewer muss die exakte `storeid`, eine offizielle PDF-URL, eine positive Seitenzahl und eine sichtbare Gültigkeit für den Planungstag bestätigen. Eine fehlende oder falsche Bestätigung lässt den Markt fehlschlagen.

## End-to-End-Messung

Die folgenden echten nicht veröffentlichenden `all-check`-Läufe verwenden denselben PR-Commit `3f527b0085dc4c45c426b4079c77115e8e0a3007`. Verarbeitungszeit ist `MARKET_BATCH_START` bis `MARKET_BATCH_END` im Batch-Prozess, also einschließlich aller fünf parallelen Parser und ihrer Verifikation. Workflow-Schedulerlatenz und Runner-Provisionierung sind davon getrennt.

| Cachemodus | Lauf | Start Batch | Ende Batch | Marktphase | Cachebeleg | Resultat |
| --- | --- | --- | --- | ---: | --- | --- |
| kalt | [#50981842299](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/50981842299) | 05:33:02.663Z | 05:33:13.618Z | **10,955 s** | npm-/Playwright-/PDF-Cache-Wiederherstellung übersprungen; `npm ci` und Chromium-Installationsschritt liefen | 5/5 Parse- und Einzelverifikationen erfolgreich |
| warm | [#50982204566](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/50982204566) | 05:35:22.178Z | 05:35:32.819Z | **10,641 s** | npm-, Browser- und gemeinsamer PDF-Cache getroffen | 5/5 Parse- und Einzelverifikationen erfolgreich |

Beide Verarbeitungsphasen liegen unter 30 Sekunden. Das sind einzelne GitHub-hosted Ubuntu-Läufe und keine harte Echtzeitgarantie für künftige Runner- und Quellenantwortzeiten. Der komplette Workflow dauert länger als die Batchphase. Schedulerlatenz ist ebenfalls nicht darin enthalten.

## Netto-Standardpfad und Quellbeleg

Die konfigurierte Markt-URL ist die offizielle [Netto-Filialseite Thüngersheim, Filiale 4371](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371). Sie identifiziert die gewünschte Filiale; sie ist nicht selbst der Prospektpfad. Der Parser wählt den Prospektpfad für das jeweilige Planungsdatum, indem er die passende ISO-KW aus dem offiziellen Routingindex auflöst und den Filialpfad im Viewer prüft. Falls der Index keinen Filialpfad enthält, prüft er `hz<week>_kisa` und verlangt weiterhin offizielle Viewer-Metadaten, `storeid=4371`, PDF-URL, Seitenzahl und Zieltag-Gültigkeit. Er behauptet in diesem Fall keine verifizierte Filialzuordnung.

Der öffentliche HZ52-Routingindex antwortet HTTP 200, enthält aber keinen Eintrag für Filial-ID `4371`. Die offizielle Filialseite liefert aus der VPS- und Actions-Abrufumgebung HTTP 403. Der offizielle Publitas-Standardviewer [HZ52 mit storeid 4371](https://wochenprospekt.netto-online.de/hz52_kisa/page/1?storeid=4371&_crRouted=1) lieferte auf dem VPS dagegen HTTP 200; seine Metadaten nannten die offizielle PDF mit 72 Seiten und Gültigkeit 21.12.26 bis 24.12.26. Der Actions-Kalt- und Warmlauf haben den gleichen HZ52-Pfad ebenfalls erfolgreich verarbeitet und einzeln verifiziert.

Der Standardviewer lieferte im VPS-Lesevergleich dieselbe PDF-ID auch mit einer anderen Filial-ID. Da die offizielle Thüngersheimer Filialseite nicht abrufbar ist und der Routingindex keine explizite Filialroute trägt, ist der aktuelle PDF-/Datumsbeleg stärker als zuvor, aber die Filialzuordnung bleibt schwächer belegt als ein expliziter Eintrag oder Link von der Thüngersheimer Seite. Der Parser gibt diesen Pfad deshalb als `netto-official-default-week` aus, setzt `locationStatus=unknown` und meldet keine konfigurierte Adresse als sichtbaren Quellbeleg. Der Feed-Vertrag hat nicht `complete` gemeldet und es wurde nichts veröffentlicht. Eine aktuelle, explizite Filialzuordnung bleibt offen.

Am 22.12.2026 bestätigte eine weitere VPS-Leseprüfung den aktuellen HZ52-Viewer mit HTTP 200, 207.147 Bytes und einer gesetzten Publitas-Cacheversion. Der öffentliche `spreads.json`-Endpunkt lieferte HTTP 200 und 308.036 Bytes mit 72 Spread-Einträgen; jeder Eintrag enthielt eine Originalseitenzahl. Der Viewer-JavaScript-Code fordert Produkt-Hotspots über `page/<Originalseiten>/hotspots_data.js` an. Für Einzelseiten 1, 2, 3 und 72 sowie die geprüften Doppelseitenrouten antwortete dieser Endpunkt im selben aktuellen HZ52-Pfad und auf der Publitas-Veröffentlichungsroute mit HTTP 404 (jeweils Publitas-HTML-Fehlerseite, 14.333 Bytes). Die Metadatenquelle ist damit erreichbar, aber die getestete strukturierte Produkt-/Preisquelle nicht. Sie wurde nicht als Parserquelle eingebaut; die PDF-Geometrie bleibt für Netto die verfügbare Angebotsquelle.

Der `spreads.json`-Antwortkörper enthält außerdem `text` für alle 72 Seiten (70.128 Zeichen gesamt). Die HTML-artige Markierung `<page-section>` steht auf 40 Seiten genau einmal und fasst jeweils den Seitentext zusammen; 32 Seiten enthalten sie nicht. Es gibt keine Produkt- oder Kartenobjekte. Ein lokaler Lauf des unveränderten PDF.js-Extraktors gegen die aktuelle 66.830.735-Byte-PDF (SHA-256 `e0a786af4256cadc631ec0ad8aeae84c8ffce99ae59cb4b6ddd70ce8e61da469`, 72 Seiten) fand 461 Preisanker; 73 hatten einen heuristisch gebundenen Produktnamen, 388 keinen. Auf 38 der 60 Seiten mit Preisankern blieb jeder Preisanker ohne Produktnamen. Die PDF.js-Text- und Geometrieextraktion dauerte lokal 4,820 ms; diese Einzelmessung ist kein CI- oder Kalt-/Warm-End-to-End-Benchmark. Der zusätzliche Viewer-Seitentext enthält zwar einzelne Zeichenfolgen, die im PDF.js-Text nicht vorkamen, liefert aber keine Kartenbegrenzungen und kann deshalb keine Produkt-/Preisbindung oder Vollständigkeit belegen.

Am 22.12. wurde PDF-Seite 3 der HZ52-Ausgabe visuell mit der offiziellen PDF abgeglichen. Der begrenzte, hash- und viewerpfadgebundene Extraktor liefert dort sechs exakt geprüfte Karten; die Flächenwerbung „40% sparen auf Saison-Süßware“ bleibt ohne individuelle Produkt- oder Preiswerte im Review. Der Jack-Daniels-Treffer wird zwar als sichtbare Karte verifiziert, wegen `Whiskey` aber als Nichtlebensmittel aus dem Food-Feed ausgeschlossen. Die Lorenz-Karte nennt eine Packungsgrößenspanne und bleibt deshalb `needs-review`. Das Audit ist in `manual-audit/events/2026-12-22-netto-hz52-page3-card-audit.json` festgehalten. Dieser Einzelseitenabgleich schließt keine der offenen Abdeckungslücken der übrigen 71 Seiten.

Am 22.12. wurde zusätzlich Seite 4 derselben offiziellen HZ52-PDF visuell geprüft. Vier Karten sind für genau diesen PDF-Hash, Viewerpfad und Filial-ID auf Produkt, Mehrfachpackung, Angebots-/Vor-/App-Preis, Mindestmenge und sichtbaren Grundpreis gebunden. Die beiden alkoholischen Karten (Wein und Pilsener) werden durch die Netto-Produktregeln vom Lebensmittel-Feed ausgeschlossen. Das reproduzierbare Fixture und der Regressionstest prüfen außerdem, dass ein abweichender Hash, Viewerpfad oder Store-ID keine Karte verifiziert. Das Ereignis steht in `manual-audit/events/2026-12-22-netto-hz52-page4-card-audit.json`. Auch diese vier Karten schließen keine Abdeckungslücke der übrigen 68 Netto-Seiten und belegen keine Vollständigkeit des Gesamtfeeds.

Als Laufzeitalternative wurde Tesseract.js mit deutschem Modell auf den offiziellen 1200-Pixel-Bildern der PDF-Seiten 3, 4 und 8 prototypisiert. Die drei Bilder (je 1014 × 1420) benötigten nach Initialisierung des Workers zusammen 15,864 s (7,134 / 5,418 / 3,311 s je Seite). Die OCR gab teils über mehrere Spalten zusammengezogene Zeilen und breite, überlappende Boxen zurück. Hochgerechnet auf 72 Seiten überschreitet der OCR-Schritt allein 30 s; seine Zeilen liefern zudem keine sichere Karten-/Preisbindung. Der Prototyp wurde deshalb nicht in den täglichen Lauf übernommen.

Am 22.12. wurde derselbe OCR-Ansatz zusätzlich auf der vollständigen aktuellen PDF mit vier parallelen Workern gemessen. PDF-Lesen, Rendering in 1,5-facher Auflösung (72 Bilder), Worker-/Modellstart und Erkennung benötigten **111,765 s**. Die Erkennung selbst summierte 260,257 Worker-Millisekunden; die vier Worker teilten diese CPU-Zeit, erreichten aber keine Laufzeit unter 30 Sekunden. Als grobe Qualitätsdiagnose fanden reguläre Ausdrücke im OCR-Text der Seiten 3, 4 und 8 jeweils 4, 8 und 0 Preisstrings; diese Zählung ist keine Angebotsvalidierung. Der OCR-Text der Seiten 3 und 4 war sichtbar stark vermischt, und Seite 8 enthielt keinen erkannten Preisstring. Der vollständige Parallelprototyp bestätigt daher sowohl die Laufzeit- als auch die Zuordnungsgrenze und bleibt außerhalb des Produktionspfads.

## Feed-Korrektheit

Nach der Netto-Standortkorrektur lief der nicht veröffentlichende PR-Head-All-Check [#50986654687](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/50986654687). Die fünf Märkte starteten gemeinsam um 06:04:51.251Z; die Batchphase endete nach **9,280 s**. Alle fünf Parse- und Einzelverifikationen bestanden. Netto wurde mit `routeResolutionMode=netto-official-default-week` und `locationStatus=unknown` erfasst. Der Feed blieb `incomplete`; `publish` wurde nicht ausgeführt.

Im kalten Lauf #50981842299 und warmen Lauf #50982204566 bestanden `test-and-validate`, `verify-feed` und `parser-review-report`. Beide Gesamtfeed-Prüfungen meldeten `marketCount=5`, `expectedMarketCount=5`, `missingMarketCount=0`, 1.079 erkannte Angebote und 570 Lebensmittelangebote. Sie meldeten zugleich `incompleteMarketCount=5`, `completenessStatus=incomplete`, 305 planungsbereite Angebote und 265 Angebote in Prüfung. Der Review-Bericht erstellte 1.965 manuelle Revieweinträge. `publish` blieb übersprungen.

Nach dem HZ52-Seitenaudit lief auf Commit `cb7b23508a360305baee4447af0d6677b5124910` der nicht veröffentlichende warme All-Check [#50999070161](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/50999070161). Der Batch lief von 07:20:48.859Z bis 07:20:56.933Z (**8,073 s**); 5/5 Marktparses und 5/5 Einzelverifikationen bestanden. npm-, Chromium- und PDF-Caches trafen. Der Gesamtvertrag meldete 1.085 erkannte Angebote, 575 Lebensmittelangebote und 5/5 Märkte, zugleich aber weiterhin `incompleteMarketCount=5`, `completenessStatus=incomplete` und 1.436 Reviewfälle. Netto erfasste 455 Karten und 79 Angebote. `publish` blieb übersprungen. Dieser neue Lauf bestätigt die Laufzeitgrenze für den aktuellen Code, aber nicht die Vollständigkeit oder Fehlerfreiheit der fünf Prospekte.

| Markt | Laufbeleg | Offener Vollständigkeitsnachweis |
| --- | --- | --- |
| Lidl Zellingen | 60/60 Seiten gelesen; 189 Karten geladen | `pages-read-offers-not-verified` |
| ALDI SÜD Zellingen | 41/41 Seiten; 250 Karten geladen | Quellenstatus und Abdeckung `incomplete` |
| EDEKA Zellingen | 268 Karten geladen | `offers-read-not-verified` |
| Netto Thüngersheim | 72/72 Seiten; 461 räumliche Preisanker | `pages-read-cards-not-verified`; Filialroute ohne expliziten Indexbeleg |
| Kaufland Würzburg-Grombühl | 122 Seiten; 463 Karten geladen | Viewerindex belegt keine vollständige Produkt-/Preiszuordnung; Karten bleiben review-only |

Damit ist belegt, dass alle fünf Marktprozesse innerhalb der 30-Sekunden-Grenze Daten erzeugen und ihre Einzelverifikation bestehen. Es ist **nicht** belegt, dass jedes Prospekt vollständig und jedes Angebot fehlerfrei gelesen wurde: der Feed-Vertrag weist bei allen fünf Märkten offene Abdeckungs-/Reviewzustände aus. Diese Zustände dürfen nicht zu `complete` umetikettiert werden.

## Scheduler und Architekturvergleich

Ein früherer GitHub-Schedule-Lauf war für 08:15 Europe/Berlin vorgesehen, startete laut Actions-Zeitstempel aber erst um 16:49:08 UTC, rund 9 Stunden 34 Minuten später. Das ist Schedulerverzug, keine Parserlaufzeit. GitHub dokumentiert, dass `schedule` bei hoher Last verzögert oder ausgelassen werden kann ([Scheduled workflow events](https://docs.github.com/en/actions/reference/workflows-and-actions/events/that-trigger-workflows), [Workflow troubleshooting](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows)).

| Ansatz | Befund |
| --- | --- |
| Fünf Matrix-Jobs | Frühere Messung: etwa 30,6 s kalt und 14,7 s warm. Runner-Zuteilung und getrenntes Setup lagen im kritischen Pfad. Durch den gemeinsamen Batchrunner ersetzt. |
| Gemeinsamer Runner mit fünf Kindprozessen | Umgesetzt und kalt/warm mit 5/5 Einzelprüfungen in 10,955 s bzw. 10,641 s gemessen. |
| Cache/Vorababruf | npm, Playwright und PDFs werden wiederverwendet. Das spart Setup/Transfer, belegt aber keine Aktualität und ersetzt keine Validierung. |
| Offizielle Händlerdatenquellen | Bestehende marktbezogene Quellen bleiben maßgeblich. Netto-Standardviewer ist aktuell erreichbar; die exakte Filialroute bleibt wegen HTTP 403 und fehlendem Routingeintrag unbestätigt. |
| Bezahlte Drittanbieter-API | Unabhängige APIs verlangen Schlüssel bzw. Guthaben und sind keine offizielle Nettoquelle. Nicht eingebaut. |
| Warm gehaltener Browser/Prozess auf VPS | Kein verwalteter Actions-Runner oder freigegebener Parserdienst im Projekt belegt. Ein Dienst würde Betrieb, Überwachung und Zugangsdaten erfordern und löst den Feed-Abdeckungsstatus nicht automatisch. Nicht eingerichtet. |
| Zusätzlicher Hosted Runner/Container | Kann Setupzeiten verändern, garantiert weder Schedulerstart noch Händlerantworten. Keine zusätzliche Runner-Infrastruktur aktiviert. |

### Geprüfte Drittanbieter- und Händlerdaten-Alternativen

Die [PrijsProfeet-API](https://www.prijsprofeet.de/api) beschreibt nächtlich aktualisierte Online-Angebote unter anderem für Aldi Nord/Süd, Netto und Penny. Laut Anbieter benötigt Netto einen kostenlosen, persönlich angeforderten API-Key; die Seite nennt außerdem eine Quellenangabe und weist darauf hin, dass Preise im Markt abweichen können. Sie belegt weder alle Prospektseiten noch eine filialgenaue Prospektzuordnung. Ein Schlüssel wurde nicht angefordert und die API wurde nicht in den Parser eingebaut. Sie könnte später als unabhängige Plausibilitätsquelle geprüft werden, aber nicht als Ersatzbeleg für vollständige Netto-Prospekte.

Ein öffentliches, [inoffizielles ALDI-Süd-Projekt](https://github.com/ByteSizedMarius/aldiscount) dokumentiert einen unauthentifizierten JSON-Endpunkt für aktuelle Angebote, Filialen und Preise. Es basiert auf undokumentierten, beobachteten Website-Endpunkten, kann jederzeit brechen und deckt nur ALDI SÜD ab. Es ist daher kein gemeinsamer Weg für fünf Märkte und wurde nicht als Parserabhängigkeit übernommen. Eine kostenpflichtige API oder ein neuer Zugangsdatenbedarf ist für das 30-Sekunden-Ziel nicht gerechtfertigt, solange der Engpass bei der Quellenabdeckung und sicheren Produkt-/Preiszuordnung liegt. Der Client beschreibt `promotionKey` als Angebotsstarttag und `onSaleDateDisplay` als Startdatum; laut dessen Quellcode veröffentlicht ALDI kein Angebotsende und `ValidUntil()` leitet den Samstag derselben Woche ab ([Promotions](https://github.com/ByteSizedMarius/aldiscount/blob/main/pkg/promotions.go), [Produktfelder](https://github.com/ByteSizedMarius/aldiscount/blob/main/pkg/product_structs.go)). Diese abgeleitete Samstaggrenze ist kein offizieller Einzelangebotsbeleg und passt nicht zum Viewerzeitraum des HZ52-Prospekts vom 21. bis 24.12.2026. Die API kann daher Produkt-/Preisdaten für einen Vergleich liefern, aber die 81 offenen ALDI-Enddaten nicht als bestätigte Gültigkeit ersetzen.

Für EDEKA wurde zusätzlich die alternative zentrale Mobile-API untersucht. Eine aktuelle Community-Integration beschreibt einen eigenen paginierten `/v2/offers/mobile`-Abruf und meldet lokale Marktangebote, sofern der jeweilige Händler diese dort bereitstellt. Ihr Adapter holt dafür jedoch einen App-OAuth-Token mit in der Client-Software eingebetteten App-Zugangsdaten und verwendet `curl_cffi`-Browser-Imitation; die API ist nicht öffentlich dokumentiert. Das Projekt nennt außerdem nationale Ersatzangebote, wenn ein Markt keine lokalen Prospekte in der API veröffentlicht. Der dokumentierte ältere `/eh/service/eh/offers`-Pfad gab beim einmaligen direkten Abruf für die konfigurierte Markt-ID keinen nutzbaren JSON-Response zurück (einmal HTTP 403 mit abweichendem User-Agent und einmal HTTP 404 ohne User-Agent-Override). Den Mobile-Tokenpfad haben wir nicht aufgerufen und keine Zugangsdaten übernommen. Damit ist die Alternative keine sichere Produktionsquelle für diesen Parser, bis EDEKA einen dokumentierten anonymen Zugriff oder eine freigegebene Integration bereitstellt. Quelle zur API-Implementierung und Einschränkungen: [ha-edeka](https://github.com/FaserF/ha-edeka).

Ein selbst gehosteter Runner müsste dauerhaft laufen, GitHub erreichen und gewartet werden ([Self-hosted runners](https://docs.github.com/en/actions/reference/runners/self-hosted-runners)). Ein vorhandener VPS-Desktop allein ist kein Nachweis eines eingerichteten, abgesicherten Runners. Es wurde kein Dienst, Timer oder Parserworkflow aktiviert.

## Reproduzierbare Prüfung

- Kaltlauf: `workflow_dispatch`, `scope=all-check`, `cache_mode=cold`.
- Warmlauf: derselbe Commit mit `scope=all-check`, `cache_mode=warm`; Cachetreffer in den Joblogs prüfen.
- E2E-Marktzeit: Batch-Startmarker bis Batch-Endmarker, nicht Schedulerlatenz, Runner-Provisionierung oder vollständige Workflowdauer.
- Korrektheit: alle fünf Marktartefakte und Einzelverifikationen müssen erfolgreich sein; zusätzlich muss die Gesamtfeedprüfung `complete` melden, alle fünf Märkte als vollständig abgedeckt ausweisen und keine ungeklärten Reviewfälle enthalten. `incomplete`, fehlende Märkte oder Prüfangebote gelten nicht als vollständiger Erfolg.
- Die zwei Läufe oben sind ein aktueller Benchmarkbeleg, keine Garantie über zukünftige Netz-, Quellen- oder Runnerbedingungen.

## Lokale End-to-End-Wiederholung des aktuellen PR-Stands – 2026-12-22

Der neueste Netto-/Batch-Code wurde am 22.12. mit Zieltag `2026-12-22` in einem lokalen Fünf-Prozess-Batch erneut ausgeführt. Gemessen wurde vom `MARKET_BATCH_START` bis `MARKET_BATCH_END`; anschließend wurden die fünf Einzeldateien zusammengeführt und mit dem Gesamtfeed-Vertrag geprüft. Der kalte Lauf nutzte einen neu angelegten, leeren PDF-Cache; Node-Module und Chromium waren bereits vorhanden. Der warme Lauf nutzte den vom kalten Lauf befüllten Cache. Beide Läufe hatten fünf erfolgreiche Parses und fünf erfolgreiche Einzelverifikationen:

| Lauf | Batchzeit | Gesamtfeedprüfung | Ergebnis |
| --- | ---: | --- | --- |
| kalt, leerer PDF-Cache | **33,951 s**, **35,008 s** | Schema-/Feldvalidierung erfolgreich, `completenessStatus=incomplete` | je 5/5 Parse, 5/5 Einzelverify |
| warm, derselbe PDF-Cache | **11,452 s**, **13,615 s** | Schema-/Feldvalidierung erfolgreich, `completenessStatus=incomplete` | je 5/5 Parse, 5/5 Einzelverify |

Beide kalten Läufe verfehlen die 30-Sekunden-Grenze in dieser Umgebung um 3,951 bzw. 5,008 Sekunden. Ein vorheriger lokaler Kaltlauf auf dem noch seriell verifizierenden Batchcode dauerte 30,385 s; der warme Lauf desselben Stands 12,432 s. Die Batch-Orchestrierung startet Marktverifikationen nun sofort nach dem jeweiligen Parse und überlappt sie mit den noch laufenden Märkten. Die kalten Wiederholungen zeigen zugleich, dass diese Optimierung keine harte Echtzeitgrenze gegen schwankende Quellen-/Netzwerklatenz garantiert. Die beiden warmen Läufe bleiben unter 30 Sekunden, schwanken aber ebenfalls um gut zwei Sekunden.

Beide aktuellen Läufe meldeten denselben Feedstatus: `marketCount=5`, `recognizedOfferCount=1092`, `foodOfferCount=577`, `loadedCardCount=1618`, `uncertainCount=793`, `unrecognizedCount=502`, `incompleteMarketCount=5`, `errorCount=0` und `reviewItemCount=1427`. Ein erfolgreicher Schema-/Feldvertrag belegt nicht vollständige Prospektabdeckung. Der Feed blieb `incomplete`; es wurde nichts veröffentlicht. Einzelmarktgrenzen: Lidl las 60/60 Seiten, kartenseitige Abdeckung und Filialzuordnung bleiben offen; ALDI las 41/41 Seiten, aber der Viewer lieferte nicht für jede Seite eine verifizierte Angebotskarte; EDEKA las 268 erwartete Angebotsdatensätze, 31 blieben unerkannt; Netto las 72/72 Seiten mit 448 Preisankern, aber nur zehn unabhängig geprüfte Karten; Kaufland las 122 Viewer-Seiten und ordnete 197 Karten räumlich zu, während vier Promotionsseiten keinen Produktkartenindex hatten. Details der Belege stehen im Ereignis `manual-audit/events/2026-12-22-all-market-local-e2e-pr55.json`.

Diese lokale Messung ist kein GitHub-hosted-runner-Benchmark. Sie prüft aber den gleichen Batch-/Einzelverify-/Merge-/Gesamtverify-Pfad mit den aktuellen öffentlichen Quellen. Die bisherigen GitHub-Action-Kalt-/Warmmessungen bleiben als Runnerbelege gültig, stammen jedoch von früheren Parserständen. Diese drei Läufe bezogen sich auf den damaligen Stand `cf18ec7`; der spätere aktuelle PR-Head `a0b6ae0` wurde danach separat erneut kalt und warm gemessen (siehe den untenstehenden Abschnitt).

## PDF-Textauswertung innerhalb eines Markts

Weil Kaufland den langsamsten Kaltlauf bildete, wurde die 76.767.588 Byte große offizielle Kaufland-PDF (118 physische PDF-Seiten; SHA-256 `15d4d4a4dc45465f592848e9ee0d613c11fb2a73a1ee0e924e5669418b6cab3a`) separat mit dem bestehenden seriellen PDF.js-Leser und einem Prototyp mit vier gleichzeitigen Seitenauswertungen geprüft. Seriell dauerte die Text-/Positionsauswertung 6,502 s; vier parallele Seitenarbeiter dauerten 6,779 s. Die normalisierten Text- und Positionsdaten waren identisch (SHA-256 `932f8f2a871d00bebdbbbbed96a16d133c84105bcdf5f95034a84ceb5aad9082`). Das war ein einzelner lokaler Vergleich ohne PDF-Download. Die innere PDF-Parallelisierung hat keinen gemessenen Geschwindigkeitsvorteil und bleibt deshalb außerhalb des Produktionspfads. Das Ereignis steht in `manual-audit/events/2026-12-22-kaufland-pdf-page-parallelism.json`.

Ein weiterer isolierter Kaltabruf derselben Kaufland-Ausgabe maß mit leerem PDF-Cache **14,152 s** für den PDF-Download und **7,147 s** für Text-/Positionsauswertung; der gesamte offizielle Abrufpfad dauerte 21,654 s. Die Quelle lieferte 122 Viewer-Seiten und 463 Kartenkandidaten bei bestätigtem Standort. Der 76.767.588 Byte große PDF-Transfer ist damit der größte einzeln gemessene Kaufland-Kaltlaufabschnitt. Der wiederhergestellte Cache entfernt diesen Übertragungsschritt aus dem warmen Batch; ein leerer oder veralteter Cache kann die 30-Sekunden-Grenze dagegen nicht zuverlässig einhalten. Das Ereignis steht in `manual-audit/events/2026-12-22-kaufland-cold-stage-timing.json`.


Am 22.12. wurde auch der aktuelle offizielle Kaufland-Viewerindex als mögliche PDF-Alternative geprüft. Die HTTP-200-Antwort enthielt 122 Seiten und 485 Produktlinks; die Kartenobjekte liefern Position, Titel, Produkt-ID und Detail-URL, aber keine Preis-, Packungs- oder Grundpreisfelder. Vier Promotionsseiten enthalten keinen Produktlink; darunter sind „Unsere Preiskracher“ und zwei reduzierte Geschenkset-Seiten. Eine einzelne offizielle Produktdetailseite für Schweinefilet lieferte HTTP 200 und „je kg“, aber keinen sichtbaren Euro-Preis. Das strukturierte Viewer-API allein belegt daher keine vollständigen Angebotsfelder und ersetzt die PDF samt Kartengeometrie nicht. Beleg: `manual-audit/events/2026-12-22-kaufland-viewer-structured-data-audit.json`.

## Wiederholte GitHub-Runner-Benchmarks des PR-Heads – 2026-12-22

Auf dem exakten PR-Head `cf18ec72be1a7408361bfa73de755ba86ca07ada` wurden drei nicht veröffentlichende `workflow_dispatch`-Läufe mit `scope=all-check` und Zieltag `2026-12-22` ausgeführt. Die Marktphase beginnt mit `MARKET_BATCH_START` und endet mit `MARKET_BATCH_END`; sie umfasst alle fünf parallelen Parses und Einzelverifikationen, nicht Runner-Zuteilung, Setup oder Feed-Merge. Die beiden kalten Läufe stellten keinen npm-, Chromium- oder PDF-Cache wieder her. Beim warmen Lauf belegen die Joblogs Treffer für npm, Playwright und den gemeinsamen PDF-Cache.

| Cachemodus | GitHub Actions-Lauf | Marktphase | Parse / Einzelverify | Vollständiger Feedvertrag |
| --- | --- | ---: | --- | --- |
| kalt | [#51018281456](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51018281456) | **12,862 s** | 5/5, 5/5 | erfolgreich geprüft, `incomplete` |
| warm | [#51018914451](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51018914451) | **10,353 s** | 5/5, 5/5 | erfolgreich geprüft, `incomplete` |
| kalt, Wiederholung | [#51019324875](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51019324875) | **11,101 s** | 5/5, 5/5 | erfolgreich geprüft, `incomplete` |

Alle drei Läufe hatten `publish` übersprungen. Der Gesamtvertrag meldete jeweils fünf vorhandene Märkte, aber `incompleteMarketCount=5`, `recognizedOfferCount=1092`, `uncertainCount=793`, `unrecognizedCount=502`, `errorCount=0` und `reviewItemCount=1427`. Ein erfolgreicher Feld-/Schemavertrag ist damit kein Beleg für vollständige Prospektabdeckung oder fehlerfreie Produkterkennung. Es wurde kein Feed veröffentlicht.

Die Startmarke folgte 47 bis 57 Sekunden nach dem `workflow_dispatch`-Zeitstempel. Das ist eine gemeinsame Dispatch-, Queue-, Runner- und Setup-Latenz und wird nicht zur 30-Sekunden-Marktphase gerechnet. Eine reine Schedulerlatenz lässt sich aus diesen manuellen Läufen nicht ableiten; der tägliche Schedule-Start ist weiterhin separat zu beobachten.

Zur Abgrenzung wurde derselbe PR-Code lokal in einem frischen, isolierten Worktree mit leeren Ausgabeordnern ausgeführt: kalt **30,536 s**, warm **14,509 s**; jeweils 5/5 Parses und 5/5 Einzelverifikationen, Gesamtfeedvertrag erfolgreich geprüft und unvollständig. Die lokale Kaltmessung überschritt das Ziel um 0,536 s. Das zeigt, dass die Actions-Messung nicht auf beliebige Ausführungsumgebungen übertragbar ist.

Ein gezielter HTTP-Range-Prototyp gegen die offizielle 76.767.588-Byte-Kaufland-PDF erhielt auf `Range: bytes=0-1023` HTTP 200 ohne `Content-Range` oder `Accept-Ranges`; der Server lieferte den vollständigen PDF-Body. Bereichsabruf kann diesen Kalttransfer daher nicht verkürzen und wurde nicht eingebaut. Die Cache-Wiederverwendung bleibt die gemessene Beschleunigung für warme Läufe; bei nicht verfügbarem Cache hängt der Kaltlauf weiterhin von externen Quellen und Runnerleistung ab. Rohmessungen stehen in `manual-audit/events/2026-12-22-cold30-repeat-benchmark.json`.

## Fail-closed-Veröffentlichung

Bei der Prüfung des täglichen `scope=all`-Pfads zeigte sich, dass dessen bisherige Freigabe einen Feed mit `completenessStatus=incomplete` nicht blockierte, solange es mindestens ein Lebensmittelangebot gab. Der vorgeschaltete Feedvertrag gab dabei nur Warnungen aus. Der Workflow prüft jetzt vor Dateiübernahme und Git-Push `scripts/feed-publication-guard.mjs` gegen alle in der Konfiguration erwarteten Märkte. Der Guard verlangt vollständige Markt- und Standortabdeckung, verfügbare Quellen, null fehlende Märkte, Fehler, unsichere oder nicht erkannte Angebote sowie null Reviewfälle; auch Angebotsstatus und Reviewflags werden geprüft.

Ein direkter Test mit dem aktuellen Fünf-Markt-Feed ergab 39 Sperrgründe. Damit wird ein Feed wie der gemessene `incomplete`-Stand vor `mv generated/offers.next.json generated/offers.json` und vor `git push` abgewiesen. Unit-Tests prüfen einen vollständigen Freigabefall, den aktuellen unvollständigen Fall sowie fehlende Märkte und ein einzelnes `needs-review`-Angebot. Die Details stehen in `manual-audit/events/2026-12-22-publication-guard.json`.

## EDEKA-Preisabdeckung

Ein einmaliger aktueller Abruf der offiziellen Zellinger EDEKA-Angebotsseite wurde über den vorhandenen Adapter geprüft. Für die gültige Ausgabe `2026-12-21` bis `2026-12-26` stimmten `expectedCardCount` und `loadedCardCount` mit 268 überein; 31 Karten trugen jedoch keinen numerischen `promotion_item_price` und der sichtbare Kartentext lieferte keinen Preisanker. Beispiele sind PAYBACK-Punkteangebote sowie Karten mit dem Text „Aktion“ ohne Preis. Der Parser bewahrt sie als Reviewfälle und erfindet keine Preise. Die gemessene Quelle bleibt deshalb unvollständig, bis ein offizieller Preisbeleg oder ein geprüfter kartengebundener Bildbeleg vorliegt. Snapshot-Hash und Stichproben stehen in `manual-audit/events/2026-12-22-edeka-unpriced-promotions.json`.

## KaufDA-Fallback als alternative Nettoquelle

Der konfigurierte KaufDA-Fallback wurde isoliert geprüft. Die Suchseite antwortete HTTP 200 und zeigte zwei Netto-Treffer; der aktuelle Treffer war nach der bestehenden Gültigkeitsbewertung eindeutig. Nach dem Öffnen landete der Browser jedoch auf einer KaufDA-Fehleransicht („Es gab ein Problem mit der Verbindung“), ohne Angebotsreiter oder sichtbare Angebotskarten. Ein Fallback-only-Prototyp mit kontrolliertem Ausfall der offiziellen Netto-Hosts lieferte deshalb null Karten und `sourceStatus=failed`. Das ist ein einmaliger Abrufbefund, keine Aussage über dauerhafte KaufDA-Verfügbarkeit; der Fallback kann den offiziellen Netto-PDF-Pfad derzeit nicht belegen oder ergänzen. Details: `manual-audit/events/2026-12-22-kaufda-fallback-probe.json`.

Die vom Nutzer genannte offizielle Filialseite ist als Netto-Quelle für `storeid=4371` konfiguriert. Der Parser wählt den Wochenpfad selbst anhand des Zieldatums: Routingindex, eindeutiger aktueller Viewer-Link der Filialseite, danach nur bei einem gültigen Index ohne Filialschlüssel der Standard-Wochenpfad. Anschließend muss der Viewer PDF-URL, Seitenzahl, Filial-ID und Gültigkeit bestätigen. Ein lokaler Probeabruf für den Planungstag `2026-12-23` konnte in dieser Codex-Ausführungsumgebung Routingindex und Filialseite nicht abrufen; das ist kein Beleg für allgemeine Nichterreichbarkeit. Die unabhängigen nicht veröffentlichenden Live-E2E- und PDF-Audits vom `2026-12-22` bestätigen für den 22.12. den gültigen Standardviewer `hz52_kisa` mit `storeid=4371`, 72 PDF-Seiten und Gültigkeit 21.–24.12.26. Weil dieselbe PDF-ID auch mit einer anderen Filial-ID ausgegeben wurde und weder der Routingindex noch die offizielle Filialseite einen expliziten Filialpfad belegte, bleibt `locationStatus=unknown`; die Prospektwoche ist bestätigt, die Zuordnung genau zu Filiale 4371 nicht. Der ältere Web-Crawl mit HZ33 ist veraltet und wird nicht verwendet.

## Gemeinsames Zeitbudget des Markt-Batches

`MARKET_BATCH_START` beginnt die gemeinsame Standardfrist von 30.000 ms für alle parallelen Marktprozesse und deren Einzelverifikationen. Der Parser beendet verbleibende Prozessgruppen vor Fristablauf mit einer kurzen Aufräumreserve, schreibt Timeout-Diagnosen und übernimmt betroffene Märkte nicht nach `generated/verified-parts/`. Ein abgelaufener Batch endet fehlerhaft; der Fail-closed-Feedguard verhindert damit die Veröffentlichung. Das begrenzt die Verarbeitungszeit auch bei Hängern, garantiert aber keine vollständige Prospektabdeckung bei langsamen, fehlenden oder mehrdeutigen Quelldaten.

## VPS-Ausführungsweg – erneute Bestandsaufnahme

Am `2026-12-22` wurde die sichtbare VPS-SSH-Sitzung als `codexadmin` auf `vmd214573` lesend geprüft. In `/home/codexadmin/.codex/worktrees` und `/opt/central-hub` wurde bis Tiefe 4 kein KaufDA-Parser-Checkout gefunden; passende GitHub-Runner-/Parser-Services oder -Timer wurden weder im Benutzer- noch im Systembereich gefunden. Der separate VPS-Health-Endpunkt meldete `status=unavailable` und `outbound_https=failed`. Damit ist derzeit kein vorhandener Always-on-VPS-Runner als produktive Alternative belegt; dort wurde nichts aktiviert oder geändert. Die messbare Ausführungsbasis bleibt GitHub Actions.


## Tatsächlich beobachtete Schedule-Latenz – 2026-12-22

Die Actions-API wurde am 22.12.2026 um 10:20:14 UTC erneut geprüft. Der Workflow auf `main` SHA `30d4840d55a85bf6b5ff106ff4cd99a5bd6e1b58` hatte zwei UTC-Trigger (`15 6 * * *` und `15 7 * * *`) für die 08:15-Berliner Ausführung. Am 21.12. wurde der 06:15-Trigger erst um 15:20:48 UTC gelistet (9 h 5 min 48 s später); der Scope-Selektor erkannte ihn als außerhalb des Tagesfensters und übersprang die Märkte. Der 07:15-Trigger wurde erst um 16:49:08 UTC gelistet (9 h 34 min 8 s später) und startete den Tageslauf.

Die Selektor-Runnerlogs des aktiven Laufs begannen um 16:49:17 UTC, neun Sekunden nach Run-Erstellung. Die fünf Matrix-Runner starteten ab 16:49:56 UTC; ihre Parse-Kommandos begannen zwischen 16:50:14.208 und 16:50:18.849 UTC, also 66,2–70,8 Sekunden nach Run-Erstellung. Diese Intervalle sind Runnerzuteilung, Setup und Jobanlauf. Sie gehören nicht zur Markt-Verarbeitungszeit `MARKET_BATCH_START` bis `MARKET_BATCH_END`.

Bei einer zweiten Actions-Abfrage um 10:35:09 UTC war weiterhin kein Schedule-Run des 22.12. gelistet; der aktive Wintertrigger war für 07:15 UTC vorgesehen (3 h 20 min 9 s zuvor). Auch dies ist eine Momentaufnahme, kein Beweis, dass GitHub den Lauf endgültig ausgelassen hat. Die erste Abfrage war um 10:20:14 UTC. Die beobachteten Läufe liefen auf `main` mit dem damaligen Matrix-Workflow. Sie belegen die Scheduler- und Runnerlatenz dieses Bestands, nicht die Verarbeitungszeit des neuen PR-Batchcodes. Vollständige IDs, Zeitpunkte und Zuordnung: [Schedule-Latenzereignis](../manual-audit/events/2026-12-22-github-schedule-latency.json).


## Aktueller PR-Head: kalter und warmer Fünf-Markt-Benchmark – 2026-12-22

Auf dem aktuellen PR-Head `a0b6ae0c7aac87ce32450b3d66398a6957b82cbb` wurden zwei nicht veröffentlichende `workflow_dispatch`-Läufe mit `scope=all-check` und Zieltag `2026-12-22` ausgeführt. Die Marktphase ist exakt `MARKET_BATCH_START` bis `MARKET_BATCH_END`, mit fünf parallelen Parses und Einzelverifikationen.

| Modus | Lauf | Start Batch | Ende Batch | Marktphase | Parses / Einzelverify | Feedvertrag |
| --- | --- | --- | --- | ---: | --- | --- |
| kalt | [#51033979538](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51033979538) | 10:28:05.941Z | 10:28:22.780Z | **16,838 s** | 5/5, 5/5 | Prüfung erfolgreich, `incomplete` |
| warm | [#51034457646](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51034457646) | 10:30:55.957Z | 10:31:04.794Z | **8,836 s** | 5/5, 5/5 | Prüfung erfolgreich, `incomplete` |

Die Laufzeit liegt in beiden beobachteten Läufen unter 30 Sekunden. Das ist ein belastbarer Nachweis für diese zwei GitHub-hosted-runner-Läufe, aber keine harte Garantie für spätere Quellenantworten oder Runnerbedingungen. Der Kaltlauf übersprang die npm-, Playwright- und PDF-Cachewiederherstellung und lud Chromium/FFmpeg neu. Der Warmlauf traf npm- und Playwright-Caches sowie einen bestehenden PDF-Cache (Restore-Key aus Lauf #51018914451); der Kaltlauf hatte diese Caches nicht befüllt.

Die Zeit von Run-Erstellung bis Batchstart betrug zusätzlich 44,941 s im Kaltlauf und 67,957 s im Warmlauf. Das sind Dispatch-, Queue-, Runner- und Setupzeiten und gehören nicht zur 30-Sekunden-Marktphase. Beide Workflows endeten erfolgreich, aber der Gesamtfeed blieb bei `completenessStatus=incomplete`: 5 unvollständige Märkte, 1.427 aggregierte Reviewfälle, 793 unsichere und 502 nicht erkannte Angebote. Das vollständige Reviewartefakt desselben Laufs zählt zusätzlich 1.797 einzelne Reviewblocker; die Kennzahlen verwenden unterschiedliche Aggregationen. Veröffentlichung war in beiden Läufen übersprungen. Laufzeit erfüllt daher noch nicht das vollständige Ziel; die Fehlerfreiheit und vollständige Abdeckung sind weiterhin widerlegt.

Rohdaten: [Benchmarkereignis](../manual-audit/events/2026-12-22-pr55-head-benchmark-a0b6ae0.json).


## Reviewblocker nach Markt – Lauf #51034457646

Das vollständige Reviewartefakt wurde ohne Kürzung ausgewertet (`reviewDataComplete=true`, `reviewItemsTruncated=false`). Es enthält 1.797 einzelne Reviewblocker bei 1.413 Kandidaten. Ein Kandidat kann mehrere Blocker tragen; deshalb sind Blockerzahlen nicht mit Angebots- oder Fallzahlen gleichzusetzen.

| Markt | Karten | erkannte | unsicher | nicht erkannt | Reviewblocker | Häufigste Blocker |
| --- | ---: | ---: | ---: | ---: | ---: | --- |
| Lidl Zellingen | 189 | 155 | 102 | 10 | 338 | Preisanker ohne Kartenbindung (135), unsichere Lebensmittelklassifikation (70), Reviewgrund fehlt (59) |
| ALDI SÜD Zellingen | 250 | 250 | 78 | 0 | 274 | Reviewgrund fehlt (86), Gültigkeit unvollständig (72), unsichere Klassifikation (53) |
| EDEKA Zellingen | 268 | 237 | 28 | 31 | 89 | Reviewgrund fehlt (33), Preis fehlt (30), unsichere Klassifikation (16) |
| Netto Thüngersheim | 448 | 86 | 411 | 362 | 773 | Produkt/Preis nicht eindeutig gebunden (391), Produktname fehlt/mehrdeutig (319), unsichere Klassifikation (48) |
| Kaufland Würzburg | 463 | 364 | 174 | 99 | 323 | Preis fehlt (91), unsichere Klassifikation (90), Reviewgrund fehlt (63) |

Die Netto-URL und Filial-ID 4371 wurden beim Lauf verwendet; der Resolver wählte den Wochenpfad `hz52_kisa` und las 72/72 PDF-Seiten. Die Filialzuordnung blieb dennoch `unknown`, weil der aktuelle Routingbeleg die individuelle Filialverknüpfung nicht bestätigte. Von 448 erfassten Karten waren 86 erkannt und 411 weiterhin unsicher; damit ist die Prospektabdeckung trotz korrekter Pfadauswahl nicht vollständig belegt. Der PDF-Text lieferte für viele Karten keine eindeutige räumliche Produkt-Preis-Bindung. Diese Fälle bleiben gesperrt.

Vollständige Zähler und Blockertypen: [Reviewzusammenfassung](../manual-audit/events/2026-12-22-pr55-head-review-summary-51034457646.json). Quellen-/Pfadmetadaten und Benchmarkzeiten stehen weiterhin im [Benchmarkereignis](../manual-audit/events/2026-12-22-pr55-head-benchmark-a0b6ae0.json).

## Netto: aktuelle Route und alternative Viewer-Daten – 2026-12-22

Die angegebene offizielle Filialseite für `storeId=4371` antwortete aus dieser Parser-Ausführungsumgebung mit HTTP 403. Der aktuelle HZ52-Routingindex war mit HTTP 200 erreichbar, enthielt 2.461 Filialschlüssel, aber keinen Eintrag `4371`. Der direkte offizielle Wochenviewer für `hz52_kisa` antwortete mit HTTP 200, bestätigte `storeid=4371`, 72 Seiten und Gültigkeit 21.–24.12.2026. Die PDF-Prüfsumme stimmte mit dem bereits geprüften Lauf überein. Das bestätigt den aktuellen Wochenpfad, aber weiterhin keine unabhängige Thüngersheim-spezifische Prospektzuordnung.

Als alternative strukturierte Datenquelle wurde der vom Publitas-Viewer selbst verwendete `hotspots_data.json`-Endpunkt über alle 72 Seiten gelesen. Alle Abrufe antworteten erfolgreich. Die 122 Hotspots enthielten 31 Bilder, 16 Videos, 68 externe Links und sieben Produkt-Hotspots. Alle sieben Produkt-Hotspots lagen auf den Seiten 64–65 und nannten Fitnessgeräte; sie enthielten keine Angebotspreise oder Packungsgrößen und liefern keine strukturierte Lebensmittelkartenquelle. Daher ist daraus keine zusätzliche Netto-Food-Karte sicher ableitbar.

Rohbeleg: [Netto-Routen- und Hotspot-Audit](../manual-audit/events/2026-12-22-netto-live-route-and-hotspots.json). Die Hotspotdaten verbessern die 391 unklaren Produkt-/Preisbindungen und 319 fehlenden oder mehrdeutigen Produktnamen nicht. Die 30-Sekunden-Benchmarks bleiben bestehen, aber die Netto-Vollständigkeit ist nicht belegt.

### Publitas REST API v1 als alternative Produktquelle

Die offizielle [Publitas REST API v1](https://developers.publitas.com/docs/rest-v1.html) ist laut Dokumentation unauthentifiziert und kann Veröffentlichungsdaten, Spreads, Hotspots sowie über einen Produkt-Endpunkt Produktname, Beschreibung und Preise bereitstellen. Das wäre grundsätzlich ein leichterer strukturierter Abruf als PDF-OCR. Für den aktuellen Netto-HZ52-Viewer wurde jedoch bereits der vom Viewer verwendete öffentliche `hotspots_data.json`-Pfad über alle 72 Seiten gelesen: Die sieben Produkt-Hotspots liegen ausschließlich auf den Seiten 64–65 und betreffen Fitnessgeräte; die übrigen 115 Hotspots sind Bilder, Videos oder Links. Es gibt damit keinen Beleg für strukturierte Lebensmittel-Angebotskarten in dieser Veröffentlichung.

Die API-Dokumentation erwartet `group_slug` und `publication_slug`; die HZ52-URL auf dem Netto-Custom-Host belegt diese Kennungen nicht. Aktuelle Suchindex-Treffer aus einer Publitas-Netto-Gruppe zeigen zudem verschiedene „TEST“-Publikationen und regional abweichende Handzettel, etwa die Variante mit „Kulmbach, Bayern“ ([Beispiel](https://view.publitas.com/netto-marken-discount-wdqqbe3d64pa/handzettel-kw-52-cosb/)). Diese Treffer sind keine Quelle für Filiale 4371. Der konkrete REST-v1-Endpunkt und dessen Produktdaten wurden nicht live verifiziert; daraus folgt keine Produktionsquelle und keine Aufwertung des Netto-Status. Die API bleibt eine dokumentierte, aber für diesen aktuellen Prospekt nicht belegte Möglichkeit.


## Aktueller PR-Head: zusätzlicher warmer Fünf-Markt-Benchmark – 2026-12-22

Auf PR-Head `93f455a9a463a1cb04af48d6008c70e769489282` lief der nicht veröffentlichende All-Check [#51042492208](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51042492208). Die fünf Marktprozesse starteten gemeinsam um `11:11:30.319Z` und waren einschließlich Einzelverifikation um `11:11:40.500Z` fertig: **10,181 s**. Alle fünf Parses und alle fünf Einzelverifikationen bestanden. Die Run-Erstellung war um `11:10:52Z`; die zusätzliche Dispatch-/Runner-/Setupzeit bis zum Batchstart betrug **38,319 s**. Sie ist nicht Teil der 30-Sekunden-Verarbeitungsgrenze.

Der Feedvertrag meldete 1.092 erkannte Angebote, 793 unsichere, 502 nicht erkannte und 1.427 aggregierte Reviewfälle. Alle fünf Märkte blieben `incomplete`; Veröffentlichung wurde übersprungen. Netto wählte anhand des Zieldatums den aktuellen Wochenpfad `netto-official-default-week` für `storeid=4371` und las 72/72 PDF-Seiten. Die explizite Zuordnung zur Filiale Thüngersheim blieb `unknown`; 448 Karten ergaben 86 erkannte, 411 unsichere und 362 nicht erkannte Kandidaten. Der Nutzerhinweis zur angegebenen Filialseite ist damit umgesetzt: der Parser bestimmt den Wochenpfad zur Laufzeit und akzeptiert den Standardpfad nur nach Viewer-, PDF-, Seitenzahl-, Filial-ID- und Gültigkeitsprüfung. Ohne belegte Filialroute behauptet er keine Filialzuordnung.

Im EDEKA-Ergebnis waren 268/268 Karten geladen. Die neue Erfassung bewahrte sieben sichtbare Rabattangaben (15–30 %, einschließlich zweier „mindestens 30 %“-Aktionen und einer App-Aktion) in Review-Evidenz; bei allen blieb der Angebotspreis `null`. Dies verbessert die Feldtreue, belegt aber weder den fehlenden Preis noch eine vollständige Prospektabdeckung. Details und Rohzähler: [Benchmarkereignis](../manual-audit/events/2026-12-22-pr55-head-warm-benchmark-51042492208.json).

Ein anschließender Kaltlauf auf demselben PR-Head [#51043400088](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51043400088) übersprang die Cachewiederherstellung. Die Marktphase dauerte **18,521 s** (11:16:14.535–11:16:33.057Z); 5/5 Parses und 5/5 Einzelverifikationen bestanden. Die Run-Erstellung (11:15:29Z) bis zum Batchstart dauerte 45,535 s zusätzlich. Damit liegen Kalt- und Warmlauf auf demselben aktuellen Head mit 18,521 s und 10,181 s unter dem 30-Sekunden-Ziel. Der Kaltlauf bestätigte denselben Vertragsstatus `incomplete` mit fünf unvollständigen Märkten; Veröffentlichung war übersprungen. Dieser Lauf belegt die Laufzeit unter den zwei beobachteten Runnerbedingungen, nicht Fehlerfreiheit oder vollständige Angebotsabdeckung. [Kaltlauf-Audit](../manual-audit/events/2026-12-22-pr55-head-cold-benchmark-51043400088.json).

## Reviewgründe aus strukturierten Belegen ableiten

Der vollständige Reviewbericht des Kaltlaufs enthielt 247 als `review-candidate-without-reason` markierte Kandidaten, obwohl deren normalisierte Angebote Feldstatuswerte enthielten. Die Berichtserzeugung leitet jetzt konkrete Gründe ausschließlich aus fehlenden Preis-/Produkt-/Packungs-/Gültigkeitsfeldern, unbestätigter Produktabbildung, Klassifikationsgründen und bereits erfassten Preisbelegen ab. Auf demselben eingefrorenen Markt-Batch-Artefakt sank die Zahl dieser generischen Befunde auf 67 (−72,9 %). Die einzelnen Reviewblocker stiegen zugleich von 1.797 auf 1.804, weil ein Kandidat mehrere konkrete Feldlücken tragen kann. Die 67 verbliebenen Fälle haben aus den verfügbaren Feldern keinen hinreichend eindeutigen Einzelgrund und bleiben explizit Reviewfälle. Das ändert keine Angebotswerte oder Marktvollständigkeit. Der Replay-Beleg und die Zähler stehen im [Reviewgrund-Audit](../manual-audit/events/2026-12-22-review-reason-derivation-audit.json).

## ALDI: offizielle Produktkategorien aus Viewer-Hotspots

Eine lesende Prüfung der 22 offiziellen ALDI-Hotspot-Endpunkte für den aktuellen HZ52-Prospekt lieferte 207 strukturierte Produkte und keine HTTP-Fehler. Das `productType`-Feld enthält eindeutige Kategorien. Die Parserkarte bewahrt diesen Wert nun separat als `sourceCategory`; bekannte Lebensmittelkategorien wie Gemüse, Konserven, Käse, Fisch, Backwaren und Süßwaren liefern eine starke offizielle Klassifikationsgrundlage. Wein- und Sektkategorien bleiben Nichtlebensmittel. Im vorherigen Parserlauf konnten dadurch sieben von 78 unsicheren ALDI-Kandidaten einer offiziellen Lebensmittelkategorie und zwei einer offiziellen Nichtlebensmittelkategorie zugeordnet werden. 69 Kandidaten haben keine passende Kategorie oder keine Produkt-ID-Zuordnung.

Die häufige ALDI-`customLabel1`-Angabe wie `21.12.` belegt nur den Angebotsstart. Der Parser leitet daraus kein Gültigkeitsende ab. Im aktuellen All-Check hatten 81 der 118 normalisierten ALDI-Food-Angebote keine vollständige Gültigkeit (80 eindeutige Produkt-IDs); der Reviewbericht wies 144 einzelne Validitätsblocker aus, weil einzelne Produkte in mehreren Kandidatenströmen vorkommen. Diese Fälle bleiben im Review und halten ALDI unvollständig. Quellenbelege, Zuordnungszähler und Grenze: [ALDI-Kategorieaudit](../manual-audit/events/2026-12-22-aldi-official-product-category-coverage.json).

## Aktueller PR-Head: Fünf-Markt-Benchmark nach ALDI-Kategoriefix

Auf Head `d8adfb6c2e2945622fb6138e4e655c7a232a7d72` wurden erneut ein nicht veröffentlichender Kalt- und Warmlauf mit fünf parallelen Parses und Einzelverifikationen ausgeführt.

| Modus | Lauf | Marktphase | Parses / Einzelverify | Dispatch bis Batchstart | Feedvertrag |
| --- | --- | ---: | --- | ---: | --- |
| kalt | [#51047782019](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51047782019) | **11,936 s** | 5/5, 5/5 | 42,347 s | `incomplete`, Veröffentlichung übersprungen |
| warm | [#51047366298](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51047366298) | **9,329 s** | 5/5, 5/5 | 51,126 s | `incomplete`, Veröffentlichung übersprungen |

Im Feed wurden 584 Lebensmittelangebote erkannt, sieben mehr als vor dem ALDI-Kategoriefix; die Zahl unsicherer Angebote sank von 793 auf 784. Die ALDI-Seitenabdeckung blieb 41/41 bei 250 Karten; sieben zusätzliche offizielle Food-Kategoriebelege und zwei explizite Wein-Kategorien veränderten die ALDI-Zähler auf 118 Food, 69 unsicher und 63 abgelehnt. Trotzdem blieben alle fünf Märkte unvollständig, mit 1.425 aggregierten Reviewfällen. Das belegt Laufzeit und konkrete Klassifikationswirkung unter diesen Läufen, nicht vollständige Prospektabdeckung oder fehlerfreie Marktdaten. Der [Kalt-/Warm-Audit](../manual-audit/events/2026-12-22-pr55-head-aldi-category-benchmark.json) enthält die Batchzeiten und Feedzähler.


## ALDI-Hotspotabrufe begrenzt parallelisiert – 2026-12-22

Der offizielle ALDI-Viewer stellt je Doppelseite einen Hotspot-JSON-Abruf bereit. Bisher erfolgten die 22 Abrufe der HZ52-Ausgabe nacheinander. Der Parser startet sie jetzt mit höchstens vier gleichzeitigen Anfragen und verarbeitet die Antworten anschließend in stabiler Seitenreihenfolge. Einzelne Abruffehler bleiben explizite Fehler für die jeweilige Seite; sie werden nicht als leere, erfolgreich gelesene Seite gewertet. Regressionstest: Parallelitätslimit und geordnete Ergebnisliste.

Auf PR-Head `5723dab122c525de431c1b66f00a60e2faddc745` liefen zwei nicht veröffentlichende All-Checks für den 22.12.2026:

| Modus | Lauf | Marktphase | Parses / Einzelverify | Startlauf bis Batchstart | Cache |
| --- | --- | ---: | --- | ---: | --- |
| kalt | [#51055477421](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51055477421) | **11,439 s** | 5/5, 5/5 | ca. 43 s | npm-, Browser- und PDF-Cache nicht wiederhergestellt |
| warm | [#51055484254](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51055484254) | **9,860 s** | 5/5, 5/5 | ca. 120 s | npm-, Playwright- und PDF-Cache erfolgreich wiederhergestellt |

Die zweite Laufzeit ist die Verarbeitung ab `MARKET_BATCH_START`; die zusätzliche Zeit bis zum Batchstart umfasst GitHub-Dispatch, Warteschlange, Runnerzuteilung und Setup. Der warme Lauf wartete wegen der gleichen Branch-Concurrency-Gruppe, daher ist seine Startlatenz nicht mit der kalten gleichzusetzen. Der zuvor gemessene kalte Lauf auf Head `d8adfb6` dauerte 11,936 s. Die neuen Werte liegen darunter, beweisen wegen wechselnder Runner- und Quellenbedingungen aber keinen isolierten Geschwindigkeitsgewinn allein durch die ALDI-Änderung. Die ALDI-Parserprozesszeit sank zwischen den beiden kalten Läufen von ungefähr 11,25 s auf 10,41 s; für eine belastbare Ursachenmessung wären wiederholte Läufe auf unverändertem Runner nötig.

Die Feedprüfung blieb auf beiden Läufen erfolgreich, aber der Feed blieb `incomplete`: 5/5 Märkte, 584 erkannte Lebensmittelangebote, 784 unsichere, 502 nicht erkannte und 1.425 aggregierte Reviewfälle. Alle fünf Märkte blieben unvollständig; Veröffentlichung war übersprungen. Die Parallelisierung verbessert die Laufzeitreserve, sie löst keine fehlenden Angebotsfelder oder Mehrdeutigkeiten. CI einschließlich Tests, Konfigurationsvalidierung und Produktionsabhängigkeits-Audit bestand auf diesem Head.


## Lidl-Seiten-4-Regression und erneuter End-to-End-Lauf (22.12.2026)

- Der offizielle Lidl-Prospekt vom 21.–26.12.2026 enthielt auf PDF-Seite 4 sichtbare Produktnamen oberhalb der Preisanker. Der generische Rasterleser erkannte „Bauerngurken“, 750 g und 2,49 € nun aus derselben Karte; ein Heftfuß „DHZ – 52/2026“ wird nicht mehr als Produktname ausgegeben. Ein exakter PDF-Textlayer-Fixture und Regressionstest sichern die Zuordnung; ohne belastbare Karte bleibt der Eintrag offen. Das ersetzt keine vollständige visuelle Prospektabdeckung.
- Lokale Prüfung nach dieser Änderung: Lidl-Tests 41/41 bestanden, gesamte Suite 18/18 bestanden; `git diff --check` erfolgreich.
- Neuer kalter All-Check [Run #51059876767](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51059876767): `MARKET_BATCH_START` bis `MARKET_BATCH_END` **9,328 s**, 5/5 Parsings und 5/5 Einzelverifikationen. npm-, Playwright- und PDF-Caches wurden nicht wiederhergestellt. GitHub-Workflow-Erstellung bis Batchstart betrug zusätzlich ca. **40 s**.
- Der technische Feedvertrag blieb trotzdem `incomplete`: alle 5 Märkte unvollständig; 584 klassifizierte Lebensmittelangebote, 784 unsichere, 502 nicht erkannte, 1.425 Reviewfälle. Es gab 0 Parserfehler. `publish` wurde übersprungen; die erfolgreiche Feed-Prüfung bedeutet keine Vollständigkeit.
- Warmer Folgebenchmark [Run #51059882208](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/51059882208): **8,123 s** Batchzeit, 5/5 Parsings und 5/5 Einzelverifikationen. npm-, Playwright- und PDF-Caches wurden getroffen. Workflow-Erstellung bis Batchstart: ca. **121 s**, vor allem wegen der seriellen Concurrency-Warteschlange; diese Latenz liegt außerhalb des Batchfensters.


## Netto: generischer Preisanker-Filter verworfen – 22.12.2026

In einem isolierten, main-basierten Arbeitsbaum wurde ein allgemeiner Geometrieansatz geprüft, der kleine einteilige Beträge in der Nähe großer, aus mehreren PDF-Textobjekten zusammengesetzter Preise als Referenzpreise statt als eigene Angebotsanker ausblendet. Auf den vorhandenen aktuellen Netto-Fixtures sank die rohe Ankerzahl dadurch auf Seite 1 von 16 auf 12, auf Seite 2 von 13 auf 7 und auf Seite 3 von 23 auf 9. Der Ansatz entfernte dabei auch Kandidaten, die die bestehenden Regressionen bewusst im Review halten, solange weder Angebotsart noch Preisrolle belegt ist. Drei der 24 Netto-Regressionstests schlugen mit abweichender Kandidatenzahl fehl. Die Änderung wurde verworfen; der Produktionsparser und seine Regressionen blieben unverändert und der Netto-Testlauf bestand anschließend 24/24.

Die Größenrelation allein trennt Aktionspreis, Vorpreis, App-Preis und weitere Preisstufen nicht. Künftige Zuordnungen müssen die zusätzlichen Beträge innerhalb derselben sichtbaren Kartenregion mit einer belegten Preisrolle erhalten; eine bloße Filterung könnte Information verlieren oder den falschen Preis als Angebotspreis ausgeben.
