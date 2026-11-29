# Vorratskompass-Angebotsfeed – Work-Übergabe

## Neuester Prüfstand: all-check #46285594863

PR [#23](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23) bleibt **Draft**. Der fachliche Code-Head bleibt [`212ef7b125ec6ab55198a81f167366505dfa5547`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/212ef7b125ec6ab55198a81f167366505dfa5547); der Lauf selbst verwendete den späteren Dokumentations-Head `f4be00420d2446eacf9ee4afec34fa2b2cf76517`. Der über TinyFish gestartete [all-check #46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863) lief mit `scope=all-check` und `target_date=2026-11-30`. Alle fünf Marktjobs und `verify-feed` waren erfolgreich; `publish` wurde übersprungen.

Der Lauf ist technisch erfolgreich, aber fachlich weiterhin unvollständig: `marketCount=5`, `recognizedOfferCount=881`, `foodOfferCount=434`, `loadedCardCount=1191`, `uncertainCount=523`, `unrecognizedCount=286`, `targetCardCount=0`, `planningReadyOfferCount=199`, `planningReviewOfferCount=235`, `reviewItemsTruncated=true`, `incompleteMarketCount=5`, `completenessStatus=incomplete`. Der Verify-Erfolg ist daher kein Nachweis einer vollständigen Angebotskartenabdeckung.

| Markt | Artefakt | Quelle/Stand | Karten / erkannt / Food | Fachlicher Status |
|---|---:|---|---:|---|
| ALDI SÜD Zellingen | [15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065) | offizieller Prospekt `kw49-26-op-mp`, Standort matched | 198 / 195 / 92 | `incomplete`, 34 Seiten gelesen, Kartenabdeckung offen |
| Lidl Zellingen | [15320241083](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320241083) | offizielles PDF, 78/78 Seiten, Standort matched | 181 / 148 / 55 | `incomplete`, 52 unbekannte Layoutseiten |
| EDEKA Zellingen | [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715) | offizielle Marktseite, Standort matched | 248 / 248 / 123 | `incomplete`, keine Prospektseitenabdeckung |
| Netto Thüngersheim | [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) | KaufDA, Standort matched; 83 Seiten sichtbar | 117 / 106 / 105 | `incomplete`, keine belastbare Kartensollzahl |
| Kaufland Grombühl | [15319348345](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319348345) | offizieller Viewer DE5103, Standort matched | 447 / 184 / 165 | `incomplete`, DE4873-Produktlinks review-only |

Der verifizierte Gesamtfeed liegt als [Artefakt 15319564621](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319564621) vor. ALDI verwendet weiterhin den offiziellen Prospekt; der frühere HTTP-403-Fallback auf KaufDA ist historisch und nicht Teil dieses Laufs. Die vollständige manuelle ALDI-Seiten-/Kartenabnahme fehlt weiterhin.

Die übrigen Sperren bleiben bestehen: Lidl hat 52 unbekannte Layouts trotz 78/78 gelesener Seiten; EDEKA liefert 248 strukturierte Karten, aber keine unabhängige Prospektseitenliste; Netto hat nur die sichtbare KaufDA-Kachelliste ohne Kartensollzahl; Kaufland bestätigt DE5103/Nürnberger Straße 12, ordnet die Detail-Produktlinks aber weiterhin DE4873 zu. Kein Markt ist vollständig abgenommen, und der historische Feed blieb unverändert.

## Abnahmefortsetzung und Originalquellen

Die erreichbaren offiziellen Originale wurden außerhalb des öffentlichen Repositories gesichert und mit Hash/Seitenzahl in `manual-audit/original-source-manifest-2026-11-30.json` festgehalten: ALDI 34 Seiten, Lidl 78 Seiten und Kaufland DE5103 57 Seiten. Die Dateien selbst werden wegen Größe und Quellenrechten nicht in das Repository kopiert. Die unabhängige Soll-Liste ist nur für ALDI Seite 4, Lidl Seite 19/Referenzseiten und Kaufland Seite 1 vollständig abgegrenzt; EDEKA hat keine Prospektseitenquelle, Netto aktuell keinen nutzbaren Original-Angebotsbody. Diese beiden Märkte bleiben daher ausdrücklich blockiert/unvollständig.

Der nächste nicht veröffentlichende Workflow wurde über TinyFish gestartet und abgeschlossen: [all-check #46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), Branch `codex/offer-feed-unified`, `scope=all-check`, `target_date=2026-11-30`. Alle fünf Marktjobs und `verify-feed` waren erfolgreich; `publish` wurde übersprungen. Das Feed-Artefakt [15319564621](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319564621) meldet 1.191 geladene Kartenfelder, 881 erkannte Angebote, 434 Food-Angebote, 199 `ready` und `incompleteMarketCount=5`. Der Lauf ist technisch erfolgreich, aber keine vollständige Abnahme.

Die erste begrenzte Abnahmeetappe ist abgeschlossen: ALDI-PDF-Seite 5 wurde unabhängig aus dem gesicherten Original geprüft und gegen [Artefakt 15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065) verglichen. 8 sichtbare Karten wurden abgegrenzt; 4 Food-Karten wurden mit passendem Preis/Packung erkannt, Dr. Oetker Backmischung und Heinz Ketchup fehlen im Artefakt, Perwoll und Purina One wurden korrekt nicht als Food ausgegeben. Die übrigen 32 ALDI-Seiten sind weiterhin ungeprüft. Details stehen in `manual-audit/acceptance-2026-11-30.md`.

Der Rohartefakt-Check ist abgeschlossen: Die ZIPs [Gesamtfeed 15319564621](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319564621) und [ALDI 15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065) wurden extrahiert und anhand ihrer `summary`-/Marktfelder sowie der Angebote mit `sourcePageNumber=5` geprüft. Die Rohwerte bestätigen `marketCount=5`, `loadedCardCount=1191`, `recognizedOfferCount=881`, `foodOfferCount=434`, `targetCardCount=0`, `reviewItemsTruncated=true`, `incompleteMarketCount=5`; im ALDI-Teil sind 34/34 Seiten geladen, 198 Kartenfelder vorhanden, 195 erkannt und 92 als Food klassifiziert. Seite 5 enthält im Rohartefakt vier passende Food-Angebote; die zwei unabhängigen Food-Fehlkarten und die beiden korrekt ausgeschlossenen Nonfood-/Tierkarten sind damit direkt auf Artefaktebene belegt. Dies ist weiterhin keine Gesamt-Abnahme.

Der Rohartefakt-Check ist abgeschlossen: Die ZIPs [Gesamtfeed 15319564621](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319564621) und [ALDI 15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065) wurden lokal extrahiert und anhand ihrer `summary`-/Marktfelder sowie der Angebote mit `sourcePageNumber=5` geprüft. Die Rohwerte bestätigen `marketCount=5`, `loadedCardCount=1191`, `recognizedOfferCount=881`, `foodOfferCount=434`, `targetCardCount=0`, `reviewItemsTruncated=true`, `incompleteMarketCount=5`; im ALDI-Teil sind 34/34 Seiten geladen, 198 Kartenfelder vorhanden, 195 erkannt und 92 als Food klassifiziert. Seite 5 enthält im Rohartefakt vier passende Food-Angebote; die zwei unabhängigen Food-Fehlkarten und die beiden korrekt ausgeschlossenen Nonfood-/Tierkarten sind damit direkt auf Artefaktebene belegt. Dies ist weiterhin keine Gesamt-Abnahme.

Historischer GitHub-Prüfstand: **2026-11-29, nach all-check #46256776374 für 2026-11-30**; die Läufe #46281092273 und #46280203700 sind ältere technische Prüfstände.

Repository: [bndkxbqf2g-stack/kaufda-parser](https://github.com/bndkxbqf2g-stack/kaufda-parser)

Diese Kopie wird mit dem Integrationsstand `codex/offer-feed-unified` synchronisiert. Die ältere Importkopie auf `codex/offer-feed-status` ist **veraltet** und darf nicht mehr als aktueller Arbeitsstand importiert werden.

## Neuester Prüfstand: all-check #46280203700

PR [#23](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23) bleibt **Draft**. Der fachliche Code-Head des Laufs ist [`a7b422b2fb4c8ecd4a3dba765310544f3c9e5193`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/a7b422b2fb4c8ecd4a3dba765310544f3c9e5193); danach wurde nur diese Übergabe dokumentarisch aktualisiert. Der Code-Commit ergänzt browserähnliche Request-Header für den offiziellen EDEKA-Angebotsabruf und einen Regressionstest. Lokale Prüfungen (`npm test`, Konfigurationsvalidierung, `git diff --check`) waren erfolgreich.

Der über TinyFish gestartete, nicht veröffentlichende [all-check #46280203700](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46280203700) lief auf `codex/offer-feed-unified` mit `scope=all-check` und `target_date=2026-11-30`. `select-markets`, `test-and-validate`, alle fünf Marktjobs, Merge und `verify-feed` waren erfolgreich; `publish` wurde übersprungen. Es wurde nichts gemergt und kein Feed veröffentlicht.

| Markt | Artefakt | Quelle/Status | Karten / erkannte Angebote / Food | Fachlicher Status |
|---|---:|---|---:|---|
| ALDI SÜD Zellingen | [15317603168](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46280203700/artifacts/15317603168) | KaufDA-Fallback; offizieller Index HTTP 403 | 132 / 103 / 101 | `incomplete`, Kartenabdeckung nicht verifiziert |
| Lidl Zellingen | [15317692452](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46280203700/artifacts/15317692452) | offizielles PDF, 78/78 Seiten | 181 / 148 / 55 | `incomplete`, 52 unbekannte Layoutseiten |
| EDEKA Zellingen | [15317214508](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46280203700/artifacts/15317214508) | offizielle Marktseite, Standort matched | 248 / 248 / 123 | `incomplete`, Seiten-/Kartenabgleich offen |
| Netto Thüngersheim | [15318155729](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46280203700/artifacts/15318155729) | KaufDA, 83 Seiten sichtbar | 115 / 104 / 103 | `incomplete`, keine Kartensollzahl |
| Kaufland Grombühl | [15317742470](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46280203700/artifacts/15317742470) | offizieller Viewer DE5103, Standort matched | 447 / 184 / 165 | `incomplete`, DE4873-Detaillinks review-only |

Der verifizierte Gesamtfeed liegt als [Artefakt 15317364085](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46280203700/artifacts/15317364085) vor. Belegte Kennzahlen: `marketCount=5`, `recognizedOfferCount=787`, `foodOfferCount=441`, `loadedCardCount=1123`, `planningReadyOfferCount=160`, `planningReviewOfferCount=281`, `incompleteMarketCount=5`, `completenessStatus=incomplete`. Technischer Verify-Erfolg ist kein Nachweis vollständiger Angebotskartenabdeckung; die Veröffentlichungssperre bleibt wirksam.

### EDEKA-Fehler des vorherigen Laufs

Im vorherigen Lauf [#46279129597](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46279129597) scheiterte nur der EDEKA-Marktjob: Die offizielle Antwort enthielt im Runnerlauf keine erkennbaren Karten, der KaufDA-Fallback ebenfalls keinen verwertbaren Treffer. Dadurch war `parse-market` insgesamt fehlgeschlagen und `verify-feed` wurde wegen der Job-Abhängigkeit übersprungen. Der Header-Fix in `a7b422b` beseitigte diesen Abruffehler; im neuen Lauf wurden 248 offizielle EDEKA-Karten verarbeitet. Die fachliche EDEKA-Vollständigkeit bleibt trotzdem offen.

## Aktiver Abnahmezyklus (lokaler Prüfstand 2026-11-29)

Die kompakte Soll-/Differenzliste steht in [`manual-audit/acceptance-2026-11-30.md`](manual-audit/acceptance-2026-11-30.md). Sie trennt unabhängig aus Originalquellen abgelesene Karten von Parserwerten und markiert nicht belegte Felder ausdrücklich als offen.

Der Stand ist auf PR [#23](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23), Head [`3d934ac792bd60b75280df80d1c7b3a3a71bec56`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/3d934ac792bd60b75280df80d1c7b3a3a71bec56), gepusht. PR #23 bleibt Draft; für diesen neuen Head ist noch kein GitHub-`all-check` belegt.

Der danach mit TinyFish gestartete `all-check` [#46277687114](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46277687114) lief auf dem späteren Status-Head [`108127cfdd31e6d62883cdb2850c25e728eb2c31`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/108127cfdd31e6d62883cdb2850c25e728eb2c31) mit `target_date=2026-11-30`. `select-markets`, `test-and-validate`, alle fünf Marktjobs, `verify-feed` und die technischen Einzelmarktprüfungen waren erfolgreich; `publish` wurde übersprungen. Das ist ein technischer Laufnachweis, keine fachliche Vollabnahme.

### Artefakte und fachlicher Stand aus Run #46277687114

| Markt | Artefakt | Karten | erkannte Angebote | Food | Quelle/Abdeckung | Status |
|---|---:|---:|---:|---:|---|---|
| ALDI SÜD Zellingen | [15317185983](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46277687114/artifacts/15317185983) | 132 | 103 | 101 | KaufDA-Fallback nach HTTP 403, `cards-read-offers-not-verified` | offen |
| Lidl Zellingen | [15316613502](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46277687114/artifacts/15316613502) | 181 | 148 | 52 | offizielles PDF 78/78 Seiten, 52 unbekannte Layouts | offen |
| EDEKA Zellingen | [15316664162](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46277687114/artifacts/15316664162) | 198 | 165 | 144 | KaufDA-Fallback nach HTTP 403, `cards-read-offers-not-verified` | offen |
| Netto Thüngersheim | [15317096631](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46277687114/artifacts/15317096631) | 115 | 104 | 103 | KaufDA, 83 Seiten sichtbar, keine Kartensollzahl | offen |
| Kaufland Würzburg-Grombühl | [15316477445](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46277687114/artifacts/15316477445) | 447 | 184 | 165 | offizieller Viewer DE5103; 62 Karten räumlich, DE4873-Links review-only | offen |

Der geprüfte Gesamtfeed [Artefakt 15317052475](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46277687114/artifacts/15317052475) meldet `marketCount=5`, `recognizedOfferCount=704`, `foodOfferCount=462`, `loadedCardCount=1073`, `planningReadyOfferCount=136`, `planningReviewOfferCount=326`, `incompleteMarketCount=5` und `completenessStatus=incomplete`. `verify-feed` war technisch erfolgreich, weil unvollständige Märkte als Warn-/Sperrstatus zulässig sind; eine Veröffentlichung ist dadurch nicht freigegeben. Historische Feeds blieben unverändert.

Als Reaktion auf diesen Befund sperrt `.github/workflows/kaufda-offers.yml` die `publish`-Stufe nun zusätzlich, wenn der Gesamtfeed nicht `completenessStatus=complete` mit `incompleteMarketCount=0` meldet oder ein Markt selbst unvollständig ist. Der `all-check`-Diagnosepfad bleibt unverändert. Der aktuelle Lauf 46277687114 wurde vor dieser Workflow-Dokumentationsänderung ausgeführt; sein Publish-Schritt war ohnehin übersprungen.

Diese Workflowänderung ist in Commit [`63787bf5307380d88e0dfc3dbae82d0ccc8f9fb7`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/63787bf5307380d88e0dfc3dbae82d0ccc8f9fb7) enthalten. `npm test`, Konfigurationsprüfung und `git diff --check` waren danach erfolgreich; der aktuelle unvollständige Feed wird lokal mit allen fünf Märkten als nicht veröffentlichbar erkannt. Ein anschließender TinyFish-Dispatchversuch für einen neuen `all-check` endete mit einem internen TinyFish-Fehler; für diesen Commit ist deshalb kein neuer Workflowlauf belegt.

Der separate GitHub-Testlauf [#46278785070](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46278785070) auf dem aktuellen Status-Head war erfolgreich. Er ersetzt keinen fachlichen `all-check`; der letzte belegte Fünf-Markt-Lauf bleibt #46277687114.

| Markt | Originalquelle | Aktueller belegter Abgleich | Sperre |
|---|---|---|---|
| ALDI SÜD Zellingen | offizielles KW49-PDF, 34/34 Seiten abrufbar | PDF-Seite 4: 8/8 Sollkarten, 0 bestätigte Differenzen; 198 Kartenfelder im Lauf | übrige 33 Seiten nicht unabhängig inventarisiert |
| Lidl Zellingen | offizielles PDF, 78/78 Seiten abrufbar | PDF-Seite 19: 8 sichtbare Lebensmittel-/Getränkekarten plus 3 Nachbarn; 7 food-Angebote normalisiert, Alkohol bleibt Prüffall | 52 unbekannte Layouts; Regioncode 0 ist national, keine vollständige Filialabdeckung |
| EDEKA Zellingen | offizielle Angebotsseite Markt-ID 023738 | 4 Kartenanker mit Produkt/Packung/Preis/Bedingung dokumentiert; 248 Karten geladen | keine Prospektseiten und keine vollständige unabhängige Kartenliste |
| Netto Marken-Discount Thüngersheim | offizielle Filialseite 4371 | Filialseite liefert HTTP 200 mit leerem Angebotsbody; kein sicherer Kartenbeleg | KaufDA-Viewer `net::ERR_CERT_AUTHORITY_INVALID`; Markt bleibt `unavailable/unknown` |
| Kaufland Grombühl | offizieller Viewer DE5103, Nürnberger Straße 12 | PDF-Seite 1: 7 food-Karten sichtbar; Zieladresse im Seitenfuß belegt | lokaler Lauf erkannte 0 Preise; Produktlinks `DE4873` nicht auf DE5103 übertragbar |

Lidl wurde dafür gezielt erweitert: bekannte Referenzseiten 17/18/19/20/22 werden vor dem generischen Layoutdetektor mit ihren belegten Kartenregionen verarbeitet; unbekannte Seiten bleiben `needs-review`. Die Lebensmittelklassifikation erkennt die auf Seite 19 sichtbaren Begriffe Babybel, Gnocchi, Sauces und Spezi. `sourcePage` bleibt eine konkrete Seiten-URL; gedruckte Seiten- und Kartenkennung bleiben getrennte Belegfelder.

Lokale Nachweise (nicht als GitHub-Run ausgeben): `npm test` erfolgreich, Konfigurationsprüfung erfolgreich, `git diff --check` erfolgreich. Der Lidl-Lauf wurde mit Ziel 2026-11-30 erneut ausgeführt und blieb wegen 52 unbekannter Layouts `incomplete`; ALDI/EDEKA/Kaufland stammen aus den lokalen aktuellen Quellenläufen, Netto ist blockiert. Ein neuer GitHub-`all-check` wurde in dieser Umgebung nicht dispatcht. Es wurde kein Feed geschrieben, gemergt oder veröffentlicht.

## Neuester Prüfstand: Run #46256776374

PR [#23](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23) bleibt **Draft**. Der technische Code-Head des dokumentierten Laufs ist [`99ecf508f2438ea2bb544c9325a47b2328909c24`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/99ecf508f2438ea2bb544c9325a47b2328909c24); danach wurden ausschließlich Statusdokumente ergänzt. Der nicht veröffentlichende `all-check` [#46256776374](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46256776374) lief mit `scope=all-check` und `target_date=2026-11-30`. `select-markets`, `test-and-validate`, alle fünf Marktjobs, alle Einzelmarkt-Verify-Schritte und `verify-feed` waren erfolgreich; `publish` wurde übersprungen. Der zugehörige PR-Testlauf [#46257224110](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46257224110) war erfolgreich. Es wurde kein Feed veröffentlicht.

Aktueller GitHub-Stand: Bei der Prüfung zeigte PR #23 auf [`2d46e93bff7d88d96ce398be31fae194f98b869f`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/2d46e93bff7d88d96ce398be31fae194f98b869f), bleibt Draft und ist mergebar. Der vorherige PR-Testlauf [#46257628067](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46257628067) auf dem damaligen Dokumentationsstand war erfolgreich; für `2d46e93` ist kein neuer fachlicher `all-check` belegt. `main` steht auf [`e1640209d68023debd37823e1564784b2b641b62`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62). Der maßgebliche fachliche Prüfstand bleibt daher Run #46256776374 auf Code-Head `99ecf508…`.

Die zusammengeführte Ausgabe meldete `marketCount=5`, `recognizedOfferCount=698`, `foodOfferCount=459`, `uncertainCount=507`, `rejectedCount=106`, `loadedCardCount=1069`, `targetPageCount=161`, `planningReadyOfferCount=141` und `planningReviewOfferCount=318`. Der technische Verify ist erfolgreich, aber `completenessStatus=incomplete` und `incompleteMarketCount=5`; deshalb ist dies kein Nachweis einer vollständigen Fünf-Markt-Abnahme.

Marktmetriken aus dem Lauf: Lidl `139/172` erkannte Angebote/Karten, ALDI `104/133`, EDEKA `165/198`, Netto `106/119`, Kaufland `184/447`. ALDI führte OCR für `133` Karten aus und bestätigte `35`, EDEKA `198/166`, Netto `119/10`; Lidl und Kaufland nutzten in diesem Lauf keine Bild-OCR. Die fünf Marktartefakte sind ALDI [15308054692](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46256776374/artifacts/15308054692), Lidl [15308243166](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46256776374/artifacts/15308243166), EDEKA [15308422116](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46256776374/artifacts/15308422116), Netto [15308550878](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46256776374/artifacts/15308550878) und Kaufland [15307999660](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46256776374/artifacts/15307999660).

### Marktweise Abdeckungsprüfung

| Markt | Belegter Stand | Offene Lücke | Abnahme |
|---|---|---|---|
| ALDI SÜD Zellingen | 133 Karten geladen, 35 per OCR bestätigt; Seite 4 manuell 8/8 erkannt | kein vollständiger Seiten-/Kartenabgleich der Ausgabe | **offen** |
| Lidl Zellingen | offizielle Ausgabe 78/78 Seiten gelesen; 139 von 172 Karten erkannt | Referenzseite 19: 8 Lebensmittelkarten erwartet, Pilot 0 erkannt; unbekannte Layouts bleiben offen | **offen** |
| EDEKA Zellingen | 198 Karten geladen, 165 Angebote erkannt; offizielle strukturierte Quelle | keine unabhängige seitenweise Karteninventur | **offen** |
| Netto Marken-Discount Thüngersheim | 119 Karten geladen, 106 Angebote erkannt, 10 OCR-bestätigt; Montagstermin funktioniert | vollständige Prospektseiten- und Kartenabdeckung nicht belegt | **offen** |
| Kaufland Grombühl | Filiale `DE5103`/Nürnberger Straße 12 bestätigt; 57/57 PDF-Textseiten, 62 räumlich belegte Karten | Produktlinks verweisen auf `DE4873`; keine belastbare Ziel-Filialzuordnung, daher alle Karten `needs-review` | **offen** |

Diese Matrix belegt technische Verarbeitung und einzelne Referenzproben, aber **keine vollständige Angebotskartenabdeckung** für einen der fünf Märkte. `planningStatus=ready` bleibt an die Food-Sicherheitsregel gebunden; uneindeutige oder unvollständige Märkte bleiben vom Merge und von der Veröffentlichung ausgeschlossen.

Der frühere Lauf [#46255980186](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46255980186) ist damit **historisch**: Er lief ohne wirksamen Montagstermin und scheiterte am Netto-Treffer. Die ältere Importkopie auf `codex/offer-feed-status` bleibt veraltet.

## Vorheriger Prüfstand: Run #46255980186

PR [#23](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23) bleibt **Draft**. Der Branch steht auf [`6979886eab8485984da62f27ae606dbf04ecb596`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/6979886eab8485984da62f27ae606dbf04ecb596). Der nicht veröffentlichende `all-check` [#46255980186](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46255980186) wurde erfolgreich gestartet; die Workflow-Definition akzeptiert derzeit nur `scope`, nicht `target_date`. Deshalb lief dieser Run nach dem protokollierten Workflowwert `TARGET_DATE=2026-11-29`, nicht nach dem angeforderten 30.11.-Datum. Es wurde nichts gemergt oder veröffentlicht.

| Markt | Marktjob | Einzelmarkt-Verify | Belegter Stand |
|---|---|---|---|
| ALDI SÜD Zellingen | erfolgreich | erfolgreich | Lauf vollständig erzeugt; keine Fünf-Markt-Vollständigkeitsabnahme |
| EDEKA Zellingen | erfolgreich | erfolgreich | Lauf vollständig erzeugt; keine Fünf-Markt-Vollständigkeitsabnahme |
| Lidl Zellingen | erfolgreich | erfolgreich | offizieller Standort-/Prospektlauf; vollständige Kartenabnahme offen |
| Kaufland Grombühl | erfolgreich | erfolgreich | Standort `5103` matched; PDF ordnet 62 Karten räumlich zu, alle `needs-review` wegen `DE4873`-Detaillinks |
| Netto Thüngersheim | fehlgeschlagen | nicht ausgeführt | kein aktuell gültiger lokaler Treffer mit eindeutigem Angebots-/Lebensmittelbeleg; Diagnoseartefakt [15307139298](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46255980186/artifacts/15307139298) |

`test-and-validate` war erfolgreich. `verify-feed` und `publish` wurden wegen des Netto-Fehlers übersprungen. Der alte Feed blieb unverändert.

### Kaufland-Nachweis im aktuellen Lauf

Die offizielle Filialseite bestätigt weiterhin `DE5103`, Nürnberger Straße 12, 97076 Würzburg-Grombühl. Die offizielle Ausgabe lieferte 57 Standard- und 2 Promotionsseiten; der PDF-Text wurde für 57/57 Seiten gelesen. Der Parser verknüpfte 62 Karten räumlich mit Produkt-, Packungs- und Preistext. Beispiel: `JACOBS Krönung oder Origins oder CAFÉ HAG Kaffee`, `450–500 g`, `5,99 €`, vorher `9,99 €`, Kaufland Card XTRA `4,99 €`. Diese Karten bleiben wegen der widersprüchlichen offiziellen Produktlinks mit `storeName=DE4873` ausdrücklich `needs-review`; keine Karte wurde als `ready` veröffentlicht. Die `sourcePage`- und `evidence.sourcePage`-Felder sind seit [`6979886`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/6979886eab8485984da62f27ae606dbf04ecb596) konkrete offizielle Viewer-URIs; Seitennummer und Kartenkennung bleiben in den separaten Belegfeldern.

## GitHub-Status

`main`: [`e1640209d68023debd37823e1564784b2b641b62`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/e1640209d68023debd37823e1564784b2b641b62). GitHub lieferte für diesen Commit keine Einzelchecks. Ein vollständiger `all-check` ist nicht belegt.

### Historischer Integrationslauf vor der PDF-Kartenanreicherung

PR [#23](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23) ist weiterhin **Draft**. Der geprüfte Code-Head für Lauf [#46251653249](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/92f8300c4264820ad8bb3825b4f3b4fa4f6cddc0) enthält die Lidl-Header- und Statusweitergabe-Fixes. Der Lauf lief auf `codex/offer-feed-unified`, `scope=all-check` und `target_date=2026-11-30`. `select-markets`, `test-and-validate` und alle fünf Einzelmarktjobs einschließlich ihrer Markt-Verify-Schritte waren erfolgreich. `verify-feed` scheiterte ausschließlich an Kaufland; `publish` wurde nicht ausgelöst. Es wurde kein Feed veröffentlicht.

Die Lidl-Korrekturen aus [`2e1a1b1`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/2e1a1b15d85122a13b4fdacd26b5c360c3dfbb58) und [`92f8300`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/92f8300c4264820ad8bb3825b4f3b4fa4f6cddc0) akzeptieren nur einen exakten JSON-LD-Adressabgleich, umgehen die nachgewiesene Node-Headergrenze ausschließlich für die offizielle Filialseite und propagieren den bestätigten Standort in die Angebote. Lauf `#46251653249` bestätigt `visibleLocation=Am Güßgraben 2, 97225 Zellingen`, `locationStatus=matched` und `11` manuell erwartete Karten auf den Referenzseiten. Die reine Prospektseitenzählung bleibt vom Kartenziel getrennt. Lokal waren `npm test` (118/118), Konfigurationsprüfung und `git diff --check` erfolgreich.

Seitdem ergänzt Commit [`8ef068b`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/8ef068b5b65be319d547b6fd823fea317cd16c83) für Kaufland einen strikt auf die offizielle Filialseite `DE5103` begrenzten Standortabruf. Er setzt `locationStatus=matched` nur bei sichtbarer `Nürnberger Straße 12, 97076 Würzburg`; die widersprüchlichen Produktlinks mit `DE4873` bleiben unangetastet. Der anschließende nicht veröffentlichende all-check [`#46253362734`](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46253362734) lief mit Head `8ef068b` und `target_date=2026-11-30`: Tests/Validierung und alle fünf Marktjobs waren erfolgreich. `verify-feed` scheiterte nur noch an Kaufland, weil keine Karte mit eindeutig zugeordnetem Produkt und Preis vorliegt; `publish` wurde übersprungen. Der damalige PR-Head war danach der reine Dokumentationscommit [`6537933`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/6537933181280b48f7ab632eeaf618db4f2471be); die zugehörigen GitHub-Tests [#46253935042](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46253935042) und [#46253942238](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46253942238) waren erfolgreich.

Die fünf Marktartefakte dieses Laufs wurden technisch erzeugt und durch die jeweiligen Markt-Verify-Schritte geprüft: ALDI `15306738801`, EDEKA `15307385767`, Lidl `15306594127`, Netto `15306029969`, Kaufland `15306484935`. Das belegt die Artefakt- und Verify-Kette, nicht die fachliche Vollständigkeit; der Gesamtfeed bleibt gesperrt.

Der behobene Lidl-Schemafehler aus [#46245787992](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46245787992) betraf `sourcePage` und `evidence.sourcePage`: Beide Felder enthielten vorher eine Textbeschreibung statt einer URI. Commit `4d5dd4a` verwendet nun die konkrete Lidl-Prospektseiten-URL mit `#page=N`; Seitennummer und Kartenkennung bleiben in `sourcePageNumber` und `sourceId`. Die Regression „parse → Einzelmarkt-Verify“ prüft zusätzlich das JSON-Schema mit einem echten Lidl-Kartenfixture.

**Technische Einzelmarkt-Verifikation:** 5/5 Marktdateien wurden in Lauf `#46251653249` technisch erzeugt, als Artefakt abgelegt und durch den jeweiligen `--allow-empty`-Markt-Verify geprüft. **Gesamtfeed-Verifikation:** nicht erfolgreich; der Merge bleibt gesperrt.

| Markt | Artefakt | Erkannte Karten | Food-Angebote | Review | Ergebnis |
|---|---:|---:|---:|---:|---|
| ALDI SÜD Zellingen | `15306238528` | – | – | – | Einzelmarkt-Verify erfolgreich; `incomplete` |
| EDEKA Zellingen | `15306730733` | – | – | – | Einzelmarkt-Verify erfolgreich; `incomplete` |
| Lidl Zellingen | `15306306789` | – | – | – | Einzelmarkt-Verify erfolgreich; `incomplete` |
| Netto Thüngersheim | `15306127389` | – | – | – | Einzelmarkt-Verify erfolgreich; `incomplete` |
| Kaufland Würzburg | `15306087368` | – | – | – | Einzelmarkt-Verify erfolgreich; `incomplete` |

Die Artefakte stammen aus Lauf `#46251653249`; die Karten-/Food-Zahlen sind Laufmetriken und kein Nachweis vollständiger Prospektabdeckung.

**Fachliche Vollständigkeitsgrenzen aus `verify-feed`:** Lidl ist jetzt standortseitig bestätigt, bleibt aber wegen unvollständiger Layoutabdeckung `incomplete`. Kaufland ist durch die offizielle Filialseite standortseitig bestätigt, bleibt aber wegen fehlender belastbarer Produkt-Preis-Zuordnung `incomplete`; die widersprüchlichen Produktlinks mit `DE4873` verhindern eine Übernahme für Ziel-Filiale `5103`. EDEKA, ALDI und Netto sind jeweils `incomplete` ohne belegte vollständige Prospekt-/Kartenabdeckung. Der historische Feed bleibt unverändert.

### Auswertung Workflow #46241912100

Die fünf Marktartefakte wurden gesichert: ALDI `15301794016`, EDEKA `15302651127`, Lidl `15301319557`, Netto `15301294946`, Kaufland `15301209919`. ALDI/EDEKA/Kaufland scheiterten in `verify` ausschließlich an den damals nicht freigegebenen Schemawerten (`kaufda-fallback`, `fallback`, `kaufland-official-index`); Netto war als Marktdatei prüfbar und `incomplete`; Lidl brach bei `offers[29]` wegen eines nicht niedrigeren Lidl-Plus-Preises ab. Die Artefakte lagen unter `parts/` und `diagnostics/`, wurden aber in den Mergepfad `generated/parts` entpackt.

Commit `e35ac39` korrigiert diese Befunde: Das Schema erlaubt die belegten Fallback-/Kaufland-Quellen und Kaufland-Quellhosts; unzulässige Lidl-Plus-Zuordnungen werden verworfen und als `needs-review` belassen; ALDI/EDEKA dürfen ohne `sourceCoverageStatus=cards-verified` nicht `complete` melden; `sourceProvenance` wird für alle Marktresultate normalisiert; Artefakte werden mit getrennten `parts/`-/`diagnostics/`-Pfaden unter `generated` entpackt. Historischer Feed und kein veröffentlichter Feed bleiben unverändert.

Der geprüfte Ausgangslauf [#46239936377](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46239936377) hatte folgende belegte Ursachen: ALDI HTTP 403 am offiziellen Prospektindex, EDEKA HTTP 403 an der offiziellen Angebotsseite, Lidl `offers[29]` mit ungültiger App-Preisrelation, Kaufland KaufDA-Standortabweichung (nicht Nürnberger Straße 12) und Netto mit `complete` trotz fehlender Prospektseitenabdeckung. Die Lauf-Logs enthielten für die fehlgeschlagenen Märkte vor der Korrektur keine separaten Marktartefakte.

Im Integrationsstand sind deshalb KaufDA-Fallbacks für ALDI/EDEKA ausdrücklich als `kaufda-fallback` mit Primärquellenfehler hinterlegt, Lidl-Plus-Preise werden nur im räumlich selben Preisblock verknüpft, Kaufland ist auf offiziellen Viewer `DE_de_KDZ1_5103_D49`/Filialkennung `5103` gebunden und `prospect-pages` gilt nur bei belegter Seitenzählung als vollständig. Der Workflow sichert bei jedem Parsefehler Log, Exit-Code und Diagnose-JSON als Marktartefakt.

Die folgenden PRs sind offen und **Draft**. Ihre genannten Tests-Läufe waren erfolgreich:

| PR | Head | CI-Lauf |
|---|---|---|
| [#12 Food-Sicherheitsfix](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12) | [`fa01e6aab1f9bbc26a523760fdede0603a3afe54`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/fa01e6aab1f9bbc26a523760fdede0603a3afe54) | [#46217811367](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46217811367) |
| [#13 Kaufland-Zieladresse](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/13) | [`59aed24541f82511c7c8904d30cebb2a64f40bf6`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/59aed24541f82511c7c8904d30cebb2a64f40bf6) | [#46206376011](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46206376011) |
| [#14 Planungstag](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/14) | [`5213b542d2e12fb842f95257f4c13a52e6befda4`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/5213b542d2e12fb842f95257f4c13a52e6befda4) | [#46225885620](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46225885620) |
| [#15 ALDI-Prospektwahl](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/15) | [`4834e6e7d3dd3efb32bcc82dfe17cffb5360e68f`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/4834e6e7d3dd3efb32bcc82dfe17cffb5360e68f) | [#46212014801](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46212014801) |
| [#16 ALDI-Prospektpilot](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/16) | [`89e6a26cc5b249fb1e8cd8029d1e07cf11293d15`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/89e6a26cc5b249fb1e8cd8029d1e07cf11293d15) | [#46215899063](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46215899063) |
| [#17 EDEKA-Angebotsquelle](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/17) | [`611f0253d2c519db4227ae2f7925fcddca836794`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/611f0253d2c519db4227ae2f7925fcddca836794) | [#46226707959](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46226707959) |
| [#18 Kaufland-Standortguard](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/18) | [`2f6afb8322cba99d959f757cd8deb7ba47efb5e9`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/2f6afb8322cba99d959f757cd8deb7ba47efb5e9) | [#46219401022](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46219401022) |
| [#19 Kaufland-Metadatenindex](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/19) | [`6b0e030efa8f476689da6406f9ad3b57a8eeb226`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/6b0e030efa8f476689da6406f9ad3b57a8eeb226) | [#46222241985](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46222241985) |
| [#20 Teilfeed-Sperre](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/20) | [`8a1ffe0c7ad939996709ddfd448d22bc9baea91b`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/8a1ffe0c7ad939996709ddfd448d22bc9baea91b) | [#46222634535](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46222634535) |
| [#21 Lebensmittel-Pluralformen](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/21) | [`4f54c141b8c0e2da06d03c1a00a7303f746ceacd`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/4f54c141b8c0e2da06d03c1a00a7303f746ceacd) | [#46223916444](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46223916444) |
| [#22 Lidl-Prospektpilot](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/22) | [`fbd71dcb5f65ec282c128c371d23727a32b10de2`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/fbd71dcb5f65ec282c128c371d23727a32b10de2) | [#46231207431](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46231207431) |

### PR #15 Mergebarkeit

PR [#15](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/15) ist weiterhin **Draft** und laut GitHub `mergeable=CONFLICTING`, `mergeStateStatus=DIRTY`. Der PR-Head ist [`4834e6e7d3dd3efb32bcc82dfe17cffb5360e68f`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/4834e6e7d3dd3efb32bcc82dfe17cffb5360e68f), die Basis ist `codex/explicit-planning-date`. Ein lokaler, nicht schreibender `git merge-tree` bestätigt einen echten Inhaltskonflikt ausschließlich in `WORK_IMPORT_STATUS.md`; Parserdateien zeigen dabei keinen Konflikt. PR #15 wurde nicht gemergt und ist nicht Bestandteil von PR #23. Seine ALDI-Änderungen dürfen erst nach separater Konfliktauflösung und Prüfung übernommen werden.

PR #12 enthält den Food-Sicherheitsfix, ist nicht in `main` und bleibt bis zur Fünf-Markt-Abnahme Draft. PR #14 bleibt Draft, baut auf `codex/offer-feed-integration` (PR #12) auf und ist nach Aktualisierung auf dessen aktuellen Head `fa01e6a…` laut GitHub mergebar. Der Mergekonflikt betraf nur die Statusdatei und wurde zugunsten der Basisversion aufgelöst; CI-Lauf #46225885620 ist erfolgreich.

## Festgelegte Regeln

- Zielmärkte: ALDI SÜD Zellingen, Lidl Zellingen, EDEKA Zellingen, Netto Marken-Discount Thüngersheim und Kaufland Nürnberger Straße 12, 97076 Würzburg-Grombühl.
- Würzburg-Lengfeld/Industriestraße ist das falsche Kaufland-Ziel. Andere oder nicht eindeutig bestätigte Standorte dürfen nicht übernommen werden.
- `ready` verlangt `classification=food` mit hoher Konfidenz. Erzeugung und Verify verwenden dieselbe Freigabe.
- Offizielle Händlerquellen haben Vorrang; KaufDA bleibt ein gekennzeichneter Fallback.
- `--date YYYY-MM-DD` gilt durch Auswahl, Extraktion, Merge und Verify in `Europe/Berlin`; ohne Angabe bleibt das bisherige Standardverhalten.
- Teil- oder ungeprüfte Feeds werden nicht veröffentlicht. Der historische Feed bleibt unverändert und gilt nicht als aktuell.
- Produktspezifische Payback-Punkte und einkaufsweite Punkteaktionen sind späterer Funktionsausbau, kein Blocker der Grundfeed-Abnahme.

## Offene Punkte

1. **Fünf-Markt-Abnahme:** Für jeden Markt fehlen vollständiger Seiten-/Kartenabgleich, manuelle Referenzseite und Zählung übersehener Karten. ALDI-PR #16 meldet 34/34 Prospektseiten. Die manuelle Prüfung der offiziellen [PDF-Seite 4](https://prospekt.aldi-sued.de/kw49-26-op-mp/page/4) fand 8 Angebotskarten; der Pilotdatensatz vom 29.11.2026 enthält dieselben 8 mit passenden Preisen. Sieben sind `ready`, das Hüftsteak mit variablem Gewicht bleibt `needs-review`; keine Karte wurde auf dieser Seite übersehen. Diese Stichprobe belegt nicht die Abdeckung des übrigen Prospekts. EDEKA-PR #17 meldet 248 geladene Karten, aber keine manuell bestätigte Prospektabdeckung. Eine Live-Diagnose der offiziellen [EDEKA-Angebotsseite für Markt-ID 023738](https://www.edeka.de/maerkte/023738/angebote/) bestätigte am 29.11.2026 die Ausgabe 30.11.–05.12. und 248 strukturierte Angebotskarten; der Parser maß dafür 3.577 ms Quellen-/Extraktionszeit und 0 ms OCR. Der Lauf bleibt ausdrücklich `incomplete`, weil Prospektseitenabgleich und Vollständigkeit nicht bestätigt sind. PR #21 korrigiert belegte Klassifikationslücken: im selben Lauf stieg `food` von 100 auf 121 und `ready` von 83 auf 104; `uncertain` sank von 117 auf 96. Kein Feed wurde veröffentlicht. Vollständige Abnahmen für Lidl, Netto und Kaufland fehlen. Im aktuellen Arbeitsbereich liegen Original-PDFs für ALDI und Kaufland, aber keine Prospekt-PDFs für Lidl, EDEKA oder Netto; diese drei Märkte können daher hier nicht seitenweise am Original abgeglichen werden.
2. **Kaufland-Quelle und Filialbeleg:** Offizielle [Filialseiten](https://filiale.kaufland.de/service/filiale/wuerzburg-grombuehl-5103.html) bestätigen Kennung `5103` für Grombühl, Nürnberger Straße 12, und [Kennung `4873`](https://filiale.kaufland.de/service/filiale/wuerzburg-lengfeld-4873.html) für Lengfeld, Industriestraße 3–5. Der HTML-Abruf der Grombühl-Seite enthält sichtbar `DE5103`, `Nürnberger Straße 12`, `97076 Würzburg` und den Viewer `DE_de_KDZ1_5103_D49`; Commit `8ef068b` prüft diesen Beleg strikt und setzt im Live-CLI-Lauf `locationStatus=matched`/`visibleLocation=Nürnberger Straße 12, 97076 Würzburg`.

   Die offizielle [Viewer-API](https://endpoints.leaflets.schwarz/v4/flyer?flyer_identifier=DE_de_KDZ1_5103_D49) liefert die Ausgabe 29.11.–05.12.2026 mit 59 Einträgen (57 `STANDARD`, 2 `PROMOTION`), Regionen `4873` und `5103`, sowie 457 Produktlinks, aber keine expliziten Preisfelder. Die offiziellen Produktlinks nennen weiterhin `storeName=DE4873`; sie werden nicht automatisch der Ziel-Filiale `5103` zugeordnet. Ein belastbarer sichtbarer Kartenbeleg ist die [offizielle Seite-1-Grafik](https://imgproxy.leaflets.schwarz/QBogKkGEQ7ylZO90eIWRqCaBtoy9XoS1lVeBCWxMtTg/rs:fit:1200:1200:1/g:no/czM6Ly9sZWFmbGV0cy9pbWFnZXMvMDFhMjExYTQtNWQ1NS03OWUzLThkNzMtZjdkZTZjOTlhMjgxL3BhZ2UtMDFfZTFjYTcwZTk0NTY3Yjg1M2Y1OWEwYzUzZmY2ODI2ZmYucG5n.jpg): Die Karte `JACOBS Krönung oder Origins oder CAFÉ HAG Kaffee` zeigt `je 450–500-g-Packg.`, `5,99 €` und den bedingten `Kaufland Card XTRA`-Preis `4,99 €`; die Fußzeile nennt ausdrücklich auch `97076 Würzburg-Grombühl Nürnberger Straße 12`. Die Grafik nennt daneben Lengfeld als weitere gültige Filiale, daher ersetzt sie nicht die widersprüchliche `DE4873`-Detailkennung. Die Karte bleibt review-only, bis Produkt, Preis und Zielstandort aus einer konsistenten Quelle verbunden sind.

   Der frühere CLI-Baseline-Lauf nach `8ef068b` las 59/59 Viewer-Seiten und 447 Kartenlinks, erkannte aber 0 Preise/Offers. Im aktuellen Lauf [#46255980186](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46255980186) liefert die ergänzte PDF-Textspur 62 räumlich belegte Karten; sie bleiben wegen `DE4873` review-only. PR #19 ergänzt den optionalen review-only CLI-Index; Head `6b0e030…`, CI-Lauf [#46222241985](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46222241985). Kein Kartenbeleg wurde als `ready` veröffentlicht.
3. **Marktquellen, Fehler und Veröffentlichung:** Die offizielle [Netto-Filialseite](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371) bestätigt Thüngersheim, Am Straßacker 1, Filial-ID 4371. Sie zeigte beim Abruf Angebote 23.–28.11. und verwies auf den Prospekt ab 30.11.; die vollständige Ausgabe für die Zielwoche ist nicht verifiziert. Die [Lidl-Filialseite](https://www.lidl.de/s/de-DE/filialen/zellingen/am-guessgraben-2/) bestätigt Am Güßgraben 2, 97225 Zellingen; die offizielle Ausgabe gilt 30.11.–05.12.2026. Der Schwarz-Leaflet-Endpunkt lieferte Flyer-ID `01a216f1-9cd1-7c44-8578-8c3f225ff220`; der Lauf las 78/78 PDF-Seiten und 6.765 Textpositionen. Auf PDF-Seite 19 wurden manuell 11 Karten gezählt (8 Lebensmittel/Getränke, 3 Nonfood/Tierbedarf); der Pilot erfasste 0/8 Lebensmittelkarten und insgesamt 0 Angebote. Marktstatus bleibt `incomplete`; der aktuelle offizielle Filialabruf bestätigt `locationStatus=matched`, OCR 0. Regioncode `0` belegt die nationale Ausgabe, nicht die Zuordnung zur Filiale. Die 209 Einträge in `flyer.products` sind Online-Shop-Produkte ohne Zuordnung zu Prospektkarten. Angebotskartenauslesung und vollständiger Seiten-/Kartenvergleich bleiben offen. Quellen: [offizielle Lidl-Prospektdaten](https://endpoints.leaflets.schwarz/v4/flyer?flyer_identifier=aktionsprospekt-30-11-2026-05-12-2026-3bde78), [PDF](https://assets.leaflets.schwarz/leaflets/pdfs/01a216f1-9cd1-7c44-8578-8c3f225ff220/Aktionsprospekt-30-11-2026-05-12-2026-01.pdf). Die getrennten Zustände „Prospekt nicht verfügbar“ und technischer Abruf-/Parserfehler sowie ihre Sperre gegen Feed-Veröffentlichung sind noch nachzuweisen. PR #20 blockiert vollständige Feed-Verifikation und Merge bei unvollständigem Markt; CI-Lauf [#46222634535](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46222634535) ist erfolgreich. Feed-Verify, PWA-Vertragskompatibilität und eine vollständige Fünf-Markt-Abnahme bleiben offen.
4. **Lokale Checkouts:** Nicht auf GitHub belegte lokale Zustände gelten ausdrücklich als ungeprüft und nicht als integriert. Maßgeblich bleiben PR-Head, Actions-Läufe und Artefakte auf GitHub.

## Veröffentlichung

Kein neuer Angebotsfeed wurde veröffentlicht. PR #12–#23 bleiben Draft; die vollständige Fünf-Markt-Abnahme fehlt.

Work kann diese Datei über GitHub importieren: [WORK_IMPORT_STATUS.md](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/codex/offer-feed-unified/WORK_IMPORT_STATUS.md). Die ältere Importkopie auf `codex/offer-feed-status` ist veraltet.
