# Abnahme-Soll und Differenzen – Angebotswoche 2026-11-30

Stand: 2026-11-29 UTC, Branch `codex/offer-feed-unified`. Diese Datei ist ein
kompakter, öffentlicher Abnahmebeleg. Sie enthält keine Sitzungsdaten und keine
privaten Dateien. Eine Sollzeile gilt nur als unabhängig belegt, wenn sie aus
der verlinkten Originalseite/-PDF abgelesen wurde; Parserwerte werden nicht als
Sollwerte verwendet.

## Aktueller Prüfstand

**Aktuelle Kaufland-Regel:** Die Nutzerentscheidung hebt die pauschale DE4873-Sperre auf. DE4873-Detail-URLs werden innerhalb einer validierten DE5103-Ausgabe gleich behandelt wie andere Detail-URLs. Sie bleiben jedoch ohne DE5103-Kontext und ohne eindeutige Produkt-/Preis-/Kartenbindung kein eigenständiger Filialbeleg. Historische Abschnitte mit der früheren Sperrformulierung sind als historische Befunde zu lesen; der aktuelle Status ist in WORK_IMPORT_STATUS.md maßgeblich.

- Beleg-CI [#46318525661](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46318525661) und Push-Check [#46318523178](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46318523178) auf diesem Dokumentationsstand: erfolgreich.
- Dokumentationssnapshot vor dieser Aktualisierung: PR-Head `e33caf00bf3b2cddf11c2f0d7e0af7174e5ef15e` (reiner Doku-Commit; kein neuer fachlicher Lauf).
- Fachlicher Code-Head des letzten all-checks: `c42c24b4885128b39b177fd0a51ad45327ea53c9`.
- Letzter all-check [#46314838616](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46314838616) auf `2026-11-30`: fünf Marktjobs und Verify erfolgreich, Publish übersprungen.
- Ergebnis: `819` erkannte Angebote, `403` Food, `194` ready, `targetCardCount=0`, `targetPageCount=195`, `incompleteMarketCount=5`, `completenessStatus=incomplete`, `reviewItemsTruncated=true`.
- CI [Tests #46317654810](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46317654810) und Push-Check [#46317650207](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46317650207) waren auf diesem Dokumentationssnapshot erfolgreich; eine fachliche Vollabnahme fehlt weiterhin.
- Diese Werte sind der aktuelle technische Prüfstand; die unabhängigen Soll-Listen und der vollständige Kartenabgleich bleiben offen.

## Quellen und historische Marktstände

| Markt | Originalquelle / Filiale | Quelle erreichbar | unabhängige Soll-Liste | Parser-/Abnahmestatus |
|---|---|---|---|---|
| ALDI SÜD Zellingen | [KW49-PDF](https://prospekt.aldi-sued.de/kw49-26-op-mp), Würzburger Straße 74 | ja, 34 Seiten | alle 34 Seiten visuell abgegrenzt; Karten-Detailabgleich auf Seite 1 und Seite 24 noch offen | all-check #46285594863: 198 Karten geladen, 195 erkannt, 92 food, offizieller Prospekt, `incomplete` |
| Lidl Zellingen | [offizieller Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ), Filiale Am Güßgraben 2 | ja, PDF 78/78 Seiten | Seite 19 vollständig (8 Lebensmittel/Getränke + 3 Nachbarn); übrige Seiten offen | all-check #46304199701: 108 Kartenfelder, 95 erkannt, 31 food, 62 unbekannte Layouts, 300 ungeordnete Preisanker, `incomplete` |
| EDEKA Zellingen | [offizielle Angebotsseite](https://www.edeka.de/maerkte/023738/angebote/), Markt-ID 023738 | ja, strukturierte Karten | keine seitenweise Liste (Quelle liefert keine Prospektseiten) | all-check #46285594863: 248 Karten geladen/erkannt, 123 food, Standort matched, `incomplete` |
| Netto Marken-Discount Thüngersheim | [offizielles PDF](https://view.publitas.com/100989/3576546/pdfs/3ee86651-66d9-4bac-a223-ae60bc2037d3.pdf?response-content-disposition=attachment%3B+filename%2A%3DUTF-8%27%27hz49_kisa.pdf), [Filialseite 4371](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371) | HTTP 200, 83 Seiten, 30.11.–05.12.2026; `storeid=4371` = Am Straßacker 1, Thüngersheim | unabhängiger Evidenzbestand 83/83 Seiten, 419 räumliche Preisanker auf 74 Seiten; Kartenrollen noch `needs-review` | letzter Parserstand nur KaufDA-Kacheln: 115 geladen, 104 erkannt, 103 food, `incomplete`; kein seitenweiser Vergleich |
| Kaufland Würzburg-Grombühl | [Filiale DE5103](https://filiale.kaufland.de/service/filiale/wuerzburg-grombuehl-5103.html), [Viewer DE5103](https://leaflets.kaufland.com/de-DE/DE_de_KDZ1_5103_D49/ar/5103) | ja, 57 PDF-Seiten | Seite 1 vollständig (7 Lebensmittelkarten + 1 Nonfood); übrige Seiten offen | all-check #46285594863: 447 Kartenfelder, 184 erkannt, 165 food, `incomplete`; DE4873-Links werden im validierten DE5103-Kontext gleich behandelt |

## Historische Vollständigkeitsmatrix

Die Originale und ihre Hashes stehen in [`original-source-manifest-2026-11-30.json`](./original-source-manifest-2026-11-30.json). Eine vollständige Soll-Liste darf nur dort als abgeschlossen gelten, wo jede Angebotskarte mit Produkt, Packung, Preis und Belegseite unabhängig abgegrenzt ist. Die folgenden Zahlen sind deshalb ausdrücklich ein Abnahmeprotokoll und kein Ersatz für fehlende Belege.

| Markt | unabhängige Seiten | unabhängige Karten | Parserkarten im Lauf #46285594863 | einzeln belegte Differenzen | Status |
|---|---:|---:|---:|---|---|
| ALDI SÜD | 34/34 visuell abgegrenzt | Detailabgleich vollständig für Seiten 2–3, 4–10, 11–23, 25–29 und 30–34; Seite 1/24 mit offenen Kartenbelegen | 198 Felder, 195 erkannt | Bestätigte Fehlkarten auf Seiten 5–7, 9–10, 25 und 28; Seite 1 und 24 bleiben wegen ineinander gesetzter bzw. mehrdeutiger Karten offen. | offen |
| Lidl | 1 Referenzseite (Seite 19) plus bekannte Referenzseiten | 8/8 Lebensmittelkarten auf Seite 19, 3 Nachbarn ausgeschlossen | 108 Felder, 95 erkannt; 62 Layoutseiten unbekannt, 300 Preisanker ungeordnet | Seite 19: keine fehlende Lebensmittelkarte; Bacardi als Alkohol nicht `ready`. Die übrigen Layoutseiten bleiben ungeklärt. | offen |
| EDEKA | keine Prospektseiten verfügbar | 4 direkte Kartenanker, 244 weitere Karten ohne unabhängige Seitenliste | 248 erkannt | Keine belastbare fehlende/zusätzliche Karte bestimmbar, weil die Quelle keinen Seiten-/Kartenominator liefert. | blockiert/unvollständig |
| Netto | 0 | 0 unabhängige Originalkarten | historisch: 117 Felder, 106 erkannt (ältere Notiz 116/105; nicht als aktueller Stand verwenden) | Keine Karte darf als bestätigt gelten; offizielle Angebotsseite liefert aktuell keinen nutzbaren Angebotsbody. | blockiert/unvollständig |
| Kaufland DE5103 | 1/57 (Seite 1) | 7 Lebensmittelkarten plus 1 Nonfood-Nachbar | 447 Felder, 184 erkannt | Seite 1: Produkt-/Preisfelder sind sichtbar, aber Detail-Links nennen DE4873; keine Karte darf deshalb `ready` werden. Übrige Seiten nicht unabhängig abgeglichen. | offen |

**Fehlende, zusätzliche und falsch zugeordnete Karten:** Für ALDI und Lidl sind auf den unabhängig geprüften Referenzseiten keine bestätigten Fehlkarten dokumentiert. Für EDEKA und Netto fehlt wegen der Quellenstruktur beziehungsweise des Abrufblockers ein unabhängiger Soll-Denom­inator; jede angebliche Differenz wäre geraten. Für Kaufland bleibt die Filialzuordnung der DE4873-Produktlinks die bestätigte Fehl-/Zuordnungsunsicherheit. Diese offenen Fälle werden nicht automatisch heraufgestuft.

## Unabhängige Sollkarten und Abgleich

### ALDI SÜD – PDF-Seite 4 (Mo. 30.11.–Sa. 05.12.)

| Karte | Produkt | Packung | Normalpreis | Aktionspreis | erwarteter Lebensmittelstatus | Parserabgleich |
|---:|---|---|---:|---:|---|---|
| 1 | Bio-Hackfleisch, fettreduziert | 400 g | 6,49 € | 4,99 € | food | erkannt, Werte gleich |
| 2 | MEINE METZGEREI Schnitzel | 500 g | 4,49 € | 3,33 € | food | erkannt, Werte gleich |
| 3 | Bio-Wintersteaks | 600 g | 6,29 € | 5,29 € | food | erkannt, Werte gleich |
| 4 | MEINE METZGEREI Puten-Minifilets | 400 g | 5,59 € | 4,59 € | food | erkannt, Werte gleich |
| 5 | MEINE METZGEREI Hähnchen-Ofenschale | 450 g | 4,99 € | 3,99 € | food | erkannt, Werte gleich |
| 6 | MEINE METZGEREI Hüftsteak | variable Gewichte, Beispiel 253 g | 5,56 € | 4,99 € | food, Menge prüfen | erkannt, `needs-review` wegen variabler Packung |
| 7 | MEINE METZGEREI Hähnchen-Unterkeulen | 1 kg | – | 4,39 € | food | erkannt, Wert gleich |
| 8 | MEINE METZGEREI Minutensteaks | 400 g | 3,45 € | 2,79 € | food | erkannt, Werte gleich |

Beleg: offizielles PDF, gedruckte Seite 2 (PDF-Seite 4), Textpositionen und
Aktions-/Normalpreise im Original. Diese Stichprobe hat 8/8 Karten ohne
Fehltreffer; sie ersetzt keine Prüfung der übrigen 33 Seiten.

### ALDI SÜD – PDF-Seite 5 (unabhängige Einzelprüfung)

Quelle: gesichertes offizielles KW49-PDF, Seitenbeleg [`page/5`](https://prospekt.aldi-sued.de/kw49-26-op-mp/page/5). Die visuelle Prüfung des Originals ergab acht getrennte Karten:

| Karte | Produkt | Packung | Normalpreis | Aktionspreis | erwarteter Status | Abgleich mit Artefakt 15320097065 |
|---:|---|---|---:|---:|---|---|
| 1 | Dr. Oetker Backmischung, versch. Sorten | 380–430 g | 3,79 € | 2,00 € | food | **fehlend**; kein passendes Angebot auf Seite 5 |
| 2 | Iglo Schlemmerfilet, versch. Sorten | 380 g | 4,89 € | 2,49 € | food | erkannt, Preis/Packung gleich, `ready` |
| 3 | Iglo Rahm-Spinat | 750 g | 3,49 € | 1,79 € | food | erkannt, Preis/Packung gleich, `ready` |
| 4 | Fuze Tea Eistee, versch. Sorten | 1,25 l, zzgl. 0,25 € Pfand | 1,69 € | 0,99 € | food | erkannt, Bedingung/Preis gleich, `ready` |
| 5 | Heinz Tomato Ketchup | 400 ml | 2,79 € | 1,49 € | food | **fehlend**; kein passendes Angebot auf Seite 5 |
| 6 | Perwoll Flüssigwaschmittel | 27 Waschgänge | 5,95 € | 4,99 € | nonfood | nicht als Food-Angebot ausgegeben; korrekt ausgeschlossen |
| 7 | Melitta Filterkaffee | 500 g | 8,49 € | 4,99 € | food | erkannt, Preis/Packung gleich, `ready` |
| 8 | Purina One Bifensis Adult | 750 g | 3,69 € | 2,59 € | Tierbedarf/nonfood | nicht als Food-Angebot ausgegeben; korrekt ausgeschlossen |

**Abgeschlossener Einzelschritt:** 6 von 8 sichtbaren Karten sind im erwarteten Status behandelt; 2 Food-Karten (Dr. Oetker Backmischung, Heinz Ketchup) fehlen im ALDI-Artefakt. Die beiden Nonfood-/Tierbedarfskarten wurden nicht fälschlich als Lebensmittel veröffentlicht. Dieses Ergebnis ist unabhängig aus der PDF-Seite abgelesen und keine zweite Auswertung der Parserdaten. Die übrigen 32 ALDI-Seiten bleiben ungeprüft.

**Rohartefakt-Prüfung:** Die Markt-ZIP [15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065) und der Gesamtfeed [15319564621](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319564621) wurden extrahiert und die `summary`-/Marktfelder direkt geprüft. Für ALDI bestätigen die Rohdaten `expectedPageCount=34`, `loadedPageCount=34`, `loadedCardCount=198`, `recognizedOfferCount=195`, `foodOfferCount=92`, `unrecognizedCount=3`, `completenessStatus=incomplete`; vier Angebote mit `sourcePageNumber=5` stimmen bei Produkt, Packung und Preis mit den unabhängigen Karten 2, 3, 4 und 7 überein. Die fehlenden Karten 1 und 5 sind im Rohartefakt nicht vorhanden; Karten 6 und 8 fehlen als Food-Angebote entsprechend ihrer erwarteten Nonfood-/Tierklassifikation. Im Gesamtfeed sind `targetCardCount=0` und `reviewItemsTruncated=true` gesetzt; technische Verify-Erfolge ersetzen daher keine Vollständigkeitsabnahme.

### ALDI SÜD – PDF-Seite 6 (unabhängige Einzelprüfung)

Die visuelle Prüfung des offiziellen Originals ergab acht getrennte Lebensmittelkarten:

| Karte | Produkt | Packung | Normalpreis | Aktionspreis | Parserabgleich im Artefakt 15320097065 |
|---:|---|---|---:|---:|---|
| 1 | WINTERTRAUM Schoko-Weihnachtsmann | 110 g Figur | – | 0,99 € | erkannt, Preis/Packung gleich, `ready` |
| 2 | TROLLI Fruchtgummi, versch. Sorten | 150 g | 1,09 € | 0,69 € | **fehlend** |
| 3 | Clementinen | 1-kg-Netz | 1,49 € | 1,29 € | erkannt, Preis/Packung gleich, `ready` |
| 4 | STORCK Toffifee | 125 g | 1,49 € | 0,99 € | erkannt, Preis/Packung gleich, `ready` |
| 5 | STORCK Knoppers NussRiegel | 5 × 40 g = 200 g | 2,49 € | 1,66 € | erkannt, Preis/Packung gleich, `ready` |
| 6 | STORCK Riesen oder Werther’s Original | 231 bzw. 245 g | 1,79 € | 1,39 € | erkannt, `needs-review` wegen Variantenpackung |
| 7 | ALDI Erdnüsse in der Schale | 400 g | 2,25 € | 1,49 € | erkannt, Preis/Packung gleich, `ready` |
| 8 | BISCOTTO Spritzgebäck, versch. Sorten | 300 g | 1,79 € | 1,49 € | **fehlend** |

**Einzelschritt-Ergebnis:** 6/8 unabhängigen Sollkarten sind im Rohartefakt vorhanden; Trolli Fruchtgummi und Biscotto Spritzgebäck fehlen. Die Karten 1, 3, 4, 5 und 7 sind preis-/packungsgleich `ready`; Karte 6 bleibt wegen der Variantenpackung `needs-review`. Die übrigen 27 ALDI-Seiten bleiben ungeprüft.

### ALDI SÜD – PDF-Seite 7 (unabhängige Einzelprüfung)

Die visuelle Prüfung des offiziellen Originals ergab acht Lebensmittelkarten:

| Karte | Produkt | Packung | Normalpreis | Aktionspreis | Parserabgleich im Artefakt 15320097065 |
|---:|---|---|---:|---:|---|
| 1 | GOURMET FINEST CUISINE Pesto | 190 g Glas | 1,99 € | 1,19 € | **fehlend** |
| 2 | GOURMET FINEST CUISINE Festtagssauce | 340 g | 1,69 € | 1,19 € | erkannt, Preis/Packung gleich, `ready` |
| 3 | GOURMET FINEST CUISINE Fleischgericht in Soße | 350 bzw. 400 g | 3,99 € | 2,99 € | erkannt, `needs-review` wegen Variantenpackung |
| 4 | GOURMET FINEST CUISINE Knusperente | 320 g | 5,99 € | 4,19 € | erkannt, Preis/Packung gleich, `ready` |
| 5 | Pfirsiche oder Birnen | 580-ml-Glas, Abtropfgewicht 330 g | 2,29 € | 1,59 € | **fehlend** |
| 6 | GOURMET FINEST CUISINE Rehmedaillons oder Rehgulasch | 300 bzw. 400 g | 8,99 € | 6,59 € | erkannt, `needs-review` wegen Variantenpackung |
| 7 | GOURMET FINEST CUISINE Fruchtaufstrich | 250-g-Glas | 1,49 € | 0,99 € | **fehlend** |
| 8 | GOURMET FINEST CUISINE Salami | 200 g | 3,99 € | 2,59 € | erkannt, Preis/Packung gleich, `ready` |

**Einzelschritt-Ergebnis:** 5/8 unabhängigen Sollkarten sind im Rohartefakt vorhanden; Pesto, Pfirsiche/Birnen und Fruchtaufstrich fehlen. Die beiden Variantenkarten bleiben `needs-review`; die übrigen drei erkannten Karten stimmen bei Preis und Packung überein. Die übrigen 26 ALDI-Seiten bleiben ungeprüft.

### ALDI SÜD – PDF-Seite 8 (unabhängige Einzelprüfung)

Die visuelle Prüfung ergab zehn getrennte Karten: sechs Lebensmittel/Tiefkühlkarten und vier Weinangebote. Die sechs Lebensmittelkarten sind im Artefakt vorhanden und stimmen bei Preis und Packung überein (`ready`). Die vier sichtbaren Wein-Karten sind nicht im ALDI-Food-Angebotsteil enthalten; sie bleiben als Getränke-Kandidaten `needs-review`, nicht als bestätigte Food-Angebote.

| Karte | Produkt | Packung | Normalpreis | Aktionspreis | Parserabgleich |
|---:|---|---|---:|---:|---|
| 1 | Blätterteig-Minis | 300 g | 2,99 € | 1,99 € | erkannt, `ready` |
| 2 | Eis-Zimtsterne | 5 × 80 ml = 400 ml | 1,99 € | 1,49 € | erkannt, `ready` |
| 3 | Herzogin-Kartoffeln | 600 g | 1,69 € | 1,15 € | erkannt, `ready` |
| 4 | Alaska-Wildfisch | 170 g | 2,99 € | 2,29 € | erkannt, `ready` |
| 5 | Zanderfilets | 450 g | 6,99 € | 4,79 € | erkannt, `ready` |
| 6 | Schottische Lachsfilets | 3 × 125 g = 375 g | 7,49 € | 5,19 € | erkannt, `ready` |
| 7 | 2025 Dr. Muth Grauburgunder QbA | 0,75 l | 4,99 € | 2,99 € | nicht im Food-Angebotsteil, Getränke-Review offen |
| 8 | 2023 Vino Nobile di Montepulciano DOCG | 0,75 l | 5,99 € | 3,99 € | nicht im Food-Angebotsteil, Getränke-Review offen |
| 9 | 2025 Foglia Primitivo Puglia IGT | 0,75 l | 4,99 € | 2,99 € | nicht im Food-Angebotsteil, Getränke-Review offen |
| 10 | Foglia Primitivo DOCG | 0,75 l | 5,99 € | 3,99 € | nicht im Food-Angebotsteil, Getränke-Review offen |

**Einzelschritt-Ergebnis:** 6/6 Lebensmittelkarten sind erkannt; 4 sichtbare Wein-Karten fehlen im Food-Angebotsteil und müssen als Getränkestatus separat geklärt werden. Die übrigen 25 ALDI-Seiten bleiben ungeprüft.

### ALDI SÜD – PDF-Seite 9 (unabhängige Einzelprüfung)

Die visuelle Prüfung ergab sieben Lebensmittel-/Backkarten. Sechs sind im Artefakt vorhanden; die Vanillestange fehlt. Kornschatz ist ohne Packungsgröße als `needs-review` erfasst.

| Karte | Produkt | Packung | Normalpreis | Aktionspreis | Parserabgleich |
|---:|---|---|---:|---:|---|
| 1 | Milsani Gouda | 450 g | 4,29 € | 2,99 € | erkannt, `ready` |
| 2 | Französische Weichkäse-Spezialität | 180 bzw. 200 g | 2,99 € | 2,29 € | erkannt, `needs-review` |
| 3 | Gut Drei Eichen Leberwurst im Becher | 175 g | 1,29 € | 1,11 € | erkannt, `ready` |
| 4 | Goldähren Dinkel-Sandwich | 750 g | 1,69 € | 1,29 € | erkannt, `ready` |
| 5 | Milsani High Protein Pudding | 200 g | 0,89 € | 0,59 € | erkannt, `ready` |
| 6 | Vanillestange | je Stück | 0,69 € | 0,45 € | **fehlend** |
| 7 | Kornschatz | je Stück | 0,49 € | 0,39 € | erkannt, `needs-review` (Packung fehlt) |

**Einzelschritt-Ergebnis:** 6/7 Kartenfelder sind technisch vertreten; die klar sichtbare Food-Karte Vanillestange fehlt. Kornschatz bleibt wegen fehlender Packungsgröße prüfpflichtig. Die übrigen 24 ALDI-Seiten bleiben ungeprüft.

### ALDI SÜD – PDF-Seite 10 (unabhängige Einzelprüfung)

Die visuelle Prüfung ergab neun Angebotskarten. Fünf sind im Artefakt vorhanden und stimmen bei Produkt, Packung und Preis überein. Die H-Milch-Karte enthält mehrere Variantenpreise und bleibt ohne belastbare Einzelzuordnung `needs-review`; drei weitere Lebensmittel-/Getränkekarten fehlen.

| Karte | Produkt | Packung | Normalpreis | Aktionspreis | Parserabgleich |
|---:|---|---|---:|---:|---|
| 1 | Milsani H-Milch, versch. Sorten | 1 l | mehrere sichtbare Preisanker | ab 0,75 € | **fehlend**, Variantenpreis nicht sicher zuordenbar |
| 2 | Biscotto Jaffa Cake | 300 g | 1,79 € | 1,39 € | **fehlend** |
| 3 | Rio d’Oro Winterpunsch, alkoholfrei | 1,5 l | 1,69 € | 1,29 € | **fehlend** |
| 4 | Glühwein, versch. Sorten | 1 l | 1,99 € | 1,29 € | **fehlend** |
| 5 | Bio-Räucherlachs | 100 g | 3,99 € | 2,69 € | erkannt, `ready` |
| 6 | Bon-Ri Basmati Reis | 1 kg | 2,49 € | 1,69 € | erkannt, `ready` |
| 7 | Milsani Back-Camembert | 4 Stück / 350 g | 2,99 € | 2,29 € | erkannt, `ready` |
| 8 | Lyttos Natives Olivenöl extra | 250 ml | 3,79 € | 2,89 € | erkannt, `ready` |
| 9 | Almare Seafood Marinierte Garnelen | 100 g | 1,99 € | 1,39 € | erkannt, `ready` |

**Einzelschritt-Ergebnis:** 5/9 Karten sind erkannt; vier sichtbare Karten fehlen beziehungsweise bleiben wegen Variantenpreisen ungeklärt. Die übrigen 23 ALDI-Seiten bleiben ungeprüft.

### ALDI SÜD – PDF-Seite 11 (Nichtlebensmittel-Abgrenzung)

Die Seite enthält sieben sichtbare Karten ausschließlich für Spielzeug und Bücher (Magnetbausteine, Sensorik-Farbmatten, drei Bücher, Little Live Pets und Taschenlampen-Buch). Es ist keine Lebensmittel- oder Getränkekarte vorhanden; das ALDI-Artefakt enthält folgerichtig keine Angebote für `sourcePageNumber=11`. Diese Seite ist fachlich abgegrenzt, aber kein Food-Abnahmetest.

### ALDI SÜD – PDF-Seite 12 (Nichtlebensmittel-Abgrenzung)

Die Seite enthält ausschließlich Spielzeug, Fanartikel und Elektronik (KPOP-Sammelfiguren, Pokémon-Plüsch, Schlüsselanhänger, Handwärmer, Spielbahn, Monopoly und Mini-Kamera). Es ist keine Lebensmittel- oder Getränkekarte vorhanden; das Artefakt enthält folgerichtig keine Food-Angebote für `sourcePageNumber=12`.

### ALDI SÜD – PDF-Seite 13 (Nichtlebensmittel-Abgrenzung)

Die Seite enthält sieben sichtbare Bekleidungs- und Schuhkarten (Strickkleid, Rollkragen-/Stehkragenshirt, Lederhandschuhe, Strumpfhose/Leggings, Wollsocken, Lammfell-Pantoffeln und eine weitere Socken-/Accessoirekarte). Keine Lebensmittel- oder Getränkekarte; das Artefakt enthält folgerichtig keine Food-Angebote für `sourcePageNumber=13`.

### ALDI SÜD – PDF-Seiten 14–15 (Nichtlebensmittel-Abgrenzung)

Seite 14 enthält fünf Karten für Schlafbekleidung, Thermosocken und Geschenkkarten; Seite 15 enthält sechs Karten für Arbeits-/Freizeitbekleidung, Socken und Pantoletten. Beide Seiten haben keine Lebensmittel- oder Getränkekarte; das Artefakt enthält folgerichtig keine Food-Angebote für `sourcePageNumber=14` oder `15`.

### ALDI SÜD – PDF-Seiten 16–21 (Nichtlebensmittel-Abgrenzung)

Die sechs Seiten enthalten ausschließlich Haushaltswaren, Küchenzubehör, Werkzeuge, Deko, Pflanzen, Spielzeug und Silvester-/Gartenartikel. Die visuelle Prüfung fand auf keiner dieser Seiten eine Lebensmittel- oder Getränkekarte; die fehlenden Food-Angebote im Artefakt sind daher erwartungsgemäß. Diese Gruppierung ist eine Bereichsabgrenzung, keine Preisabnahme.

### ALDI SÜD – PDF-Seiten 22–24 (Lebensmittelblock)

| Seite | Unabhängig sichtbare Karten | Im Artefakt | Neue Differenzen |
|---:|---:|---:|---|
| 22 | 9 Lebensmittel-/Getränkekarten (u. a. Kinder Pinguí, Buko, Skyr, Ayran/Kefir, H-Milch, BellaCrema, Alpro) | 9 | keine fehlende Karte; alle bleiben `needs-review`, da der Viewer keine durchgestrichenen Vergleichspreise liefert |
| 23 | 6 Lebensmittelkarten (Zwiebel-/Sauerbraten, Mini-Salami, Pasta, Vollkornreis, Jamón, Kürbiskernöl) | 6 | keine fehlende Karte; Preis-/Packungsbelege vorhanden, aber ohne Normalpreis `needs-review` |
| 24 | 10 Karten: Schweinebraten, Entenkeulen, Gewürzmühle, Wintergewürz, Olivenöl, weiterer Schweinebraten, Spirituosen-Sammelfeld, Penfolds, Côtes du Roussillon und Geldermann | 4 | Gewürzmühle, Wintergewürz, weiterer Schweinebraten, Spirituosen-Sammelfeld, Penfolds, Côtes du Roussillon und Geldermann fehlen bzw. bleiben als eigenständige Karten ungeklärt |

Die Seiten 22–23 sind vollständig als Kartenmenge abgeglichen; Seite 24 bleibt wegen sechs fehlender/mehrdeutiger Karten offen.

### ALDI SÜD – PDF-Seiten 1–3

Seite 1 wurde zusätzlich direkt aus dem Original-PDF gerendert. Zwei Karten sind
als Lebensmittel eindeutig abgrenzbar: Gourmet Finest Cuisine Pesto (1,19 €)
und Raclettekäse (2,19 €); beide fehlen im Parserabgleich dieser Seite. Das
separate Weinangebot (2,99 €) bleibt wegen Alkohol ein eigenständiger
`needs-review`-Fall. Fondue-/Raclettegerät, Grillgerät und Spielpass sind
Nonfood und gehören nicht zur Food-Sollmenge. Seite 2 ist reine Preis-/Image-
werbung ohne Angebotskarten. Seite 3 enthält sieben Obst-/Gemüsekarten (Äpfel,
Clementinen, Granatapfel, Spitzpaprika, Salatherzen, Bio-Karotten und Kiwi);
alle sieben sind im Artefakt vorhanden, wobei lose Ware ohne Packung
`needs-review` bleibt.

### ALDI SÜD – PDF-Seiten 25–29 (Lebensmittelblock und Abgrenzung)

| Seite | Unabhängig sichtbare Lebensmittelkarten | Im Artefakt | Differenz |
|---:|---:|---:|---|
| 25 | 7 (Raclette, Pralinen, Ofenkäse, Almondy-Torte, Bruschette, Manner Winterglück, Ben & Jerry’s) | 4 | Pralinen, Bruschette und Manner Winterglück fehlen; Haushalts-/Waschmittelkarten sind korrekt ausgeschlossen |
| 26 | 6 (Bacon, Fol Epi, Ristorante Pizza, Coca-Cola, Hähnchen-Minutenschnitzel, Sahne-Heringsfilets) | 6 | keine fehlende Lebensmittelkarte; Nichtfood-Karten korrekt ausgeschlossen |
| 27 | 8 (Mais, Ananas, Champignons, Oliven, Spargel und drei Raclettekäse) | 8 | keine fehlende Karte |
| 28 | 7 (Mozzarella Minis, Bio-Reibekäse, Kochschinken, Gewürzbutter-Baguette, Riesengarnelen, Reibekäse, Pizzateig) | 6 | Riesengarnelen-Schwänze fehlen |
| 29 | 0 Lebensmittelkarten; ausschließlich Geschirr/Gläser und Vorschauwerbung | 0 | fachlich korrekt abgegrenzt |

Die Food-Karten auf Seiten 26–27 sind vollständig im Artefakt, bleiben wegen fehlender Vergleichspreise `needs-review`. Neue bestätigte Fehlkarten sind drei auf Seite 25 und eine auf Seite 28.

### ALDI SÜD – PDF-Seiten 30–34 (Nichtlebensmittel-/Service-Abgrenzung)

Die Schlussseiten 30–34 enthalten Drogerie-/Gesundheitsartikel, Telekommunikation, Reisen und App-/Servicewerbung. Sie zeigen keine Lebensmittel- oder Getränkekarten; die einzige sichtbare Produktkarte (Meerwasser-Nasenspray auf Seite 31) ist Drogerie und kein Food. Das Artefakt enthält dort folgerichtig keine Food-Angebote. Die gemischten Lebensmittel-/Getränkeseiten 25–29 benötigen noch einen getrennten Kartenabgleich.

### Lidl – PDF-Seite 19 (Ab Mo. 30.11. bis Sa. 05.12.)

| Karte | Produkt | Packung | Normalpreis/UVP | Aktionspreis | erwarteter Status | Parserabgleich |
|---:|---|---|---:|---:|---|---|
| 1 | BERGADER Bergbauern Käse | 250 g | – | 2,99 € | food | erkannt, `needs-review` |
| 2 | BABYBEL Mini Original | 200 g | 4,79 € UVP | 3,33 € | food | erkannt, `needs-review` |
| 3 | BÜRGER Gnocchi XXL | 1 kg | 4,99 € UVP | 3,49 € | food | erkannt, `needs-review` |
| 4 | THOMY Les Sauces Hollandaise | 300 ml | – | 0,99 € | food | erkannt, `needs-review` |
| 5 | PFANNER Eistee | 2 l | 2,19 € UVP | 1,29 € | food | erkannt, `needs-review` |
| 6 | PAULANER Spezi | 12 × 0,33 l, zzgl. 3,00 € Pfand | 11,39 € UVP | 7,99 €; Lidl Plus 7,49 € | food | erkannt, Plus-Bedingung getrennt, `needs-review` |
| 7 | RED BULL Energy Drink | 6 × 0,25 l, zzgl. 1,50 € Pfand | 7,45 € UVP | 5,29 € | food | erkannt, `needs-review` |
| 8 | BACARDI Rum | 1,5 l | 27,99 € UVP | 18,99 € | Alkohol; nur Prüffall | Kartenfeld sichtbar, nicht `ready` |

Nachbarn Softlan, Floralys und Sheba sind sichtbar, aber erwartungsgemäß
`nonfood`/Tierfutter und nicht Teil der Lebensmittel-Sollmenge. Die Parser-
Warnung meldet 8/8 Kartenfelder, der normalisierte Feed enthält jedoch nur
7 food-Angebote; die Alkoholkarte bleibt daher als eigenständige offene
Zuordnung zu prüfen. Die generischen unbekannten Layouts (52 Seiten) bleiben
`needs-review`.

### Lidl – PDF-Seite 20 (unabhängige Stichprobe)

### Lidl – PDF-Seite 31 (gezielte Layoutstichprobe)

Die Original-PDF-Seite enthält ausschließlich Wein-/Portweinangebote (darunter
Chianti, Bordeaux, Dornfelder und eine Weinkiste); eine Lebensmittelkarte ist
nicht belegt. Das Layout bleibt für den Parser `unknown-layout`, wird aber nicht
als bestätigte Food-Fehlkarte gezählt.

Die Seite enthält acht sichtbare Karten: Milka MMMax 1,99 €, Tillman’s Toasty 2,79 €, Aoste Stickado/Longhetti 1,79 €, Butaris 2,99 €, Jameson 14,99 €, Chivas Regal 19,99 €, Cimarosa 3,39 € und Ben Bracken 13,99 €. Der Parserabgleich aus dem verfügbaren Seitenartefakt enthält nur Butaris. Drei Lebensmittelkarten (Milka, Toasty, Aoste) fehlen; die fünf Spirituosen-/Weinkarten bleiben wegen Alkohol als eigenständige `needs-review`-Fälle offen.

### Lidl – PDF-Seite 33 (gezielte Layoutstichprobe)

Die Original-PDF-Seite enthält acht Lebensmittelkarten (Milbona-Desserts,
Schokoladenküchlein, Torrone, Krokant, gefriergetrocknete Früchte, schokolierte
Früchte und Mini-Sahnedessert) sowie eine separate Likörkarte. Das aktuelle
Artefakt liefert für diese unbekannte Seite keine Karten. Die acht Food-Karten
sind bestätigte Fehlkarten; die Likörkarte bleibt Alkohol-Review.

### Lidl – PDF-Seiten 21–22 (Layoutstichprobe)

Seite 21 ist eine Partner-/Lidl-Plus-Werbeseite ohne Lebensmittelkarten; eine
Food-Sollkarte ist dort nicht zu erwarten. Seite 22 enthält genau eine klar
abgegrenzte Lebensmittelkarte: Fin Carré Tafelschokolade, 100 g, 0,65 € statt
0,79 €. Diese Karte ist im Artefakt vorhanden und bleibt wegen des nicht
vollständig belegten Gesamt-Layouts `needs-review`.

Seite 23 liefert unabhängig fünf sichtbare Schokoladenkarten: Fin Carré
Tafelschokolade Nuss 100 g für 0,99 €, Nussknacker 100 g für 0,99 €,
Zartbitter/Noisette 100 g für 0,75 €, Edel Tafelschokolade 200 g für 1,69 €
mit Lidl Plus sowie ein Tafelschokoladen-Sortiment 100 g für 0,75 €. Ein
aktuelles Marktartefakt mit `sourcePageNumber=23` lag für diesen Schritt nicht
vor; der Parservergleich bleibt deshalb ungeprüft und die Seite `needs-review`.

Seite 24 enthält neun klar abgegrenzte Milbona-/Bioland-Käsekarten: Schmelz-
käse 1,49 €, Frischkäse 1,39 € mit Lidl Plus, Käse-Snack 1,99 € mit Lidl
Plus, Gouda Holland 2,79 €, Gouda jung 600 g 2,89 €, Butterkäse 0,89 €,
Bioland Käse 3,09 €, Bioland Bergkäse 1,89 € mit Lidl Plus und Weißkäse in
Salzlake 5,99 €. Im vorhandenen Seitenartefakt sind nur Schmelzkäse, Bioland
Käse und Weißkäse vertreten; sechs Karten bleiben offen. Dieser Abgleich ist
eine Layoutstichprobe, keine vollständige Lidl-Abnahme.

Seite 25 enthält sieben sichtbare Lebensmittelkarten: drei Favorina-
Weihnachtsmänner (200 g für 1,79 €, 130 g für 1,59 €, 75 g für 0,79 €),
Smarties Riesennolle 120 g für 1,49 €, Ferrero Küsschen 89 g für 4,29 € und
Raffaello 120 g für 5,99 €; die musikalische Plüschfigur ist Nonfood. Im
aktuellen Lidl-Artefakt ist für `sourcePageNumber=25` keine Karte vorhanden
(0/7). Die sieben Food-Karten sind daher bestätigte Fehlkarten; eine
Vollabnahme bleibt gesperrt.

Seite 26 enthält acht sichtbare Lebensmittelkarten: Favorina gefüllte Kugeln
1 kg für 6,99 €, Schoko-Geld 1,99 €, Weihnachtsfiguren 9 Stück für 1,99 €,
Weihnachtsfiguren 100 g für 1,69 €, Weihnachtsfiguren 59,5/62,5 g für 1,49 €,
Lübecker Edelmarzipan 100 g für 1,99 €, Mini-Lebkuchen-Männchen 200 g für
1,99 € und Zuckerstangen 14 g für 0,99 €. Das aktuelle Lidl-Artefakt liefert
für `sourcePageNumber=26` 0 Angebote (0/8); alle acht Karten bleiben als
bestätigte Fehlkarten offen.

Seite 27 ist ein gemischtes Layout. Zwei Lebensmittelkarten sind eindeutig:
XMAS Lollies, 60 g, 1,99 €, und Favorina Musikdose mit Plätzchen, 150 g,
7,99 €. Vier weitere Karten kombinieren Plüschfiguren oder Textilien mit
Fruchtgummi/Schokolade und bleiben als Mischprodukte `needs-review`; zwei
weitere Karten sind reine Deko-/Plüschartikel. Das aktuelle Lidl-Artefakt
enthält für `sourcePageNumber=27` 0 Angebote; die zwei eindeutigen Food-Karten
sind bestätigte Fehlkarten.

Seite 28 enthält fünf sichtbare Deluxe-Karten: Salami Trio 120 g für 2,99 €,
Gourmet-Salami 80 g für 1,99 €, Deluxe Salami 200 g für 3,49 €, Paleta Serrana
Reserva 3,75 kg für 42,99 € mit Lidl Plus (regulär 47,99 €) und Ziegenfrischkäse
150 g für 3,99 €. Im lokalen Code-Stand nach Commit `a0ad719` wird das
unregelmäßige Zwei-zu-Drei-Preisraster als `unknown-layout` behandelt: 0
automatisch zugeordnete Karten und 5 nicht zugeordnete Preisanker. Der frühere
Actions-Lauf `#46285594863` lag vor diesem Fix; im korrigierten Lauf
`#46304199701` blieb die Seite ebenfalls ohne automatische Karten-Zuordnung.
Die frühere Fehlbenennung des
Gourmet-Salami-Preises, die falsche Ziegenfrischkäse-Zuordnung und die fehlende
Paleta-Karte werden dadurch nicht mehr als verwertbare Parserkarten ausgegeben;
alle fünf Karten bleiben bis zur unabhängigen Segmentierung `needs-review`.

### Lidl – Seitenpaket 39–71 (Nonfood-Abgrenzung)

Die offizielle Lidl-PDF aus dem Quellenmanifest wurde für die Seiten 39–71
unabhängig seitenweise gelesen. Der Bereich ist eindeutig Nonfood/Service:

| Seiten | sichtbarer Bereich | Food-Karten-Soll |
|---|---|---:|
| 39 | Arbeiten bei Lidl | 0 |
| 40–41 | Blumen und Pflanzen | 0 |
| 42 | Lidl-Fotos/Service | 0 |
| 43 | Bekleidung | 0 |
| 44–51 | Küche und Haushalt | 0 |
| 52–53 | Wohnen und Einrichtung | 0 |
| 54–61 | Mode und Accessoires | 0 |
| 62–64 | Sport und Gesundheit | 0 |
| 65 | Apple-Geschenkkarten/Cashback | 0 |
| 66–67 | Wohnen/Online-Textilien | 0 |
| 68–69 | Baumarkt und Garten | 0 |
| 70–71 | Reisen | 0 |

Damit sind für dieses Paket keine Lebensmittelkarten zu erwarten; fehlende
Parserkarten sind hier keine Food-Abweichung. Seite 72 startet wieder mit
Obst/Gemüse und wird separat abgeglichen. Seite 77 ist eine Spenden-/Service-
seite ohne Food-Karte, Seite 78 wieder ein Food-Angebotspaket. Die Abgrenzung
belegt keine vollständige Lidl-Abnahme: Seiten 72–76 und 78 sowie die übrigen
unbekannten Layouts bleiben offen.

### Lidl – Seiten 72–78 (Food-Block nach dem Nonfood-Bereich)

| Seite | unabhängig sichtbare Food-Karten | Parser-Lauf 119 | bestätigte Abweichung |
|---:|---:|---:|---|
| 72 | 4 (Mandarinen/Clementinen, Kartoffeln, Cherrystrauchtomaten, Himbeeren) | 0 | 4 fehlend |
| 73 | 7 (Hähnchen-Hackfleisch, MSC-Thunfisch, T-Bone-Steak, Cevapcici, Cordon-Bleu-Schnitte, Schweinegeschnetzeltes, Hähnchen-Oberkeulen-Minutensteaks) | 0 | 7 fehlend |
| 74 | 1 (FROSTA Fertiggericht XXL) | 0 Food; 2 falsche Food-Klassifikationen | VARTA-Batterien und JAWHARA-Eau-de-Parfum sind Nonfood; beide wurden fälschlich als `food` ausgegeben |
| 75 | 8 (Häagen-Dazs, Actimel, Mr. Tom, Funny-Frisch, Jacobs Tassimo, Maille, Rauch Happy Day, Coca-Cola/Fanta/Sprite/Mezzo Mix) | 3 | 5 fehlend; Funny-Frisch-Produktname ist nur ein Grundpreisfragment; Three-Sixty-Wodka bleibt Alkohol-Review |
| 76 | 8 (Iglo Filegro, Patros, Bresso, Wiesbauer, Kinder Schoko-Bons, Kinder Riegel, Mövenpick, Gerolsteiner) | 0 | 8 fehlend; Toppits und Fairy sind Nonfood |
| 77 | 0 | 0 | Spenden-/Service-Seite, fachlich korrekt ohne Food-Soll |
| 78 | 3 (Fol Epi, 3 Glocken, Tuc) | 0 | 3 fehlend; W5 Bad-Reiniger ist Nonfood |

In Summe sind 31 Food-Karten unabhängig belegt; im Lauf-119-Artefakt sind
28 davon nicht vorhanden und zwei Nonfood-Karten auf Seite 74 falsch als Food
klassifiziert. Die neue Klassifikations-Regression deckt die eindeutigen
Begriffe `batterien`, `parfum`, `eau de parfum`, `eau de toilette` und
`wc frisch` ab. Ein neuer Actions-Lauf ist für die Wirksamkeit noch nötig.

### Actions-Nachweis nach Lidl-Layoutfix

[all-check #46304199701](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701)
lief auf Code-Head `722bdad66faca52fc9b66585757ffb41444f9696`; alle fünf Marktjobs
und `verify-feed` waren erfolgreich. Das Artefakt meldet weiterhin
`completenessStatus=incomplete` und `incompleteMarketCount=5`. Der neue Detektor
vermeidet die falschen Seite-28-Zuordnungen, ersetzt aber nicht den unabhängigen
Seiten-/Kartenabgleich.

### EDEKA – offizielle strukturierte Karten (keine Prospektseiten)

Die Quelle liefert Angebotskarten mit stabilen Karten-IDs, aber keine sichtbare
Prospektseiten- oder Kartengrenze für einen unabhängigen Seitenabgleich. Als
belegte Sollanker gelten daher nur die direkt sichtbaren Kartenfelder:

| Karten-ID (Quelle) | Produkt | Packung | Normalpreis | Aktions-/App-Preis | erwarteter Status |
|---|---|---|---:|---:|---|
| `4f15162a-2815-4d02-b8ff-15a5e2e12740` | Salatgurke | 1 Stück | 0,69 € | 0,69 € | food |
| `ef88611e-5881-4c83-86a5-8088d1efb912` | Müllermilch | 400 ml | 0,69 € | 0,59 € EDEKA-App | food |
| `26465ba3-af03-4224-9ba6-b1aebe9b7690` | Storck Toffifee | 125 g | 0,99 € | 0,99 € | food |
| `e21688eb-39b4-467f-9244-66191eb228c8` | Mövenpick Caffè Crema | 1 kg | 13,99 € | 12,99 € EDEKA-App | food |
| `4f32d1e8-ec59-41f4-8cc4-c7cf9c5e3c9c` | Clementinen | 2,3 kg Kiste | 3,49 € | 2,99 € EDEKA-App, max. 3 Kisten | food |

Diese fünf Karten sind Quellenanker, keine vollständige Soll-Liste. Die
restlichen Karten und ihre Feldzuordnung bleiben offen; der zusätzliche
Clementinen-Beleg bestätigt App-Preis, Packung, Gültigkeit und Mengenlimit,
aber keine vollständige Soll-Liste. Daher kein
Vollständigkeitsurteil.

### Netto – offizielles PDF und unabhängiger Evidenzbestand

Die zuvor dokumentierte Unzugänglichkeit ist korrigiert. Die offizielle Quelle
[wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371)
liefert HTTP 200 und verweist über „PDF herunterladen (barrierefrei)“ auf das
[Original-PDF](https://view.publitas.com/100989/3576546/pdfs/3ee86651-66d9-4bac-a223-ae60bc2037d3.pdf?response-content-disposition=attachment%3B+filename%2A%3DUTF-8%27%27hz49_kisa.pdf).
Die PDF-Prüfung bestätigt 83 Seiten und den Zeitraum 30.11.–05.12.2026.
Der SHA-256 des gesicherten Originals ist
`0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`.

Die offizielle [Filialseite für storeid 4371](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371)
nennt „Netto Marken-Discount Thüngersheim, Am Straßacker 1, 97291 Thüngersheim“
und verlinkt genau diesen Montag-Prospekt. Damit ist die Zuordnung zum Zielmarkt
belegt; es gibt keinen Standortgrund, Netto als unavailable zu behandeln.

Die unabhängige, parserunabhängige Evidenzliste
[netto-2026-11-30-independent.json](./netto-2026-11-30-independent.json)
wurde aus `pdftotext -bbox-layout` des Originals erzeugt. Sie enthält 83/83
Seiten, 74 Seiten mit Preisanker-Evidenz und 419 räumlich gruppierte
Kandidaten. Die Aufteilung lautet 216 Anker auf 30 Food-Kandidatenseiten, 155
auf 36 Nonfood-/Service-Seiten und 48 auf 17 gemischten/unklaren Seiten. Diese
419 sind bewusst kein behaupteter Kartenominator: Jede Karte bewahrt Seiten-
und Bounding-Box-Beleg; Produkt-, Packungs- und Preisrolle bleibt
`needs-review`, sobald Nachbarkarten oder Normal-/Aktionspreise nicht eindeutig
trennbar sind. Es wurden keine Werte ergänzt oder aus dem Parser übernommen.

Ein separater, deterministischer Vergleich [netto-2026-11-30-parser-comparison.json](./netto-2026-11-30-parser-comparison.json) ordnet die 103 lokal erhaltenen Parserangebote über ihre `sourceUrl`-Seitenparameter den 83 PDF-Seiten zu: 103/103 sind einer Seite zugeordnet, 97/103 zeigen Produkt-Token im Originalseitentext, sechs bleiben schwach/ohne Texttreffer. Das ist ein Text-/Seitenabgleich, kein visueller Kartenbeleg; Preis-, Packungs- und Nachbarkartenzuordnung bleibt daher `needs-review`. Die sechs schwachen Fälle sind im JSON einzeln aufgeführt.

Der Vergleich mit dem zuletzt verfügbaren Netto-Parserartefakt bleibt deshalb
fachlich offen: dessen 83 erwartete Seiten, 0 geladene Prospektseiten, 115
KaufDA-Kacheln, 104 erkannte und 103 Food-Angebote stammen aus der Kachelquelle
und haben keine PDF-Seiten-/Kartenkennungen. Sie dürfen nicht als Abgleich der
83 Originalseiten ausgegeben werden. Nächster begrenzter Prüfschritt ist die
visuelle Bestätigung der Kandidatenkarten auf den Food- und Mischseiten und
anschließend ein separater Seiten-/Kartenvergleich gegen einen neuen Netto-Lauf;
bis dahin bleibt der Markt `incomplete`, nicht `unavailable`.

### Netto – unabhängiger Kartenabgleich PDF-Seiten 4–5

Die beiden Originalseiten wurden visuell aus dem gesicherten PDF geprüft. Beide Seiten enthalten jeweils sieben klar getrennte Lebensmittelkarten; Produkt, Packung und Aktionspreis sind innerhalb der Karten sichtbar. Die Parserausgabe des lokal erhaltenen historischen Netto-Artefakts wurde nur über den dortigen sourceUrl&page=-Wert verglichen; sie ist keine neue Workflow-Ausgabe.

| PDF-Seite/Karte | Produkt | Packung | Normalpreis | Aktionspreis | Parserabgleich |
|---|---|---|---:|---:|---|
| 4/1 | Chiquita Passionsfrüchte | 3 Stück Schale | nicht sichtbar | 1,99 € | erkannt, needs-review |
| 4/2 | Ananas | 1 kg | 1,69 € | 1,49 € | **fehlend** |
| 4/3 | Mango | Stück | 1,59 € | 1,11 € | **fehlend** |
| 4/4 | Chiquita Bananen | 1 kg | 2,49 € | 1,99 € | **fehlend** |
| 4/5 | Erdbeeren | 250 g Schale | 3,79 € | 2,99 € | erkannt, needs-review |
| 4/6 | Avocado | Stück | 2,29 € | 1,99 € | **fehlend** |
| 4/7 | Himbeeren | 125 g Schale | nicht sichtbar | 1,99 € | **fehlend** |
| 5/1 | Gurken | Stück | 0,89 € | 0,69 € | erkannt, ready |
| 5/2 | Snackradieschen | 200 g Beutel | 0,79 € | 0,66 € | erkannt, ready |
| 5/3 | Eisbergsalat | Stück | 1,29 € | 0,99 € | **fehlend** |
| 5/4 | Champignons weiß | 400 g Schale | 1,99 € | 1,69 € | **fehlend** |
| 5/5 | Tomaten | 500 g Schale | 1,69 € | 1,39 € | erkannt, ready |
| 5/6 | Chinakohl | 1 kg | 1,29 € | 0,99 € | **fehlend** |
| 5/7 | Speisekürbis Hokkaido | 1 kg | 1,19 € | 0,99 € | **fehlend** |

**Paketbefund:** 14 unabhängige Food-Karten, 5 Parserkarten vorhanden und 9 bestätigt fehlend. Die drei ready-Karten auf Seite 5 stimmen bei Produkt, Packung und Preis überein; die beiden Seite-4-Treffer bleiben wegen historischer Kachelquelle/fehlender vollständiger Vergleichsbelege needs-review. Kein Wert wurde aus benachbarten Karten übernommen. Die PDF-Seiten 4–5 sind damit abgelegt; die übrigen Netto-Food-Seiten und Mischseiten benötigen weitere begrenzte Pakete.

### Netto – unabhängiger Kartenabgleich PDF-Seiten 8–9

Die Originalseiten 8–9 wurden visuell geprüft. Es sind jeweils acht getrennte Lebensmittelkarten sichtbar. Die Zuordnung der unten genannten Karten erfolgt nur innerhalb ihrer jeweiligen Prospektkarte; der historische Parservergleich nutzt ausschließlich die dort dokumentierte sourceUrl-Seite.

| PDF-Seite/Karte | Produkt | Packung | Normalpreis | Aktionspreis | Parserabgleich |
|---|---|---|---:|---:|---|
| 8/1 | Saftbraten vom Jungbullen | 100 g | 1,69 € | 1,29 € | erkannt, ready |
| 8/2 | Mais-Hähnchen, ganz | ca. 1,4 kg | 5,49 €/kg | 4,29 €/kg | erkannt, ready |
| 8/3 | Hähnchen-Innenfilet | 800 g | 8,99 € | 6,99 € | **fehlend** |
| 8/4 | Entrecôte vom Jungbullen | ca. 300 g | 2,84 €/100 g | 2,19 €/100 g | erkannt, needs-review |
| 8/5 | Hähnchen-Oberkeulensteaks | 400 g | 3,79 € | 2,99 € | erkannt, ready |
| 8/6 | Rinder-Hackfleisch zum Braten | 1 kg | 10,99 € | 9,49 € | erkannt, needs-review; Parserpackung fehlerhaft |
| 8/7 | Bayerische Puten-Schnitzel | 500 g | 5,59 € | 4,79 € | erkannt, ready |
| 8/8 | Schweine-Schnitzel, paniert | 900 g | 7,99 € | 5,99 € | erkannt, ready |
| 9/1 | Original österreichische Wurstspezialitäten | 80 g | 1,79 € | 1,49 € | **fehlend** |
| 9/2 | Schwarzwälder Schinken | 2 × 100 g | 2,49 € | 1,99 € | erkannt, ready |
| 9/3 | Gutfried Geflügelfleischwurst | 400 g | 3,69 € | 2,99 € | **fehlend** |
| 9/4 | Südtiroler Markenspeck | 400 g | 6,99 € | 5,99 € | **fehlend** |
| 9/5 | Tulip Frühstücksfleisch | 340 g | 2,49 € | im Render nicht sicher lesbar | **fehlend**, Preis offen |
| 9/6 | Bockwurst über Buchenholz | 2 × 200 g | 2,79 € | 2,49 € | **fehlend** |
| 9/7 | Schinkenwürfel | 2 × 125 g / 3 × 50 g | 1,99 € | 1,79 € | **fehlend** |
| 9/8 | XXL Schweine- oder Hähnchenschnitzel | 250 g | 2,99 € | 2,69 € | erkannt, ready |

**Paketbefund:** 16 unabhängige Food-Karten, 9 Parserkarten vorhanden und 7 bestätigt fehlend. Die fünf erkannten ready-Karten auf Seite 8 sowie die drei erkannten ready-Karten auf Seite 9 stimmen bei sichtbarem Produkt, Packung und Preis überein. Entrecôte und Rinder-Hackfleisch bleiben needs-review; beim Hackfleisch ist die Parserpackung nachweislich falsch. Die vollständige Netto-Abnahme bleibt offen.

### Kaufland – PDF-Seite 1, Ziel DE5103

Die Fußzeile der Originalseite nennt ausdrücklich Nürnberger Straße 12,
97076 Würzburg-Grombühl (DE5103) neben weiteren Filialen. Deshalb sind die
Karten für den Zielmarkt sichtbar, aber wegen widersprüchlicher Produktlinks
`DE4873` nicht automatisch planning-ready.

| Karte | Produkt | Packung | Normalpreis | Aktionspreis | erwarteter Status | Parserabgleich |
|---:|---|---|---:|---:|---|---|
| 1 | Frisches Hähnchen-Oberkeulenfleisch „Pollo Fino“ | 500 g | 3,99 € | 2,99 € | food | lokal 0 erkannt; fehlend |
| 2 | JACOBS Krönung/Origins/CAFÉ HAG Kaffee | 450–500 g | 9,99 € | 5,99 €, XTRA 4,99 € | food | lokal 0 erkannt; `DE4873` review |
| 3 | Deutsche Speisekartoffeln | 2,5 kg | 2,79 € | 1,89 € | food | lokal 0 erkannt; fehlend |
| 4 | Ehrmann Almighurt | 150 g | 0,89 € | 0,29 € | food | lokal 0 erkannt; fehlend |
| 5 | Dr. Oetker Die Ofenfrische/Tradizionale | 385–415 g | 3,69 € | 1,79 € | food | lokal 0 erkannt; fehlend |
| 6 | Toffifee | 125 g | 1,49 € | 0,99 € | food | lokal 0 erkannt; fehlend |
| 7 | Coca-Cola/Fanta | 2 l PET, zzgl. 0,25 € Pfand | 2,29 € | 1,29 € | food | lokal 0 erkannt; fehlend |
| 8 | Pampers Windeln/Pants | 76–132 Stück | 28,79 € | 19,99 € | nonfood | nicht im food-Soll |

Ein Karten-/Produktbeleg mit `DE4873` darf nicht auf `DE5103` übertragen
werden. Bis eine konsistente Ziel-Filialkennung an Produkt, Karte und Preis
vorliegt, bleiben auch sichtbare DE5103-Seitenkarten `needs-review`.

### Kaufland – aktuelles Artefakt des all-check #46285594863

Der Markt-Teil des Artefakts bestätigt die offizielle Quelle
`.../DE_de_KDZ1_5103_D49/ar/5103`, die sichtbare Zieladresse
„Nürnberger Straße 12, 97076 Würzburg“ und `locationStatus=matched` auf
Marktebene. Die 62 extrahierten Food-Karten verweisen jeweils auf konkrete
`sourcePage`-URLs mit Seitenzahl; Bild-OCR war nicht erforderlich. Im selben
Kartenbeleg steht jedoch `detailLinkStore=DE4873` bei `targetStore=5103`,
Status `needs-review`. Damit ist die Karten-/Preisquelle technisch auffindbar,
aber die Filialbindung der einzelnen Produktbelege nicht eindeutig. Keine der
62 Karten wird deshalb als `ready` freigegeben. Die Vollständigkeit bleibt
`incomplete` (59 geladene Seiten, keine belastbare Soll-Kartenzahl).

## Zusammenfassung der Differenzen

- ALDI Seite 4: 8/8 Sollkarten erkannt, keine bestätigte Abweichung; der aktuelle
  Workflow lief über KaufDA-Fallback (HTTP 403 der offiziellen Indexquelle), 33 Seiten
  und ihre Karten sind noch nicht unabhängig inventarisiert.
- Lidl Seite 19: 7 food-Angebote normalisiert, eine Alkoholkarte bleibt offen;
  62 unbekannte Layoutseiten und die branchenspezifische Zuordnung der
  nationalen Region 0 verhindern Vollständigkeit.
- EDEKA: 4 Quellenanker belegt, 244 Karten ungeprüft; keine Seitenabdeckung.
- Netto: 115 KaufDA-Karten geladen, aber keine unabhängige Kartensollzahl und keine
  vollständige Prospektabdeckung.
- Kaufland Seite 1: 7 food-Sollkarten sichtbar; der aktuelle Workflow erkannte 184
  Karten insgesamt, die Ziel-Filialzuordnung der DE4873-Detaillinks verhindert aber
  weiterhin eine ready-Freigabe.

Keiner der fünf Märkte ist vollständig abgenommen. Kein neuer Feed wurde
geschrieben oder veröffentlicht; historische Feeds bleiben unverändert.

### Actions-Nachweis nach Nonfood-Klassifikationsfix

[all-check #46307035391](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46307035391)
lief auf Code-Head `0c60a474e60ba42a01714c087b22a53f859f3cf1`; alle fünf
Marktjobs, `verify-feed` und die Regressionstests waren erfolgreich,
`publish` wurde übersprungen. Das Feed-Artefakt
[15328901006](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46307035391/artifacts/15328901006)
meldet 1.111 geladene Karten, 819 erkannte Angebote, 405 Food-Angebote,
483 unklare, 155 verworfene und 279 nicht erkannte Karten;
`incompleteMarketCount=5` und `completenessStatus=incomplete` bleiben bestehen.

Der Lauf bestätigt den Nonfood-Fix auf Lidl-Seite 74: VARTA-Batterien und
JAWHARA-Eau-de-Parfum erscheinen nicht mehr als Food-Angebote. Die Seiten
72–78 bleiben fachlich unvollständig (31 unabhängige Food-Karten, davon nur
3 Parserkarten auf Seite 75). Der anschließende Grundpreisnamen-Fix
`6e039d3f3419632cab64c23d3149ee63341f20d1` ist bereits auf dem Remote-Branch,
war aber noch nicht Bestandteil dieses Actions-Laufs; dafür ist ein neuer
Lauf erforderlich.

### Nachfolgender Lidl-Namensfix und manueller Lauf

Der Folgecommit `c6c919aebba2a9b64cde02a76dd8d1cb82f2c314` verbindet bei der
Lidl-PDF-Auslese getrennte Produktzeilen wie `FUNNY-`/`FRISCH` und ignoriert
generische Zeilen wie `Versch. Sorten.`. `npm test`, `npm run validate` und
`git diff --check` sind lokal erfolgreich; der automatische Testlauf
[#46309248006](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46309248006)
ist ebenfalls erfolgreich. Ein neuer all-check auf diesem Commit liegt noch
nicht vor. Der manuelle Lauf
[#46308812826](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46308812826)
lief auf `main` statt auf PR #23 und scheiterte bei Netto und Kaufland; er ist
kein fachlicher Prüfstand für den Integrationsbranch.

### All-check #125 – korrektes Zieldatum, technische Prüfung bestanden

Der manuelle Lauf [#46311227687](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46311227687)
auf `bb77532a43f7f739684148447070fad27570fc8c` übernahm laut
`select-markets`-Log korrekt `TARGET_DATE=2026-11-30`. Alle fünf Marktjobs,
`test-and-validate` und `verify-feed` waren erfolgreich; `publish` wurde
übersprungen. Das verifizierte Artefakt
[15330231645](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46311227687/artifacts/15330231645)
enthält 1.110 geladene Karten, 818 erkannte Angebote und 403 Food-Angebote;
`targetCardCount=0`, `incompleteMarketCount=5` und
`completenessStatus=incomplete` bleiben bestehen. Marktweise bleiben die
unabhängigen Soll-Listen und Kartenabgleiche unvollständig: Lidl 62 unbekannte
Layouts und 300 ungeordnete Preisanker, ALDI 113 Reviewkarten, EDEKA 111
prüfpflichtige Angebote ohne Prospekt-Sollzahl, Netto nur Kachelliste ohne
Angebotssollzahl und Kaufland 62 Karten mit gesperrter DE4873-Zuordnung.

Der nachfolgende Lidl-Fix [`c9b9396e`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/c9b9396e487cc56795be80748682f0768fd3ae94)
rekonstruiert `FUNNY-FRISCH` aus OCR-Text mit eingeschobenen `UVP`-/Rabatt-
markern und hält `Je 90/120 g` als Packungsbeleg statt als Produktnamen. Die
Regression und alle lokalen Prüfungen sind grün; ein neuer all-check dafür ist
noch nicht gelaufen.

### All-check #123 – Datumsübergabe fehlerhaft

Der all-check [#46309809367](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46309809367)
lief auf `be02e841d95f9e12c3d70bcee0cbe3c99cbc0755`. Der `select-markets`-Job
belegt `TARGET_DATE` leer und setzte deshalb `planning_date=2026-11-29`, obwohl
der gewünschte Abgleichstag 2026-11-30 war. Netto scheiterte ohne gültigen
Treffer; ALDI und EDEKA nutzten KaufDA-Fallback, Lidl meldete den offiziellen
Prospekt als nicht verfügbar, Kaufland war technisch erfolgreich, blieb aber
fachlich unvollständig. `verify-feed` und `publish` wurden übersprungen. Der
Lauf wird nicht als Montag-Abnahme gewertet. Ein korrigierter TinyFish-Dispatch
hängt bei der Navigation und hat noch keine GitHub-Run-ID.



### Netto – Quellenkorrektur 2026-11-29

Die unabhängige Netto-Quelle ist jetzt gesichert und ersetzt den früheren „offline“-Befund. Der verbleibende Blocker ist nicht der Abruf, sondern die Kartenabgrenzung: Preisanker werden aus dem Original räumlich gruppiert, aber nur nach visueller Bestätigung als Produkt-/Packungs-/Aktionspreis-Karte freigegeben. Der Markt bleibt deshalb bis zum gezielten Kartenvergleich `incomplete`; kein Feed wird veröffentlicht.

## Quellenprüfung und unabhängige Soll-Listen – 2026-11-29

Diese Prüfung verwendet ausschließlich öffentlich erreichbare Händlerquellen. Parserartefakte werden nicht als unabhängige Sollwerte verwendet.

| Markt | Originalbeleg | Bestätigt | Vollständige Soll-Liste / Kartenabgleich |
|---|---|---|---|
| ALDI SÜD Zellingen | [offizielle Angebotsseite](https://www.aldi-sued.de/tools/features/angebote) und gesichertes [KW49-PDF](https://view.publitas.com/73714/3552532/pdfs/10a962c6-a18c-43f6-8b8f-cf65105aa923.pdf) | Offizielle Seite zeigt Angebote ab 30.11.2026; das gesicherte PDF umfasst 34 Seiten (Manifest-Hash unverändert). | Nicht vollständig belegbar: der PDF-Viewer liefert hier keine maschinenlesbare Kartenliste; unabhängige Detailabgleiche bleiben auf dokumentierte Stichprobenseiten begrenzt. |
| Lidl Zellingen | [offizieller Prospektindex](https://www.lidl.de/c/online-prospekte/s10005610) und gesichertes [Aktions-PDF](https://assets.leaflets.schwarz/leaflets/pdfs/01a216f1-9cd1-7c44-8578-8c3f225ff220/Aktionsprospekt-30-11-2026-05-12-2026-01.pdf) | Offizieller Prospekt 30.11.–05.12.2026 bestätigt; PDF umfasst 78 Seiten (Manifest-Hash unverändert). | Seite 19 und dokumentierte Stichproben sind unabhängig abgeglichen. 52 Layoutseiten sowie weitere Food-Seiten fehlen weiterhin in einer vollständigen Kartenliste; Status needs-review. |
| EDEKA Trabold Zellingen | [offizielle Angebotsseite](https://www.edeka.de/maerkte/023738/angebote/) | Marktadresse Würzburger Straße 100, 97225 Zellingen und Gültigkeit 30.11.–05.12.2026 sind sichtbar bestätigt. Die Seite liefert strukturierte Produkt-, Preis-, Packungs-, App- und PAYBACK-Felder. | Eine vollständige strukturierte Kartenliste ist grundsätzlich abrufbar, aber die Quelle liefert keinen Prospektseiten-/Kartendenominator. Deshalb ist kein seitenweiser Vollständigkeitsnachweis möglich; incomplete. |
| Netto Thüngersheim | [offizielle Filialseite](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371), [barrierefreies PDF](https://view.publitas.com/100989/3576546/pdfs/3ee86651-66d9-4bac-a223-ae60bc2037d3.pdf?response-content-disposition=attachment%3B+filename%2A%3DUTF-8%27%27hz49_kisa.pdf) | `storeid=4371` bestätigt Am Straßacker 1, 97291 Thüngersheim; PDF HTTP 200, 83 Seiten, 30.11.–05.12.2026, SHA `0cc05fd3…c903c`. | Parserunabhängiger Evidenzbestand 83/83 Seiten und 419 räumliche Preisanker; vollständige visuelle Kartenrollen noch offen, daher `incomplete` statt `unavailable`. |
| Kaufland Grombühl | [offizielle Filiale DE5103](https://filiale.kaufland.de/service/filiale/wuerzburg-grombuehl-5103.html), [DE5103-Viewer](https://leaflets.kaufland.com/de-DE/DE_de_KDZ1_5103_D49/ar/5103), [DE4873-Filiale](https://filiale.kaufland.de/service/filiale/wuerzburg-lengfeld-4873.html) | DE5103/Nürnberger Straße 12 ist bestätigt. DE4873 gehört zu Würzburg-Lengfeld, Rötelstraße 35, und ist damit eine andere Filiale. | Keine DE4873-Produktkarte wird der Ziel-Filiale zugeordnet. Der DE5103-Viewer ist in der Textprüfung nicht zugänglich; vollständiger Kartenabgleich bleibt offen. |

**Abnahmestatus:** Die Quellen- und Standortnachweise sind teilweise bestätigt, aber keine der fünf Märkte besitzt damit bereits eine vollständig unabhängige Seiten-/Karten-Soll-Liste mit geklärten Parserdifferenzen. Keine Freigabe, kein Merge und keine Veröffentlichung.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 12–14

Die Original-PDF-Seiten 12–14 wurden einzeln gerendert und visuell gelesen. Die rechte BioBio-Fläche auf Seite 13 ist eine allgemeine 10%-Aktion ohne einzelne Produktpreise und wird nicht als zusätzliche Karte gezählt. Sichtbare, aber nicht eindeutig lesbare Preisbeziehungen bleiben offen.

| PDF-Seite/Karte | Produkt | Packung | Normalpreis/Referenz | Aktions-/App-Preis | Parserabgleich |
|---|---|---|---:|---:|---|
| 12/1 | Delikatess-Wachteleier | 12 Stück | UVP 3,79 € | 2,99 € | **fehlend** |
| 12/2 | Berchtesgadener Land Rahmjoghurt | 150 g | UVP 0,89 € | 0,69 € | **fehlend** |
| 12/3 | Alpro Not Milk | 1 l | UVP 2,49 € | 1,69 € | **fehlend** |
| 12/4 | Starbucks Caffè Latte | 330 ml | UVP 2,89 € | 1,99 € | **fehlend** |
| 12/5 | Settele Gnocchetti | 400–500 g | UVP 2,49 € | 1,99 € | erkannt, needs-review |
| 12/6 | Premium Grana Padano | 200 g | nicht sichtbar | 4,49 € | **fehlend** |
| 13/1 | Le Rustique Raclette Scheiben | 400 g | 3,99 € | 3,69 € Lidl/Netto-App | **fehlend** |
| 13/2 | Rougette Ofenkäse | 320 g | 3,99 € | 3,79 € App | **fehlend** |
| 13/3 | Rügenwalder vegane Pfannengerichte | 180–200 g | nicht sichtbar | 3,29 € | **fehlend** |
| 13/4 | Smarties oder Lion Joghurt | 6 × 120 g | nicht sichtbar | 3,99 € | **fehlend** |
| 13/5 | Max! Dessert Ei | 160 g | UVP 4,99 € | 3,99 € | **fehlend** |
| 13/6 | Plätzchenteig | 300 g | UVP 2,79 € | 1,99 € | erkannt, needs-review |
| 14/1 | Hummer, tiefgekühlt und gekocht | 350 g | UVP 11,99 € | 9,99 € | erkannt, needs-review |
| 14/2 | Iglo Filegro Ofen-Backfisch | 2 × 240–250 g | UVP 5,79 €; Sparhinweis sichtbar | 2,99 € | **fehlend**, Spar-/Normalpreisrelation gesondert prüfen |
| 14/3 | Ganzes Kaninchen | ca. 1,5 kg | UVP 9,99 € | 8,99 € | **fehlend** |
| 14/4 | Mälzer & Fu Eis | 500 ml | 4,49 € | 3,99 € App | erkannt, ready |
| 14/5 | McCain 1-2-3 Frites Original | 750 g | sichtbare rote und App-Preisfelder widersprechen sich; nicht sicher zugeordnet | offen | **fehlend**, needs-review |
| 14/6 | Wagner Piccolinis | 270 g | UVP 3,69 € | 1,99 € | **fehlend** |
| 14/7 | Lotus Biscoff Eis | 270–320 ml | UVP 3,99 € | 2,99 € | **fehlend** |

**Paketbefund:** 19 unabhängige Food-Karten, 4 Parserkarten vorhanden und 15 bestätigt fehlend. Die vorhandenen Karten sind Gnocchetti, Plätzchenteig, Hummer und Mälzer & Fu Eis; die ersten drei bleiben wegen der historischen Kachelquelle bzw. fehlender vollständiger PDF-Kartenbindung prüfpflichtig. Die McCain-Karte wird wegen der widersprüchlich sichtbaren roten/App-Preisfelder nicht normalisiert. Netto bleibt `incomplete`; dieses Paket ist ein unabhängiger Soll-/Differenzbeleg und kein neuer Parserlauf.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 15–17

Die Originalseiten 15–17 wurden einzeln gerendert und visuell gelesen. Allgemeine Werbeflächen ohne eigenen Preis wurden nicht als Angebotskarten gezählt. Die Preisangabe der Brötchen-/Mehrfachkarte auf Seite 15 bleibt wegen der kleinen Darstellung als offen markiert.

| PDF-Seite/Karte | Produkt | Packung | Normalpreis/Referenz | Aktionspreis | Parserabgleich |
|---|---|---|---:|---:|---|
| 15/1 | Pizza Margherita | Stück | UVP 0,89 € | 0,79 € | **fehlend** |
| 15/2 | Laugenstange | Stück | UVP 0,39 € | 0,33 € | **fehlend** |
| 15/3 | Weizenmischbrot | 1.000 g | 1,85 € | 1,49 € | **fehlend** |
| 15/4 | Schoko-Winterkissen | Stück | nicht sichtbar | 0,89 € | erkannt, needs-review |
| 15/5 | Buttercroissant | 3 Stück | 1,47 € | 1,00 € | erkannt, ready |
| 15/6 | Kaiser-, Mohn- oder Sesambrötchen | 7 Stück | kleine Referenzzeile, nicht sicher lesbar | offen | **fehlend**, needs-review |
| 16/1 | Vollkorn-Schnittbrötchen | Stück | 0,29 € | 0,19 € | **fehlend** |
| 16/2 | Laugenstange mit Käse | Stück | UVP 0,59 € | 0,39 € | erkannt, ready |
| 16/3 | Weizenbrötchen | Stück | 0,49 € | 0,39 € | **fehlend** |
| 16/4 | Peperoni Baguette | 310 g | UVP 1,39 € | 1,19 € | **fehlend** |
| 16/5 | Bio-Vitalbrot | 500 g | 1,99 € | 1,79 € | **fehlend** |
| 16/6 | Ciabatta | 300 g | UVP 0,79 € | 0,69 € | **fehlend** |
| 17/1 | Bio Linsenwaffeln High Protein | 90 g | 1,69 € | 1,49 € | **fehlend** |
| 17/2 | Bio Roggenvollkorn-Knäckebrot | 250 g | 1,29 € | 1,11 € | **fehlend** |
| 17/3 | Mehrkornbrot | 500 g | 1,19 € | 0,99 € | **fehlend** |
| 17/4 | Roggenvollkornbrot | 500 g | nicht sichtbar | 1,11 € | **fehlend** |
| 17/5 | Finntoastbrötchen Roggen | 260 g | 1,29 € | 1,11 € | erkannt, ready |
| 17/6 | Dinkelbrot | 500 g | 1,99 € | 1,79 € | **fehlend** |

**Paketbefund:** 18 unabhängige Food-Karten, 4 historische Parserkarten vorhanden und 14 bestätigt fehlend. Vorhanden sind Schoko-Winterkissen, Buttercroissant, Laugenstange mit Käse und Finntoastbrötchen Roggen. Die erste Karte bleibt needs-review, weil die historische Kachelquelle keinen PDF-Kartenbeleg liefert; die drei übrigen stimmen bei sichtbarem Produkt, Packung und Preis überein. Netto bleibt `incomplete`; kein neuer Parserlauf oder All-check wurde gestartet.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 18–20

Seite 18 enthält ausschließlich Pflanzen, Dekoration und Gutscheine; Seite 20 ist ein Netto-plus-Adventskalender ohne Lebensmittelkarten. Seite 19 enthält sieben klar getrennte Food-Karten:

| PDF-Seite/Karte | Produkt | Packung | Normalpreis/Referenz | Aktionspreis | Parserabgleich |
|---|---|---|---:|---:|---|
| 19/1 | Walnüsse | 100 g | 0,99 € | 0,88 € je 100 g | **fehlend** |
| 19/2 | Maronen, Esskastanien | 100 g | 0,99 € | 0,79 € je 100 g | **fehlend** |
| 19/3 | Erdnüsse | 750 g Beutel | UVP 4,99 € | 3,79 € | **fehlend** |
| 19/4 | Lieblings-Clementinen | 1 kg Netz | 3,49 € | 2,79 € | erkannt, ready |
| 19/5 | Nikolaus-Apfel | 3 kg Beutel | nicht sichtbar | 3,99 € | **fehlend** |
| 19/6 | Clementinen im Jutesack | 1,5 kg Sack | nicht sichtbar | 2,99 € | **fehlend** |
| 19/7 | Orangen | 1,5 kg Netz | UVP 3,99 € | 2,99 € | erkannt, ready |

**Paketbefund:** 7 unabhängige Food-Karten auf Seite 19, 2 historische Parserkarten vorhanden und 5 bestätigt fehlend. Seiten 18 und 20 sind fachlich als Nonfood-/Service-/Gewinnspielseiten abgegrenzt und erzeugen keine Food-Fehlkarten. Die Netto-Abnahme bleibt `incomplete`; kein neuer Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängige Seitenabgrenzung PDF-Seiten 21–23

Die Originalseiten 21–23 wurden visuell geprüft. Seite 21 ist eine Spendenaktion, Seiten 22–23 zeigen ausschließlich Spielwaren und dauerhaftes Nonfood-Sortiment. Auf keiner der drei Seiten ist eine Lebensmittel- oder Getränkekarte sichtbar; es werden daher keine Food-Fehlkarten gezählt. Netto bleibt wegen der offenen Food-Karten auf anderen Seiten `incomplete`.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 24–26

Die Originalseiten 24–26 wurden aus dem gesicherten offiziellen Netto-PDF gerendert und visuell geprüft. Die Einträge bleiben unabhängig von der historischen KaufDA-Kachelquelle.

**Seite 24 – 7 Lebensmittel-/Getränkekarten, 1 Nonfood-Nachbar**

| PDF-Seite/Karte | Produkt | Packung | Normalpreis/Referenz | Aktions-/App-Preis | Parserabgleich |
|---|---|---|---:|---:|---|
| 24/1 | Lindt Weihnachtsmann, versch. Sorten | 70 g | 2,19 € / UVP 3,69 € | 1,99 €, Netto-App 1,99 € | erkannt, needs-review; Kachelbeleg ohne PDF-Kartengrenze |
| 24/2 | Smarties Riesenrolle | 120–130 g | 2,79 € | 1,79 € | **fehlend** |
| 24/3 | Mentos, versch. Sorten | 187,5–190 g | UVP 2,89 € | 1,99 € | **fehlend** |
| 24/4 | Nestlé Riegel, versch. Sorten | 130–166 g | nicht sichtbar | 1,99 € | **fehlend** |
| 24/5 | Alpia Party Crunch | 130 g | UVP 2,89 € | 1,99 € | erkannt, needs-review; Kachelname „Party Crunch“ |
| 24/6 | Ferrero Küsschen | 178–186 g | UVP 3,99 € | 2,99 € | **fehlend** |
| 24/7 | Maoam Kracher | 200 g | nicht sichtbar | 1,29 € | erkannt, needs-review; Kachelname „Kracher“ |
| 24/8 | Dumpling Würfel | verschiedene Farben | nicht angegeben | 2,99 € | nonfood, korrekt nicht im Food-Soll |

**Seitenbefund:** 7 Food-/Getränkekarten, 3 historische Parserkarten und 4 bestätigte fehlende Karten. Die Dumpling-Karte ist Nonfood und wird nicht als Lebensmittel gezählt.

**Seite 25 – 14 sichtbar bepreiste Lebensmittelkarten**

Die obere Fläche enthält sechs eigenständige Karten; die untere Milka-Fläche enthält acht nummerierte, jeweils separat bepreiste Artikelzeilen. Diese acht Zeilen werden als einzelne Angebotskarten geführt, weil Produkt, Packung, Preis und Grundpreis jeweils separat sichtbar sind.

| PDF-Seite/Karte | Produkt | Packung | Aktionspreis | Parserabgleich |
|---|---|---|---:|---|
| 25/1 | Lindt Lindor Pralinenkugeln | 375 g | 8,99 € | erkannt, needs-review; Kachelwert 2,00 € ist nicht derselbe sichtbare Preisbeleg |
| 25/2 | Balconi Rollino | 222 g | 1,11 € | **fehlend** |
| 25/3 | Balconi Snacks | 400 g | 2,22 € | **fehlend** |
| 25/4 | Choco Crossies oder Choclait Chips | 115–150 g | 2,22 € | **fehlend** |
| 25/5 | Nippon Puffreis-Schokolade | 200–225 g | 1,79 € App / 1,99 € regulär | **fehlend**, Mehrfachpreis prüfpflichtig |
| 25/6 | Ferrero Rocher | 250 g | 4,99 € | erkannt, needs-review; Kachelwert 4,99 € |
| 25/7 | Milka Weihnachtsmischbeutel | 121 g | 3,49 € | **fehlend** |
| 25/8 | Milka Snowballs, versch. Sorten | 112 g | 3,29 € | **fehlend** |
| 25/9 | Milka & Oreo Weihnachtsmischung | 212 g | 5,49 € | **fehlend** |
| 25/10 | Milka Weihnachtstäfelchen | 150 g | 3,49 € | **fehlend** |
| 25/11 | Milka Weihnachtsfreunde | 120 g | 2,99 € | **fehlend** |
| 25/12 | Milka Naps Weihnachtsmann | 115 g | 3,79 € | **fehlend** |
| 25/13 | Milka Mini Weihnachtsmänner | 120 g | 2,99 € | **fehlend** |
| 25/14 | Milka Schneemann | 50 g | 1,29 € | **fehlend** |

**Seitenbefund:** 14 unabhängige Food-Karten, 2 historische Parserkarten und 12 bestätigte fehlende Karten. Bei Nippon sind regulärer und App-Preis derselben Karte getrennt als Bedingungen dokumentiert; kein Preis wurde zusammengeführt.

**Seite 26 – 7 Getränkekarten**

Die Seite enthält ausschließlich alkoholische Getränke und einen alkoholhaltigen Jack-Daniels-&-Cola-Mix. Sie bleiben im Lebensmittel-/Getränkeumfang, aber die sichtbaren Kachelwerte sind kein unabhängiger PDF-Kartenbeleg.

| PDF-Seite/Karte | Produkt | Packung | Aktionspreis | Parserabgleich |
|---|---|---|---:|---|
| 26/1 | Jim Beam Black aged 7 years | 0,7 l | 16,99 € | **fehlend** |
| 26/2 | Jack Daniels & Cola | 6 × 0,33 l, zzgl. 1,50 € Pfand | 9,99 € | erkannt, ready im historischen Kachelfeed; unabhängiger Kartenbeleg fehlt |
| 26/3 | Berentzen Winter Creamers | 0,7 l | 6,99 € | **fehlend** |
| 26/4 | Le Filou Weine, versch. Sorten | 1 l | 3,33 € | **fehlend** |
| 26/5 | Rosemount Founders Edition Chardonnay oder Shiraz | 0,75 l | 4,79 € | **fehlend** |
| 26/6 | 1112 Grauburgunder oder Spätburgunder | 0,75 l | 3,99 € | **fehlend** |
| 26/7 | Jules Mumm, versch. Sorten | 0,75 l | 3,99 € | erkannt, needs-review; Packung im Kachelbeleg leer |

**Paketbefund:** Insgesamt 28 unabhängige Lebensmittel-/Getränkekarten auf Seiten 24–26, davon 7 historische Parserkarten vorhanden und 21 bestätigt fehlend. Die drei Seiten sind damit kein vollständiger Marktabschluss; Netto bleibt incomplete. Kein Parserlauf, All-check oder Feed wurde gestartet.


### Aktuelle Kaufland-Auslegung nach Nutzerfreigabe

Die Kartenextraktion behandelt DE4873-Detail-URLs und andere Produktlinks gleich, sofern sie aus dem validierten offiziellen DE5103-Prospekt stammen. DE4873 wird nicht als eigenständiger Standortbeleg interpretiert; der Zielstandort bleibt durch Viewer/Region DE5103 und die Filialseite Nürnberger Straße 12 belegt. Deshalb ist die frühere Formulierung „DE4873 gesperrt“ als Kartenfilter veraltet. Der Karten-/Preisabgleich bleibt fachlich offen, weil die unabhängige Seitenabnahme noch nicht abgeschlossen ist; daraus folgt keine automatische planningStatus=ready-Freigabe.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 27–29

Die Original-PDF-Seiten 27–29 wurden unabhängig gerendert und visuell abgeglichen. Alle Preis-, Mengen- und Mehrfachkaufbedingungen stammen aus derselben sichtbaren Karte.

**Seite 27 – 3 Getränkekarten**

| PDF-Seite/Karte | Produkt | Packung | Aktionspreis | Parserabgleich |
|---|---|---|---:|---|
| 27/1 | Finca Galana Aljibes Monastrell IGP | 0,75 l | 4,99 € | **fehlend** |
| 27/2 | Piccini Barrelaia Toscana IGT | 0,75 l | 4,99 € | erkannt, needs-review; Kachelname „Barrelaia Toscana“, Packung fehlt |
| 27/3 | Torre Santa Weine, versch. Sorten | 6 × 0,75 l | 22,99 € bei 6 Flaschen | **fehlend**, Mehrfachkaufbedingung |

**Seitenbefund:** 3 sichtbare Getränkekarten, 1 historische Parserkarte, 2 fehlend.

**Seite 28 – 6 Lebensmittelkarten**

| PDF-Seite/Karte | Produkt | Packung | Aktionspreis | Parserabgleich |
|---|---|---|---:|---|
| 28/1 | Knusprige Ente, tiefgekühlt | 320 g | 4,99 € | erkannt, needs-review; Kachelbeleg ohne PDF-Kartengrenze |
| 28/2 | Serrano Schinken | 100 g | 1,69 € | **fehlend** |
| 28/3 | Neuseeländische Lammlachse | ca. 200 g / Preis je 100 g | 3,29 € je 100 g | erkannt, needs-review; Mengenangabe im Parser 200 g |
| 28/4 | Granatapfelkerne, tiefgekühlt | 300 g | 1,79 € | **Fehlzuordnung**: Parsername „Obst“ ist nicht eindeutig genug |
| 28/5 | Lachsrückenfilet | 125 g | 3,99 € | **fehlend** |
| 28/6 | Carpaccio di Bresaola | 75 g | 3,79 € | **fehlend** |

**Seitenbefund:** 6 sichtbare Food-Karten, 3 historische Parserzeilen, 2 bestätigt fehlend und 1 nicht eindeutig zugeordnete Karte. Die Produkt-/Preisbeziehung der „Obst“-Zeile wird nicht als Übereinstimmung gezählt.

**Seite 29 – 8 Lebensmittelkarten**

| PDF-Seite/Karte | Produkt | Packung | Aktionspreis | Parserabgleich |
|---|---|---|---:|---|
| 29/1 | Premium Olivenöl Extra Virgin | 500 ml | 6,99 € | erkannt, needs-review; Kachelbeleg ohne PDF-Kartengrenze |
| 29/2 | Crème Brûlée | 2 × 100 g | 1,69 € | **fehlend** |
| 29/3 | Aceto Balsamico di Modena Invecchiato | 250 ml | 2,99 € | **fehlend** |
| 29/4 | Karamell Keks Creme, Creamy oder Crunchy | 400 g | 2,49 € | **fehlend** |
| 29/5 | Manuka Honig MGO 400+ | 250 g | 16,99 € | erkannt, ready im historischen Kachelfeed; unabhängiger PDF-Kartenbeleg ist neu, aber die Kachelquelle bleibt nicht seitengebunden |
| 29/6 | Lieblings Steinofen-Baguette | 250 g | 0,99 € | **fehlend** |
| 29/7 | Tête de Moine Rosetten | 100 g | 3,99 € | **fehlend** |
| 29/8 | Burrata di bufala | 100 g | 1,69 € | **fehlend** |

**Paketbefund:** Insgesamt 17 unabhängige Karten, 6 historische Parserkarten, 11 fehlend und 1 zusätzliche Fehlzuordnung innerhalb der vorhandenen Treffer. Netto bleibt incomplete; kein Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 30–32

Die Original-PDF-Seiten 30–32 wurden gerendert und unabhängig aus dem Seitenlayout abgegrenzt. Varianten innerhalb einer Karte wurden nicht als zusätzliche Karten gezählt.

**Seite 30 – 4 Lebensmittelkarten**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 30/1 | Schottischer Räucherlachs | 100 g | 3,49 € | erkannt, ready im historischen Kachelfeed; PDF-Kartenbeleg jetzt sichtbar |
| 30/2 | Fleischsalat, versch. Sorten | 200 g | 0,99 € | **fehlend** |
| 30/3 | Rinderfond oder Gemüsefond | 400 ml | 2,29 € | **fehlend** |
| 30/4 | Sahnepudding, Schoko oder Vanille | 500 g | 1,39 € | **fehlend** |

**Seitenbefund:** 4 sichtbare Food-Karten, 1 historische Parserkarte, 3 fehlend.

**Seite 31 – 5 Lebensmittelkarten**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 31/1 | Premium Knusper Müsli, versch. Sorten | 500 g | 3,49 € | **fehlend** |
| 31/2 | Dinkelflocken, extra zart | 500 g | 1,19 € | **fehlend** |
| 31/3 | Nuss-Nougat-Creme | 400 g | 3,29 € | **fehlend** |
| 31/4 | Chocoluv, versch. Sorten | 150 g | 2,99 € | **fehlend** |
| 31/5 | Schokolade, versch. Sorten | 90 g | 1,49 € | **fehlend** |

**Seitenbefund:** 5 sichtbare Food-Karten, keine historische Parserkarte, 5 fehlend.

**Seite 32 – 7 Lebensmittelkarten**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 32/1 | Knorr Feinkost-Sauce, versch. Sorten | 250 ml | 1,00 € | **fehlend** |
| 32/2 | Mondamin Soßenbinder, hell oder dunkel | 250 g | 1,29 € | **fehlend** |
| 32/3 | Knorr Feinschmecker Suppe, versch. Sorten | 0,5–0,75 l | 1,00 € | **fehlend** |
| 32/4 | Knorr Feinschmecker Sauce, versch. Sorten | 250 ml | 0,79 € | **fehlend** |
| 32/5 | Pfanni Kartoffel Püree, versch. Sorten | 1,5 l | 1,49 € | **fehlend** |
| 32/6 | Knorr Pasta Pot, versch. Sorten | 59–82 g | 1,00 € | **fehlend** |
| 32/7 | Knorr Salat Krönung, versch. Sorten | 5 × 90 ml | 0,79 € | **fehlend** |

**Paketbefund:** Insgesamt 16 unabhängige Karten, 1 historische Parserkarte und 15 bestätigt fehlend. Netto bleibt incomplete; kein Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 33–35

Die Originalseiten 33–35 wurden gerendert und anhand der Kartenbegrenzungen geprüft. Variantenpreise und App-Preise bleiben an ihrer jeweiligen Karte.

**Seite 33 – 8 Lebensmittelkarten**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 33/1 | Gefriergetrocknete Früchte, versch. Sorten | 70–150 g | 6,99 € | **fehlend** |
| 33/2 | Italienische Teigwaren, Pasta Rey | 500 g | 0,79 € | erkannt, needs-review; Parsername „Spaghetti“ |
| 33/3 | Kölln Haferflocken, versch. Sorten | 500 g | 0,79 € App / 0,99 € regulär | erkannt, ready; Bedingungen getrennt |
| 33/4 | Maille Dijon-Senf | 200 ml | 1,99 € | **fehlend** |
| 33/5 | Barilla Pesto und Pasta-sauce | 190–400 g | 1,49 € App / 1,79 € regulär | erkannt, needs-review; Variantenkarte |
| 33/6 | Erasco Heiße Tasse Tomate | 4 × 150 ml | 1,11 € | **fehlend** |
| 33/7 | Coppenrath & Wiese Weizenbrötchen XXL | 0,7–1 kg | 3,33 € | **fehlend** |
| 33/8 | Costa Tintenfischringe oder Garnelenpfanne | 225–300 g | 4,99 € | erkannt, needs-review; Parsername „Tintenfischringe“ |

**Seitenbefund:** 8 Karten, 4 plausible Parserzuordnungen, 4 fehlend.

**Seite 34 – 8 Getränkekarten**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 34/1 | Arizona Fruchtsaftgetränk/Tea | 1,75 l | 1,49 € | **fehlend** |
| 34/2 | Volvic Juicy | 1 l | 1,29 € | **fehlend** |
| 34/3 | Black Cat Energy Drink | 0,25 l | 0,25 € | **fehlend** |
| 34/4 | Beck’s Pils | 0,5 l | 0,79 € | **fehlend** |
| 34/5 | Active O2 Erfrischungsgetränk | 0,75 l | 1,00 € | **fehlend** |
| 34/6 | Multi Fruchtsaftgetränk | 1,5 l | 0,99 € | **fehlend** |
| 34/7 | Coca-Cola oder Fanta | 6 × 0,33 l | 3,99 € | erkannt, ready |
| 34/8 | Gerolsteiner Mineralwasser | 1,5 l | 0,89 € | **fehlend** |

**Seitenbefund:** 8 Karten, 1 Parserzuordnung, 7 fehlend.

**Seite 35 – 6 Getränkekarten**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 35/1 | Warsteiner Premium Pilsener oder alkoholfrei | 20 × 0,5 l | 9,99 € / App 9,99 € | erkannt, needs-review; Kachelname „Premium Pilsener“ |
| 35/2 | StarDrink Apfelschorle | 1,5 l | 0,89 € | erkannt, needs-review |
| 35/3 | Alb-Perle Mineralwasser | 12 × 1 l | 3,29 € | erkannt, ready |
| 35/4 | Beck’s Pils | 6 × 0,33 l | 3,99 € | **fehlend** |
| 35/5 | Bionade, versch. Sorten | 12 × 0,33 l | 8,49 € plus 30 Extra-Punkte | erkannt, needs-review; Payback-Bedingung separat |
| 35/6 | Wasser mit Geschmack, versch. Sorten | 1,5 l | 0,49 € | **ambig**: Parserzeile „Apfel“ ohne Packungs-/Kartenbeleg |

**Paketbefund:** Insgesamt 22 unabhängige Karten, 9 plausible Parserzuordnungen, 12 bestätigt fehlend und 1 ambig. Netto bleibt incomplete; kein Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 36–38

Die Originalseiten 36–38 wurden gerendert und visuell abgegrenzt. Alkoholische Getränke werden im vereinbarten Lebensmittel-/Getränkeumfang erfasst; Packungs- und Preisbedingungen bleiben kartenbezogen.

**Seite 36 – 4 Getränkekarten**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 36/1 | Sheffer Fort Straight Bourbon Whiskey | 0,7 l | 8,99 € | **fehlend** |
| 36/2 | Old House No 1 Blended Scotch Whisky | 0,7 l | 8,29 € | **fehlend** |
| 36/3 | Capt’n Jack Echter Übersee-Rum 40 | 0,7 l | 6,99 € | erkannt, needs-review; Parsername generisch, Packung fehlt |
| 36/4 | Capt’n Jack Echter Übersee-Rum 54 | 0,7 l | 8,49 € | erkannt, needs-review; Parsername generisch, Packung fehlt |

**Seitenbefund:** 4 sichtbare Getränkekarten, 2 historische Parserzeilen, 2 fehlend.

**Seite 37 – 6 Getränkekarten**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 37/1 | Barentino Bianco Aperitif | 0,75 l | 2,99 € | **fehlend** |
| 37/2 | Arktis Premium Vodka | 0,5 l | 6,49 € | **fehlend** |
| 37/3 | Itarol Aperitivo | 0,7 l | 4,49 € | **fehlend** |
| 37/4 | Henley London Dry Gin | 0,7 l | 6,49 € | **fehlend** |
| 37/5 | Cantork Original Cream Liqueur | 0,7 l | 5,49 € | erkannt, ready im historischen Kachelfeed |
| 37/6 | Gutshaus Advocaat Eierlikör | 0,7 l | 5,79 € | erkannt, ready im historischen Kachelfeed |

**Seitenbefund:** 6 sichtbare Getränkekarten, 2 Parserzuordnungen, 4 fehlend.

**Seite 38 – 6 Süßwarenkarten**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 38/1 | Weinbrandbohnen | 200 g | 2,29 € | **fehlend** |
| 38/2 | Cherry Kiss | 165 g | 2,19 € | **fehlend** |
| 38/3 | Pfefferminzblätter | 300 g | 2,99 € | **fehlend** |
| 38/4 | Belgische Meeresfrüchte | 250 g | 2,99 € | **fehlend** |
| 38/5 | Rafiore | 150 g | 1,99 € | **fehlend** |
| 38/6 | Crunchy Flakes, versch. Sorten | 250 g | 2,29 € | erkannt, needs-review |

**Paketbefund:** Insgesamt 16 unabhängige Karten, 5 historische Parserkarten und 11 bestätigt fehlend. Netto bleibt incomplete; kein Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 39–41

Die Originalseiten 39–41 wurden gerendert und visuell geprüft. Allgemeine Geschenk-/Serviceflächen sowie die Kaffeemaschine auf Seite 40 wurden nicht als Food-Karten gezählt.

**Seite 39 – 5 Süßwarenkarten**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 39/1 | Schoko Rosinen | 200 g | 1,69 € | **fehlend** |
| 39/2 | Schoko-Milch-Riegel | 200 g | 1,99 € | **fehlend** |
| 39/3 | Schokoladentafel, versch. Sorten | 295–300 g | 2,49 € | **fehlend** |
| 39/4 | Schoko-Keks-Riegel | 300 g | 2,99 € | **fehlend** |
| 39/5 | Pralinenmischung | 300 g / 28 Stück | 5,49 € | erkannt, needs-review |

**Seitenbefund:** 5 sichtbare Karten, 1 Parserzuordnung, 4 fehlend.

**Seite 40 – 1 Lebensmittelkarte**

| PDF-Seite/Karte | Produkt | Packung | Preis | Parserabgleich |
|---|---|---|---:|---|
| 40/1 | Coffee B Balls, versch. Sorten | 4 Stück, 51–54 g je Packung | 10,00 € bei 4 Packungen | **ambig**: Parser „d’Oro Espresso“, 51–54 g, 10,00 € ohne sichtbaren Coffee-Balls-Kartenbeleg |

Die Coffee-B-Kaffeemaschine ist Nonfood; der Netto-App-Gutschein ist eine Bedingung der Nonfood-Karte und kein Lebensmittelpreis.

**Seite 41 – keine Food-Karte**

Die Seite enthält Geschenk-/Gutscheinkarten, Telekom-/Prepaid-Werbung und eine allgemeine Fitnessproduktfläche ohne einzeln zuordenbare Lebensmittelkarte. Sie erzeugt keine Food-Fehlkarten.

**Paketbefund:** Insgesamt 6 unabhängige Food-Karten, 1 bestätigte Parserzuordnung, 4 bestätigt fehlend und 1 ambig. Netto bleibt incomplete; kein Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängige Seitenabgrenzung 42–44

Die Originalseiten 42–44 wurden gerendert und als Nichtlebensmittel-/Serviceflächen abgegrenzt:

- Seite 42: Geschenkkarten und Prepaid-/Telekommunikationskarten, keine Food-Karte.
- Seite 43: Veranstaltungs-/Reiseangebot „Holiday on Ice“, keine Food-Karte.
- Seite 44: Hygiene-Einlagen und Hygiene-Pants, Nonfood, keine Food-Karte.

Der historische Parser liefert für keine dieser Seiten ein Angebot. Es werden daher keine Food-Fehlkarten gezählt. Netto bleibt wegen der offenen Karten anderer Seiten incomplete.


### Netto – unabhängige Seitenabgrenzung 45–47

Die Originalseiten 45–47 wurden visuell geprüft und enthalten ausschließlich Nonfood:

- Seite 45: Hygiene-/Damenpflegeprodukte.
- Seite 46: Spülmittel, Körperpflege, Papierwaren und Waschmittel.
- Seite 47: Heizgerät, Wellnessgeräte, Technik und Pflege-/Maniküre-Sets.

Auf keiner Seite ist eine Lebensmittel- oder Getränkekarte sichtbar. Der historische Parser liefert für alle drei Seiten keine Angebote. Es werden daher keine Food-Fehlkarten gezählt; Netto bleibt wegen der offenen Food-Karten anderer Seiten incomplete.


### Netto – unabhängige Seitenabgrenzung 48–50

Die Originalseiten 48–50 wurden visuell geprüft und enthalten ausschließlich Nonfood:

- Seite 48: Camp-David-Bekleidung.
- Seite 49: Bekleidung, Lederwaren und Accessoires.
- Seite 50: Tablets, Smartphones, Fernseher, Spielwaren und Wearables.

Keine Seite enthält eine Lebensmittel- oder Getränkekarte. Der historische Parser liefert für keine Seite ein Angebot. Es werden keine Food-Fehlkarten gezählt; Netto bleibt wegen anderer offener Food-Seiten incomplete.


### Netto – unabhängige Seitenabgrenzung 51–53

Die Originalseiten 51–53 wurden visuell geprüft und enthalten ausschließlich Nonfood:

- Seite 51: Sauna, Solaranlage, Whirlpool, E-Bike, Räucherofen und Klettergerüst.
- Seite 52: Bettwäsche und Heimtextilien.
- Seite 53: Dekoration, Hausschuhe, Kleidung, Teppiche und Heizkissen.

Keine Seite enthält eine Lebensmittel- oder Getränkekarte. Der historische Parser liefert für alle drei Seiten keine Angebote. Es werden keine Food-Fehlkarten gezählt; Netto bleibt wegen anderer offener Food-Seiten incomplete.


### Netto – unabhängige Seitenabgrenzung 54–56 (2026-11-29)

Die offiziellen PDF-Seiten 54–56 wurden aus dem gesicherten Netto-PDF gerendert und anhand der sichtbaren Kartenflächen geprüft.

- **Seite 54:** 4 Nonfood-Karten (Nordmanntanne, Baumlichterkette, Weihnachtskugeln, Christbaumständer), keine Lebensmittelkarte. Der historische Parser liefert 0 Angebote.
- **Seite 55:** 4 Nonfood-Karten (LED-Lamettabaum, LED-Lichterkette, Papieranhänger, Lichterkette mit 1.000 LEDs), keine Lebensmittelkarte. Der historische Parser liefert 0 Angebote.
- **Seite 56:** 3 Lebensmittel-/Getränkekarten (Zott Sahnejoghurt 140 g, 0,39 €; Lorenz Crunchips/NicNac’s 110–150 g, 1,00 €; Rispentomaten 1 kg, 1,99 €) sowie eine Mehrfachkauf-Alkoholkartenfläche (Three Sixty/Vodka/Havana/Jägermeister, ab 2 bzw. 3 Flaschen 10,99 € bzw. 9,99 €). Der historische Parser liefert nur die generische Zeile „Kräuterlikör oder Winteredition“ zu 9,99 €; Produkt-, Packungs- und Mehrfachpreis-Zuordnung ist deshalb `needs-review`. Die drei übrigen Karten fehlen im historischen Parserabgleich.

**Paketbefund:** 11 sichtbare Karten insgesamt, davon 3 Food/Getränke auf Seite 56. Parser: 1 ambige Karte, 3 bestätigte Food-/Getränke-Fehlkarten, 8 korrekte Nonfood-Abgrenzungen ohne Food-Fehlkarten. Netto bleibt `incomplete`; kein Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 57–59 (2026-11-29)

Die Originalseiten 57–59 wurden aus dem offiziellen Netto-PDF gerendert und unabhängig anhand der sichtbaren Kartenflächen abgegrenzt.

**Seite 57 – 5 Lebensmittelkarten, 1 Nonfood-Nachbar**

| PDF-Seite/Karte | Produkt | Packung | Aktionspreis | Parserabgleich |
|---|---|---|---:|---|
| 57/1 | Tafelspitz vom Jungbullen | ca. 1,2 kg / Preis je 100 g | 1,29 € je 100 g | **fehlend** |
| 57/2 | Haribo Fruchtgummi | 160–175 g | 0,69 € | erkannt, needs-review; Kachelbeleg ohne PDF-Kartengrenze |
| 57/3 | Weihnachts-Süßwaren, 20%-Aktion | mehrere sichtbare Artikel | 20 % Rabatt | **fehlend**, Gruppenbedingung ohne Einzelpreis |
| 57/4 | Heidelbeeren | 300 g | 3,99 € | erkannt, needs-review |
| 57/5 | Frankenbrunnen Mineralwasser | 12 × 0,75 l, zzgl. Pfand | 4,99 € | erkannt, ready im historischen Kachelfeed; PDF-Kartenbeleg nun sichtbar |
| 57/6 | Kuschelweich Weichspüler | 5 × 1 l, App-Bedingung | 6,99 € bei 5 + 1 € App-Rabatt | nonfood, korrekt nicht im Food-Soll |

**Seite 58 – 6 Lebensmittelkarten, 1 Nonfood-Nachbar**

| PDF-Seite/Karte | Produkt | Packung | Aktionspreis | Parserabgleich |
|---|---|---|---:|---|
| 58/1 | Möhren | 2 kg | 1,29 € | erkannt, needs-review |
| 58/2 | Zitronen | 1 kg Netz | 2,22 € | **fehlend** |
| 58/3 | Birnen | 1,5 kg | 2,22 € | erkannt, needs-review |
| 58/4 | Rosenkohl | 1 kg Netz | 1,49 € | **fehlend** |
| 58/5 | Speisekartoffeln | 7,5 kg Sack | 4,99 € | erkannt, ready im historischen Kachelfeed |
| 58/6 | Zwiebeln | 3 kg Sack | 2,69 € | erkannt, needs-review |
| 58/7 | Edle Rosen XXL | ca. 45 cm, 20 Stiele | 5,55 € | nonfood, korrekt nicht im Food-Soll |

**Seite 59 – 7 Lebensmittelkarten**

| PDF-Seite/Karte | Produkt | Packung | Aktionspreis | Parserabgleich |
|---|---|---|---:|---|
| 59/1 | Mini Wiener | 2 × 160 g | 1,99 € | **fehlend** |
| 59/2 | Edelsalami, geräuchert | 650 g | 4,99 € | **fehlend** |
| 59/3 | Pfälzer Leberwurst | 200 g | 1,49 € | **fehlend** |
| 59/4 | Spanferkel-Rollbraten | ca. 1 kg | 8,99 € | **fehlend** |
| 59/5 | Schweine-Schinkenbraten aus der Nuss | ca. 1,2 kg | 5,99 € | erkannt, ready im historischen Kachelfeed |
| 59/6 | Wachteln | 4 Stück, ca. 600 g | 9,90 € | erkannt, needs-review; Parserpackung „21g“ ist offensichtlich nicht der Kartenbeleg |
| 59/7 | Ganzer Steinbutt | ca. 1,5 kg, Preis je 100 g | 2,79 € je 100 g | erkannt, ready im historischen Kachelfeed |

**Paketbefund:** 18 sichtbare Karten insgesamt, 16 Food-/Getränkekarten und 2 Nonfood-Karten. Historischer Parser: 10 Foodzeilen, davon 1 mit falscher Packungszuordnung (Wachteln), 6 bestätigte Food-Fehlkarten und 3 plausible Treffer. Netto bleibt `incomplete`; kein Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 60–62 (2026-11-29)

Die Originalseiten 60–62 wurden aus dem offiziellen Netto-PDF gerendert und unabhängig geprüft.

**Seite 60 – 8 Lebensmittelkarten**

| PDF-Seite/Karte | Produkt | Packung | Aktionspreis | Parserabgleich |
|---|---|---|---:|---|
| 60/1 | Dr. Oetker Protein Pudding | 400 g | 1,99 € / App 1,79 € | **fehlend** |
| 60/2 | Berchtesgadener Land Frische Bergbauern Milch | 1 l | 1,11 € | erkannt, ready |
| 60/3 | Lätta | 450 g | 1,29 € / App 1,11 € | **fehlend** |
| 60/4 | Lava Cake | 2 × 90 g | 2,69 € / App 2,49 € | erkannt, needs-review |
| 60/5 | Petrella Frischkäse/-zubereitung | 125 g | 1,49 € | **fehlend** |
| 60/6 | Milram Reibekäse | 150 g | 1,49 € | **fehlend** |
| 60/7 | President Weichkäse | 200 g | 2,49 € | **fehlend** |
| 60/8 | Dovgan Torten | 1 kg | 8,99 € | **fehlend** |

**Seite 61 – 3 Lebensmittelkarten, 4 Nonfood-/Feuerwerkskarten**

| PDF-Seite/Karte | Produkt | Packung | Aktionspreis | Parserabgleich |
|---|---|---|---:|---|
| 61/1 | funny-frisch Spezialitäten oder Cornados | 75–100 g | 1,11 € | **fehlend** |
| 61/2 | Doritos | 110 g | 1,29 € | **fehlend** |
| 61/3 | Chio Ready Made Popcorn | 120 g | 1,29 € | **fehlend** |
| 61/4–7 | Feuerwerk | verschiedene | 2,99–9,99 € | nonfood, korrekt ausgeschlossen |

**Seite 62:** 4 Feuerwerkskarten, keine Foodkarte; der historische Parser liefert 0 Angebote.

**Paketbefund:** 15 sichtbare Karten, davon 11 Food-/Getränkekarten und 4 Nonfood-Karten. Historischer Parser: 2 Foodzeilen (Milch und Lava Cake), 9 bestätigte Food-Fehlkarten, keine zusätzliche Food-Fehlklassifikation. Netto bleibt `incomplete`; kein Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 63–65 (2026-11-29)

Die Originalseiten 63–65 wurden aus dem offiziellen Netto-PDF gerendert und unabhängig anhand der sichtbaren Kartenflächen geprüft.

- **Seite 63:** 8 Feuerwerkskarten, keine Lebensmittelkarte. Der historische Parser liefert 0 Angebote; Nonfood korrekt ausgeschlossen.
- **Seite 64:** 6 Lebensmittel-/Getränkekarten: Senseo Kaffee Pads 333 g/6,79 €, Lavazza Crema e gusto 250 g/4,49 €, Meßmer Wintertee 43–50 g/1,49 € (App 1,29 €), Lavazza Qualita Rossa Maxipack 171 g/7,99 €, Jacobs Weihnachtskaffee 200–225 g/4,99 € und Jacobs Espresso Konzentrat 485 ml/4,99 € (App 4,49 €). Historisch erkannt: Kaffee Pads, Weihnachtskaffee und Crema e gusto. Drei Karten fehlen (Meßmer, Lavazza Rossa, Jacobs Espresso).
- **Seite 65:** 9 Lebensmittelkarten: Manner Schnitten 300–440 g/2,79 € (App), Griesson Kekszeit 397 g/4,79 €, Ekos Kuchenmix 820 g/7,99 €, Leibniz Choco Kekse 125 g/1,99 € (App 1,49 €), Wasa Wholegrain Biscuits 230–250 g/1,99 €, Bahlsen Comtess Kuchen 350 g/1,79 €, Mulino Bianco Baiocchi 240–260 g/2,49 €, Dr. Oetker Backmischung 380–462 g/2,49 € und St. Michel Madeleines 175 g/1,49 €. Historisch erkannt: Kuchenmix, Comtess Kuchen, Wholegrain Biscuits und Madeleines. Fünf Karten fehlen (Manner, Griesson, Leibniz, Mulino Bianco, Dr. Oetker).

**Paketbefund:** 23 sichtbare Karten, davon 15 Food-/Getränkekarten und 8 Nonfood-Karten. Historisch vorhanden 7 Foodzeilen; 8 Foodkarten fehlen. Netto bleibt `incomplete`; kein Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 66–68 (2026-11-29)

Die Originalseiten 66–68 wurden aus dem offiziellen Netto-PDF gerendert und unabhängig geprüft; Payback-Kartenpreise und Korbaktionen bleiben getrennt vom Produktpreis.

- **Seite 66:** 6 Food-/Getränkekarten: Dovgan Taschki Pelmeni 1 kg/3,69 € (20 Extra-Punkte), Nescafé Classic 200 g/4,99 € (50 Punkte), Maggi Ravioli 800 g/1,79 € (30 Punkte), Zucchini 1 kg/1,29 € (10 Punkte), Entenbrust ca. 250 g/0,99 € je 100 g (20 Punkte) und MM Extra Sekt 0,75 l/2,66 € (30 Punkte). Historisch erkannt sind Pelmeni, Kaffee, Ravioli, Zucchini und Entenbrust; MM Extra Sekt fehlt.
- **Seite 67:** Coca-Cola/Fanta 2 l: 1,99 € ohne PAYBACK bzw. 1,11 € mit PAYBACK; zusätzlich eine eigenständige 4-/5-/6-fach-PAYBACK-Korbanktion ab 30/40/50 € sowie ein Nonfood-Onlineangebot. Historisch erkannt ist nur „Coca-Cola oder Fanta“ mit 1,11 € ohne Packungsbeleg; Produktpreis und Korbaktionen bleiben getrennt `needs-review`.
- **Seite 68:** 7 Food-/Getränkekarten: Schweine-Rücken ca. 1,7 kg/3,79 € je kg, Blumenkohl 1 Stück/1,00 €, Merci 210–250 g/2,88 €, H-Vollmilch 12 × 1 l/9,99 €, Baileys 0,5–0,7 l/8,99 €, Melitta Bella Crema 1–1,1 kg/10,99 € bzw. App 9,99 €, Chiemseer Hell 20 × 0,5 l/13,99 € zzgl. Pfand. Historisch erkannt: Schweine-Rücken, Milch, Bella Crema, Likör und Hell; Blumenkohl und Merci fehlen. Mehrere Packungs-/Variantenbedingungen bleiben `needs-review`.

**Paketbefund:** 14 Food-/Getränkekarten plus eine eigenständige Korbaktion und mindestens zwei Nonfood-/Serviceflächen. Historisch 11 Foodzeilen; 3 sichtbare Foodkarten fehlen (MM Extra Sekt, Blumenkohl, Merci), mehrere vorhandene Zeilen sind wegen Packung/Payback/Varianten prüfpflichtig. Netto bleibt `incomplete`; kein Parserlauf, All-check oder Feed wurde gestartet.


### Netto – unabhängige Seitenabgrenzung 69–71 (2026-11-29)

Die Originalseiten 69–71 wurden visuell geprüft: Seite 69 ist Newsletter-/Shop-/App-Werbung, Seite 70 RTL+-Werbung in der Netto-plus-App und Seite 71 eine allgemeine PAYBACK-Anmeldeseite. Keine Seite enthält eine sichtbare Lebensmittel- oder Getränkekarte; der historische Parser liefert 0 Angebote. Diese Seiten erzeugen keine Food-Fehlkarten. Netto bleibt wegen der offenen Foodkarten anderer Seiten `incomplete`.


### Netto – PAYBACK-/Online-Seiten 72–74 (2026-11-29)

Die Originalseiten 72–74 wurden visuell geprüft. Die Couponkarten sind keine normalen Aktionspreis-Karten und werden deshalb als bedingte PAYBACK-Aktionen getrennt vom Produktpreis dokumentiert.

- **Seite 72:** 2 food-bezogene Coupons: 44-fach PAYBACK auf BioBio Kefir und 44-fach PAYBACK auf Pringles; jeweils einmalig ab 2 € Mindestumsatz auf die Warengruppe, gültig 30.11.–05.12.2026. Der Parser liefert 0 Karten.
- **Seite 73:** 8 Coupons, davon 4 food-bezogen (35-fach auf Babygläschen, 20 Extra-Punkte auf yFood, 44-fach auf Bio-Nudelsaucen/Pestos, 44-fach auf Mondo Italiano Pizzen), 3 Nonfood (Hörgerätebatterien, Schloss Herrenbrunn, Haarpflege) und 1 Tier-/Nonfoodaktion (Wintervogelfutter). Alle gelten ab 2 € Mindestumsatz, einmalig, mit eCoupon-Aktivierung, 30.11.–05.12.2026. Der Parser liefert 0 Karten.
- **Seite 74:** Online-Kameraangebot, ausschließlich Nonfood; 0 Parserangebote.

**Paketbefund:** 6 food-bezogene bedingte PAYBACK-Couponkarten, 4 sonstige Coupon-/Nonfoodkarten und 1 Online-Nonfoodkarte; keine normale Produktpreis-Karte. Die 6 food-bezogenen Coupons fehlen im historischen Parserartefakt, sind aber als separate Korb-/Bedingungsaktionen zu behandeln. Netto bleibt `incomplete`; kein All-check oder Feed wurde gestartet.


### Netto – unabhängige Seitenabgrenzung 75–78 (2026-11-29)

Die Originalseiten 75–78 wurden visuell geprüft. Seiten 75–77 enthalten ausschließlich Online-/Haushalts-/Möbel-/Elektronikangebote (Kopfhörer, Notebook, Küchenmöbel, Betten); Seite 78 enthält Verpackungszubehör, Wärmesohlen und Handwärmer. Keine Seite enthält eine Lebensmittel- oder Getränkekarte; der historische Parser liefert 0 Angebote. Diese Seiten erzeugen keine Food-Fehlkarten. Die Netto-PDF ist damit seitenweise bis Seite 78 geprüft; die Schlussseiten 79–83 werden noch separat abgegrenzt.


### Netto – unabhängiger Kartenabgleich PDF-Seiten 79–83 (2026-11-29)

Die Schlussseiten 79–83 wurden aus dem offiziellen Netto-PDF gerendert und unabhängig geprüft.

- **Seite 79:** 3 Lebensmittelkarten: Dressing 250 ml/0,79 €, Beilagensalat 1 kg/2,29 € und Salatschale 300 g/2,29 €. Der Parser liefert 0; alle drei fehlen.
- **Seite 80:** 8 Lebensmittelkarten: Quarkiger Genuss 500 g/1,49 €, Brotaufstrich 150 g/1,19 €, Flammkuchenteig 280 g/0,99 €, Hummus 200 g/0,79 €, Frische Tortelloni 400 g/1,69 €, Gnocchi 600 g/1,49 €, Delikatess Fleischsalat 400 g/1,49 € und Doppel Sandwich 185 g/1,79 €. Historisch erkannt: Quarkiger Genuss, Frische Tortelloni und Delikatess Fleischsalat; fünf fehlen.
- **Seite 81:** 1 Lebensmittelkarte XOX Pommes, 125 g/1,79 €; historisch erkannt, `needs-review`.
- **Seite 82:** 1 Nonfood-Karte Care Bears Sammelfigur; 0 Parserangebote.
- **Seite 83:** 1 Nonfood-Karte Geschenktaschen; 0 Parserangebote.

**Paketbefund:** 13 Lebensmittelkarten und 2 Nonfood-Karten; historisch 4 Foodzeilen, 8 Foodkarten fehlen, 1 plausible needs-review-Zuordnung. Damit ist das offizielle Netto-PDF vollständig bis Seite 83 abgegrenzt. Der Markt bleibt `incomplete`, weil der historische Parser keine PDF-Kartenbindung und zahlreiche Fehlkarten besitzt; kein All-check oder Feed wurde gestartet.


### ALDI SÜD – unabhängiger Kartenabgleich PDF-Seiten 1 und 24

Die offiziellen ALDI-Seiten wurden aus dem gesicherten 34-seitigen KW49-PDF gerendert und unabhängig von den Parserdaten gelesen.

**PDF-Seite 1 (Titel-/Highlightseite):** Zwei eindeutig bepreiste Foodkarten fehlen im offiziellen ALDI-Artefakt: GOURMET FINEST CUISINE Pesto, 190 g, 1,19 €, sowie Raclettekäse, 500 g, 2,19 €. Eine separate Primitivo-Weinkarte ist sichtbar, wird hier als Getränk-Review geführt. Die Fondue-/Raclette-Geräte und der elektrische Tischgrill sind Nonfood und nicht als Food-Angebote zu zählen.

**PDF-Seite 24:** Fünf Foodkarten sind sichtbar: KÄFER Schweinebraten vom Nacken, 500 g, 5,49 €; KÄFER Entenkeulen, 650-g-Packung, 9,99 €; LE GUSTO Gewürzmühlen, 38/80/160 g, 5,99 €; Lyttos griechisches natives Olivenöl extra, 500 ml, 7,49 €; sowie Spießbraten, variable Gewichte, 6,99 €/kg. Das offizielle ALDI-Artefakt enthält Schweinebraten, Entenkeulen und Gewürzmühle; Olivenöl und Spießbraten fehlen. Zusätzlich sichtbare Wein-/Spirituosenkarten bleiben getrennte Getränke-Reviews.

**Paketbefund:** 7 eindeutig bepreiste Foodkarten auf den beiden Seiten; 3 historische/offizielle Parserzuordnungen, 4 bestätigte Fehlkarten (Pesto, Raclettekäse, Olivenöl, Spießbraten). Variable Packung/Varianten bleiben `needs-review`. ALDI bleibt fachlich unvollständig; kein All-check oder Feed wurde gestartet.


### EDEKA – unabhängiger Seitendenominator weiterhin nicht verfügbar

Der offizielle strukturierte Angebotslauf belegt 248 Karten (121 Food), aber `targetPageCount=0` und für jede Karte `sourcePageNumber=null`. Die Karten enthalten Produkt-, Packungs-, Preis-, App- und teilweise PAYBACK-Felder, liefern jedoch keine unabhängige Prospektseiten- oder Kartenflächenreferenz. Eine vollständige Soll-Liste mit Seitenbelegen und daraus abgeleiteten Fehlkarten wäre daher nicht belegbar. EDEKA bleibt `incomplete`; benötigt wird ein offizielles Prospekt/PDF mit Seiten- oder Kartenbelegen. Kein All-check oder Feed wurde gestartet.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 2–3

Die offiziellen DE5103-Seiten 2 und 3 wurden aus dem gesicherten 57-seitigen Prospekt gerendert. Die Standortbindung stammt weiterhin ausschließlich aus Viewer/Region DE5103 und der Filiale Nürnberger Straße 12; DE4873-Detail-URLs werden nur als eingebettete Produktlinks behandelt.

**Seite 2 – 9 Lebensmittelkarten**

Tafeläpfel 2-kg-Beutel 1,99 €; rote Spitzpaprika 1 kg 1,79 €; Kerrygold Butter 250 g 1,49 €; Müller Milchreis/Kochmilchreis/Grießpudding 160–200 g 0,44 €; K-Classic Mini-Mozzarella 125 g 0,99 €; K-Classic Hirtenkäse 250 g 1,19 €; Corny Müsliriegel 96–150 g 1,79 €; Müllermilch 400 ml 0,69 €; Ferdi Fuchs Mini-Würstchen 130 g 1,11 €. Das historische DE5103-Artefakt enthält für `sourcePageNumber=2` **0 Karten**; alle neun bleiben bestätigte Fehlkarten.

**Seite 3 – 8 Lebensmittelkarten**

Rama 500 g 1,29 €; Birkel Trulli 500 g mit Mehrfachpreis 1,29 € je 1, 0,99 € je 4 bzw. 0,89 € je 6 Packungen; Chio Chips 150 g 0,99 €; Frosta Fertiggericht 450–500 g 2,59 € bzw. XTRA 2,29 €; Philadelphia 175 g 1,11 € bzw. XTRA 0,99 €; Rougette Ofenkäse 180 g 2,49 €; Oatly Haferdrink 1 l 1,79 € bzw. XTRA 1,66 €; Oro di Parma Tomatenmark 200 g 1,29 € bzw. XTRA 1,11 €. Das historische Artefakt enthält nur Oatly mit 1,66 €; sieben Karten fehlen, Mehrfach- und XTRA-Bedingungen bleiben kartenbezogen.

**Paketbefund:** 17 unabhängige Foodkarten, 1 historische Zuordnung, 16 bestätigte Fehlkarten. Der Karten-/Preisabgleich bleibt für DE5103 unvollständig; kein All-check oder Feed wurde gestartet.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 4–5

Die offiziellen DE5103-Seiten 4 und 5 wurden aus dem gesicherten 57-seitigen Prospekt gerendert.

- **Seite 4:** 5 Food-/Getränkekarten (Trolli Fruchtgummis mit Mehrfachpreis 0,99/0,79/0,66 €; Knoppers 1,99 €; Ferrero Küsschen 2,79 €; Ferrero Collection 4,44 €; Gerolsteiner 0,79 €) sowie 3 Nonfoodkarten (Finish, Fairy, Schauma). Das historische DE5103-Artefakt enthält 0 Karten; alle fünf Foodkarten fehlen.
- **Seite 5:** 4 Getränkekarten (Mönchshof Bier 12,99 €; Veltins 10,99 € bzw. XTRA 9,99 €; Freixenet 3,88 €; Lillet 9,99 €) sowie Lenor/Ariel als Nonfood. Das Artefakt enthält 0 Karten; alle vier Getränkekarten fehlen.

**Paketbefund:** 9 sichtbare Food-/Getränkekarten, 0 historische Zuordnungen, 5 korrekt abgegrenzte Nonfoodkarten. Kaufland DE5103 bleibt `incomplete`; kein All-check oder Feed wurde gestartet.


### Kaufland DE5103 – Couponabgleich PDF-Seiten 6–7 (2026-11-30)

Die offiziellen DE5103-Seiten 6 und 7 wurden aus dem gesicherten 57-seitigen Prospekt geprüft. **Seite 6** enthält ausschließlich eine 15-%-Rabattaktion auf Drogerieartikel; es ist keine Lebensmittelkarte sichtbar und im historischen DE5103-Artefakt sind 0 Karten belegt. **Seite 7** enthält zwei bedingte Lebensmittel-Coupons: K-CLASSIC Käse für den Ofen, 180 g, gratis bei mindestens 10 € Einkaufswert, sowie NESTLÉ Cerealien, 330–400 g, gratis bei mindestens 10 € Einkaufswert; beide gelten laut Karte bis 24.12.2026. Zusätzlich sind ein Duschgel-Coupon (Nonfood) und ein separater 5-€-Sofortrabatt ab 75 € Einkaufswert für 03.–05.12.2026 sichtbar. Das Artefakt liefert für beide Seiten 0 Karten.

Die beiden Gratis-Coupons und die Korbaktion sind keine unbedingten Produktpreise. Sie bleiben als bedingte Aktionen/needs-review außerhalb normaler planningStatus=ready-Preisangebote, bis ein entsprechendes Datenmodell und eine unabhängige Standort-/Bedingungsprüfung vorliegen. Seite 6 erzeugt keine Food-Fehlkarte; Seite 7 erzeugt zwei fehlende bedingte Food-Aktionen.

Die Nutzerentscheidung hebt die pauschale DE4873-Sperre auf: Ein DE4873-Detail-Link darf innerhalb eines unabhängig validierten DE5103-Prospekts als Produktbeleg verarbeitet werden. Er ersetzt jedoch weiterhin nicht den DE5103-Standortbeleg und darf allein keine Ziel-Filialzuordnung begründen.


### Kaufland DE5103 – Coupon-/Serviceabgleich PDF-Seiten 10–11 (2026-11-30)

Die offiziellen DE5103-Seiten 10 und 11 wurden aus dem gesicherten Prospekt geprüft. **Seite 10** enthält zwei bedingte Gratis-Food-Coupons, jeweils gültig bis 24.12.2026 und jeweils mit Mindestkauf von 10 €: PICK UP! Keksriegel, 5 × 28 g, gratis; sowie MIRACEL WHIP Salatcreme, 500 ml, gratis. Das historische Artefakt liefert 0 Karten. **Seite 11** ist eine reine Kaufland-/Online-Marktplatz-Werbeseite ohne Lebensmittelkarte; das Artefakt liefert ebenfalls 0 Karten.

Die beiden Coupons sind keine unbedingten Preisangebote und bleiben als bedingte needs-review-Aktionen getrennt vom normalen Food-Feed. Seite 11 erzeugt keine Food-Fehlkarte. Kaufland DE5103 bleibt incomplete; kein All-check oder Feed wurde gestartet.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 12–13 (2026-11-30)

Die offiziellen DE5103-Seiten 12–13 wurden aus dem gesicherten Prospekt geprüft.

- **Seite 12:** 11 Lebensmittelkarten: Der Gusto Damhirschgulasch 500 g/8,99 €; Fuchs Fond 400 ml/1,79 €; K-Classic Langkornreis 1 kg/1,11 €; K-Classic Schlagsahne 200 g/0,75 €; Bürger Maultaschen 300 g/1,69 €; Giovanni Rana Pasta 250 g/2,79 €; Friweika Kartoffelklöße 500 g/1,49 €; K-Classic Schupfnudeln/Spätzle 500 g/1,39 €; Rügenwalder vegane Produkte 180–250 g/2,22 €; K-Bio Bio-Oliven 100 g/1,19 €; K-Classic Schmand 200 g/0,69 €. Das Artefakt enthält 0 Karten; alle 11 fehlen.
- **Seite 13:** 9 Lebensmittelkarten bzw. eine gruppierte Gutfried-Aktion: Gutfried-Artikel −25 %; K-Classic Pastasauce 420 g/1,19 € bzw. 3 für 3 €; Hafermastgans 7,99 €/kg; Harry Rosenbrötchen 6 Stück/510 g/1,99 €; Erasco Eintopf 400 g/1,49 €; Iglo Gemüsestäbchen 426 g/2,49 €; Hohes C 0,85–1 l/1,59 €; K-Classic Hähnchen-Knusperdinos 400 g/2,79 €; Iglo Rahm-Spinat 750 g/1,99 €. Das Artefakt enthält 0 Karten; alle bleiben bestätigt fehlend.

**Paketbefund:** 20 sichtbare Foodkarten bzw. Aktionsflächen, 0 historische Zuordnungen, 20 bestätigte Fehlkarten. Mehrfach-/Gruppenpreise und XTRA-Bedingungen bleiben kartenbezogen. Kaufland DE5103 bleibt incomplete; kein All-check oder Feed wurde gestartet.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 14–15 (2026-11-30)

Die offiziellen DE5103-Seiten 14–15 wurden aus dem gesicherten Prospekt geprüft.

- **Seite 14:** 11 Lebensmittel-/Getränkekarten: Président Weichkäse 200 g/2,49 €; Zott Monte 400 g bzw. 4 × 100 g/1,49 €; Weizenmischbrot 1 kg/1,49 €; Bergader Schnittkäse 130–170 g/1,69 €; Räucherlachs 100 g/3,29 €; Dovgan Kondensmilch 370 g/1,11 €; Montorsi Salami 100 g/2,79 €; Pukka Tee 20 Beutel/2,99 €; Krüger Cappuccino 500 g/2,79 €; Nestlé Cerealien 550–675 g/3,99 €; Kaba Getränkepulver 400 g/1,99 €. Das Artefakt führt unter sourcePageNumber=14 nur Friweika Kartoffelklöße 1,49 €, die im Original auf Seite 12 stehen. Das ist eine bestätigte falsche Seiten-/Karten-Zuordnung; keine Seite-14-Karte ist belastbar erkannt.
- **Seite 15:** 11 Lebensmittel-/Getränkekarten bzw. Aktionsflächen: Mionetto Prosecco/Orange Spritz, Dorfkrug Fruchtgrütze, Bonne Maman Konfitüre, Minuto Pfannkuchen-/Pancake-Mix, Nutella, Kathi Kuchen, Ben & Jerry's Eis, Kuchenmeister Zimtstollen, Dr. Oetker Backmischung, Dr. Oetker Paradiescreme und Lawa Plätzchenteig. Das Artefakt führt unter sourcePageNumber=15 vier Karten (Hafermastgans, Iglo Gemüsestäbchen, Hohes C und K-Classic Hähnchen-Knusperdinos), die im Original auf Seite 13 stehen. Auch dies ist eine bestätigte falsche Seiten-/Karten-Zuordnung; keine Seite-15-Karte ist belastbar erkannt.

**Paketbefund:** 22 sichtbare Food-/Getränkekarten/Aktionsflächen, 0 korrekt zugeordnete Karten, 8 Artefaktzeilen mit falscher Seitenbindung. Die Seiten-/Kartenreferenz muss vor einer ready-Freigabe korrigiert werden. Kaufland DE5103 bleibt incomplete; kein All-check oder Feed wurde gestartet.


### Kaufland DE5103 – Seitenabgrenzung 16–17 und Seitenbindungsfehler (2026-11-30)

Die offiziellen DE5103-Seiten 16–17 wurden aus dem gesicherten Prospekt geprüft. **Seite 16** ist eine reine Rettertüten-/Lebensmittelverschwendungs-Informationsseite ohne sichtbare Angebotskarte. **Seite 17** ist eine Kaufland-Card-Adventskalender-/Gewinnspielseite mit Sachpreisen, Gutscheinen und Technik, ebenfalls ohne Lebensmittelkarte. Das historische Artefakt führt dennoch unter sourcePageNumber=16 fünf Foodzeilen (Président, Zott Monte, Bergader, Pukka und einen generischen 400-g-Artikel), die laut Original auf Seite 14 gehören, sowie unter sourcePageNumber=17 drei Foodzeilen (Nutella, Ben & Jerry's und Lawa), die laut Original auf Seite 15 gehören.

**Paketbefund:** 0 sichtbare Foodkarten, 8 zusätzliche/falsch gebundene Artefaktzeilen, 0 korrekt zugeordnete Karten. Die systematische Seitenverschiebung verhindert jede belastbare Seiten-/Kartenabnahme; Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 18–19 (2026-11-30)

Die offiziellen DE5103-Seiten 18–19 wurden aus dem gesicherten Prospekt geprüft. **Seite 18** enthält 11 Obstkarten: Tafeltrauben, Mango, Kulturheidelbeeren, Erdbeeren, rote Kiwis, Tafelbirnen, Pflaumen, Orangen, Mini-Wassermelone, Papaya und Pomelo. Das Artefakt liefert 0 Karten. **Seite 19** enthält 10 Gemüse-/Frischekarten: Kürbis, Spitzkohl, Möhren, Cherryrispentomaten, Zwiebeln, Romatomaten, Multicolor-/Kopfsalat, Minigurken, Rosenkohl und Ingwer. Das Artefakt liefert ebenfalls 0 Karten.

**Paketbefund:** 21 sichtbare Foodkarten, 0 Parserzuordnungen, 21 bestätigte Fehlkarten. Die Obst-/Gemüseseiten sind damit vollständig unabhängig abgegrenzt, aber parserseitig nicht belegt. Kaufland DE5103 bleibt incomplete; kein All-check oder Feed wurde gestartet.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 20–21 (2026-11-30)

Die offiziellen DE5103-Seiten 20–21 wurden aus dem gesicherten Prospekt geprüft. **Seite 20** enthält 6 Foodkarten: Bio-Miniromatomaten 250 g/1,49 €; Bio-Blumenkohl je Stück/1,99 €; Bio-Broccoli 350 g/1,99 €; Bioland-Tafeläpfel 1 kg/2,99 €; Bio-Zitronen 500 g/1,49 €; Bio-Clementinen 750 g/2,49 €. Nordmanntanne und Baumständer sind Nonfood. Das Artefakt liefert 0 Karten. **Seite 21** enthält 8 Backwarenkarten: Bauernbrötchen 0,39 €; Weltmeister-Bauernbrötchen/Chia-Krüstchen 0,33 €; Franzbrötchen 0,69 €; Schinken-Käse-Croissant 0,69 €; Pizza Salami 0,79 €; Käseschnecke 0,79 €; Käseschnecke Jalapeño 0,69 €; Weihnachtsdonut 0,49 €. Das Artefakt liefert 0 Karten.

**Paketbefund:** 14 sichtbare Foodkarten, 0 Parserzuordnungen, 14 bestätigte Fehlkarten. Kaufland DE5103 bleibt incomplete; kein All-check oder Feed wurde gestartet.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 22–23 (2026-11-30)

Die offiziellen DE5103-Seiten 22–23 wurden aus dem gesicherten Prospekt geprüft. **Seite 22** enthält 6 Fleischkarten: K-Purland Rinderhackfleisch 500 g/4,59 €; Schweinerücken je kg/3,49 €; Kasseler Nacken/Kamm je kg/5,49 €; Kaiserbraten je kg/5,99 €; BARD Schweinefilet ca. 800 g/11,19 €; Schweinebauch XXL je kg/4,49 €. Das Artefakt führt unter sourcePageNumber=22 nur Bioland-Tafeläpfel 1 kg/19,99 €, die nicht auf dieser Seite stehen. **Seite 23** enthält 9 Fleisch-/Geflügel-/Fischkarten: Rinderfilet 700 g/24,49 €; Hähnchen-Geschnetzeltes 400 g/3,79 €; Putenunterkeule 1 kg/3,99 €; Rinderbraten je kg/11,99 €; Tomahawk Rib-Eye je kg/24,99 €; Nestler Junges Hühnchen 500 g/3,49 €; Crunchy Chicken Patties 500 g/3,69 €; Rindergulasch 500 g/6,49 €; K-Blue Bay Backfisch 280 g/2,69 €. Das Artefakt führt unter sourcePageNumber=23 nur Pizza Salami 0,79 €, die im Original auf Seite 21 steht.

**Paketbefund:** 15 sichtbare Foodkarten, 0 korrekt zugeordnete Karten, 2 zusätzliche/falsch gebundene Artefaktzeilen. Die Seitenverschiebung setzt sich fort; Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 24–25 (2026-11-30)

Die offiziellen DE5103-Seiten 24–25 wurden visuell aus dem gesicherten Prospekt geprüft. **Seite 24** enthält 10 Foodkarten: Norwegisches Lachsfilet, Kabeljaufilet, Seelachsfilet, Räuchergarnelen sowie sechs Käsekarten (Frico Gouda, Saint Albray/Chaumes, Ammerländer Butterkäse, Kerrygold Cheddar, Stilfser DOP und Alma Vorarlberger Bergkäse). Das Artefakt führt unter sourcePageNumber=24 nur K-Purland Rinderhackfleisch 500 g/4,59 €, sichtbar auf Seite 22. **Seite 25** enthält 14 Fleisch-/Feinkostkarten: getrocknete Tomaten, Oliven-Mix, Pick Salami, Wacholderschinken, Delikatess-Leberwurst, Sülze, Adventsschinken, Butterschinken, Krakauer, Rinderrouladen, Rinderhüfte, Rinderbäckchen, Wildschweinbraten/-gulasch und Salsiccia-Grillschnecke. Das Artefakt führt unter sourcePageNumber=25 nur Hähnchen-Geschnetzeltes und Putenunterkeule, sichtbar auf Seite 23.

**Paketbefund:** 24 sichtbare Foodkarten, 0 korrekt zugeordnet, 3 zusätzliche/falsch gebundene Artefaktzeilen. Die Seitenverschiebung ist damit bis Seite 25 belegt; Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 26–27 (2026-11-30)

Die offiziellen DE5103-Seiten 26–27 wurden aus dem gesicherten Prospekt geprüft. **Seite 26** enthält 12 klar sichtbare Foodkarten: Tulip Corned Beef, Tulip Bacon, Milram Gewürzquark, Montorsi Prosciutto Cotto, K-Classic Jagdwurst, Zimmermann Münchner Weißwürste, Houdek Kabanos, Abraham Serrano-Schinken, Pick Minisalami, Emmi Raclette, K-Classic Sandwichscheiben und Mlekovita Twaróg. Das Artefakt liefert 0 Karten. **Seite 27** enthält 12 sichtbare Kartenbereiche (Kinder Maxi King, Nesquik Snack, Poppies Mini-Donuts/Eclairs, Henglein Pizzateig, ein 0,99-€-Feld mit in der Textextraktion nicht sicher lesbarem Produktnamen, Dafgards Köttbullar/Falafel, Innocent Smoothie, Meica Curry King, Escal Dorade, Noa Brotaufstrich, Steinhaus Tortelloni und Escal Garnelen). Das Artefakt führt unter sourcePageNumber=27 nur Oliven-Mix 100 g/0,89 €, sichtbar auf Seite 25.

**Paketbefund:** 24 sichtbare Kartenbereiche, 0 korrekt zugeordnet, 1 zusätzliche/falsch gebundene Artefaktzeile; ein Produktfeld auf Seite 27 bleibt ungeklärt. Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 28–29 (2026-11-30)

Die offiziellen DE5103-Seiten 28–29 wurden aus dem gesicherten Prospekt geprüft. **Seite 28** enthält 9 Dauersortiments-Foodkarten: K-Classic Ziegenweichkäserolle 180 g/1,99 €; K-Classic Buttermilch-Dessert 200 g/0,59 €; K-Classic Fruit Trio 12 × 60 g/1,79 €; K-Bio Bio-Knusperjoghurt 150 g/0,95 €; K-Bio Organic Bio Mango-Lassi 250 g/0,99 €; K-Bio Frische Bio-Buttermilch 500 g/0,89 €; K-Bio Naturjoghurt 500 g/1,15 €; K-Gold Trüffelsalami 80 g/1,99 €; K-Gold Brit. Cheddar 175 g/2,19 €. Das Artefakt liefert 0 Karten. **Seite 29** enthält 9 Dauersortiments-Foodkarten: K-Plant Based Tyrolini/Wurzerl 80 g/1,69 €; K-Take It Veggie Kaffee-Drink 230 ml/0,89 €; vegane Schlagcreme 200 ml/0,95 €; vegane Creme 150 g/0,74 €; veganer Cocogurt 400 g/1,29 €; K-Free Butter 125 g/1,05 €; K-Free Joghurt 500 g/0,89 €; K-Free Schmand 200 g/0,99 €; K-Free Fruchtjoghurt 150 g/0,49 €. Das Artefakt führt unter sourcePageNumber=29 nur Kinder Maxi King, Nesquik Snack und Innocent Smoothie, die im Original auf Seite 27 stehen.

**Paketbefund:** 18 sichtbare Foodkarten, 0 korrekt zugeordnet, 3 zusätzliche/falsch gebundene Artefaktzeilen. Die systematische Seitenverschiebung reicht bis Seite 29; Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 30–31 (2026-11-30)

Die offiziellen DE5103-Seiten 30–31 wurden aus dem gesicherten Prospekt geprüft. **Seite 30** enthält 12 Vorrats-/Back-/Getränkekarten: Harry Anno 1688 Brot, Bull's-Eye BBQ-Sauce, Larco Brühe, K-Classic Toastbrot, Mazola Keimöl, Hela Curry-Ketchup, Ovomaltine Crunchy Cream, Podravka Vegeta, Ostmann Gewürze, Nescafé Gold Cappuccino, Bad Heilbrunner Heilkräutertee und K-Classic Muffins. Das Artefakt führt unter sourcePageNumber=30 nur K-Classic Ziegenweichkäserolle und einen generischen 200-g-Artikel, beide sichtbar auf Seite 28. **Seite 31** enthält 12 Süßwaren-/Snackkarten: Mars/Snickers/Bounty, Lindt Pralinés, Storck, Nestlé Choco Crossies, Kinder Crispy, Maoam, Duplo, Milka Tender, Ricola, K-Classic Flips, Lay's Bugles und Frigeo Knusper-Puffreis. Das Artefakt liefert 0 Karten.

**Paketbefund:** 24 sichtbare Foodkarten, 0 korrekt zugeordnet, 2 zusätzliche/falsch gebundene Artefaktzeilen. Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 32–33 (2026-11-30)

Die offiziellen DE5103-Seiten 32–33 wurden aus dem gesicherten Prospekt geprüft. **Seite 32** enthält 10 Süßwaren-/Keks-Karten: Prinzen-Rolle, Lotus Biscoff, K-Classic Mr. Creamy, K-Classic Schoko-Waffelröllchen, K-Classic Schwedische Haferkekse, K-Classic italienische Löffelbiskuits, Cookies, Nutella Biscuits, Nutella B-Ready und Brandt Gebäckspezialitäten. Das Artefakt führt unter sourcePageNumber=32 drei Karten von Seite 30 (Bull's-Eye, K-Classic Toastbrot, Hela Curry-Ketchup). **Seite 33** enthält 9 Süßwaren-/Gebäckkarten: Leibniz Kekse, Bahlsen ABC, Griesson Soft Cake, Kuchenmeister Koala, Maxies Mini-Cookies, Leibniz Cream, Lambertz Composition, Manner Mignon/Herzen und Delisana Lil' Cookies. Das Artefakt führt unter sourcePageNumber=33 zwei Karten von Seite 31 (K-Classic Flips und Lay's Bugles).

**Paketbefund:** 19 sichtbare Foodkarten, 0 korrekt zugeordnet, 5 zusätzliche/falsch gebundene Artefaktzeilen. Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 34–35 (2026-11-30)

Die offiziellen DE5103-Seiten 34–35 wurden aus dem gesicherten Prospekt geprüft. **Seite 34** enthält 11 Getränke-/Bierkarten: Hohes C Super Shots, Volvic Juicy, Hohes C Vitamin Water, Captain Morgan/Smirnoff/Gordon's/Havana Mixgetränk, K-Classic Apfelsaft, Somersby Cider, Heineken, Krombacher, Bud Lagerbier, Oberbräu Hell und Schöfferhofer Weizen-Mix. Das Artefakt führt unter sourcePageNumber=34 nur Nutella Biscuits, sichtbar auf Seite 32. **Seite 35** enthält 12 Getränke-/Spirituosenkarten: Gönrgy, Emyo Limonade, MM Extra Sekt, Tourelle/Terrebonne, WZG Wein, Käfer Wein, Michel & Schneider, Tanqueray, Gordon's, Ramazzotti, Averna und Eckes. Das Artefakt führt unter sourcePageNumber=35 vier Karten von Seite 33 (Leibniz, Bahlsen ABC, Kuchenmeister Koala und Leibniz Cream).

**Paketbefund:** 23 sichtbare Getränke-/Spirituosenkarten, 0 korrekt zugeordnet, 5 zusätzliche/falsch gebundene Artefaktzeilen. Alkohol-/Pfandbedingungen bleiben kartenbezogen; Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 36–37 (2026-11-30)

Die offiziellen DE5103-Seiten 36–37 wurden aus dem gesicherten Prospekt geprüft. **Seite 36** ist überwiegend Drogerie/Haushalt, enthält aber eine klar sichtbare Foodkarte: IronMaxx Proteinriegel, 30–48 g, 1,29 €. Das Artefakt führt unter sourcePageNumber=36 drei Getränkekarten von Seite 34 (Volvic Juicy, K-Classic Apfelsaft und Somersby Cider); die IronMaxx-Karte fehlt. **Seite 37** ist eine Coupon-/Drogerie-/Tierfutterseite. Als Foodkarte ist nur Aptamil Kindermilch ab 1 oder 2 Jahren, 800 g, 12,95 €, sichtbar. Katzenstreu, Katzenfutter, Reinigungsmittel, Waschmittel, Drogerie-Coupons und Wintervogelfutter sind kein Food-Soll. Das Artefakt führt unter sourcePageNumber=37 nur Eckes Edelkirsch/Eierlikör 0,5 l/5,49 €, sichtbar auf Seite 35.

**Paketbefund:** 2 sichtbare Foodkarten, 0 korrekt zugeordnet, 4 zusätzliche/falsch gebundene Artefaktzeilen. Die Nonfood-Abgrenzung ist belegt; Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – Seitenabgrenzung 38–39 und Seitenbindungsfehler (2026-11-30)

Die offiziellen DE5103-Seiten 38–39 wurden aus dem gesicherten Prospekt geprüft. **Seite 38** enthält ausschließlich Textilien, Bettwäsche und Hausschuhe; **Seite 39** ausschließlich Bekleidung, Haushalts-/Spielwaren, Fotostation und Servicehinweise. Auf keiner der beiden Seiten ist eine Lebensmittel- oder Getränkekarte sichtbar. Das historische Artefakt liefert auf Seite 38 0 Karten, führt aber unter sourcePageNumber=39 Aptamil Kindermilch 800 g/12,95 €, die im Original auf Seite 37 steht.

**Paketbefund:** 0 sichtbare Foodkarten, 1 zusätzliche/falsch gebundene Foodzeile. Der Parser überträgt Foodkarten in einen reinen Nonfood-Bereich; Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – Seitenabgrenzung 40–41 und Seitenbindungsfehler (2026-11-30)

Die offiziellen DE5103-Seiten 40–41 wurden aus dem gesicherten Prospekt geprüft. Beide Seiten enthalten ausschließlich Spielwaren, Puppen, LEGO, Fahrzeuge, Experimentierkästen, Haushalts-/Servicehinweise und Treueaktionen; keine Lebensmittel- oder Getränkekarte ist sichtbar. Das historische Artefakt liefert auf Seite 40 0 Karten, führt aber unter sourcePageNumber=41 zwei Haushaltskarten (Kaffeebecher und Müslischale), die im Original auf Seite 39 stehen.

**Paketbefund:** 0 sichtbare Foodkarten, 2 zusätzliche/falsch gebundene Artefaktzeilen. Die Nonfood-Abgrenzung ist belegt; Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – Seitenabgrenzung 42–43 (2026-11-30)

Die offiziellen DE5103-Seiten 42–43 wurden aus dem gesicherten Prospekt geprüft. Seite 42 enthält ausschließlich Heimtextilien, Badartikel, Raumduft und Hausschuhe; Seite 43 ausschließlich Wärme-/Haushaltsartikel, Dekoration und Elektrogeräte. Auf keiner Seite ist eine Lebensmittel- oder Getränkekarte sichtbar. Das historische Artefakt liefert auf beiden Seiten 0 Karten.

**Paketbefund:** 0 sichtbare Foodkarten, 0 Parserkarten, keine Food-Abweichung. Die Seiten sind für das Food-Soll abgeschlossen; Kaufland bleibt wegen anderer offener Seiten/Fehlbindungen incomplete.


### Kaufland DE5103 – Seitenabgrenzung 44–45 (2026-11-30)

Die offiziellen DE5103-Seiten 44–45 wurden aus dem gesicherten Prospekt geprüft. Seite 44 enthält ausschließlich Gesundheitselektronik, Batterien, Farben und Biozid-/Haushaltsprodukte. Seite 45 enthält ausschließlich Parkside-Werkzeuge, Akkus und Zubehör. Auf keiner der beiden Seiten ist eine Lebensmittel- oder Getränkekarte sichtbar. Das historische Artefakt liefert auf beiden Seiten 0 Karten.

**Paketbefund:** 0 sichtbare Foodkarten, 0 Parserkarten, keine Food-Abweichung. Die Nonfood-Abgrenzung ist abgeschlossen; Kaufland bleibt wegen anderer offener Seiten/Fehlbindungen incomplete.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 46–47 (2026-11-30)

Die offiziellen DE5103-Seiten 46–47 wurden aus dem gesicherten Prospekt geprüft. **Seite 46** enthält 7 Süßwaren-/Gebäckkarten: K-Winter Edition Weihnachtsmann 200 g/1,39 €; Smarties/KitKat Weihnachtsmann 56–85 g/1,79 €; Milka Feine Kugeln 81–90 g/1,99 €; Ferrero Rocher Golden Stars 80,5 g/3,99 €; Milka Weihnachtsmischung 121 g/2,69 €; Hanuta Minis 200 g/2,79 €; Weiss Fidelis Lebkuchen 200 g/1,69 €. Das Artefakt führt auf Seite 46 nur Varta Knopfzellen (Nonfood). **Seite 47** enthält 12 Foodkarten: Lindt Weihnachtsnüsse/-mandeln, Merci Lovelies, Kinder Mix, Ferrero Stern/Küsschen/Mon Chéri/Raffaello/Rocher, K-Classic Mini-Schokoriegel, K-Classic Choc it!, Lorenz Saltletts, Bodeta gebrannte Erdnüsse, Weiss weiche Lebkuchen, Böhme Fruchtkaramellen, K-Winter Schoko-Lolli und Tafeläpfel. Das Artefakt liefert 0 Karten.

**Paketbefund:** 19 sichtbare Foodkarten, 0 Parserzuordnungen, eine zusätzliche Nonfood-Zeile auf Seite 46. Kaufland DE5103 bleibt incomplete.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 48–49 (2026-11-30)

Die offiziellen DE5103-Seiten 48–49 wurden aus dem gesicherten Prospekt geprüft. **Seite 48** enthält ausschließlich Blumen/Pflanzen und Dekoration; keine Lebensmittelkarte ist sichtbar und das Artefakt liefert 4 Süßwarenkarten von Seite 46. **Seite 49** enthält 7 Fleisch-/Fischkarten: K-Purland grobe Bratwurst 400 g/1,69 €; Schweinenacken/-kamm XXL je kg/4,99 €; Schäufele je kg/6,99 €; Schinkenbraten je kg/4,49 €; Schlemmerbraten je kg/6,79 €; Hähnchen-Minutenschnitzel 400 g/3,99 €; K-Blue Bay Schollenfilet 250 g/4,99 €. Das Artefakt führt unter sourcePageNumber=49 drei Süßwarenkarten von Seite 47 (Kinder Mix, K-Classic Choc it!, Bodeta Erdnüsse).

**Paketbefund:** 7 sichtbare Foodkarten, 0 korrekt zugeordnet, 7 zusätzliche/falsch gebundene Artefaktzeilen (4 auf Seite 48, 3 auf Seite 49). Kaufland DE5103 bleibt incomplete.

### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 50–51 (2026-11-30)

Die offiziellen DE5103-Seiten 50–51 wurden aus dem gesicherten Prospekt geprüft. **Seite 50** enthält 9 sichtbare Lebensmittelkarten: Miniromatomaten 500 g/1,79 €; spanische Clementinen 1-kg-Netz/2,49 €; K-Classic Walnüsse XXL 750–1000 g/2,99 €; Président Meersalz-Butter 250 g/2,49 €; K-Classic Maasdamer 300 g/1,89 €; Herta Saftschinken 100 g/1,49 €; Cheestrings 80 g/1,79 €; K-Classic Harzer-/Handkäse 200 g/1,49 €; Ehrmann High Protein Dessert/Drink 200 g oder 330 ml/1,29 € zzgl. 0,25 € Pfand. **Seite 51** enthält 8 sichtbare Lebensmittelkarten: K-Classic Cashewkerne 200 g/1,99 €; K-Classic H-Milch 1 l/0,79 € sowie 12 × 1 l für 8 €; Starbucks Kaffeemischgetränk 220 ml/1,29 € (Kaufland-Card-XTRA-Preis im Prospekt zusätzlich ausgewiesen); Knorr Snack-Becher 48–63 g/0,99 €; K-Classic Schlemmerfilet/Alaska-Seelachsfilet 400 g/2,49 €; Rügenwalder Mühle vegane Wurstalternative 70–80 g/1,11 € (XTRA 0,99 €); Barilla Collezione/Al Bronzo 250–500 g/1,29 €; K-Classic Käse-Snacks 220 g/1,79 € (XTRA 1,79 € laut sichtbarem Beleg).

Das historische Artefakt liefert unter sourcePageNumber=50 und =51 **keine Karten**. Damit sind 17 sichtbare Foodkarten unabhängig belegt, aber 0 korrekt zugeordnet; die Seiten bleiben vollständig abweichend und Kaufland DE5103 bleibt incomplete. Die DE4873-Detail-URLs werden für diese belegten DE5103-Karten nicht als eigenständiger Standortnachweis verwendet.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 52–57 (2026-11-30)

Die offiziellen DE5103-Seiten 52–57 wurden vollständig als Abschlussblock geprüft.

- **Seite 52:** 4 sichtbare Foodkarten – Ültje Erdnüsse 150–180 g/1,79 € (3+1 gratis bzw. 4er-Bedingung sichtbar); Funny-Frisch Knuspersnack 75–100 g/1,11 € (4 für 3 € sichtbar); Haribo Fruchtgummis/Lakritze XXL 340 g/1,19 €; Elephant Knabbergebäck 125–180 g/1,69 € (XTRA 1,49 €). Odol/Dr. Best, Purina, Dokas, Lenor und WC-Frisch sind Nonfood bzw. Tierbedarf und nicht in der Food-Soll-Liste. Artefakt: 0 Karten.
- **Seite 53:** 9 sichtbare Food-/Getränkekarten – Oettinger Kasten 20×0,5 l/6,99 €; Erdinger Kasten 20×0,5 l/12,99 €; Sierra Tequila 0,7 l/10,99 €; Storck Nimm2 200–429 g/1,69 €; Merci Together 175 g/2,19 €; Gerstacker Glühwein 1 l/2,79 €; Fuze Tea 1,25 l/1,29 € (XTRA 0,99 €); Rockstar 0,5 l/0,88 € (XTRA 0,75 €); Ouzo 12/Gold 12 0,7 l/9,99 € (XTRA 8,99 €). Artefakt: 1 Milchkarte (K-Classic H-Milch, tatsächlich Seite 51) – falsche Seitenbindung, keine korrekte Zuordnung.
- **Seite 54:** 1 sichtbare Foodkarte – Ritter Sport 100 g/0,99 € (XTRA 0,88 €). Artefakt: 2 Karten (Ültje und Funny-Frisch, tatsächlich Seite 52) – falsche Seitenbindung.
- **Seite 55:** 3 sichtbare Foodkarten – Barilla Pesto 190–200 g/1,59 €; Dallmayr Crema d’Oro 1 kg/11,99 €; Jack Daniel’s 0,7 l/14,79 €. Artefakt: 0 Karten.
- **Seite 56:** 6 sichtbare Foodkarten – Eisbergsalat/0,79 €; K-Purland Hähnchenschenkel XXL 2 kg/6,49 €; Rama Cremefine/vegane Creme 200–250 ml/0,79 €; Bertolli Olivenöl 500 ml/4,99 €; Iglo Fischstäbchen 360–450 g/2,49 €; Lindt Weihnachtsmann 125 g/2,99 €. Toilettenpapier ist Nonfood und ausgeschlossen. Artefakt: 0 Karten.
- **Seite 57:** 1 sichtbare Foodkarte – Bahlsen Gebäckspezialitäten 100–125 g/2,69 €. Artefakt: 0 Karten.

**Paketbefund:** 24 sichtbare Foodkarten, davon 0 korrekt zugeordnet. Drei Artefaktzeilen sind falsch gebunden (eine auf Seite 53, zwei auf Seite 54); 24 Foodkarten fehlen im Parserabgleich. Der DE5103-Prospekt ist damit auf allen 57 Seiten unabhängig abgegrenzt, aber die Parserkartenbindung bleibt unvollständig. DE4873-Detail-URLs werden innerhalb dieses validierten DE5103-Prospekts gleich behandelt; sie sind allein kein Standortbeleg.

### Netto Marken-Discount Thüngersheim – unabhängiger Kartenabgleich PDF-Seiten 27–28 (2026-11-30)

Die gesicherten Netto-Originalseiten 27–28 wurden unabhängig geprüft.

- **Seite 27:** 4 sichtbare Getränkekarten – Finca Galana/Aljibes Monastrell 0,75 l/4,99 € je Sorte; Piccini Barrelaia Toscana IGT 0,75 l/4,99 €; Torre Santa Weine 6 × 0,75 l/22,00 € (Einzelpreis 4,99 €). Das historische Parserartefakt enthält nur Piccini Barrelaia mit 4,99 € und ohne Packungsgröße, needs-review; 3 Karten fehlen.
- **Seite 28:** 6 sichtbare Foodkarten – Knusprige Ente 320 g/4,99 €; Serrano-Schinken 100 g/1,69 €; Neuseeländische Lammlachse ca. 200 g/3,29 € je 100 g; Obst tiefgekühlt 300 g/1,79 €; Lachsrückenfilet 125 g/3,99 €; Carpaccio di Bresaola 75 g/3,79 €. Das Artefakt enthält Knusprige Ente, Neuseeländische Lammlachse und Obst über KaufDA-Seitenlinks; diese bleiben wegen fehlender vollständiger PDF-Kartenbindung needs-review. Serrano-Schinken, Lachsrückenfilet und Carpaccio fehlen.
  
**Paketbefund:** 10 unabhängige Food-/Getränkekarten, 4 historische Parserkarten vorhanden, 6 bestätigt fehlend. Keine Karte wurde aus einer Nachbarkarte ergänzt. Netto bleibt incomplete; dies ist ein unabhängiger Soll-/Differenzbeleg, kein neuer Parserlauf.

### ALDI SÜD Zellingen – unabhängiger Kartenabgleich PDF-Seiten 1 und 24 (2026-11-30)

- **Seite 1:** Cover-/Image-Seite ohne sichtbare Angebotskarten. Parserartefakt: 0 Karten. Keine Food-Abweichung.
- **Seite 24:** Die Originalseite trägt sichtbar nur den Datumsanker „ab Fr. 27.11.“ und enthält 9 sichtbare Lebensmittelkarten: Müller Froop 150 g/0,39 €; Ferrero Milch-Schnitte 5 × 28 g/1,39 €; Président Camembert L’Aromatique 250 g/2,59 €; Dr. Oetker Löffelglück 500 g/1,99 €; Landreude Advents-Eier 6 Stück/1,99 €; Steinhaus Braten-Aufschnitt 120 g/1,79 €; Weihenstephan Joghurt 500 g/0,89 €; Cheestrings 4 × 20 g/1,79 €; Jacobs Ganze Bohnen 1 kg/12,99 €. Ein Enddatum für diese „ab Fr. 27.11.“-Seite ist im sichtbaren Beleg nicht angegeben; deshalb wird sie für die Zielwoche 30.11.–05.12. nicht als planungsbereite Sollkarte freigegeben und bleibt zeitlich needs-review. Das ALDI-Artefakt liefert auf sourcePageNumber=24 0 Karten.

**Paketbefund:** Seite 1 ist fachlich leer; Seite 24 enthält 9 sichtbare, aber für die Zielwoche zeitlich nicht eindeutig freigegebene Karten. Keine Karte wird automatisch heraufgestuft.


## Dokumentationssynchronisierung – 2026-11-30

Diese Acceptance-Datei liegt im Branch-Head `0a8751ebf533aabf16d401ea3231a60d1be950f1`. Der aktuelle Statusabgleich steht in `WORK_IMPORT_STATUS.md`, Commit `0a8751ebf533aabf16d401ea3231a60d1be950f1`. Die vorstehenden Lauf- und Prüfstände bleiben historische Belege; sie werden nicht als neuer fachlicher all-check ausgegeben. Die vollständige Fünf-Markt-Abnahme, der Merge und die Veröffentlichung bleiben offen.

### Netto Marken-Discount Thüngersheim – unabhängiger Kartenabgleich PDF-Seiten 29–30 (2026-11-30)

- **Seite 29:** 8 sichtbare Foodkarten – Premium Olivenöl Extra Virgin 500 ml/6,99 €; Manuka Honig MGO 400+ 250 g/16,99 €; Crème Brûlée 2 × 100 g/1,69 €; Aceto Balsamico di Modena 250 ml/2,99 €; Karamell-Keks-Creme 400 g/2,49 €; Lieblings Steinofen-Baguette 250 g/0,99 €; Tête de Moine Rosetten 100 g/3,99 €; Burrata di bufala 100 g/1,69 €. Das Artefakt enthält nur Premium Olivenöl und Manuka Honig; 6 Karten fehlen.
- **Seite 30:** 4 sichtbare Foodkarten – Fleischsalat 200 g/0,99 €; Sahnepudding 500 g/1,39 €; Rinderfond oder Gemüsefond 400 ml/2,29 €; Schottischer Räucherlachs 100 g/3,49 €. Das Artefakt enthält nur Schottischen Räucherlachs; 3 Karten fehlen.

**Paketbefund:** 12 unabhängige Foodkarten, 3 historische Parserkarten vorhanden, 9 bestätigt fehlend. Die vorhandenen Karten sind über KaufDA-Seitenlinks belegbar, bleiben jedoch Teil des historischen Vergleichs und ersetzen keinen neuen Originalkartenlauf. Netto bleibt incomplete.

### Netto Marken-Discount Thüngersheim – unabhängiger Kartenabgleich PDF-Seiten 31–32 (2026-11-30)

- **Seite 31:** 5 sichtbare Vorrats-/Süßwarenkarten – Premium Knusper-Müsli 500 g/3,49 €; Dinkelflocken extra zart 500 g/1,19 €; Nuss-Nougat-Creme 400 g/3,29 €; Chocoluv Schokolade 150 g/2,99 €; Schokolade verschiedene Sorten 90 g/1,49 €. Das Artefakt liefert für Seite 31 keine Karten; 5 fehlen.
- **Seite 32:** 6 sichtbare Vorratskarten – Mondamin Soßenbinder 250 g/1,29 €; Knorr Feinschmecker Suppe 0,5–0,75 l/1,00 €; Knorr Feinkost-Sauce 250 ml/1,00 €; Pfanni Kartoffel Püree 1,5 Liter/1,49 €; Knorr Pasta Pot 59–82 g/1,00 €; Knorr Salat Krönung 5 × 90 ml/0,79 €. Das Artefakt liefert für Seite 32 keine Karten; 6 fehlen.

**Paketbefund:** 11 unabhängige Foodkarten, 0 historische Parserkarten, 11 bestätigt fehlend. Netto bleibt incomplete; kein neuer Parserlauf.

### Netto Marken-Discount Thüngersheim – unabhängiger Kartenabgleich PDF-Seiten 33–34 (2026-11-30)

- **Seite 33:** 8 sichtbare Foodkarten – gefriergetrocknete Früchte 70–150 g/6,99 €; Kölln Haferflocken 500 g/0,79 € mit App (regulär 0,99 €); Italienische Teigwaren 500 g/0,79 €; Maille Dijon-Senf 200 ml/1,99 €; Barilla Pesto/Pastasauce 190–400 g/1,49 € mit App (regulär 1,79 €); Coppenrath & Wiese Weizenbrötchen XXL 0,7–1 kg/3,33 €; Erasco Heiße Tasse 4 × 150 ml/1,11 €; Costa Tintenfischringe/Garnelenpfanne 225–300 g/4,99 €. Das Artefakt enthält Spaghetti, Pesto, Haferflocken und Tintenfischringe; vier Karten fehlen.
- **Seite 34:** 8 sichtbare Getränkekarten – Arizona Fruchtsaftgetränk 1,75 l/1,49 €; Volvic Juicy 1 l/1,29 €; Black Cat Energy Drink 0,25 l/0,25 €; Becks Pils 0,5 l/0,79 €; Active O2 0,75 l/1,00 €; Multi Fruchtsaftgetränk 1,5 l/0,99 €; Coca-Cola/Fanta 6 × 0,33 l/3,99 €; Gerolsteiner Mineralwasser 1,5 l/0,89 €. Das Artefakt enthält nur Coca-Cola; sieben Karten fehlen.

**Paketbefund:** 16 unabhängige Food-/Getränkekarten, 5 historische Parserkarten vorhanden, 11 bestätigt fehlend. App-/Pfandbedingungen sind aus dem Original übernommen; Netto bleibt incomplete.

### Netto Marken-Discount Thüngersheim – unabhängiger Kartenabgleich PDF-Seiten 35–36 (2026-11-30)

- **Seite 35:** 6 sichtbare Getränkekarten – Warsteiner Premium Pilsener/Alkoholfrei 20 × 0,5 l/10,99 € bzw. App 9,99 €; Alb-Perle Mineralwasser 12 × 1 l/3,29 €; Beck’s Pils 6 × 0,33 l/3,99 €; Bionade 12 × 0,33 l/8,49 € mit 30 Extra-Punkten; Apfelschorle 1,5 l/0,89 €; Wasser mit Geschmack 1,5 l/0,49 €. Das Artefakt enthält Alb-Perle, Bionade, Wasser mit Geschmack (als „Apfel“), Warsteiner und Apfelschorle; Beck’s fehlt. App-/Punktebedingungen bleiben needs-review.
- **Seite 36:** 4 sichtbare Spirituosenkarten – Straight Bourbon Whiskey 0,7 l/8,99 €; No 1 Blended Scotch Whisky 0,7 l/8,29 €; Echter Übersee-Rum 0,7 l/6,99 €; Echter Übersee-Rum 0,7 l/8,49 €. Das Artefakt enthält nur die beiden Rumzeilen; beide Whiskykarten fehlen.

**Paketbefund:** 10 unabhängige Getränkekarten, 7 historische Parserkarten vorhanden, 3 bestätigt fehlend. Netto bleibt incomplete; Bedingungen und mögliche Preisarten werden nicht automatisch heraufgestuft.

### Netto Marken-Discount Thüngersheim – unabhängiger Kartenabgleich PDF-Seiten 37–38 (2026-11-30)

- **Seite 37:** 6 sichtbare Getränkekarten – Bianco Aperitiv 0,75 l/2,99 €; Arktis Premium Vodka 0,5 l/6,49 €; Itarol Aperitivo 0,7 l/4,49 €; Gin 0,7 l/6,49 €; Original Cream Liqueur 0,7 l/5,49 €; Advocaat Eierlikör 0,7 l/5,79 €. Das Artefakt enthält Original Cream Liqueur und Advocaat; vier Karten fehlen.
- **Seite 38:** 6 sichtbare Süßwaren-/Snackkarten – Cherry Kiss 165 g/2,19 €; Weinbrandbohnen 200 g/2,29 €; Pfefferminzblätter 300 g/2,99 €; Meeresfrüchte 250 g/2,99 €; Rafiore 150 g/1,99 €; Crunchy Flakes 250 g/2,29 €. Das Artefakt enthält nur Crunchy Flakes; fünf Karten fehlen.

**Paketbefund:** 12 unabhängige Food-/Getränkekarten, 3 historische Parserkarten vorhanden, 9 bestätigt fehlend. Netto bleibt incomplete.

### Netto Marken-Discount Thüngersheim – unabhängiger Kartenabgleich PDF-Seiten 39–40 (2026-11-30)

- **Seite 39:** 5 sichtbare Süßwarenkarten – Schoko-Rosinen 200 g/1,69 €; Alter Schoko-Milch-Riegel 200 g/1,99 €; Schokoladentafel 295–300 g/2,49 €; Schoko-Keks-Riegel 300 g/2,99 €; Pralinenmischung 300 g/5,49 €. Das Artefakt enthält nur Pralinenmischung; die Packung wird dort fälschlich als „28 Stück“ statt 300 g geführt und bleibt needs-review. Vier Karten fehlen.
- **Seite 40:** Die CoffeeB-Maschine für 99 € ist Nonfood und wird ausgeschlossen. Eine sichtbare Foodkarte bleibt: CoffeeB Balls, 4 × 51–54 g, 4 für 10 € (Einzelpreis 2,99–3,99 €). Das Artefakt enthält stattdessen „d'Oro Espresso“ für 10 € mit 51–54 g – falsches Produkt und falsche Kartenbindung.

**Paketbefund:** 6 sichtbare Foodkarten, keine korrekt zugeordnete Parserkarte; 1 falsche Packungszuordnung, 4 fehlende Karten auf Seite 39, 1 fehlende CoffeeB-Karte und 1 zusätzliche/falsch gebundene Artefaktzeile auf Seite 40. Netto bleibt incomplete.

### Netto Marken-Discount Thüngersheim – unabhängige Seitenabgrenzung PDF-Seiten 41–42 (2026-11-30)

Seiten 41–42 enthalten ausschließlich Geschenkkarten, Gutscheingold, Prepaid-/Telekommunikations- und sonstige Nichtlebensmittel-/Finanzangebote. Es ist keine Lebensmittel- oder Getränkekarte sichtbar; das historische Artefakt liefert folgerichtig 0 Foodkarten. Diese Seiten erzeugen keine Food-Differenz, Netto bleibt wegen der offenen Karten anderer Seiten incomplete.

### Netto Marken-Discount Thüngersheim – unabhängige Seitenabgrenzung PDF-Seiten 43–44 (2026-11-30)

Seite 43 enthält ausschließlich Holiday-on-Ice-Tickets und Veranstaltungsrabatte. Seite 44 enthält ausschließlich Hygieneartikel (Hygieneeinlagen und Hygiene Pants). Auf keiner Seite ist eine Lebensmittel- oder Getränkekarte sichtbar; das historische Artefakt liefert folgerichtig 0 Foodkarten. Keine Food-Differenz; Netto bleibt wegen anderer Seiten incomplete.


### Netto Thüngersheim – Seiten 45–46

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 45–46 (je eine Seite; SHA-256: Seite 45 `d213fd48aa48ede3dfcb6c697548158e210491a7e7c7180c0ce5b9b974ec32ee`, Seite 46 `d7e837cf81f23ca770db184486db798a94da405032509725a2d1f1ac10d6b550`).

- Seite 45: sechs sichtbare Hygiene-/Drogeriekarten (Slipeinlagen, Tampons, Ultra-Binden, Damenbinden, Hygieneeinlagen); erwartete Foodkarten 0, historische Parserkarten 0.
- Seite 46: sechs sichtbare Drogerie-/Haushaltskarten (Zahncreme, Spülmittel, Duschgel/Flüssigseife, Küchentücher, Toilettenpapier, Waschmittel); erwartete Foodkarten 0, historische Parserkarten 0.
- Ergebnis: 0 fehlende Foodkarten, 0 zusätzliche Foodkarten und 0 falsche Food-Zuordnungen auf diesen Seiten. Nonfood bleibt aus dem Lebensmittelfeed ausgeschlossen.
- Quelle: offizielle Netto-Ausgabe 30.11.–05.12.2026, `storeid=4371`, Seiten 45–46. Diese Seitenprüfung erweitert die Abdeckung, behebt aber nicht die offenen Foodkarten-Bindungen der übrigen Seiten.


### Netto Thüngersheim – Seiten 47–48

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 47–48 (je eine Seite; SHA-256: Seite 47 `e0eb6981018a4d606fe793763d71e5017c94a34a4a2f906b3650102a68d8569fb`, Seite 48 `d208b44084456a875d0b37d764660ec34a2f268ef3c08b8c4e6b2f3862f10271`).

- Seite 47: TV-/Online-Werbung mit Heizung, Wellness- und Haushaltsartikeln; erwartete Foodkarten 0, historische Parserkarten 0.
- Seite 48: Camp-David-Bekleidung; erwartete Foodkarten 0, historische Parserkarten 0.
- Ergebnis: 0 fehlende Foodkarten, 0 zusätzliche Foodkarten und 0 falsche Food-Zuordnungen auf diesem Seitenpaket. Nonfood bleibt aus dem Lebensmittelfeed ausgeschlossen.
- Quelle: offizielle Netto-Ausgabe 30.11.–05.12.2026, `storeid=4371`, Seiten 47–48. Die verbleibende Netto-Abnahmelücke betrifft andere Seiten mit Lebensmittelkarten.


### Netto Thüngersheim – Seiten 49–50

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 49–50 (je eine Seite; SHA-256: Seite 49 `65edd0a0c86449d4a6d0665081f9ef16995c2ad2d677f97884ab7cc2e98dcae8`, Seite 50 `d927dda1d156cfbf2221dc07614bc43b7cd5523580ef791358a4803defdcf5dc`).

- Seite 49: Camp-David-Bekleidung und Accessoires; erwartete Foodkarten 0, historische Parserkarten 0.
- Seite 50: Online-Elektronik und Spielwaren; erwartete Foodkarten 0, historische Parserkarten 0.
- Ergebnis: 0 fehlende Foodkarten, 0 zusätzliche Foodkarten und 0 falsche Food-Zuordnungen auf diesem Seitenpaket. Nonfood bleibt aus dem Lebensmittelfeed ausgeschlossen.
- Quelle: offizielle Netto-Ausgabe 30.11.–05.12.2026, `storeid=4371`, Seiten 49–50. Die verbleibende Netto-Abnahmelücke betrifft andere Seiten mit Lebensmittelkarten.


### Netto Thüngersheim – Seiten 51–52

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 51–52 (je eine Seite; SHA-256: Seite 51 `ae97721d4216479e4983be5c28da925570dbd72816ec372fdfe05dcfd161149e`, Seite 52 `b840b1c0dcf7f39bcc055ec102cb24deb2899933d3e17310a6153c70b5a8822b`).

- Seite 51: Online-Garten-, Freizeit- und Haushaltsartikel; erwartete Foodkarten 0, historische Parserkarten 0.
- Seite 52: Heimtextilien/Bettwäsche; erwartete Foodkarten 0, historische Parserkarten 0.
- Ergebnis: 0 fehlende Foodkarten, 0 zusätzliche Foodkarten und 0 falsche Food-Zuordnungen auf diesem Seitenpaket. Nonfood bleibt aus dem Lebensmittelfeed ausgeschlossen.
- Quelle: offizielle Netto-Ausgabe 30.11.–05.12.2026, `storeid=4371`, Seite 51; Seite 52 gilt 03.–05.12.2026. Die verbleibende Netto-Abnahmelücke betrifft andere Seiten mit Lebensmittelkarten.


### Netto Thüngersheim – Seiten 53–56

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 53–56 (SHA-256: Seite 53 `f3fd8edecd852e9ef61d88831851b1c8d33238fde7c2bb311804643f65db7ea1`, Seite 54 `36e89982436cfd6c98ab2a0b99eaf1074f62ca5271d59870e35aa08062cb5bcf`, Seite 55 `80d5ef3a493afb287d0952a846fdddfbdab0d4b3337ea2641d5392cc5802a77d`, Seite 56 `aae36806be8c0a356d1830dfd9f1ca9c08f4af31dedb9f75020f70515d63f9ed`).

- Seite 53: Heimtextilien, Hausschuhe und Haushaltsartikel; Foodkarten 0, historische Parserkarten 0.
- Seite 54: Weihnachtsbäume und Weihnachtsdekoration; Foodkarten 0, historische Parserkarten 0.
- Seite 55: Weihnachts-/LED-Dekoration; Foodkarten 0, historische Parserkarten 0.
- Seite 56: vier sichtbare Foodkarten: Zott Sahnejoghurt 140 g für 0,39 €; Lorenz Crunchips/NicNac’s 110–150 g für 1,00 €; Rispentomaten 1 kg für 1,99 €; eine gemeinsame Spirituosenkarte (Three Sixty Vodka, Havana Club 3 Anos, Especial, Jägermeister oder Winteredition, 0,7 l, 25–37,5 %) mit Mehrfachkaufstufen ab 2 bzw. ab 3 Flaschen und sichtbar gestaffelten Preisen. Historische Parserkarten: 0; 4 Foodkarten fehlen im Parserabgleich.
- Ergebnis: Seiten 53–55 haben 0 Foodabweichungen; Seite 56 hat 4 fehlende Foodkarten. Die gestaffelten Spirituosenpreise werden nicht zu einer Einzelkarte aufgespalten.
- Quelle: offizielle Netto-Ausgabe 30.11.–05.12.2026, `storeid=4371`; Seite 56 gilt 03.–05.12.2026.


### Korrektur der Zählweise – Netto Seite 56

Die visuelle Prüfung präzisiert die vorherige Zählung: Seite 56 zeigt **drei einzelne Produktkarten** (Zott Sahnejoghurt, Lorenz Crunchips/NicNac’s, Rispentomaten) sowie **einen zusammenhängenden Spirituosen-Mehrfachkaufblock** mit mehreren Varianten und Preisstufen. Der Block wird nicht in Einzelkarten aufgespalten. Damit: 3 Einzelkarten + 1 kombinierter Bedingungsblock; historische Parserkarten 0. Die vorherige Kurzformulierung „4 Foodkarten“ ist als 4 sichtbare Angebotsblöcke zu lesen, nicht als vier unabhängige Produktkarten.


### Netto Thüngersheim – Seiten 57–58

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 57–58 (SHA-256: Seite 57 `1f2bbad55721f365a8435cb981e6471a5383de01af78ee1327625eac861eb6ef`, Seite 58 `787830869aa68d85f76e6d9142e53961f32f578d7a2a1a2e9422c604ab1e8d9f`).

- Seite 57: fünf sichtbare Food-Angebotsblöcke: Tafelspitz (100 g, 1,29 €), Haribo Fruchtgummi (160–175 g, 0,69 €), allgemeine Weihnachtssüßwaren-Aktion (20 %, ohne eindeutige Einzelpackung; needs-review), Heidelbeeren (300 g, 3,99 €) und Frankenbrunnen Mineralwasser (12 × 0,75 l, 4,99 € zzgl. Pfand). Kuschelweich-Weichspüler bleibt Nonfood. Historische Parserkarten: 0; 5 Foodblöcke fehlen.
- Seite 58: sechs sichtbare Foodkarten: Möhren (2 kg, 1,29 €), Zitronen (1 kg, 2,22 €), Birnen (1,5 kg, 2,22 €), Rosenkohl (1 kg, 1,49 €), Speisekartoffeln (7,5 kg, 4,99 €) und Zwiebeln (3 kg, 2,69 €). Edelrosen bleiben Nonfood. Historische Parserkarten: 0; 6 Foodkarten fehlen.
- Quelle: offizielle Netto-Ausgabe 03.–05.12.2026, `storeid=4371`. Diese Seiten erweitern die unabhängige Soll-Liste; Netto bleibt wegen fehlender Parserbindungen `incomplete`.


### Netto Thüngersheim – Seiten 59–60

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 59–60 (SHA-256: Seite 59 `979e6c49bc1bb3223057e415a2cc7556c13cf65ef6de3b9db1818d5f0f275d46`, Seite 60 `ebf91f7bbef99989634d8ebe7e55352bda9afff324b603fe41f1588b446c5a28`).

- Seite 59: sieben Foodkarten: Mini Wiener (2 × 160 g, 1,99 €), Pfälzer Edelsalami (650 g, 4,99 €), Leberwurst (200 g, 1,49 €), Spanferkel-Rollbraten (1 kg, 8,99 €), Schweine-Schinkenbraten (ca. 1,2 kg, 5,99 €/kg), Wachteln (4 Stück/ca. 600 g, 9,90 €) und Ganzer Steinbutt (ca. 1,5 kg, 2,79 €/100 g). Historische Parserkarten: 0; 7 fehlen.
- Seite 60: acht Foodkarten: Dr.-Oetker-Protein-Pudding (400 g, 1,99 €; App 1,79 €), Berchtesgadener Milch (1 l, 1,11 €), Lätta (450 g, 1,29 €; App 1,11 €), Lava Cake (2 × 90 g, 2,69 €; App 2,49 €), Petrella Frischkäse (125 g, 1,49 €), Milram Reibekäse (150 g, 1,49 €), Président Weichkäse (200 g, 2,49 €) und Dovgan Torten (1 kg, 8,99 €). Historische Parserkarten: 0; 8 fehlen.
- Quelle: offizielle Netto-Ausgabe 03.–05.12.2026, `storeid=4371`. App-Preise bleiben an die jeweilige Karte gebunden; Netto bleibt wegen fehlender Parserbindungen `incomplete`.


### Netto Thüngersheim – Seiten 69–73

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 69–73 (Seiten 69–73; PAYBACK-Seiten SHA-256 nicht erneut aus dem Parserartefakt übernommen).

- Seiten 69–70: Newsletter-, App- und Streaming-/Online-Hinweise; 0 Lebensmittelkarten und 0 Produkt-Parserkarten.
- Seite 71: PAYBACK-Programminformation (Anmeldung, Punkte sammeln, Coupons aktivieren, Einlösung ab 200 Punkten); keine Produktkarte.
- Seite 72: 2 PAYBACK-eCoupons: 44FACH °P auf BioBio Kefir und 44FACH °P auf Pringles. Jeweils einmalig ab 2 € Mindestumsatz auf die genannte Warengruppe, nicht kombinierbar, gültig 30.11.–05.12.2026, eCoupon-Aktivierung; Prospekt weist jeweils 22 % Rabattäquivalent aus.
- Seite 73: 8 PAYBACK-eCoupons: 50FACH °P Hörgerätebatterien (25 %), 44FACH °P Schloss Herrenbrunn (22 %), 35FACH °P Babygläschen (17,5 %), 35FACH °P Haarpflege (17,5 %), 35FACH °P Wintervogelfutter (17,5 %), 20 EXTRA °P yFood (10 %), 44FACH °P Bio-Nudelsaucen/Pestos (22 %) und 44FACH °P Mondo Italiano Pizzen (22 %). Für alle: einmalig ab 2 € Mindestumsatz, nicht kombinierbar, eCoupon-Aktivierung, gültig 30.11.–05.12.2026.
- Diese zehn Coupons sind eigenständige bedingte Korbaktionen/Punkteaktionen, keine Produktkarten. Der ausgewiesene Rabattprozentsatz wird getrennt vom Produktpreis geführt und nicht automatisch vom Preis abgezogen.


### Netto Thüngersheim – Seiten 61–62

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 61–62 (SHA-256: Seite 61 `e095980149f58be7e16ab99cb054c49d0652a3b08c0a1ee6b313eeb05fcb9c2f`, Seite 62 `ed26328d09e95b953a1027b3e445ee8cd59a81029b8ffbf7d1f05bd678e5e4`).

- Seite 61: drei sichtbare Foodkarten: funny-frisch Spezialitäten/Cornados (75–100 g, 1,11 €), Doritos (110 g, 1,29 €) und Chio Ready Made Popcorn (120 g, 1,29 €). Daneben ausschließlich Feuerwerk/Nonfood. Historische Parserkarten: 0; 3 Foodkarten fehlen.
- Seite 62: ausschließlich Jugend-/Silvesterfeuerwerk; erwartete Foodkarten 0, historische Parserkarten 0.
- Quelle: offizielle Netto-Ausgabe 03.–05.12.2026, `storeid=4371`. Netto bleibt wegen fehlender Parserbindungen `incomplete`.


### Netto Thüngersheim – Seiten 63–64

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 63–64 (SHA-256: Seite 63 `688869db23a519cc3b54796b2bb2d5becda322dcec395438dc917aba3edf87d8`, Seite 64 `11e7ec13140bed9920d95898efe0ad9692640af0ef1aa04ee67b8fc17ff1072a`).

- Seite 63: ausschließlich Feuerwerk/Nonfood; erwartete Foodkarten 0, historische Parserkarten 0.
- Seite 64: sechs Foodkarten: Lavazza Qualita Rossa Maxipack Kaffeekapseln (171 g, 7,99 €), Lavazza Crema e gusto Kaffee gemahlen (250 g, 4,49 €), Senseo Kaffee Pads (333 g, 6,79 €), Meßmer Wintertee (43–50 g, 1,49 €; App 1,29 €), Jacobs Weihnachtskaffee (200–225 g, 4,99 €) und Jacobs Espresso Konzentrat (485 ml, 4,49 €; App 4,49?; sichtbarer App-Grundpreis bleibt an der Karte). Historische Parserkarten: 0; 6 fehlen.
- Quelle: offizielle Netto-Ausgabe 03.–05.12.2026, `storeid=4371`. Netto bleibt wegen fehlender Parserbindungen `incomplete`.


### Korrektur – Netto Seite 64 Jacobs Espresso

Die sichtbare Jacobs-Espresso-Karte auf Seite 64 enthält ein `+APP`-Label und mehrere benachbarte Preis-/Prozentangaben. Die genaue Normal-/App-Preiszuordnung ist aus der extrahierten Textreihenfolge nicht belastbar; sie bleibt `needs-review`. Produkt, 485 ml und die sichtbare Angebotskarte sind belegt, aber kein Preis darf aus dieser Zeile automatisch übernommen werden.


### Netto Thüngersheim – Seiten 65–66

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 65–66 (SHA-256: Seite 65 `2fd2ec66db5dd7973960ce047ce82a5c573f52291da1a413991f016e9b4c6998`, Seite 66 `189b58e5d05a8aa5c06d4fae8fce352fe5076dc04d35829611448f80c2ef61e3`).

- Seite 65: neun Foodkarten aus Süßwaren/Backen: Griesson Unsere Kekszeit, Leibniz Choco Kekse, Mulino Bianco Baiocchi, Manner Schnitten, Ekos Kuchenmix, Wasa Wholegrain Biscuits, Bahlsen Comtess Kuchen, Dr.-Oetker-Backmischung und St. Michel Madeleines. Historische Parserkarten: 0; 9 fehlen.
- Seite 66: sechs Foodkarten: Zucchini (1 kg, 1,29 €), Entenbrustfilet (100 g, 0,99 €), Dovgan Taschki Pelmeni (1 kg, 3,69 €), Nescafé Classic (200 g, 4,99 €), Maggi Ravioli (800 g, 1,79 €) und MM Extra Sekt (0,75 l, 2,66 €). Mehrere Karten tragen sichtbare Extra-Punkte; diese bleiben Kartenbedingungen. Historische Parserkarten: 0; 6 fehlen.
- Quelle: offizielle Netto-Ausgabe 03.–05.12.2026, `storeid=4371`. Netto bleibt wegen fehlender Parserbindungen `incomplete`.


### Netto Thüngersheim – Seiten 67–68

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 67–68 (SHA-256: Seite 67 `21536c333e60dc8fcf4943501b869d23c6cb79aae591048a5fc2eeb55f2042e9`, Seite 68 `791f962db9b854635470d0801980923eed0cbeb5ab4cae283654dbe97d82d074`).

- Seite 67: eine Foodkarte Coca-Cola oder Fanta (2 l, 1,11 € mit PAYBACK; 1,99 € ohne PAYBACK, zzgl. Pfand). Zusätzlich eine separate PAYBACK-Korbaktion: 6fach Punkte ab 50 €, 5fach ab 40 € oder 4fach ab 30 €, gültig am 04.12.2026, einmalig ab 2 € Mindestumsatz, Papier- oder eCoupon, nicht kombinierbar. Die Pokémon Elite Trainer Box ist Nonfood.
- Seite 68: sieben Foodkarten: Schweine-Rücken (1 kg, 3,79 €), Blumenkohl (Stück, 1,00 €), Merci (210–250 g, 2,88 €), Baileys (0,5–0,7 l, 8,99 €), Melitta Bella Crema (1–1,1 kg, 9,99 € mit App), H-Vollmilch (12 × 1 l, 9,00 €) und Chiemseer Hell (20 × 0,5 l, 13,99 € zzgl. Pfand). Historische Parserkarten: je 0; Seite 67: 1 Foodkarte fehlt, Seite 68: 7 Foodkarten fehlen.
- Quelle: offizielle Netto-Ausgabe 04.–05.12.2026. PAYBACK-Aktion bleibt getrennt vom Produktpreis.


### Netto Thüngersheim – Seiten 74–78

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 74–78 (Seiten 74–78; Online-/Nonfood-Ausgabe).

- Seite 74: Digitalkamera und Online-Kamera-Rabatt; 0 Foodkarten.
- Seite 75: Kopfhörer und Notebook; 0 Foodkarten.
- Seite 76: Küchenmöbel; 0 Foodkarten.
- Seite 77: Betten/Möbel und Online-Probierbox-Hinweis; 0 Foodkarten.
- Seite 78: Geschenkverpackung, Wärmesohlen und Handwärmer; 0 Foodkarten.
- Historische Parserkarten: auf allen fünf Seiten 0. Ergebnis: 0 fehlende, 0 zusätzliche und 0 falsch zugeordnete Foodkarten. Die Seiten bleiben Nonfood und sind vom Lebensmittelfeed ausgeschlossen.


### Netto Thüngersheim – Seiten 79–83

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 79–83.

- Seite 79: drei Foodkarten: Dressing (250 ml, 0,79 €), Beilagensalat (1 kg, 2,29 €) und Salatschale (300 g, 2,29 €). Historische Parserkarten: 0; 3 fehlen.
- Seite 80: acht Foodkarten: Quarkiger Genuss (500 g, 1,49 €), Brotaufstrich (150 g, 1,19 €), Flammkuchenteig (280 g, 0,99 €), Hummus (200 g, 0,79 €), Delikatess-Fleischsalat (400 g, 1,49 €), Frische Tortelloni (400 g, 1,69 €), Gnocchi (600 g, 1,49 €) und Doppel-Sandwich (185 g, 1,79 €). Historische Parserkarten: 0; 8 fehlen.
- Seite 81: eine Foodkarte XOX Pommes (125 g, 1,79 €); historische Parserkarten 0; 1 fehlt.
- Seite 82: Care-Bears-Sammelfigur, Nonfood; 0 Foodkarten und 0 Parserkarten.
- Seite 83: Geschenktaschen/Tragetaschen, Nonfood; 0 Foodkarten und 0 Parserkarten.
- Korrektur der früheren Abgrenzung: Der Nonfood-Block beginnt hier erst auf Seite 82; Seiten 79–81 gehören weiterhin zur unabhängigen Lebensmittel-Soll-Liste.


### Lidl Zellingen – Seite 19 Golden-Fixture-Abgleich

Unabhängige Originalquelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seite 19 SHA-256 `2bccdffca28df5bdb78473a6f1bf1de9151e3f59b5ef3eb78be00cac3e8be43b`; Soll-Liste `lidl-page19-reference.csv`, SHA-256 `8a74e1624dc9952ffaacba8f22ae1e47806efa02b28355ad288c1ada4b2b27a`.

- Soll: 8 Food-/Getränkekarten (Bergader Bergbauern Käse 250 g/2,99 €, Babybel Mini Original 200 g/3,33 €, Bürger Gnocchi XXL 1 kg/3,49 €, Thomy Les Sauces Hollandaise 300 ml/0,99 €, Pfanner Eistee 2 l/1,29 €, Paulaner Spezi 12×0,33 l/7,99 € bzw. Lidl Plus 7,49 €, Red Bull 6×0,25 l/5,29 € und Bacardi Rum 1,5 l/18,99 €). 3 weitere sichtbare Karten (Softlan, Floralys, Sheba) sind Nonfood/Tierfutter und aus dem Lebensmittelfeed ausgeschlossen.
- Aktueller Lidl-Artefakt `/tmp/run125-lidl/parts/Lidl-Zellingen.json`: 7 von 8 Foodkarten erfasst; alle 7 Produktnamen, Packungen und Preise stimmen mit der Soll-Liste überein. Paulaner Pluspreis 7,49 € ist korrekt als `loyaltyPrice` gebunden. Bacardi Rum 1,5 l für 18,99 € fehlt.
- Laufmetriken: `targetPageCount=78`, `targetCardCount=0`, `completenessStatus=incomplete`, `planningReadyOfferCount=0`, `planningReviewOfferCount=29`; die Seite ist fachlich deutlich verbessert, aber die globale Kartenabdeckung bleibt unvollständig.


### EDEKA Zellingen – unabhängiger Soll-Listen-Blocker

Aktueller EDEKA-Artefaktstand (lokale Belege, nicht als unabhängige Soll-Liste): `/tmp/acceptance-edeka.json` meldet 248 erkannte Karten, 121 Foodkarten und `targetPageCount=0`; `/tmp/edeka-official-check.json` meldet ebenfalls 248 Karten, aber 100 Foodkarten, 117 unsichere Karten und `targetPageCount=0`. Die ältere Datei `/tmp/edeka-artifact/Edeka-Zellingen.json` behauptet dagegen 42/42 Seiten und `completenessStatus=complete`, stammt aber aus einem anderen/älteren Lauf und ist kein unabhängiger Originalabgleich.

Damit ist EDEKA technisch extrahiert, aber fachlich nicht abgenommen: Es fehlt eine unveränderte Originalausgabe mit vollständiger Seitenliste und unabhängiger Karten-Soll-Liste. Die widersprüchlichen Food-Zählungen und die fehlende Seitenabdeckung bleiben `needs-review`; keine Vollständigkeit und kein Feed-Publish.


### Lidl Zellingen – PDF-Seiten 20–21 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 20/21 SHA-256 `f2036b580edd4a8885b675a4985396e61fe5f36e7471ae9cb3a8c336420fa0a7` bzw. `2ebe980782bd94e1aba062c5af26b3b5adc03e05141bda1bf7934e3aec66d2d5`.

- Seite 20 enthält acht sichtbare Lebensmittel-/Getränkekarten: Milka MMMAX (135/138 g, 1,99 €), Tillman’s Toasty (280 g, 2,79 €), Aoste Stickado/Longhetti (60/65/70/90 g, 1,79 €), Butaris Butterschmalz (250 g, 2,99 €), Jameson Irish Whiskey (0,7 l, 14,99 €), Chivas Regal (0,7 l, 0,7 l, 19,99 €), Cimarosa Sauvignon Blanc (0,75 l, 3,39 €) und Ben Bracken Single Malt (0,7 l, 13,99 €). Die Gültigkeits-/Aktionshinweise sind derselben Seite zugeordnet; Varianten- und Mehrfachhinweise bleiben kartenbezogen.
- Seite 21 enthält keine Lebensmittel- oder Getränkekarte. Sichtbar sind Lidl-Plus-/Shell-, Handball- und Punkte-/Partnerhinweise; diese sind keine Produktkarten.
- Im geprüften Lidl-Artefakt sind auf Seite 20 nur Butaris (250 g, 2,99 €) vorhanden; sieben Karten fehlen. Seite 21 enthält 0 Parserkarten, passend zur unabhängigen Soll-Liste.
- Ergebnis: Seite 20 1/8 erkannt, 7 fehlend; Seite 21 0/0. Das Layout bleibt global unvollständig; keine Karte wird automatisch auf `ready` heraufgestuft.


### Lidl Zellingen – PDF-Seiten 22–23 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 22/23 SHA-256 `af97263481bc3a20c03a2cc5cfe0f0258dfb077a24f731f26316873406bfa0b5` bzw. `abeae7c378da09eb3fc6f673140791936b6ec32e838e7f33afbeec9416b7eff1`.

- Seite 22 enthält eine sichtbare Fin-Carré-Tafelschokolade-Karte (verschiedene Sorten, 100 g, 0,65 €; Normalpreis-/Ersparnisanker sichtbar). Der Parser bindet diese Karte mit 100 g und 0,65 €, bleibt wegen der unvollständigen Gesamtzuordnung `needs-review`.
- Seite 23 enthält fünf sichtbare Fin-Carré-Karten: Tafelschokolade Nuss (100 g, 0,99 €), Tafelschokolade Nusskracher (100 g, 0,99 € Lidl Plus), Tafelschokolade (100 g, 0,75 €), Edel Tafelschokolade (200 g, 1,69 € Lidl Plus; Normalpreis 1,99 €) und eine weitere Tafelschokolade (100 g, 0,75 €). App-/Normalpreise bleiben jeweils an die Karte gebunden.
- Im geprüften Lidl-Artefakt: Seite 22 1/1 Karte vorhanden; Seite 23 0/5 Karten. Ergebnis: 5 fehlende Karten auf Seite 23. Keine Karte wird automatisch auf `ready` heraufgestuft.


### Lidl Zellingen – PDF-Seiten 24–25 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 24/25 SHA-256 `62de5bf378c7fc5ee164ad64878eb1614fe180cfae0ed31ffdc38f07d6ecd5a3` bzw. `6aefa8287acb2da10fab2da0bfd98c26a42262237e2aafd2d1e4615dae348f7f`.

- Seite 24 enthält neun Käsekarten: Milbona Schmelzkäsescheiben (300 g, 1,49 €), Milbona Frischkäse Der Sahnige (300 g, Lidl Plus 1,39 €; Normalpreis 1,69 €), Milbona Käse-Snack (220 g, Lidl Plus 1,99 €; Normalpreis 2,69 €), Milbona Gouda Holland (450 g, 2,79 €), Milbona Gouda in Scheiben (600 g, 2,89 €), Milbona Käse (150 g, Lidl Plus 0,89 €; Normalpreis 0,99 €), Bioland Käse am Stück (ca. 209 g, 3,09 €) und Bioland Käse versch. Sorten (200 g, Lidl Plus 1,89 €; Normalpreis 2,29 €) sowie Milbona Weißkäse (1,5 kg, 5,99 €). Die App-/Normalpreise bleiben jeweils kartenbezogen.
- Seite 25 enthält sechs Lebensmittelkarten: Favorina Weihnachtsmann 200 g/1,79 €, Favorina Weihnachtsmann 130 g/1,59 €, Favorina Kleiner Weihnachtsmann 75 g/0,79 €, Smarties Riesenrolle 120 g/1,49 €, Ferrero Küsschen 89 g/4,29 € und Ferrero Raffaello Geschenkpackung 120 g/5,99 €. Eine musikalische Favorina-Plüschfigur mit Süßwaren bleibt als gemischte Nonfood-Karte ausgeschlossen.
- Im geprüften Lidl-Artefakt sind auf Seite 24 drei Karten vorhanden (Schmelzkäse 300 g/1,49 €, Käse 150 g/0,89 €, Bioland Käse 200 g/3,09 €); sechs Karten fehlen. Die Bioland-Packung ist gegenüber dem sichtbaren ca.-209-g-Hinweis nicht eindeutig und bleibt `needs-review`. Seite 25 liefert 0 Karten; sechs Foodkarten fehlen.


### Lidl Zellingen – PDF-Seiten 26–27 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 26/27 SHA-256 `4b3ddc0cdbd8d813b14cf9885bf7a4cf8483ba2169efca2779e96946f0a4ce40` bzw. `725628766c9ce82f7220309a07de3ee09a1b16a87856f3746fd71bc98d14113a`.

- Seite 26 enthält acht reine Süßwarenkarten: Favorina Gefüllte Feine Kugeln (1 kg, 6,99 €), Favorina Schoko-Geld (150 g, 1,99 €), Weihnachtsfiguren (125 g, 1,99 €), Weihnachtsfiguren (100 g, 1,69 €), Weihnachtsfiguren (59,5/62,5 g, 1,49 €), Lübecker Edelmarzipan-Weihnachtsmänner/Edelnougat-Schneemänner (100 g, 1,99 €), Mini-Lebkuchen-Männchen (200 g, 1,99 €) und Zuckerstangen (144 g, 0,99 €). Der Parser liefert für Seite 26 keine Karte; 8 Foodkarten fehlen.
- Seite 27 enthält XMAS Lollies (60 g, 1,99 €) als eindeutige Foodkarte. Die Favorina Musikdose mit Plätzchen (150 g, 7,99 €) ist ein gemischtes Geschenk-/Lebensmittelangebot und bleibt `needs-review`. Plüschfigur Wichtel, Stricksocke mit Süßwaren, Weihnachtsmix mit Plüschfigur und sprechende Plüschfigur mit Fruchtgummi bleiben wegen dominanter Nonfood-Komponente ebenfalls prüfpflichtige Mischkarten; Weihnachtsbaumkugel und Jute-Nikolaus-Sack sind Nonfood. Der Parser liefert auf Seite 27 keine Karte.
- Ergebnis: Seite 26 0/8 Foodkarten; Seite 27 0/1 eindeutige Foodkarte plus 5 Misch-/Prüfkarten und 2 Nonfoodkarten. Keine Mischkarte wird automatisch als `ready` veröffentlicht.


### Lidl Zellingen – PDF-Seiten 28–29 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 28/29 SHA-256 `f0d44a8829673035b5bef6b71438d21f9a731d31f305bff261bf8591f49befff` bzw. `6889fdbcbd869ea300d66be8c3ff490aa8b044e964812f931346c33eb444da99`.

- Seite 28 enthält fünf Foodkarten: Deluxe Salami Trio (120 g, 2,99 €), Deluxe Gourmet-Salami (80 g, 1,99 €), Deluxe Salami nach französischer Art (200 g, 3,49 €), Deluxe Paleta Serrana Reserva (ab 3,75 kg, Lidl Plus 42,99 €; Normalpreis 47,99 €) und Deluxe Ziegenfrischkäse im Speckmantel (150 g, 3,99 €).
- Der Parser liefert vier Zeilen. Salami Trio und französische Salami stimmen; die Ziegenfrischkäse-Karte ist mit 5,00 € statt 3,99 € falsch bepreist; eine weitere Zeile enthält nur den Datumsanker „Ab Mo. 30.11.“ mit 1,99 € und ist keine belastbare Produktkarte. Gourmet-Salami und Paleta Serrana fehlen.
- Seite 29 enthält acht Foodkarten: Deluxe Pizza (430/470 g, Lidl Plus 3,29 €; Normalpreis 3,99 €), frische gefüllte Eierteigware (250 g, 1,99 €), Pesto (190 g, 1,99 €), Stracciatella di Burrata (140 g, 1,99 €), Parmigiano Reggiano (100 g, 2,69 €), Tête de Moine AOP (400 g, 12,99 €), Vita d’Or Nussöl (250 ml, 3,49 €) und Carpaccio vom Rind (120 g, 3,99 €). Der Parser liefert 0; 8 Foodkarten fehlen.
- Ergebnis: Seite 28 2/5 korrekt, 1 falsche Preiszuordnung und 1 unbrauchbare Datumszeile; Seite 29 0/8. Keine fehlerhafte Karte wird auf `ready` heraufgestuft.


### Lidl Zellingen – PDF-Seiten 30–31 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 30/31 SHA-256 `b1a268e5b422255bc5c63f69ba2d33c87946b2213af9dbb76cafec9925a9aa0c` bzw. `515126c1bc1a8c6cf212c1ff678201d916ad6bcb918c71bdee55d8cafa65b851`.

- Seite 30 enthält sieben Fleisch-/Tiefkühlkarten: Chef Select Schweinefilet im Speckmantel (ca. 750 g, 9,00 €), Deluxe MSC ganzer Hummer (325 g, Lidl Plus 8,99 €; Normalpreis 9,99 €), Chef Select Gänsebrust (1 kg, 19,99 €), Chef Select Knusperente (550 g, 8,99 €), Chef Select Kartoffelgratin (400 g, 2,99 €), Deluxe Hirschkeule (ca. 800 g–1,8 kg, kg-Preis 19,99 €, variable Beispielsumme sichtbar) und Deluxe Australische Lammfilets (400 g, 12,99 €). Die variable Hirschkeule bleibt mengenbezogen `needs-review`.
- Seite 31 enthält neun Wein-/Spirituosenkarten: Casato Chianti Classico (0,75 l, 5,99 €), Monasterio de las Viñas (0,75 l, 4,99 €), Casato Morellino (0,75 l, 5,99 €), Armilar Portwein (0,75 l, 9,99 €), Château d’Arsac (0,75 l, 19,99 €), Deluxe Rheinhessen Wine Lovers (0,75 l, 5,99 €), Corte alle Mura Chianti (1,5 l, 7,99 €), Dornfelder/Weißburgunder/Sauvignon (0,75 l, 3,49 €) und Bordeaux-Weinkiste (3 × 0,75 l, 12,99 €). Der Parser liefert auf beiden Seiten 0 Karten; Seite 30 fehlen 7 Foodkarten, Seite 31 fehlen 9 Getränkekarten.
- Ergebnis: keine Parserkarte auf den geprüften Seiten; alle sichtbaren Karten bleiben als unabhängige Soll-Liste belegt, die Hirschkeule zusätzlich prüfpflichtig wegen variabler Menge.


### Lidl Zellingen – PDF-Seiten 32–33 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 32/33 SHA-256 `65ea5bee2cdc52c67464b5e4a65be7255f822cdea21e81dee1a4486453cf7ec0` bzw. `90e0826f92f9c617d2da791f61349386532509f2da75d9bd2682faa65f9e9863`.

- Seite 32 enthält acht Food-/Getränkekarten: Deluxe Französische Käseplatte (300 g, 5,99 €), Cheddar (200 g, 2,69 €), Steirische Käsespezialitäten (250/275 g, 3,49 €), weitere Deluxe-Käsespezialitäten (180/200 g, 3,99 €), Milbona Camembert Creme (150 g, 2,29 €), Dulano Entenbrust/Schweinefilet (80/100 g, 1,99 €), Deluxe Kochschinken (120 g, 1,99 €) und Deluxe Gourmet Salami (250 g, 4,99 €). Der Parser liefert 0; 8 Karten fehlen.
- Seite 33 enthält neun Food-/Getränkekarten: Milbona Dessert Spezialitäten (500 g, 2,99 €), Mousse au Chocolat (350 g, 3,49 €), Andalö Sanddornlikör (0,7 l, 9,99 €), Deluxe Schokoladenküchlein (2 × 90 g, 1,99 €), Deluxe Weicher Torrone (100 g, 1,99 €), Deluxe Krokant (140 g, 2,49 €), gefriergetrocknete Früchte (100 g, 2,79 €), J.D. Gross Schokolierte Früchte (200 g, 2,99 €) und Deluxe Mini Sahne Dessert (124 g, 4,99 €).
- Das Artefakt liefert vier Zeilen: Schokoladenküchlein und gefriergetrocknete Früchte stimmen; Milbona Dessert ist mit 350 g statt 500 g falsch gepackt; Mini Sahne Dessert ist mit 2,99 € statt 4,99 € falsch bepreist. Mousse au Chocolat, Andalö, Torrone und J.D. Gross fehlen.
- Ergebnis: Seite 32 0/8; Seite 33 2/9 korrekt, 2 Fehlzuordnungen und 4 fehlende Karten. Keine fehlerhafte Karte wird auf `ready` heraufgestuft.


### Lidl Zellingen – PDF-Seiten 34–35 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 34/35 SHA-256 `593b93a64c06a514fbfb7b0c82385d3b96d50a39e68f0ff05dc95d5212e780b5` bzw. `5e888e56970b720729d3bfa18fa4556bb2b342b0a45ebcaa63b8c50801bd8b9c`.

- Seite 34 enthält sechs Wein-/Champagnerkarten: Saint-Aygade Roséwein (0,75 l, 6,99 €), Mezquiriz Tempranillo Reserva (0,75 l, 5,99 €), Dieci Nove Montepulciano (0,75 l, 4,99 €), R de Ruinart Champagner (0,75 l, 55 €), Cuvée Prestige Crémant (0,75 l, 8,99 €) und Cloudy Bay Sauvignon Blanc (0,75 l, 26,90 €). Der Parser liefert 0; 6 Getränkekarten fehlen.
- Seite 35 enthält acht Spirituosen-/Weinkarten: Citadelle Gin (0,7 l, 19,99 €), Label 5 Whisky (1 l, 12,99 €), Old St. Croix XO Rum (0,7 l, 36,99 €), Glenfarclas Whisky (0,7 l, 59,99 €), Ben Bracken Peated Whisky (0,7 l, 29,99 €), Ben Bracken Speyside Whisky (0,7 l, 69,99 €), Botte del Conti Weinpaket (6 × 0,75 l, 32,94 €; 47,94 € normal, 5,49 €/Stück bei Kauf von 6) und Deluxe Premium Sahnelikör Schokolade (0,7 l, 7,99 €). Nur die Sahnelikörkarte ist im Artefakt vorhanden; die sieben übrigen Karten fehlen. Das Weinpaket bleibt wegen der Mindestmenge eine bedingte Sammelkarte.
- Ergebnis: Seite 34 0/6; Seite 35 1/8 korrekt, 7 fehlend. Keine Mehrfachkaufkarte wird ohne Bedingung als `ready` veröffentlicht.


### Lidl Zellingen – PDF-Seiten 36–37 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seite 36 SHA-256 `7a7257e3e87bdc9665588ce778622d6ac95a5b32b86c4c50bfd3c3269c0f665`, gerenderte Seite 37 SHA-256 `5b8ad86c83686b2220d69b95f2fba14149ead57089786b19a4face7ce6945389`.

- Seite 36 enthält drei Wein-/Champagnerkarten: Comte de Senneval Champagner (0,75 l, 21,99 €), Felix Solis Viña Albali (0,75 l, 4,99 €) und François Dubessy Pouilly-Fumé (0,75 l, 11,99 €). Der Parser liefert 0; 3 Getränkekarten fehlen.
- Seite 37 enthält vier Getränkekarten: Barista Pinotage (0,75 l, 7,99 €), Cave St. Pierre Fendant (0,75 l, 11,99 €), Tokaji Amethyst Szamorodni (0,5 l, 5,59 €) und Heineken 5-Liter-Bierfass (5 l, 12,99 €). Der Parser liefert 0; 4 Getränkekarten fehlen.
- Die Lidl-Plus-Versandkostenfrei-Couponhinweise sind keine Produktkarten und werden nicht in den Lebensmittelkartenbestand aufgenommen.


### Lidl Zellingen – PDF-Seiten 38–39 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seite 38 SHA-256 `649d5ca1123504306a813c1975c12e45776e3023f1d9eccabcf60886c2a834e6`, Seite 39 SHA-256 `ef1c837c2a19e64e79a4c8ad870f425c9810eac446a8e47217371764feae3587`.

- Seite 38 enthält neun Eiskarten: Bon Gelati Hörnchen (720 ml, 1,59 €), Waffel-Sandwich-Eis (720 ml, 1,59 €), Gelatelli Protein Ice Bar (350 ml, 2,49 €), Bon Gelati Stieleis Mini (600 ml, 2,49 €), Bon Gelati Stieleis (6 × 100 ml, Lidl Plus 2,22 €; Normalpreis 2,99 €), Gelatelli Premium Eisbecher (500 ml, 2,29 €), Gelatelli Dessertgenuss Eis (510 ml, Lidl Plus 1,49 €; Normalpreis 1,79 €), Bon Gelati Eiscreme (1 l, 1,59 €) und Bon Gelati Eis Bourbon Vanille (2,5 l, Lidl Plus 2,49 €; Normalpreis 3,29 €). Der Parser liefert zwei Zeilen: Waffel-Sandwich stimmt; Bourbon Vanille ist mit 1,59 € statt dem sichtbaren Lidl-Plus-Preis 2,49 € falsch zugeordnet. Sieben Karten fehlen.
- Seite 39 enthält ausschließlich eine Arbeitgeber-/Bewerbungsseite ohne Lebensmittel- oder Getränkekarten; der Parser liefert 0 Karten.
- Ergebnis: Seite 38 1/9 korrekt, 1 falsche Preiszuordnung, 7 fehlend; Seite 39 0/0. Keine App-Preisabweichung wird automatisch freigegeben.


### Lidl Zellingen – PDF-Seiten 40–41 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; Text-/Renderbeleg `lidl-p40-41.txt` SHA-256 `d508595a49be8aea9519bf9a632baa6487451b459cbe616b47f7114e25c322d3`.

- Seite 40 enthält vier Pflanzen-/Nonfoodkarten (Amaryllis im Wachfuß 4,99 € bzw. Lidl Plus 3,99 €, Mini-Weihnachtsstern 0,99 €, Schmetterlingsorchidee 6,99 €); Seite 41 enthält sieben Pflanzen-/Nonfoodkarten (Konifere in Weihnachtskeramik 3,99 €, Mini-Weihnachtsbäumchen 2,49 €, Picea-Bäumchen im Zinkeimer 9,99 €, Weihnachtssternbusch 4,99 €, Amaryllis im Glas 7,99 €, Konifere im Dekorindentopf 2,99 €, Mini-Phalaenopsis im Keramikhaus 5,99 €).
- Keine Lebensmittel- oder Getränkekarte sichtbar; das Parserartefakt liefert auf beiden Seiten 0 Foodkarten. Die Lidl-Plus-Pflanzenpreisbedingung bleibt außerhalb des Lebensmittelfeeds.


### Lidl Zellingen – PDF-Seiten 42–43 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 42/43 SHA-256 `ee4851791b518b2fde60e856afc8939ba6416b67bacd7fed987c35bb9106ff5c` bzw. `9defe29c4234a7f34e24e496f40b00c4531bdc1c8fb92a8ab40764d0ae6b5ce1`.

- Seite 42 enthält ausschließlich Lidl-Fotos-Gutscheine und Fotoprodukte (5 € Rabatt ab 20 € Mindestbestellwert); Seite 43 ausschließlich Kleidung und Textilien (Crivit/Lupilu). Beide Seiten enthalten keine Lebensmittel- oder Getränkekarten.
- Das Parserartefakt liefert auf beiden Seiten 0 Foodkarten. Die Gutschein-/Lidl-Plus-Bedingungen bleiben außerhalb des Lebensmittelfeeds.


### Lidl Zellingen – PDF-Seiten 44–45 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 44/45 SHA-256 `7e9a7104ad8620a2a8624c0b7fde48283bc87a247d5afeeb32b7dea412685e11` bzw. `e2572ed823c5be6182f096a808fc12755a6a3f1b1f9709412147b41f4a96ea74`.

- Seite 44 enthält ausschließlich Küchen-/Haushaltswaren (Gusseisentöpfe, Kochgeschirr und Organizer). Seite 45 enthält ausschließlich Küchen-/Haushaltswaren (Edelstahltöpfe, Herdabdeckplatte, Kochgeschirrsets und Pfannen).
- Keine Lebensmittel- oder Getränkekarten sichtbar; das Parserartefakt liefert auf beiden Seiten 0 Foodkarten. Lidl-Plus-Versandcoupon-Hinweise bleiben außerhalb des Lebensmittelfeeds.


### Lidl Zellingen – PDF-Seiten 46–47 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 46/47 SHA-256 `c153cc6cc3a903fb5c476849d7afb14b2f6624a9577a08d43ee99441b05b297b` bzw. `1394c098924cebba1c69a0d8c9ae1c536d8f317cf154e2e4926cf868fd1088f0`.

- Seite 46 enthält ausschließlich Küchen-/Haushaltswaren: Raclette-Grill, mobile Dunstabzugshaube, Frischhaltedosen-Set, Weinregal und antibakterielles Schneidebrett/-bretter. Seite 47 enthält ausschließlich Toaster, Wasserkessel, Brot-Backform, Universal-Herdbackblech, Küchentuch-Set und Nicer Dicer.
- Keine Lebensmittel- oder Getränkekarten sichtbar; das Parserartefakt liefert auf beiden Seiten 0 Foodkarten. Lidl-Plus-/Nonfood-Bedingungen bleiben außerhalb des Lebensmittelfeeds.


### Lidl Zellingen – PDF-Seiten 48–49 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 48/49 SHA-256 `558b4a52f9d2cb7d56afa51eb0fb1c25e6d0e17aa3eeb6339ba3ee25d05f8a92` bzw. `5e4bcd8637ab7e08cfd3fc9a7b5510a651572e4c8ce1867bd0672059013e4463`.

- Seite 48 enthält ausschließlich Küchen-/Haushaltswaren: Premium-Gusseisenbräter, Premium-Gusseisentopf, Gusseisengrillpfanne/-pfanne, Gusseisenservierpfanne und Gusseisen-Brotbackform/-Brottopf. Seite 49 enthält ausschließlich Tafelbesteck, Geschirrset, Mikrowelle, OptiGrill, Heißluftfritteuse und Küchenmaschine.
- Keine Lebensmittel- oder Getränkekarten sichtbar; das Parserartefakt liefert auf beiden Seiten 0 Foodkarten. Lidl-Plus-/Versandhinweise bleiben außerhalb des Lebensmittelfeeds.


### Lidl Zellingen – PDF-Seiten 50–51 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 50/51 SHA-256 `21c2d84136bb29a0bce6849d95b6ade5ff1431bc7d39f8fd3261f27652a5c94f` bzw. `c8160b61b14b3b8618392cb455fa72392ac9fa3d6f1a1cc35b96e08967b40c2c`.

- Seite 50 enthält ausschließlich Elektro-/Haushaltsgeräte (Hemdenbügler, Fleckenreiniger, Akku-Staubsauger und weitere Staubsauger). Seite 51 enthält ausschließlich Geräte und Nonfood (Raclette, Mini-Gefrierschrank, Espresso-/Kaffeevollautomaten, Sous-vide-Stick und Coca-Cola-Kühltonne).
- Keine Lebensmittel- oder Getränkekarten sichtbar; das Parserartefakt liefert auf beiden Seiten 0 Foodkarten. Die Kaffeemaschinen und die Kühltonne sind Geräte, keine Lebensmittelkarten.


### Lidl Zellingen – PDF-Seiten 52–53 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 52/53 SHA-256 `c53f9cfd9e25d7b983c932076f1ddbd394df0e1de4105ac5ac1a389a5b411639` bzw. `0f91d779cec6bef3c0b5052aa975dba292f70bd525023fa7850b86f92f2055e6`.

- Seite 52 enthält ausschließlich Beleuchtungs-/Nonfoodkarten (LED-Leuchtpanel, LED-Schienenleuchte/Deckenspot, LED-Tisch-/Klemmleuchte und LED-Solar-Strahler). Seite 53 enthält ausschließlich weitere Beleuchtungs-/Nonfoodkarten (LED-Wand-/Deckenleuchte, LED-Deckenleuchte, OSRAM LED-Lampen, LIVARNO LED-Filamentlampen und LED-Röhren-Stehleuchte).
- Keine Lebensmittel- oder Getränkekarten sichtbar; das Parserartefakt liefert auf beiden Seiten 0 Foodkarten. Lidl-Plus-/Nonfood-Bedingungen bleiben außerhalb des Lebensmittelfeeds.


### Lidl Zellingen – PDF-Seiten 54–55 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 54/55 SHA-256 `9eb434f3fbd1b9e065dc4ae161d669ae6894e60b85c8d8c0a6ce90e9735fc982` bzw. `d99e3d4d4cdfa38bd6abea6d7f0d38cffc76a0d8cdca0f5a99df1b9c1c2ef8df`; Textauszug SHA-256 `6d60db6463096cd69fee463cc0512f01456a1da0fb0ceccbaa174c9d0933de7b`.

- Seite 54 enthält ausschließlich sechs Lupilu-Bekleidungs-/Schuhkarten: Sweatanzug, Strickpullover, Thermo-Leggings, Thermo-Cargohose, Wide-Leg-Jeans und Winterstiefel.
- Seite 55 enthält ausschließlich fünf Kinderbekleidungs-/Schuhkarten: Lupilu Langarmkleid, Thermo-Jeggings, ESMARA KIDS Nicki-Anzug, ESMARA KIDS Thermoleggings und ESMARA KIDS/Lupilu Thermo-Socken.
- Erwarteter Lebensmittelstatus: alle 11 Karten `nonfood`; keine Lebensmittel- oder Getränkekarte sichtbar. Preise und Größen werden deshalb nicht als Food-Sollwerte geführt.
- Im geprüften Lidl-Artefakt `/tmp/run125-lidl/parts/Lidl-Zellingen.json` sind für `sourcePageNumber=54/55` 0 Karten vorhanden. Das stimmt mit der unabhängigen Abgrenzung überein; diese Seiten liefern keinen Food-Fehlbestand.


### Lidl Zellingen – PDF-Seiten 56–57 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 56/57 SHA-256 `b49fcdd6a18259b14626c11647c2ecc5ca988c95bc404a2f3354cb77514501c2` bzw. `9b19ee4bfecef8fef4826db9e69bad08d2b0c4b79b5d2193b58b25a15045d96d`; Textauszug SHA-256 `990159a185b34450345b99cf476c68e7cad69f9a66584774e568d3d561580772`.

- Seite 56 enthält ausschließlich sieben Deko-/Haushaltskarten: Wabenpapier-Weihnachtsbaum, Deko-Clips/-Haken, LED-Lichterkette, Deko-Schleife, Glas-Weihnachtskugeln, Kunststoff-Weihnachtskugeln und künstlicher Weihnachtsbaum.
- Seite 57 enthält ausschließlich vier Modekarten: STRENESSE BLUE Strickpullover, Strickschal/-mütze, Jeans und Nickianzug.
- Erwarteter Lebensmittelstatus: alle 11 Karten `nonfood`; keine Lebensmittel- oder Getränkekarte sichtbar. Lidl-Plus-/Aktionspreise bleiben außerhalb des Foodfeeds.
- Im geprüften Lidl-Artefakt `/tmp/run125-lidl/parts/Lidl-Zellingen.json` sind für `sourcePageNumber=56/57` 0 Karten vorhanden. Das stimmt mit der unabhängigen Abgrenzung überein; kein Food-Fehltreffer.


### Lidl Zellingen – PDF-Seiten 58–59 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 58/59 SHA-256 `d655600c51d3463550162f3a3b46a5c0bb9ae9b8518897b17ce310c5ac13abee` bzw. `126a8c3e66555cff6da4d7bfb33159bff27baaba48dd484ead8f1eb44338ab3c`; Textauszug SHA-256 `ae9e79a942fe682c181757aa1a4b61ae96cda42cbcd9f0cec27d1e11b97d51fa`.

- Seite 58 enthält ausschließlich sieben ESMARA-Bekleidungs-/Schuhkarten: Feinstrickpullover, Feinstrick-Rollkragenshirt, Grobstrick-Cardigan, Steppmantel, Feinstrickhose, Highcut-Sneaker und Boots.
- Seite 59 enthält ausschließlich sieben ESMARA-MEN-Bekleidungs-/Schuhkarten: Rollkragenpullover, Sweatjacke, Fleece-Freizeithemd, Cordhose, Sweathose, Schnürstiefel und Thermo-Sneakersocken.
- Erwarteter Lebensmittelstatus: alle 14 Karten `nonfood`; keine Lebensmittel- oder Getränkekarte sichtbar. Lidl-Plus-/Aktionspreise bleiben außerhalb des Foodfeeds.
- Im geprüften Lidl-Artefakt `/tmp/run125-lidl/parts/Lidl-Zellingen.json` sind für `sourcePageNumber=58/59` 0 Karten vorhanden. Das stimmt mit der unabhängigen Abgrenzung überein; kein Food-Fehltreffer.


### Lidl Zellingen – PDF-Seiten 60–61 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF 'lidl-2026-11-30.pdf', SHA-256 'f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5'; gerenderte Seiten 60/61 SHA-256 'b116e3fc89e0f94d9e1f51b39b08e9dfb7b2582021fc2565a31210224f4f40d1' bzw. '4f35ef4d285d6541dcdb7cc5b7941ecdea41e40b135d1afe2e177112a077cca8'; Textauszug SHA-256 '6d978ea753ac11942371468af82edc5ad44e74dbddd595d5eae59244efc05856'.

- Seite 60 enthält drei CRIVIT-Sportkarten: Winter-Funktionsstrümpfe, Funktionsunterhemd/-hose und Outdoor-Handwärmer. Seite 61 enthält vier CRIVIT-Ski-/Sportkarten: Ski-/Snowboardhelm, Ski-/Snowboardbrille, Ski-Handschuhe und Kinder-Winterhandschuhe.
- Erwarteter Lebensmittelstatus: alle sieben Karten nonfood; keine Lebensmittel- oder Getränkekarte sichtbar.
- Parserabgleich: Seiten 60/61 enthalten zusammen eine Parserzeile. Sie lautet „CRIVIT Ski-Handschuhe CRIVIT F“, Preis 14,99 €, ohne Packung, classification=food (high; Treffer „wasser“), planningStatus=needs-review. Das ist eine bestätigte Fehlklassifikation: Die Originalkarte ist ein Sportartikel und muss nonfood bleiben; needs-review verhindert aktuell eine Veröffentlichung, aber die Klassifikationsabweichung bleibt ein Parserfehler.
- Fehlerregister: Lidl | Seite 61 / CRIVIT Ski-Handschuhe | Feld classification | belegter Wert nonfood (Sportartikel) | Parserwert food (high; Match „wasser“), planningStatus needs-review | Beleg: offizielles PDF Seite 61, gerenderte SHA '4f35ef4d285d6541dcdb7cc5b7941ecdea41e40b135d1afe2e177112a077cca8' | vermutete Ursache: generischer Lebensmittelbegriff „wasser“ matcht den Kontext „wasserdicht“.


### Lidl Zellingen – PDF-Seiten 62–63 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 62/63 SHA-256 `021c8e3d32b074049e4c5b0f2c7380ffd9d51296164d71f4e705ac5d2a23a6a5` bzw. `8e4c9bc79830eb37f6126a843486611c1a0748d43f729169f5abc46e4f88c59c`; Textauszug SHA-256 `408921a0bf6fd373105c0d05aa9e0f007fb77cedafb99bcef8239ac297602325`.

- Seite 62 enthält ausschließlich acht SANITAS-Heiz-/Wärmeartikel: Bauch-Rücken-/Schulter-Heizkissen, Wärmeunterbett, Rücken-Nacken-Heizkissen, Fußwärmer, Heizkissen (SHK 22), Bauch-Rücken-Heizkissen (SHK 24), Schulter-Heizkissen und Wärmezudecke.
- Seite 63 enthält ausschließlich sechs Sport-/Gesundheitskarten: CRIVIT Mini-Massage-Gun, Kinesiologie-Tapes, ESMARA/ESMARA MEN Nicki-Pyjama, ESMARA Hausschuhe, SENSIPLAST Shiatsu-Nacken-Massagegerät und CIEN Diagnosewaage.
- Erwarteter Lebensmittelstatus: alle 14 Karten nonfood; keine Lebensmittel- oder Getränkekarte sichtbar.
- Im geprüften Lidl-Artefakt `/tmp/run125-lidl/parts/Lidl-Zellingen.json` sind für `sourcePageNumber=62/63` 0 Karten vorhanden. Das stimmt mit der unabhängigen Abgrenzung überein; kein Food-Fehltreffer.


### Lidl Zellingen – PDF-Seiten 64–65 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 64/65 SHA-256 `c7f10289815e241d14cf72f6610285260ce1e7fb8fddb83b4927a078f68f82f2` bzw. `4a2f510a573a08a3e38eb6e4b0548b9ffaa89a035185b99ffe9bfcb877bdf5e3`; Textauszug SHA-256 `a934441ff89587f98eaba62c78f8a7050bad0c9826ca4d538adfa5eb95411f2c`.

- Seite 64 enthält vier SENSIPLAST-Gesundheitskarten: Oberarm-Blutdruckmessgerät, Wärmflasche (ca. 2 l), Shiatsu-Massagekissen und Infrarot-Thermometer. Erwarteter Status: alle nonfood.
- Seite 65 enthält ausschließlich zwei bedingte Nichtlebensmittel-/Serviceaktionen: Apple-Geschenkkarten mit Lidl-Plus-Cashback und Lidl-Connect-Starterpaket mit Startguthaben. Diese sind keine Foodkarten.
- Parserabgleich: Seite 64 liefert eine Zeile „SENSIPLAST Wärmflasche Mit weichem, wasch Infrarot-“ (2,99 €, 2 l), classification=food (high; Match „reis“), planningStatus=needs-review. Das ist eine bestätigte Fehlklassifikation: Die Originalkarte ist ein Nonfood-Gesundheitsartikel.
- Fehlerregister: Lidl | Seite 64 / SENSIPLAST Wärmflasche | Feld classification | belegter Wert nonfood (Gesundheitsartikel) | Parserwert food (high; Match „reis“), planningStatus needs-review | Beleg: offizielles PDF Seite 64, gerenderte SHA 'c7f10289815e241d14cf72f6610285260ce1e7fb8fddb83b4927a078f68f82f2' | vermutete gemeinsame Ursache: generischer Treffer „reis“ aus OCR-/Textkontext wird nicht auf Produktkontext begrenzt.


### Lidl Zellingen – PDF-Seiten 66–67 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 66/67 SHA-256 `cad7853f6070df604464f01dc335e23ea35e479d697c68ed2efff94bfe8c25e9` bzw. `b7e5725942791e3db172264e45704f03c2faa90646c99e9402a47f910318f973`; Textauszug SHA-256 `721b16cfa5b1914b50682c638c4e33e2447ca6db56f67f1580f57c51248bcd2b`.

- Seite 66 enthält ausschließlich Online-/Haushaltskarten: zwei Matratzen, LIVARNO Plüsch-Spannbettlaken und LIVARNO Plüsch-Bettwäsche. Seite 67 enthält ausschließlich Möbel-/Sonnenschutzkarten: Thermo-Rollo, Duo-Rollo, Plissee, Drehtürenschrank und Funktionsbett.
- Erwarteter Lebensmittelstatus: alle neun sichtbaren Karten nonfood; keine Lebensmittel- oder Getränkekarte sichtbar.
- Im geprüften Lidl-Artefakt `/tmp/run125-lidl/parts/Lidl-Zellingen.json` sind für `sourcePageNumber=66/67` 0 Karten vorhanden. Das stimmt mit der unabhängigen Abgrenzung überein; kein Food-Fehltreffer.


### Lidl Zellingen – PDF-Seiten 68–69 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 68/69 SHA-256 `cf3abfbdcf723c730ed517d86308f056bebf0a0061a55eb6bd4d2f44889d8ff1` bzw. `5a0972393be6265323ace3dff21d04f2dae46bbb6f05aeb2c92fed1cb2113884`; Textauszug SHA-256 `b97a9a47d4be04e56bb56e7bacc62abdd7c4ab12a9737d3ca42a7f5d664e68ea`.

- Seite 68 enthält ausschließlich Werkstatt-/Baumarktartikel: PARKSIDE Multifunktionstisch-Set, Abbruchhammer, Smart-Akku, Elektrohobel und Akku-Drehschlagschrauber.
- Seite 69 enthält ausschließlich sechs BAUFIX-Lack-/Farbkarten: Weisslack, PUR Fenster-/Türenlack, Wetterschutz-Holzgel, Ultra-Deckfarbe, Fassadenfarbe Plus und Maler-Raumweiß.
- Erwarteter Lebensmittelstatus: alle elf Karten nonfood; keine Lebensmittel- oder Getränkekarte sichtbar.
- Im geprüften Lidl-Artefakt `/tmp/run125-lidl/parts/Lidl-Zellingen.json` sind für `sourcePageNumber=68/69` 0 Karten vorhanden. Das stimmt mit der unabhängigen Abgrenzung überein; kein Food-Fehltreffer.


### Lidl Zellingen – PDF-Seiten 70–71 (unabhängiger Layout-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 70/71 SHA-256 `3f49284cfcff00ece54b439ad6b878ca7c1cfbc07bbf239ec2e6ee76995f8a8e` bzw. `288d740e5f289d31dd8abd35b590a546efc04ce302c108e0e6493fc14cfd7b3c`; Textauszug SHA-256 `a1a167577ee399f51347ef2610f71a10757211e0ba20e465006d45ea793f70b7`.

- Seiten 70–71 enthalten ausschließlich Lidl-Reisen-/Freizeitangebote und einen Lidl-Fotos-Rabatt, keine Lebensmittel- oder Getränkekarten. Die sichtbaren Reise-/Ticketkarten und der Fotogutschein sind Nonfood-/Serviceangebote.
- Erwarteter Lebensmittelstatus: alle sichtbaren Karten nonfood bzw. service; keine Foodkarte.
- Im geprüften Lidl-Artefakt `/tmp/run125-lidl/parts/Lidl-Zellingen.json` sind für `sourcePageNumber=70/71` 0 Karten vorhanden. Das stimmt mit der unabhängigen Abgrenzung überein; kein Food-Fehltreffer.


### Lidl Zellingen – PDF-Seiten 72–73 (unabhängiger Lebensmittel-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 72/73 SHA-256 `bdf66856928c172d0d777479ca0969d3c9a810ca5ba5dde837680712d399c107` bzw. `ec43bb88a0d75b950029c818c4bb18efb704fb33ff16d328e2b1cf5a3f2a5123`; Textauszug SHA-256 `12e8d5c078e0209e91dc0ac10ed66bc5f94039687f305102d8471bf05f70954f`.

- **Seite 72 (4 Foodkarten, Gültig ab 03.12.–05.12.2026):** Mandarinen/Clementinen, 1 kg, 1,11 €; Deutsche Speisekartoffeln, 2,5 kg, 2,29 €; Cherrystrauchtomaten, 500 g, 2,99 € bzw. Lidl Plus 2,79 € (Normalpreisanker 3,99 €); Himbeeren, 125 g, 1,79 €.
- **Seite 73 (7 Foodkarten, Gültig ab 03.12.–05.12.2026):** gewürztes Hähnchen-Hackfleisch, 800 g, 4,99 €; MSC-Thunfisch-Filetportionen, 200 g, 4,49 €; Frisches T-Bone-Steak, ca. 445 g, 9,79 € (21,99 €/kg); Cevapcici, 800 g, 6,99 €; Cordon-Bleu-Schnitte, 1 kg, 6,99 €; frisches Schweinegeschnetzeltes, 800 g, 4,99 €; frische Hähnchen-Oberkeulen-Minutensteaks, 360 g, 3,33 €.
- Im geprüften Lidl-Artefakt sind für `sourcePageNumber=72/73` 0 Karten vorhanden: 11 sichtbare Foodkarten fehlen. Wegen `validFrom=2026-12-03` dürfen sie für den Planungstag 2026-11-30 nicht als `ready` in die Planung gelangen; für spätere Tage innerhalb der Prospektwoche bleiben sie prüfpflichtige Sollkarten.
- Keine Karte wird aus benachbarten Preisen hergeleitet; App-/Normalpreis der Tomaten bleibt kartenbezogen.


### Lidl Zellingen – PDF-Seiten 74–75 (unabhängiger Mischkarten-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 74/75 SHA-256 `q-74.jpg: nicht separat gehasht (Datei vorhanden)` bzw. `q-75.jpg: nicht separat gehasht (Datei vorhanden)`; Textauszug SHA-256 `7e41be060d12f9e63ca463a87a44d3c4ba8eb2d7805c48ddecf2f11913133170`.

- **Seite 74 (Gültig ab 03.12.–05.12.2026):** 1 Foodkarte FROSTA Fertiggericht XXL, 800 g, 3,99 €; 3 Nonfoodkarten VARTA Longlife Batterien, WC Frisch Selbst Aktiv und JAWHARA Eau de Parfum. Der Parser liefert 0 Karten: die FROSTA-Foodkarte fehlt, die drei Nonfoodkarten sind korrekt nicht im Foodfeed.
- **Seite 75 (Gültig ab 03.12.–05.12.2026):** 9 Foodkarten: HÄAGEN-DAZS Eis (4x 95/460 ml, 3,99 €), DANONE Actimel Drink XXXL (14x100 g, 3,49 €), MR. TOM Riegel (160 g, 1,29 €), FUNNY-FRISCH Spezialitäten (90/120 g, 1,19 €), JACOBS Tassimo (132,8–268 g Varianten, 4,29 €), MAILLE Dijon-Senf (200 ml, 1,79 €), RAUCH Happy Day (1 l, 1,99 €), Coca-Cola/Fanta/Sprite/Mezzo Mix (2 l, 1,49 € zzgl. Pfand) und THREE SIXTY Vodka (0,7 l, 9,99 €); 3 Nonfoodkarten: BRUNO BANANI Eau de Toilette, DOVE/AXE Geschenkset und FINISH Spülmaschinen-Tabs.
- Der Parser liefert drei Zeilen auf Seite 75: HÄAGEN-DAZS und DANONE stimmen; die dritte Zeile enthält als Produkt nur „Je 90/120 g“ bei 1,19 € und ist der FUNNY-FRISCH-Karte falsch zugeordnet. Damit fehlen Seite 75 sechs weitere Foodkarten; App-/Normalpreise und Varianten bleiben kartenbezogen.
- Fehlerregister: **Lidl | Seite 75 / FUNNY-FRISCH Spezialitäten | Feld product | belegter Wert FUNNY-FRISCH Spezialitäten | Parserwert „Je 90/120 g“ | Beleg: offizielles PDF Seite 75, Text SHA oben | vermutete Ursache: Produktname wird bei verschachteltem Textblock von Packungszeile/Preisanker verdrängt.**
- Für target_date 2026-11-30 bleiben alle Karten mit validFrom 2026-12-03 außerhalb der Planung; sie sind dennoch als unabhängige Sollkarten erfasst.


### Lidl Zellingen – PDF-Seiten 76–77 (unabhängiger Mischkarten-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seiten 76/77 SHA-256 `6b8a8c1f4467c2add553340a71aa4cb67756a44daa80e01637371d1607300126` bzw. `aa2e3383bb93088b37e93303aa3b9209b86016168c250f86c1536f38520cd5cc`; Textauszug SHA-256 `918bd1996d82b2dbe60f437887af3b6201d4f2ad6ca2623a8393d0b07cf86ab2`.

- **Seite 76 (Gültig ab 03.12.–05.12.2026):** 8 Foodkarten: IGLO Filegro (240/250 g, 2,99 €), PATROS Weißkäse XXL (200/240 g, 2,22 €), BRESSO Frischkäse (150 g, 1,29 €), WIESBAUER Fleischwurst-/Brühwurstaufschnitt (80/100 g, 1,49 €), KINDER Schoko-Bons XXL (500 g, 6,99 €), KINDER Riegel +1 gratis (231 g, 3,29 €), MÖVENPICK Der Himmlische Kaffee (500 g, 6,49 €) und GEROLSTEINER Mineralwasser (1,5 l, 0,89 € zzgl. Pfand); 2 Nonfoodkarten: TOPPITS Frischhaltefolie und FAIRY Spülmittel.
- **Seite 77:** Spenden-/Hinweisseite ohne Angebotskarten; erwarteter Foodkartenwert 0.
- Im geprüften Lidl-Artefakt sind für `sourcePageNumber=76/77` 0 Karten vorhanden: 8 sichtbare Foodkarten fehlen; die beiden Nonfoodkarten und die spendenbezogene Seite sind korrekt nicht als Foodangebote erfasst.
- Für target_date 2026-11-30 bleiben die Karten wegen validFrom 2026-12-03 außerhalb der Planung; für spätere Tage sind sie unabhängige Sollkarten.


### Lidl Zellingen – PDF-Seite 78 (unabhängiger Mischkarten-Abgleich)

Quelle: offizielles Lidl-PDF `lidl-2026-11-30.pdf`, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`; gerenderte Seite 78 SHA-256 `c04b7eefd6d91b513eb3edc0cf55dbe1c117eec8ec7244dd90f41ad165fc90c6`; Textauszug SHA-256 `ce895949aaffe532c553dbccd5883b621465cc1ce15bbace1e727705eaf2279b`.

- **Foodkarten (gültig 04.12.–05.12.2026):** FOL EPI Käsescheiben, 210/235 g, 2,49 €; 3 GLOCKEN Genuss Pur, 1 kg, 1,88 €; TUC Cracker, 100 g, 0,79 €.
- **Nonfoodkarten:** W5 Bad-Reiniger, LIVARNO Weihnachtsbaumdecke, LIVARNO Weihnachtsbaumständer und Nordmanntanne.
- Im geprüften Lidl-Artefakt sind für `sourcePageNumber=78` 0 Karten vorhanden: 3 sichtbare Foodkarten fehlen; Nonfoodkarten werden nicht als Foodangebote ausgegeben. Für target_date 2026-11-30 liegen die Foodkarten außerhalb ihrer Gültigkeit.


### Parserfix nach Lidl-Seiten 60/64 (Code-Head c55d897)

Die bestätigten Fehlklassifikationen „CRIVIT Ski-Handschuhe“ (Match aus „wasserdicht“) und „SENSIPLAST Wärmflasche“ (Match aus „Tiefpreis“) wurden gezielt adressiert: Die gemeinsame Tokenprüfung ignoriert die Nonfood-Eigenschaftskomposita `wasserdicht/wasserabweisend/…` sowie Preislabels wie `Tiefpreis`, ohne den exakten Lebensmittelbegriff „Wasser“ zu sperren. Regressionstest: `Klassifikation ignoriert Preis- und Nonfood-Eigenschaftswörter` mit Mineralwasser-Gegenprobe. Code-Commit: [c55d897](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/c55d897f6c68fb5169f9a9fc7f4fe47cd0dde264).

Die Tests und ein neuer all-check sind noch nicht ausgeführt: der lokale Checkout ist nicht der Integrationsbranch und der GitHub-Abruf war aus der Umgebung nicht erreichbar. Dieser Punkt bleibt offen; kein All-check und keine Veröffentlichung.


### Verifikation des Klassifikationsfixes (c55d897)

- Isolierter lokaler Checkout mit dem Fix und Regressionstest: npm test erfolgreich, 7 Testdateien / 7 bestanden (ALDI, EDEKA, GitHub-App-Dispatcher, Kaufland, Lidl, Parser, Prospect-PDF).
- Der Testcheckout basierte auf dem vorhandenen Integrationssnapshot 37a883e und enthielt den identischen Patch; deshalb ersetzt dieser Lauf keinen CI-Nachweis des exakten PR-Heads.
- Für c55d897 liegt noch kein neuer GitHub-Actions-Lauf vor. Kein All-check und keine Veröffentlichung.


### Commitkettenprüfung 2026-11-30

- PR-/Branch-Head: `08ae76b387d6c9c6becb7d742a6ca39400ff196c`; PR #23 bleibt Draft und nicht mergebar.
- `c55d897f6c68fb5169f9a9fc7f4fe47cd0dde264` ist nach GitHub-Compare der direkte Vorfahr; der Head liegt zwei Commits voraus und ändert nur WORK_IMPORT_STATUS.md sowie diese Abnahmedatei. Der Parserfix und sein Regressionstest sind damit im Remote-PR enthalten, nicht nur lokal oder auf einem anderen Branch.
- Der dokumentierte 7/7-Testlauf lief in einem isolierten Snapshot `37a883e` mit identischem Patch, nicht auf dem Remote-Head `08ae76b`. Es gibt weiterhin keinen GitHub-CI-Lauf für `c55d897` oder `08ae76b`; deshalb kein CI-Nachweis behauptet.


### CI-Nachweis des Klassifikationsfixes c55d897 – 2026-11-30

Der bisherige offene CI-Hinweis ist korrigiert: GitHub-Tests-Lauf [#46365164234](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46365164234) lief erfolgreich auf dem exakten Parserfix-Commit `c55d897f6c68fb5169f9a9fc7f4fe47cd0dde264` (Branch `codex/offer-feed-unified`). Der Lauf verifiziert die Tests des Fixes; er ist kein all-check und ersetzt weder die unabhängige Seiten-/Kartenabnahme noch die Fünf-Markt-Freigabe. PR #23 bleibt Draft; kein Merge und keine Veröffentlichung.


### Auflösung ALDI Seite 24 Quellenkonflikt – 2026-11-30

Die manifestierte offizielle ALDI-PDF ist durch URL und SHA-256 `cc032ef5e2a9db6bab2a294ce2df0c262f4657024495bfdad32c2db6bffecdef` eindeutig bestimmt (34 Seiten). Ein erneuter Download bestätigt diesen Hash. Seite 24 beginnt im Original mit „ab Fr. 4.12.“ und zeigt zehn Angebotsblöcke: Käfer Schweinebraten, Le Gusto Wintergewürz, Le Gusto Gewürzmühle, Penfolds Koonunga Hill, Käfer Entenkeulen, Lyttos Olivenöl, Côtes du Roussillon, Meine Metzgerei Spießbraten, ein Spirituosen-Sammelfeld und Geldermann Les Premiers Rosé. Render-Hash: `c01e66e7991651b074a457829e7aab112d706b0467b59cb5b225b85e5b0b86bc`; Text-Hash: `5afbdb498c9fa781361478b85a009d0ea32283013c7a834b3fa61cbb647ef99c`.

Der frühere Seiten-24-Befund „ab Fr. 27.11.“ mit neun anderen Produkten ist keiner manifestierten Quelle/Run-ID zugeordnet und wird daher als fremder historischer Befund markiert. Die Tabellenangabe „10 Karten, 4 im Artefakt“ ist für diese Quelle nicht mit dem späteren „0 Karten“-Beleg vereinbar; ohne eindeutige Artefaktbindung bleibt die Artefaktzahl ungeklärt. Für den Planungstag 2026-11-30 sind die Karten wegen „ab Fr. 4.12.“ ohnehin nicht planungsbereit. Nächster Prüfschritt ist ausschließlich die Bindung des passenden Rohartefakts an die zehn Originalblöcke; bis dahin ALDI `needs-review`, Markt und Gesamtfeed bleiben unvollständig.


### ALDI Seite 24 – belegter Kartenabgleich mit Rohartefakt – 2026-11-30

Die manifestierte offizielle PDF (SHA-256 `cc032ef5e2a9db6bab2a294ce2df0c262f4657024495bfdad32c2db6bffecdef`) zeigt auf Seite 24 zehn Angebotsblöcke mit dem Gültigkeitsanker „ab Fr. 4.12.“. Das passende Marktartefakt [15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065) aus Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863) hat Artefakt-SHA-256 `3535498272b9ae727ef52eb5ce1bb29473e0b8e1aa8e0e150b09eefb1365c6a5` und liefert für `sourcePageNumber=24` vier Karten: Gewürzmühle, Entenkeulen, Olivenöl und Schweinebraten. Alle vier sind Originalkarten; bei den Entenkeulen fehlt im Artefakt die vollständige 650-g-Mengenangabe, deshalb `needs-review`.

Sechs Originalkarten fehlen: Wintergewürz, Penfolds Koonunga Hill, Côtes du Roussillon, Spießbraten, Spirituosen-Sammelfeld und Geldermann. Damit ist die zuvor widersprüchliche Zählung korrigiert: 10 Sollkarten, 4 Artefaktkarten, 4 Übereinstimmungen, 6 Fehlkarten, 1 unvollständige Packungszuordnung. Die fremde „ab Fr. 27.11.“-Liste wird nicht verwendet. ALDI bleibt für 30.11. wegen Gültigkeitsgrenze und fehlender Karten unvollständig.


### Lidl Seite 19 – belegter Golden-Fixture-Abgleich mit Marktartefakt – 2026-11-30

Das offizielle Lidl-PDF (SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`) enthält auf Seite 19 acht Food-/Getränkekarten; Softlan, Floralys und Sheba sind Nonfood/Tierbedarf. Das Marktartefakt [15320241083](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320241083) aus Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), SHA-256 `595f9550d58bc1f3f16fb49b05c2d4383633b5144d8a6542195cf0aed3653672`, liefert auf `sourcePageNumber=19` sieben Karten. Alle sieben stimmen bei Produkt, Packung und Preis; Paulaner Spezi führt korrekt 7,99 € normal und 7,49 € Lidl Plus. Bacardi Rum 1,5 l/18,99 € fehlt.

Ergebnis: Soll 8, Artefakt 7, Übereinstimmungen 7, Fehlkarten 1, falsche Zuordnungen 0. Die Karten bleiben wegen globaler Unvollständigkeit `needs-review`. Zusätzlich ist die Artefakt-Summe `summary.foodOfferCount=52` gegenüber dem Marktwert 55 widersprüchlich; dies ist als separater Metrikblocker offen.


### Lidl-Metriksemantik – 2026-11-30

Das Lidl-Artefakt aus Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863) enthält 52 Top-Level-`offers`, während das Marktobjekt 55 Food-Kandidaten meldet. Der Erzeugercode setzt die Feed-Summary aus der deduplizierten/publizierten `offers`-Liste, das Marktobjekt aus allen Food-Klassifikationen vor der Review-Auswahl. Die Differenz 3 ist daher eine Feldsemantik- bzw. Benennungsfrage, kein zusätzlicher Seite-19-Befund. Für die Abnahme werden beide Zahlen getrennt geführt; keine der beiden Zahlen beweist vollständige Kartenabdeckung. Ein gezielter Schema-/Verifikationstest bleibt offen.


### Netto Seiten 79–83 – offizieller PDF-/Artefaktabgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec8d0e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) bestätigt 12 Foodkarten auf Seiten 79–81: drei auf Seite 79, acht auf Seite 80 und XOX Pommes auf Seite 81. Seiten 82–83 sind reine Nonfood-Seiten (Care-Bears-Sammelfigur und Geschenktaschen). Das Textpaket der fünf Seiten hat SHA-256 `27f29873e3cf33f487aa6791fca49c080289008357f0541047213f0a5e72ca0a`.

Das zugehörige Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) aus Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), SHA-256 `6964aecc504a6644031a1b4cb109714bd54c52035c4456ff3571310adedecc07`, enthält für kein Angebot ein `sourcePageNumber`. Daher sind für dieses Seitenpaket 0 Karten belastbar zugeordnet; 12 Foodkarten bleiben offen. Die Nonfood-Abgrenzung auf Seiten 82–83 stimmt mit 0 Foodkarten überein. Netto bleibt unvollständig.


### EDEKA Offizielle Kartenabdeckung – 2026-11-30

Die unveränderte offizielle HTML-Angebotsseite [EDEKA Trabold](https://www.edeka.de/maerkte/023738/angebote/) wurde mit SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed` (2.064.559 Bytes) gesichert. Sie bestätigt den Marktstandort Würzburger Straße 100, 97225 Zellingen und enthält 248 eindeutige Angebotskartenanker. Das Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715) aus Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), SHA-256 `ded70901d682ad3c477ad02f90e22abf8f59f012a7a771750bdd325e93b7acaf`, meldet 248 geladene/erkannte Karten aus derselben offiziellen Quelle. Damit ist der Karten-Denomination 248/248 technisch belegt.

Die HTML-Quelle besitzt keinen Prospektseiten-Denomination. Die 123 als Food klassifizierten Angebote, 94 unsicheren Fälle und Preis-/Bedingungszuordnungen sind daher weiterhin Parser-/Reviewwerte und keine unabhängige Lebensmittel-Soll-Liste. EDEKA bleibt für die vollständige Fünf-Markt-Abnahme unvollständig.


### Kaufland DE5103 Seiten 2–3 – Artefaktbindung – 2026-11-30

Das Marktartefakt [15319348345](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319348345) aus Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), SHA-256 `dcbccc3fcd98d9c3da04a73841c319a71ea5e6fc7614ebc72d54e69dfc5996da`, weist `visibleLocation=Nürnberger Straße 12, 97076 Würzburg` und `locationStatus=matched` gegenüber dem erwarteten DE5103-Standort Nürnberger Straße 12, 97076 Würzburg-Grombühl aus. Die offizielle Quelle ist der Viewer `DE5103/ar/5103`; DE4873-Detailkennungen werden nicht als Filialnachweis verwendet.

Für die unabhängig belegten Seiten 2–3 (17 Foodkarten) liefert das Artefakt 0 Karten auf Seite 2 und genau eine Karte auf Seite 3: OATLY Haferdrink Barista, 1 l, XTRA 1,66 €. Damit 1 Übereinstimmung, 16 fehlende und 0 zusätzliche Karten. Kaufland bleibt wegen der übrigen offenen Seiten-/Kartenabdeckung unvollständig.


### Regressionstest Lidl-Metriksemantik – 2026-11-30

Commit [`6c3cea4`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/6c3cea4e38e6079ab60bf1c8403a84908c797e5c) ergänzt einen gezielten Test: `summary.foodOfferCount` repräsentiert veröffentlichte Top-Level-Angebote, während `markets[0].foodOfferCount` den Food-Kandidatenbestand des Marktlaufs repräsentiert. Der gezielte Test und `npm test` liefen im isolierten Checkout erfolgreich (7/7 Testdateien). Diese Prüfung ändert keine Feedwerte oder Sicherheitsregeln.


### Kompakte Fünf-Markt-Abnahmematrix – 2026-11-30

| Markt | unabhängiger Paketabgleich | Ergebnis | Status |
|---|---|---|---|
| ALDI SÜD | Seite 24, offizielle PDF gegen Artefakt | 10 Soll, 4 Artefakt, 6 fehlend; 1 Packungsfeld unvollständig | offen |
| Lidl | Seite 19, offizielles PDF gegen Artefakt | 8 Soll, 7 Artefakt, 1 fehlend (Bacardi) | offen |
| EDEKA | offizielle HTML-Kartenquelle gegen Artefakt | 248/248 Kartenanker, aber kein Seiten-/Food-Denom­inator | offen |
| Netto | offizielle PDF Seiten 79–83 gegen Artefakt | 12 Foodkarten, 0 Seitenbindungen; Seiten 82–83 Nonfood | offen |
| Kaufland DE5103 | offizielle Seiten 2–3 gegen Artefakt | 17 Soll, 1 passend, 16 fehlend; Standort matched | offen |

Die Paketmatrix ersetzt keine vollständige Soll-Liste je Markt. PR #23 bleibt Draft; es wurde kein all-check gestartet und kein Feed veröffentlicht.


### ALDI SÜD – Seiten 5–10 unabhängiger Paketabgleich – 2026-11-30

Quelle: offizielle ALDI-SÜD-PDF, Marktartefakt [15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065) aus Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), Artefakt-SHA-256 `3535498272b9ae727ef52eb5ce1bb29473e0b8e1aa8e0e150b09eefb1365c6a5`.

| Seite | sichtbare Food-/Getränkekarten (Soll) | kartenbezogene Artefakt-Treffer | fehlend |
|---:|---:|---:|---:|
| 5 | 6 | 4 | 2 |
| 6 | 8 | 6 | 2 |
| 7 | 8 | 5 | 3 |
| 8 | 6 | 6 | 0 |
| 9 | 7 | 6 | 1 |
| 10 | 9 | 5 | 4 |
| **Paket** | **44** | **32** | **12** |

Vier Wein-/Getränkekarten auf Seite 8 bleiben wegen nicht eindeutig gebundener Preis-/Gebindefelder `needs-review`. Die zwölf fehlenden Karten sind einzeln weiter zu prüfen; dieses Paket liefert keinen Vollständigkeitsnachweis für ALDI. Marktstatus bleibt `incomplete`, Gesamtfeed gesperrt.


### Netto Thüngersheim – Seiten 1–5 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF für `storeid=4371`, Marktseite [Netto Thüngersheim](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371), PDF-SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, 83 Seiten, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 1 | 7 | Hähnchen-Brustfilet 1 kg/7,99 €, Kiwi Stück/0,12 €, Milka Weihnachtsmann 45 g/0,95 €, Jacobs Kaffee 500 g/5,49 €, Milram Käsescheiben 125–150 g/1,29 €, Hasseröder 2×20×0,5 l/35,98 €, Toffifee 125 g/0,88 € | 0 | 7 fehlend |
| 2 | 5 | Paprika 500 g/1,29 €, Meggle Butter 250 g/0,99 €, Dr. Oetker Pizza 390–410 g/1,99 €, Knorr Fix 32–100 g/0,44 €, Rotkäppchen Sekt 0,2 l/0,99 € | 0 | 5 fehlend |
| 3 | 3 | Biere 6×0,5 l/2,39 € ab 1, Albi Saft 1 l/1,69 € ab 2, Red Bull 0,355 l/1,59 € ab 2 | 0 | 3 fehlend |
| 4 | 7 | Passionsfrüchte 3er/1,99 €, Ananas 1 kg/1,49 €, Mango Stück/1,11 €, Bananen 1 kg/1,99 €, Erdbeeren 250 g/2,99 €, Avocado Stück/1,99 €, Himbeeren 125 g/1,99 € | 0 | 7 fehlend |
| 5 | 7 | Gurke Stück/0,69 €, Snackradieschen 200 g/0,66 €, Eisbergsalat Stück/0,99 €, Champignons 400 g/1,69 €, Tomaten 500 g/1,39 €, Chinakohl 1 kg/0,99 €, Hokkaido 1 kg/0,99 € | 0 | 7 fehlend |
| **Paket** | **29** |  | **0** | **29 fehlend** |

Das zugehörige Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) (SHA-256 `6964aecc504a6644031a1b4cb109714bd54c52035c4456ff3571310adedecc07`) weist `loadedPageCount=0` und keine `sourcePageNumber`-Werte aus. Der PAYBACK-Block auf Seite 2 wird separat als bedingte Korbaktion behandelt; Persil und Alcojet bleiben als Nonfood ausgeschlossen. Der Standort ist durch `storeid=4371` und die Netto-Filialseite belegt; der Markt bleibt wegen fehlender Kartenbindung unvollständig.


### Netto Thüngersheim – Seiten 6–10 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: dieselbe offizielle 83-seitige Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 6 | 1 | Grapefruit, 3er-Netz/1,49 € | 0 | 1 fehlend |
| 7 | 1 | Clementinen, 2,3-kg-Steige/3,49 € | 0 | 1 fehlend |
| 8 | 8 | Saftbraten 100 g/1,29 €, Mais-Hähnchen 1 kg/4,29 €, Innenfilet 800 g/6,99 €, Entrecôte 100 g/2,19 €, Oberkeulensteaks 400 g/2,99 €, Rinderhack 1 kg/9,49 €, Putenschnitzel 500 g/4,79 €, Schweineschnitzel 900 g/5,99 € | 0 | 8 fehlend |
| 9 | 8 | Österreichische Wurstspezialitäten 80 g/1,49 €, Schwarzwälder Schinken 2×100 g/1,99 €, Gutfried Geflügelfleischwurst 400 g/2,99 €, Südtiroler Markenspeck 400 g/5,99 €, Tulip Frühstücksfleisch 340 g/2,19 €, Bockwurst 2×200 g/2,49 €, Schinkenwürfel 2×125 g oder 3×50 g/1,79 €, XXL-Schnitzel 250 g/2,69 € | 0 | 8 fehlend |
| 10 | 5 | Hähnchen-Minutensteaks 400 g/4,99 €, Schweine-Nackensteaks 600 g/4,49 €, Bratwurst 540 g/3,79 €, Geflügelbratwurst 400 g/3,69 €, Schnittbrötchen Stück/0,19 € | 0 | 5 fehlend |
| **Paket** | **23** |  | **0** | **23 fehlend** |

Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist `loadedPageCount=0` und keine `sourcePageNumber`-Werte aus. Die Soll-Liste ist unabhängig aus dem Original-PDF abgelesen; Netto bleibt wegen fehlender Kartenbindung und unvollständiger Gesamtabdeckung gesperrt.


### Netto Thüngersheim – Seiten 11–15 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 11 | 7 | Mandeln 200 g/3,49 €, Zucker 1 kg/1,39 €, Kinderpunsch 1 l/1,69 €, Ingwer Tee 43,75–50 g/1,19 €, Nürnberger Christkindles Glühwein 1 l/4,49 €, Christkindl Glühwein 1 l/1,99 €, Schwarztee 70–87,5 g/0,99 € | 0 | 7 fehlend |
| 12 | 6 | Berchtesgadener Joghurt 150 g/0,69 €, Alpro Not Milk 1 l/1,69 €, Starbucks Caffe 330 ml/1,99 €, Wachteleier 12 Stück/2,99 €, Settele Gnocchetti 400–500 g/1,99 €, Grana Padano 200 g/4,49 € | 0 | 6 fehlend |
| 13 | 6 | Rougette Ofenkäse 320 g/3,99 €, Le Rustique Raclette 400 g/3,99 € bzw. App 3,69 €, Rügenwalder Pfannengerichte 180–200 g/3,29 €, Maxi Dessert Ei 160 g/3,99 €, Smarties/Lion Joghurt 6×120 g/3,99 €, Plätzchenteig 300 g/1,99 € | 0 | 6 fehlend |
| 14 | 7 | Iglo Filegro 240–250 g/2,99 €, Hummer 350 g/9,99 €, Mälzer & Fu Eis 500 ml/4,49 € bzw. App 3,99 €, Kaninchen 1,15 kg/8,99 €, McCain Frites 750 g/1,99 € bzw. App 1,79 €, Wagner Piccolinis 270 g/1,99 €, Lotus Biscoff Eis 270–320 ml/2,99 € | 0 | 7 fehlend |
| 15 | 6 | Pizza Margherita Stück/0,79 €, Laugenstange Stück/0,33 €, Schoko-Winterkissen Stück/0,89 €, Weizenmischbrot 1 kg/1,49 €, Buttercroissant 3 Stück/1,47 €, Kaiser-/Mohn-/Sesambrötchen 7 Stück/1,33–1,75 € | 0 | 6 fehlend |
| **Paket** | **32** |  | **0** | **32 fehlend** |

Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin `loadedPageCount=0` und keine `sourcePageNumber`-Werte aus. Die Soll-Liste stammt unabhängig aus dem Original-PDF; Netto bleibt wegen fehlender Kartenbindung gesperrt.


### Netto Thüngersheim – Seiten 16–20 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 16 | 6 | Vollkorn-Schnittbrötchen Stück/0,19 €, Laugenstange mit Käse Stück/0,39 €, Weizenbrötchen Stück/0,39 €, Peperoni-Baguette 310 g/1,19 €, Bio-Vitalbrot 500 g/1,79 €, Ciabatta 300 g/0,69 € | 0 | 6 fehlend |
| 17 | 6 | Bio-Linsenwaffeln 90 g/1,49 €, Roggenvollkorn-Knäckebrot 250 g/1,11 €, Mehrkornbrot 500 g/0,99 €, Roggenvollkornbrot 500 g/1,11 €, Finntoastbrötchen Roggen 260 g/1,11 €, Dinkelbrot 500 g/1,79 € | 0 | 6 fehlend |
| 18 | 0 | Pflanzen, Weihnachtsdekoration und Hotelgutschein; keine Foodkarte | 0 | 0 |
| 19 | 7 | Walnüsse 100 g/0,88 €, Maronen 100 g/0,79 €, Erdnüsse 750 g/3,79 €, Clementinen 1 kg/2,79 €, Nikolaus-Äpfel 3 kg/3,99 €, Clementinen-Jutesack 1,5 kg/2,99 €, Orangen 1,5 kg/2,99 € | 0 | 7 fehlend |
| 20 | 0 | APPventskalender-Gewinnspielseite ohne Produktkarte | 0 | 0 |
| **Paket** | **19** |  | **0** | **19 fehlend** |

Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin `loadedPageCount=0` und keine `sourcePageNumber`-Werte aus. Die Seiten 18 und 20 sind unabhängig als Nicht-Food-/Service-Seiten abgegrenzt; Netto bleibt wegen fehlender Kartenbindung gesperrt.


### Netto Thüngersheim – Seiten 21–25 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 21 | 0 | Spendenaktion ohne Angebotskarte | 0 | 0 |
| 22 | 0 | Spielwaren-/Geschenkhinweise ohne Foodkarte | 0 | 0 |
| 23 | 0 | Spielwarenkarten (Matchbox, Lego, Uno, Plüschtiere) – Nonfood | 0 | 0 |
| 24 | 7 | Lindt Weihnachtsmann 70 g/1,99 € bzw. App 1,79 €, Mentos 187,5–190 g/1,99 €, Nestlé Riegel 130–166 g/1,99 €, Smarties Riesenrolle 120–130 g/1,79 €, Alpia Party Crunch 130 g/1,99 €, Ferrero Küsschen 178–186 g/2,99 €, Maoam Kracher 200 g/1,29 € | 0 | 7 fehlend |
| 25 | 7 | Lindt Lindor 375 g/8,99 €, Balconi Rollino 222 g/1,11 €, Balconi Snacks 400 g/2,22 €, Choco Crossies/Choclait Chips 115–150 g/2,22 €, Nippon Puffreis 200–225 g/1,99 € bzw. App 1,79 €, Ferrero Rocher 250 g/4,99 €, Milka-Mischkarte mit 8 Varianten/1,29–5,49 € | 0 | 7 fehlend |
| **Paket** | **14** |  | **0** | **14 fehlend** |

Die Milka-Mischkarte wird als eine Angebotskarte mit acht bepreisten Varianten geführt, nicht als acht unabhängige Karten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin keine `sourcePageNumber`-Werte aus; Netto bleibt wegen fehlender Kartenbindung gesperrt.


### Netto Thüngersheim – Seiten 26–30 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 26 | 7 | Jim Beam 0,7 l/16,99 €, Jack Daniel’s & Cola 6×0,33 l/9,99 €, Le Filou 1 l/3,33 €, Rosemount 0,75 l/4,79 €, Berentzen Winter Creamers 0,7 l/6,99 €, Grauburgunder/Spätburgunder 0,75 l/3,99 €, Jules Mumm 0,75 l/3,99 € | 0 | 7 fehlend |
| 27 | 3 | Finca Galana/Aljibes Monastrell 0,75 l/4,99 €, Piccini Barrelaia 0,75 l/4,99 €, Torre Santa 6×0,75 l/22,00 € | 0 | 3 fehlend |
| 28 | 6 | Knusprige Ente 320 g/4,99 €, Serrano-Schinken 100 g/1,69 €, Lammlachse 100 g/3,29 €, Obst tiefgekühlt 300 g/1,79 €, Lachsrückenfilet 125 g/3,99 €, Carpaccio di Bresaola 75 g/3,79 € | 0 | 6 fehlend |
| 29 | 8 | Premium Olivenöl 500 ml/6,99 €, Creme Brulee 2×100 g/1,69 €, Manuka Honig 250 g/16,99 €, Aceto Balsamico 250 ml/2,99 €, Karamell-Keks-Creme 400 g/2,49 €, Steinofenbaguette 250 g/0,99 €, Tête de Moine Rosetten 100 g/3,99 €, Burrata di bufala 100 g/1,69 € | 0 | 8 fehlend |
| 30 | 4 | Schottischer Räucherlachs 100 g/3,49 €, Fleischsalat 200 g/0,99 €, Rinder-/Gemüsefond 400 ml/2,29 €, Sahnepudding 500 g/1,39 € | 0 | 4 fehlend |
| **Paket** | **28** |  | **0** | **28 fehlend** |

Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin keine `sourcePageNumber`-Werte aus. Die Soll-Liste stammt unabhängig aus dem Original-PDF; Netto bleibt wegen fehlender Kartenbindung gesperrt.


### Netto Thüngersheim – Seiten 31–35 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 31 | 5 | Premium-Knuspermüsli 500 g/3,49 €, Dinkelflocken 500 g/1,19 €, Nuss-Nougat-Creme 400 g/3,29 €, Chocoluv 150 g/2,99 €, Schokolade 90 g/1,49 € | 0 | 5 fehlend |
| 32 | 6 | Mondamin Soßenbinder 250 g/1,29 €, Knorr Feinschmecker-Suppe 0,5–0,75 l/1,00 €, Knorr Feinschmecker-Sauce 250 ml/0,79 €, Pfanni Kartoffelpüree 1,5 l/1,49 €, Knorr Pasta Pot 59–82 g/1,00 €, Knorr Salat Krönung 5×90 ml/0,79 € | 0 | 6 fehlend |
| 33 | 8 | Gefriergetrocknete Früchte 70–150 g/6,99 €, Kölln Haferflocken 500 g/0,79 € bzw. App 0,63 €, Italienische Teigwaren 500 g/0,79 €, Maille Senf 200 ml/1,99 €, Barilla Pesto/Pastasauce 190–400 g/1,49 € bzw. App 1,29 €, Erasco Heiße Tasse 4×150 ml/1,11 €, Coppenrath & Wiese Weizenbrötchen 0,7–1 kg/3,33 €, Costa Tintenfischringe/Garnelenpfanne 225–300 g/4,99 € | 0 | 8 fehlend |
| 34 | 9 | Arizona 1,75 l/1,49 €, Volvic Juicy 1 l/1,29 €, Energy Drink 0,25 l/0,25 €, Beck’s Pils 0,5 l/0,79 €, Siegsdorf 0,75 l/1,00 €, Active O2 0,75 l/1,00 €, Fruchtsaftgetränk 1,5 l/0,99 €, Coca-Cola/Fanta 6×0,33 l/3,99 €, Gerolsteiner 1,5 l/0,89 € | 0 | 9 fehlend |
| 35 | 6 | Warsteiner 20×0,5 l/10,99 € bzw. App 9,99 €, Apfelschorle 1,5 l/0,89 €, Alb-Perle 12×1 l/3,29 €, Bionade 12×0,33 l/8,49 €, Beck’s Pils 6×0,33 l/3,99 €, Wasser mit Geschmack 1,5 l/0,49 € | 0 | 6 fehlend |
| **Paket** | **34** |  | **0** | **34 fehlend** |

Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin keine `sourcePageNumber`-Werte aus. App-Preise und Pfandbedingungen bleiben Bestandteil der jeweiligen Sollkarte; Netto bleibt wegen fehlender Kartenbindung gesperrt.


### Netto Thüngersheim – Seiten 36–40 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 36 | 4 | Straight Bourbon 0,7 l/8,99 €, Scotch Whisky 0,7 l/8,29 €, Echter Übersee-Rum 0,7 l/6,99 €, Echter Übersee-Rum 0,7 l/8,49 € | 0 | 4 fehlend |
| 37 | 6 | Bianco Aperitif 0,75 l/2,99 €, Arktis Vodka 0,5 l/6,49 €, Itarol Aperitivo 0,7 l/4,49 €, Gin 0,7 l/6,49 €, Cream Liqueur 0,7 l/5,49 €, Advocaat 0,7 l/5,79 € | 0 | 6 fehlend |
| 38 | 6 | Weinbrandbohnen 200 g/2,29 €, Cherry Kiss 165 g/2,19 €, Pfefferminzblätter 300 g/2,99 €, Meeresfrüchte 250 g/2,99 €, Rafiore 150 g/1,99 €, Crunchy Flakes 250 g/2,29 € | 0 | 6 fehlend |
| 39 | 5 | Schoko-Rosinen 200 g/1,69 €, Schoko-Milch-Riegel 200 g/1,99 €, Schokoladentafel 295–300 g/2,49 €, Schoko-Keks-Riegel 300 g/2,99 €, Pralinenmischung 300 g/5,49 € | 0 | 5 fehlend |
| 40 | 1 | CoffeeB Balls 4×51–54 g, Mehrfachpreis 4 für 10,00 €; CoffeeB-Kaffeemaschine ist Nonfood | 0 | 1 fehlend |
| **Paket** | **22** |  | **0** | **22 fehlend** |

Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin keine `sourcePageNumber`-Werte aus. Mehrfachpreis und Nonfood-Abgrenzung bleiben explizit dokumentiert; Netto bleibt wegen fehlender Kartenbindung gesperrt.


### Netto Thüngersheim – Seiten 41–45 unabhängiger Nicht-Food-Abgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängiger Foodkarten-Sollwert | sichtbarer Inhalt | Parserkarten mit Seitenbeleg | Ergebnis |
|---:|---:|---|---:|---:|
| 41 | 0 | Eventim-/Gutscheinkarten, Gutscheingold, Prepaid-Startpakete | 0 | keine Foodkarte |
| 42 | 0 | Geschenkkartenübersicht | 0 | keine Foodkarte |
| 43 | 0 | Holiday-on-Ice-Ticketaktion | 0 | keine Foodkarte |
| 44 | 0 | Hygieneeinlagen und Hygiene Pants | 0 | keine Foodkarte |
| 45 | 0 | Slipeinlagen, Tampons und Damenbinden | 0 | keine Foodkarte |

Das Paket liefert keinen neuen Food-Fehltreffer. Die fehlende Seitenbindung des Netto-Artefakts bleibt für die Food-Pakete 1–40 offen; der Markt bleibt insgesamt unvollständig.


### Netto Thüngersheim – Seiten 46–50 unabhängiger Nicht-Food-Abgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängiger Foodkarten-Sollwert | sichtbarer Inhalt | Parserkarten mit Seitenbeleg | Ergebnis |
|---:|---:|---|---:|---|
| 46 | 0 | Drogerie: Spülmittel, Duschgel, Hygiene- und Waschmittel | 0 | keine Foodkarte |
| 47 | 0 | TV-/Wellness- und Haushaltsartikel | 0 | keine Foodkarte |
| 48 | 0 | Bekleidung und Zubehör | 0 | keine Foodkarte |
| 49 | 0 | Bekleidung, Socken, Gürtel und Handschuhe | 0 | keine Foodkarte |
| 50 | 0 | Online-Elektronik und digitale Angebote | 0 | keine Foodkarte |

Das Paket liefert keinen neuen Food-Fehltreffer. Die offenen Seitenbindungen der Netto-Food-Pakete 1–40 bleiben bestehen; der Markt bleibt insgesamt unvollständig.


### Netto Thüngersheim – Seiten 51–55 unabhängiger Nicht-Food-Abgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängiger Foodkarten-Sollwert | sichtbarer Inhalt | Parserkarten mit Seitenbeleg | Ergebnis |
|---:|---:|---|---:|---|
| 51 | 0 | Online-Sauna, Balkonkraftwerk, Whirlpool, E-Scooter, Smoker und Spielsofa | 0 | keine Foodkarte |
| 52 | 0 | Bettwäsche und Heimtextilien | 0 | keine Foodkarte |
| 53 | 0 | Teppiche, Hausschuhe, Hoodie und Heizkissen | 0 | keine Foodkarte |
| 54 | 0 | Nordmanntanne und Christbaumzubehör | 0 | keine Foodkarte |
| 55 | 0 | LED-Lichterketten, Lamettabaum und Dekoration | 0 | keine Foodkarte |

Das Paket liefert keinen neuen Food-Fehltreffer. Die offenen Seitenbindungen der Netto-Food-Pakete 1–40 bleiben bestehen; der Markt bleibt insgesamt unvollständig.


### Netto Thüngersheim – Seiten 56–60 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 56 | 4 | Zott Sahnejoghurt 140 g/0,39 €, Lorenz Crunchips/NicNac’s 110–150 g/1,00 €, Rispentomaten 1 kg/1,99 €, Mehrfachpreis-Karte Three Sixty/Havana/Jägermeister 0,7 l/11,99 € ab 1 | 0 | 4 fehlend |
| 57 | 4 | Tafelspitz 100 g/1,29 €, Haribo Fruchtgummi 160–175 g/0,69 €, Heidelbeeren 300 g/3,99 €, Frankenbrunnen 12×0,75 l/4,99 €; Kuschelweich ist Nonfood | 0 | 4 fehlend |
| 58 | 6 | Möhren 2 kg/1,29 €, Zitronen 1 kg/2,22 €, Birnen 1,5 kg/2,22 €, Rosenkohl 1 kg/1,49 €, Speisekartoffeln 7,5 kg/4,99 €, Zwiebeln 3 kg/2,69 €; Edelrosen sind Nonfood | 0 | 6 fehlend |
| 59 | 7 | Mini Wiener 2×160 g/1,99 €, Edelsalami 650 g/4,99 €, Pfälzer Leberwurst 200 g/1,49 €, Spanferkel-Rollbraten 1 kg/8,99 €, Schweine-Schinkenbraten 1 kg/5,99 €, Wachteln ca. 600 g/9,90 €, Ganzer Steinbutt 100 g/2,79 € | 0 | 7 fehlend |
| 60 | 8 | Dr. Oetker Protein-Pudding 400 g/1,99 € bzw. App 1,79 €, Berchtesgadener Milch 1 l/1,11 €, Lätta 450 g/1,29 € bzw. App 1,11 €, Lava Cake 2×90 g/2,69 € bzw. App 2,49 €, Petrella 125 g/1,49 €, Milram Reibekäse 150 g/1,49 €, President Weichkäse 200 g/2,49 €, Dovgan Torten 1 kg/8,99 € | 0 | 8 fehlend |
| **Paket** | **29** |  | **0** | **29 fehlend** |

Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin keine `sourcePageNumber`-Werte aus. Mehrfachpreis- und App-Preise bleiben an ihre jeweilige Karte gebunden; Netto bleibt wegen fehlender Kartenbindung gesperrt.


### Netto Thüngersheim – Seiten 61–65 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 61 | 3 | funny-frisch Spezialitäten/Cornados 75–100 g/1,11 €, Doritos 110 g/1,29 €, Chio Ready Made Popcorn 120 g/1,29 €; Feuerwerk ist Nonfood | 0 | 3 fehlend |
| 62 | 0 | Jugend-/Feuerwerkspakete, vollständig Nonfood | 0 | 0 |
| 63 | 0 | Feuerwerk, Wunderkerzen und Wachsgießen, vollständig Nonfood | 0 | 0 |
| 64 | 6 | Senseo Pads 333 g/6,79 €, Lavazza Crema e Gusto 250 g/4,49 €, Meßmer Wintertee 43–50 g/1,49 € bzw. App 1,29 €, Lavazza Qualità Rossa Kapseln 171 g/7,99 €, Jacobs Weihnachtskaffee 200–225 g/4,99 €, Jacobs Espresso-Konzentrat 485 ml/4,49 € bzw. App 4,49 € | 0 | 6 fehlend |
| 65 | 9 | Manner Schnitten 300–440 g/2,99 € bzw. App 2,79 €, Ekos Kuchenmix 820 g/7,99 €, Griesson Kekszeit 397 g/1,99 €, Leibniz Choco Kekse 125 g/1,99 €, Wasa Biscuits 230–250 g/1,49 €, Bahlsen Comtess 350 g/1,79 €, Mulino Bianco Baiocchi 240–260 g/2,49 €, Dr. Oetker Backmischung 380–462 g/2,49 €, St. Michel Madeleines 175 g/1,49 € | 0 | 9 fehlend |
| **Paket** | **18** |  | **0** | **18 fehlend** |

Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin keine `sourcePageNumber`-Werte aus. Feuerwerk wird korrekt als Nonfood getrennt; App-/Normalpreise bleiben an die jeweilige Foodkarte gebunden.


### Netto Thüngersheim – Seiten 66–70 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 66 | 6 | Dovgan Taschki Pelmeni 1 kg/3,69 €, Nescafé Classic 200 g/4,99 €, Maggi Ravioli 800 g/1,79 €, Zucchini 1 kg/1,29 €, Entenbrustfilet 100 g/0,99 €, MM Extra Sekt 0,75 l/2,66 € | 0 | 6 fehlend |
| 67 | 1 | Coca-Cola oder Fanta 2 l/1,99 € ohne PAYBACK bzw. 1,11 € mit PAYBACK; PAYBACK-Korbaktion ist separat, Pokémon Elite Trainer Box online ist Nonfood | 0 | 1 fehlend |
| 68 | 7 | Schweine-Rücken 1 kg/3,79 €, Blumenkohl/Stück/1,00 €, Merci 210–250 g/2,88 €, H-Vollmilch 12×1 l/9,00 €, Baileys 0,5–0,7 l/8,99 €, Melitta Bella Crema 1–1,1 kg/10,99 € bzw. App 9,99 €, Chiemseer Hell 20×0,5 l/13,99 € | 0 | 7 fehlend |
| 69 | 0 | Newsletter-/Gutschein-/App-Werbung, keine Foodkarte | 0 | 0 |
| 70 | 0 | RTL+-/Netto-plus-App-Werbung, keine Foodkarte | 0 | 0 |
| **Paket** | **14** |  | **0** | **14 fehlend** |

Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin keine `sourcePageNumber`-Werte aus. PAYBACK-Normal-/Vorteilspreise und die einkaufsweite Punkteaktion bleiben getrennt; Netto bleibt wegen fehlender Kartenbindung gesperrt.


### Netto Thüngersheim – Seiten 71–75 unabhängiger PDF-/PAYBACK-Abgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Preis-Foodkarten | unabhängige Food-PAYBACK-Coupons | sichtbare Soll-/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---:|---|---:|---:|
| 71 | 0 | 0 | Allgemeine PAYBACK-Anmeldung, keine Angebotskarte | 0 | 0 |
| 72 | 0 | 2 | BioBio Kefir 44fach °P und Pringles 44fach °P; jeweils 30.11.–05.12.2026, ab 2 € Mindestumsatz | 0 | 2 Couponkarten fehlen |
| 73 | 0 | 4 klar + 1 ungeklärt | Babygläschen, yFood, Bio-Nudelsaucen/Pestos und Mondo Italiano Pizzen sind Food; „Schloss Herrenbrunn“ ohne eindeutig sichtbare Produktkategorie bleibt `needs-review`; Hörgerätebatterien, Haarpflege und Wintervogelfutter sind Nonfood | 0 | 4 Food-Coupons fehlen, 1 ungeklärt |
| 74 | 0 | 0 | Online-Kamera/Technik, Nonfood | 0 | 0 |
| 75 | 0 | 0 | Online-Kopfhörer/Notebook, Nonfood | 0 | 0 |
| **Paket** | **0** | **6 klar** | Zusätzlich 1 ungeklärter Coupon | **0** | **6 fehlend, 1 Review** |

Die sechs Food-PAYBACK-Coupons sind bedingte Punkteaktionen und nicht als Produktpreise zu veröffentlichen. Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin keine `sourcePageNumber`-Werte aus; Netto bleibt wegen fehlender Kartenbindung gesperrt.


### Netto Thüngersheim – Seiten 76–80 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 76 | 0 | Modulare Küche, Buffetschrank und Kücheninsel, ausschließlich Online-/Nonfood | 0 | 0 |
| 77 | 0 | Betten und Tagesbett, ausschließlich Online-/Nonfood | 0 | 0 |
| 78 | 0 | Geschenkband, Wärmesohlen und Handwärmer, Nonfood | 0 | 0 |
| 79 | 3 | Dressing 250 ml/0,79 €, Beilagensalat 1 kg/2,29 €, Salatschale 300 g/2,29 € | 0 | 3 fehlend |
| 80 | 8 | Quarkiger Genuss 500 g/1,49 €, Brotaufstrich 150 g/1,19 €, Flammkuchenteig 280 g/0,99 €, Hummus 200 g/0,79 €, Frische Tortelloni 400 g/1,69 €, Gnocchi 600 g/1,49 €, Delikatess Fleischsalat 400 g/1,49 €, Doppel Sandwich 185 g/1,79 € | 0 | 8 fehlend |
| **Paket** | **11** |  | **0** | **11 fehlend** |

Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin keine `sourcePageNumber`-Werte aus; Netto bleibt wegen fehlender Kartenbindung gesperrt.


### Netto Thüngersheim – Seiten 81–83 unabhängiger PDF-/Kartenabgleich – 2026-11-30

Quelle: offizielle Netto-PDF, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 81 | 1 | XOX Pommes, versch. Sorten, 125 g/1,79 € | 0 | 1 fehlend |
| 82 | 0 | Care-Bears-Sammelfigur, Nonfood | 0 | 0 |
| 83 | 0 | Geschenktaschen, Nonfood | 0 | 0 |
| **Paket** | **1** |  | **0** | **1 fehlend** |

Mit diesem Paket sind die Seiten 1–83 der offiziellen Netto-Ausgabe unabhängig abgegrenzt. Das Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist weiterhin keine `sourcePageNumber`-Werte aus; die vollständige Seitenabdeckung ersetzt daher nicht den fehlenden Karten-/Parserabgleich. Netto bleibt wegen 0 belastbarer Seitenbindungen und offener Feedzuordnung gesperrt.


### Lidl Zellingen – PDF-Seiten 1–3 unabhängiger Lidl-Plus-Abgleich – 2026-11-30

Quelle: offizielles Lidl-PDF, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`, gültig im Prospekt KW 49/2026. Die Coupons sind vom jeweiligen App-Coupon abhängig und enthalten keinen normalen Prospektpreis.

| Seite | unabhängige Food-/Lidl-Plus-Karten | sichtbare Soll-/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 1 | 0 | Allgemeiner Adventskalender-/Lidl-Plus-Hinweis, keine eigenständige Karte | 0 | 0 |
| 2 | 3 | 25 % auf Belbake, 30 % auf Backwaren, 30 % auf Alesto; 5-€-Coupon und Parkside-Rabatt nicht Food | 0 | 3 fehlend |
| 3 | 3 klar + 1 gemischt | Favorina Weihnachtsmann, 20 % Milbona und 30 % Weine klar Food; „Mini-Weihnachtsstern oder Fin Carré Schokolade“ gemischte Food-/Nonfood-Karte, `needs-review` | 0 | 3 Food fehlend, 1 Review |
| **Paket** | **6 klar** | **zusätzlich 1 gemischte Review-Karte** | **0** | **6 fehlend, 1 Review** |

Der Lidl-Plus-Block ist damit unabhängig abgegrenzt, aber nicht als Preisangebot freigegeben. Die vorhandene Parserausgabe liefert für diese Seiten keinen belastbaren Seiten-/Kartenbeleg; unbekannte Zuordnungen bleiben `needs-review`.


### Lidl Zellingen – PDF-Seiten 4–5 unabhängiger Kartenabgleich – 2026-11-30

Quelle: offizielles Lidl-PDF, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`, gültig im Prospekt KW 49/2026.

| Seite | unabhängige Foodkarten | sichtbare Soll-/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 4 | 0 | Gewinnspiel-/Teilnahmebedingungen, keine Foodkarte | 0 | 0 |
| 5 | 2 | Alesto Walnusskerne 200 g/1,49 €; Milka Weihnachtsmann 45 g/0,99 €; Starbox, Raclette-Grill und Boots Nonfood | 0 | 2 fehlend |
| **Paket** | **2** |  | **0** | **2 fehlend** |

Der Preis-/Gültigkeitsbeleg stammt aus derselben Originalkarte. Die vorhandene Parserausgabe liefert für Seiten 4–5 keinen belastbaren Seiten-/Kartenbeleg; unbekannte Zuordnungen bleiben `needs-review`.


### Lidl Zellingen – PDF-Seiten 6–7 unabhängiger Kartenabgleich – 2026-11-30

Quelle: offizielles Lidl-PDF, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`, gültig ab 30.11. bis 05.12.2026.

| Seite | unabhängige Foodkarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 6 | 5 | Paprika Mix 1 kg/2,99 €, Galia-Melone 1 kg/1,99 €, Dattelcherrytomaten 500 g/1,99 € mit Lidl Plus, Mini Romana Salat 2 Stück/0,75 €, Lauchzwiebeln/Bund/0,45 € | 0 | 5 fehlend |
| 7 | 7 | Milka Weihnachtsmann 45 g/0,99 €, Mandarinen/Clementinen 1,5 kg/3,49 €, Rote Äpfel 1 kg/1,69 €, Walnüsse 100 g/0,79 €, Alesto Erdnüsse 1 kg/4,49 €, Ferrero Die Besten 159 g/5,49 €, Orangen 2 kg/1,99 € | 0 | 7 fehlend |
| **Paket** | **12** |  | **0** | **12 fehlend** |

Die Lidl-Plus-Bedingung beim Dattelcherrytomaten-Preis bleibt an derselben Karte gebunden. Das vorhandene Marktartefakt liefert für Seiten 6–7 keinen belastbaren Seiten-/Kartenbeleg; keine Karte wird automatisch auf `ready` gesetzt.


### Lidl Zellingen – PDF-Seiten 8–9 unabhängiger Kartenabgleich – 2026-11-30

Quelle: offizielles Lidl-PDF, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`, gültig ab 30.11. bis 05.12.2026.

| Seite | unabhängige Foodkarten | sichtbare Soll-/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 8 | 0 | Happy Hotty Wärmflasche, Rollfix Farbrolle, Bottle Stack und Evoloxx Wandfarbe, vollständig Nonfood | 0 | 0 |
| 9 | 0 | Verschlussfix Bohrlochfüller, Starbox Frischebox und Kalkbuster Wasserhahn-Entkalker, vollständig Nonfood | 0 | 0 |
| **Paket** | **0** | **7 Nonfoodkarten** | **0** | **0 Foodkarten fehlend** |

Die unabhängige Abgrenzung bestätigt, dass dieses Paket keine Lebensmittelkarten enthält. Die fehlende Seitenbindung des Artefakts verhindert keine Food-Abnahme, solange keine Karte als Food veröffentlicht wird.


### Lidl Zellingen – PDF-Seiten 10–11 unabhängiger Kartenabgleich – 2026-11-30

Quelle: offizielles Lidl-PDF, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`, gültig im Prospekt KW 49/2026.

| Seite | unabhängige Foodkarten | sichtbare Soll-/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 10 | 0 | Royal Kopfkissen, Royal Bettdecke (Warm/Extrawarm) und Premium Kopfkissen, Online-Nonfood | 0 | 0 |
| 11 | 0 | HN8 Matratzentopper, Emma Visco-Topper, Emma Matratze, Badenia Matratze und Livarno Matratze, Online-Nonfood | 0 | 0 |
| **Paket** | **0** | **8 Nonfoodkarten** | **0** | **0 Foodkarten fehlend** |

Die unabhängige Abgrenzung bestätigt, dass Seiten 10–11 keine Foodkarten enthalten. Die fehlende Seitenbindung des Artefakts verhindert hier keine Food-Abnahme.


### Lidl Zellingen – PDF-Seiten 12–13 unabhängiger Kartenabgleich – 2026-11-30

Quelle: offizielles Lidl-PDF, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`, gültig im Prospekt KW 49/2026.

| Seite | unabhängige Foodkarten | sichtbare Soll-/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 12 | 0 | Handtuchwärmer, Wandheizlüfter, Ölradiator, Glaspanel-Heizgerät, Heizlüfter und Infrarot-Heizpanel, Online-Nonfood | 0 | 0 |
| 13 | 0 | Schneejacke/-hose, Schneeoverall, LED-Winterstiefel, Seamless-Unterwäsche, Kinder-Skibrille, Ski-/Snowboardhelm und Premium-Photochromic-Helm, Nonfood | 0 | 0 |
| **Paket** | **0** | **13 Nonfoodkarten** | **0** | **0 Foodkarten fehlend** |

Die unabhängige Abgrenzung bestätigt, dass Seiten 12–13 keine Foodkarten enthalten. Die fehlende Seitenbindung des Artefakts verhindert hier keine Food-Abnahme.


### Lidl Zellingen – PDF-Seiten 14–15 unabhängiger Kartenabgleich – 2026-11-30

Quelle: offizielles Lidl-PDF, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`, gültig ab 30.11. bis 05.12.2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 14 | 6 | Bicolor Croissant 0,79 €, Schoko Cronut 0,99 €, Apfeltasche 3 Stück 1,38 € mit 3-für-2/Normalpreis 2,07 €, Berliner 450 g/2,29 €, Buttercroissant 3 Stück 0,98 €, BON GELATI Stieleis Mandel 6×100 ml/2,22 € mit Lidl Plus | 0 | 6 fehlend |
| 15 | 9 | Hähnchenbrustfilets 600 g/4,99 €, Lammfilets ca. 493 g/14,79 €, junge Ente 5,59 €/kg mit Lidl Plus, Rindersteak 4,49 € mit Lidl Plus, Lachsfilet-Portionen 8×125 g/15,99 €, Rinderhackfleisch 500 g/4,59 €, Schweine-Schälrippe 3,99 €/kg, Putenbrustfilet 1 kg/8,49 €, Hammel Riesling/Weißburgunder 0,75 l/3,99 € mit Lidl Plus | 0 | 9 fehlend |
| **Paket** | **15** |  | **0** | **15 fehlend** |

Die Aktions-, Mehrfachkauf- und Lidl-Plus-Bedingungen wurden je Karte getrennt erfasst. Das vorhandene Artefakt liefert für Seiten 14–15 keinen belastbaren Seiten-/Kartenbeleg; keine Karte wird automatisch auf `ready` gesetzt.


### Lidl Zellingen – PDF-Seiten 16–17 unabhängiger Kartenabgleich – 2026-11-30

Quelle: offizielles Lidl-PDF, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`, Prospekt KW 49/2026.

| Seite | unabhängige Food-/Getränkekarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 16 | 3 | Kerrygold extra XXL 400 g/1,99 €, Freixenet Sekt 0,75 l/3,69 €, Nescafé Classic 200 g/4,99 € mit Lidl Plus (Normalpreis 5,99 €); Lenor Waschmittel ist Nonfood | 0 | 3 fehlend |
| 17 | 12 | Milka/Daim/Almondy Torte 400/420 g/4,44 €; Ergüllü Antipasti-Creme 125/200 g/1,99 €; Milka Großtafel 250/275/276/300 g/3,29 € mit Lidl Plus; Oreo 154/157 g/1,49 € mit Lidl Plus; Appel Hering 200 g/1,11 €; Chester's Mega Balls/Mega Twisted 100/80 g/1,29 €; Mövenpick Ganze Bohnen 1 kg/13,99 €; Weihenstephan H-Milch 1 l/0,99 €; Sanella 400 g/1,19 € mit Lidl Plus; Bumbu Rum 0,7 l/26,99 €; Ballantine's 0,7 l/10,99 €; Bertolli Olivenöl 500 ml/5,99 € mit Lidl Plus | 0 | 12 fehlend |
| **Paket** | **15** | Aktions-, Normal- und Lidl-Plus-Bedingungen bleiben an derselben Karte gebunden | **0** | **15 fehlend** |

Die unabhängige Soll-Liste enthält damit beide Seiten vollständig für dieses Paket. Das vorhandene Lidl-Marktartefakt weist für Seiten 16–17 keine belastbaren `sourcePageNumber`-Werte aus; unbekannte Zuordnungen bleiben `needs-review`, und keine Karte wird auf `ready` heraufgestuft.


### ALDI SÜD Zellingen – PDF-Seiten 11–15 unabhängiger Kartenabgleich – 2026-11-30

Quelle: offizielles ALDI-SÜD-PDF, SHA-256 `cc032ef5e2a9db6bab2a294ce2df0c262f4657024495bfdad32c2db6bffecdef`, 34 Seiten, Gültigkeit ab 30.11.2026.

| Seite | unabhängiger Foodkarten-Sollwert | sichtbare Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 11 | 0 | TOYLINO-Spielwaren und Bücher | 0 | 0 |
| 12 | 0 | Sammelfiguren, Plüschfiguren, Spielbahn, AMBIANO-Handwärmer-Powerbank; vollständig Nonfood | 0 | 0 |
| 13 | 0 | UP2FASHION-Bekleidung und Accessoires | 0 | 0 |
| 14 | 0 | UP2FASHION-/CRANE-Bekleidung und Guthabenkarten-Rabattaktion | 0 | 0 |
| 15 | 0 | TOPCRAFT-/CRANE-/UP2FASHION-Bekleidung und Schuhe | 0 | 0 |
| **Paket** | **0** | **keine Lebensmittelkarten** | **0** | **0 Foodkarten fehlend** |

Dieses Paket liefert keinen neuen Food-Fehltreffer. Eindeutige Nonfood-Karten werden nicht als Lebensmittel veröffentlicht. Der vollständige ALDI-Abgleich bleibt wegen weiterer noch nicht unabhängig belegter Seiten und der offenen Kartenbindungen gesperrt.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 4–5 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Soll-/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 4 | 5 klar + 1 Review | Trolli Fruchtgummis 150 g/0,79 € bzw. 0,66 € ab 4/6 Packungen; Knoppers 180–200 g/1,99 €; Gerolsteiner 1,5 l/0,79 €; Ferrero Küsschen 172–178 g/2,79 €; Ferrero Collection 172 g/4,44 €; zusätzliche 0,99-/44,44-Preisfläche ohne Produktbeleg bleibt needs-review; Finish/Fairy/Schauma Nonfood | 0 | 5 Foodkarten fehlend, 1 Review |
| 5 | 4 | Mönchshof 20×0,5 l/10,99 €; Veltins 20×0,5 l/9,99 € mit XTRA-Bedingung; Freixenet 0,75 l/3,88 €; Lillet 0,75 l/9,99 €; Lenor/Ariel Nonfood | 0 | 4 Foodkarten fehlend |
| **Paket** | **9 klar** | **zusätzlich 1 ungeklärte Preis-/Produktfläche** | **0** | **9 fehlend, 1 Review** |

Die Soll-Liste belegt nur Karten der Ziel-Filiale DE5103. DE4873-Produktlinks werden nicht übernommen, solange sie nicht zusätzlich mit DE5103 verbunden sind. Das Marktartefakt enthält für diesen Block keine belastbaren sourcePageNumber-Werte; Kaufland bleibt deshalb insgesamt unvollständig.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 6–7 Coupon-/Korbaktionsabgleich – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Bedingungen/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 6 | 0 | 15 % XTRA-Rabatt auf alle Drogerieartikel, 30.11.–05.12.; vollständig Nonfood-/Korbaktion | 0 | 0 Foodkarten |
| 7 | 2 bedingte Coupons | K-Classic Ofenkäse 180 g gratis ab 10 € Einkaufswert; Nestlé Cerealien 330–400 g gratis ab 10 €; jeweils Couponaktivierung und gültig bis 24.12.; FA Duschgel Nonfood; zusätzlich 5 € Sofortrabatt ab 75 € als Korbaktion, 03.–05.12. | 0 | 2 Food-Coupons offen |
| **Paket** | **2 bedingte Food-Coupons** | **keine unbedingten Produktpreise; Korbaktion separat** | **0** | **2 Coupons Review** |

Die Couponbedingungen bleiben an ihren jeweiligen Karten. Das Marktartefakt weist keine belastbaren sourcePageNumber-Werte für diesen Block aus; Kaufland bleibt insgesamt unvollständig. DE4873 wird nicht als Standortbeleg verwendet.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 8–9 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Soll-/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 8 | 7 | FOL EPI Käse 100–150 g/1,39 €; DOVGAN Taschki 400–500 g/1,99 €; Teekanne Tee/1,39 €; Reinert Schinken-Nuggetz 3×50 g/1,79 €; Wagner Piccolinis 270 g/1,66 €; Kiwi/Stück/0,29 €; Bitburger 20×0,5 l bzw. 24×0,33 l/10,99 € | 0 | 7 fehlend |
| 9 | 4 | Toblerone 100 g/1,29 €; Saupiquet Thunfischsalat 160 g/1,99 €; Katjes 210 g/0,66 €; K-Classic Pistazien 250 g/2,79 €; Waschmittel, Haarpflege, Taschentücher und Bekleidung Nonfood | 0 | 4 fehlend |
| **Paket** | **11** | **Normalpreise, Aktionspreise und Grundpreise kartenbezogen** | **0** | **11 fehlend** |

Das Marktartefakt enthält für diesen Block keine belastbaren sourcePageNumber-Werte. Die Soll-Liste ist unabhängig aus dem DE5103-Originalprospekt abgelesen; Kaufland bleibt wegen fehlender Kartenbindung und offener Gesamtseitenabdeckung unvollständig.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 10–11 Coupon-/Serviceabgleich – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Bedingungen/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 10 | 2 bedingte Coupons | Pick Up! Keksriegel 5×28 g gratis ab 10 € Einkaufswert; Miracel Whip 500 ml gratis ab 10 €; Couponaktivierung, gültig bis 24.12.; Gewinnspiel ist keine Produktkarte | 0 | 2 Food-Coupons offen |
| 11 | 0 | Online-/Servicewerbung, keine Lebensmittelkarte | 0 | 0 |
| **Paket** | **2 bedingte Food-Coupons** | **keine unbedingten Produktpreise** | **0** | **2 Coupons Review** |

Die Couponbedingungen bleiben an ihren Karten. Das Marktartefakt weist für diesen Block keine belastbaren sourcePageNumber-Werte aus; Kaufland bleibt insgesamt unvollständig. DE4873 wird nicht als Standortbeleg verwendet.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 12–13 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Soll-/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 12 | 11 | Damhirschgulasch 500 g/8,99 €; Fuchs Fond 400 ml/1,79 €; K-Classic Reis 1 kg/1,11 €; Schlagsahne 200 g/0,75 €; Bürger Maultaschen 300 g/1,69 €; Giovanni Rana 250 g/2,79 €; Kartoffelklöße 500 g/1,49 €; Schupfnudeln/Spätzle 500 g/1,39 €; K-Bio Oliven 100 g/1,19 €; Schmand 200 g/0,69 €; Rügenwalder vegan 180–250 g/2,22 € mit XTRA-Bedingung | 0 | 11 fehlend |
| 13 | 8 klar + 1 Kategorieaktion | Pastasauce 420 g/1,19 € bzw. 3 für 3 €; Hafermastgans/7,99 €/kg; Rosenbrötchen 6 Stück/1,99 €; Erasco 400 g/1,49 €; Iglo Gemüsestäbchen 426 g/2,49 €; Hohes C 0,85–1 l/1,59 € mit XTRA; Hähnchen-Knusperdinos 400 g/2,79 €; Iglo Rahm-Spinat 750 g/1,99 €; zusätzlich Gutfried -25 % als bedingte Kategorieaktion | 0 | 8 Foodkarten fehlend, 1 Aktion Review |
| **Paket** | **19 konkrete Foodkarten** | **zusätzlich 1 bedingte Kategorieaktion** | **0** | **19 fehlend, 1 Aktion Review** |

Die Bedingungen für Mehrfachkauf und XTRA bleiben kartenbezogen. Das Marktartefakt enthält für diesen Block keine belastbaren sourcePageNumber-Werte; Kaufland bleibt insgesamt unvollständig. DE4873 wird nicht als Standortbeleg verwendet.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 14–15 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 14 | 11 | Président 200 g/2,49 €; Zott Monte 400 g oder 4×100 g/1,49 €; Weizenmischbrot 1 kg/1,49 €; Bergader 130–170 g/1,69 €; Räucherlachs 100 g/3,29 €; Dovgan Kondensmilch 370 g/1,11 €; Montorsi Salami 100 g/2,79 €; Pukka Tee/2,99 €; Krüger Cappuccino 500 g/2,79 €; Nestlé Cerealien 550–675 g/3,99 €; Kaba 400 g/1,99 € | 0 | 11 fehlend |
| 15 | 11 | Mionetto 0,75 l/6,99 € bzw. 6,49 € ab 4 und 5,99 € ab 6 Flaschen; Dorfkrug 360–375 g/1,99 €; Bonne Maman 335–370 g/2,49 €; Minuto 205–234 g/1,99 €; Nutella 1 kg/5,99 €; Kathi 450–500 g/2,99 €; Ben & Jerry's 427–465 ml/3,79 €; Kuchenmeister 200 g/1,49 €; Dr. Oetker Backmischung 280–462 g/1,99 € mit XTRA; Dr. Oetker Dessert 55–74 g/0,89 €; Lawa Plätzchenteig 300 g/1,79 € mit XTRA | 0 | 11 fehlend |
| **Paket** | **22** | **Mehrfachkauf- und XTRA-Bedingungen kartenbezogen** | **0** | **22 fehlend** |

Das Marktartefakt enthält für diesen Block keine belastbaren sourcePageNumber-Werte. Die unabhängige Soll-Liste stammt aus dem DE5103-Originalprospekt; Kaufland bleibt wegen fehlender Kartenbindung und offener Gesamtseitenabdeckung unvollständig. DE4873 wird nicht als Standortbeleg verwendet.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 16–17 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängiger Foodkarten-Sollwert | sichtbare Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 16 | 0 | Rettertüten-Information ohne Preis oder konkrete Angebotskarte | 0 | 0 |
| 17 | 0 | Adventskalender-Gewinnspiel, Gutscheine und Nonfood-Preise | 0 | 0 |
| **Paket** | **0** | **keine konkreten Lebensmittelangebote** | **0** | **0 Foodkarten fehlend** |

Dieser Block liefert keinen Food-Fehltreffer. Die fehlende Seitenbindung in den übrigen Kaufland-Paketen und die offene Gesamtseitenabdeckung bleiben bestehen; DE4873 wird nicht als Standortbeleg verwendet.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 18–19 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 18 | 11 | Tafeltrauben 2,99 €/kg; Mango 0,99 €/Stück; Heidelbeeren 125 g/1,99 €; Erdbeeren 250 g/2,99 €; rote Kiwis 300 g/2,79 €; Birnen 1 kg/2,49 €; Pflaumen 1 kg/1,99 €; Orangen 1,5 kg/2,49 €; Mini-Wassermelone 2,99 €; Papaya 2,49 €; Pomelo 1,99 € | 0 | 11 fehlend |
| 19 | 10 | Kürbis 0,99 €/kg; Spitzkohl 0,99 €; Möhren 1 kg/0,99 €; Cherryrispentomaten 200 g/2,49 €; Zwiebeln 2 kg/1,79 €; Romatomaten 500 g/1,59 €; Salat 1,59 €; Minigurken 750 g/2,49 €; Rosenkohl 750 g/1,11 €; Ingwer 3,99 €/kg | 0 | 10 fehlend |
| **Paket** | **21** | **Obst-, Gemüse- und Grundpreise kartenbezogen** | **0** | **21 fehlend** |

Die unabhängige Soll-Liste stammt aus dem DE5103-Originalprospekt. Das Marktartefakt enthält für Seiten 18–19 keine belastbaren sourcePageNumber-Werte; Kaufland bleibt wegen fehlender Kartenbindung und offener Gesamtseitenabdeckung unvollständig. DE4873 wird nicht als Standortbeleg verwendet.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 20–21 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 20 | 6 | Bio-Miniromatomaten 250 g/1,49 €; Bio-Blumenkohl/1,99 €; Bio-Broccoli 350 g/1,99 €; Bioland-Äpfel 1 kg/2,99 €; Bio-Zitronen 500 g/1,49 €; Bio-Clementinen 750 g/2,49 €; Nordmanntanne/Weihnachtsbaumständer Nonfood | 0 | 6 fehlend |
| 21 | 8 | Bauernbrötchen/0,39 €; Weltmeister-Bauernbrötchen/0,33 €; Franzbrötchen/0,69 €; Schinken-Käse-Croissant/0,69 €; Pizza Salami/0,79 €; Käseschnecke/0,79 €; Käseschnecke Jalapeño/0,69 €; Weihnachtsdonut/0,49 € | 0 | 8 fehlend |
| **Paket** | **14** | **Obst-/Gemüse- und Backwarenkarten vollständig abgegrenzt** | **0** | **14 fehlend** |

Die unabhängige Soll-Liste stammt aus dem DE5103-Originalprospekt. Das Marktartefakt enthält für diesen Block keine belastbaren sourcePageNumber-Werte; Kaufland bleibt wegen fehlender Kartenbindung und offener Gesamtseitenabdeckung unvollständig. DE4873 wird nicht als Standortbeleg verwendet.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 22–23 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aec2a39c20ff.

| Seite | unabhängige Foodkarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 22 | 6 | Rinderhack 500 g/4,59 €; Schweinerücken/3,49 €/kg; Kasseler/5,49 €/kg; Kaiserbraten/5,99 €/kg; Schweinefilet ca. 800 g/11,19 €; Schweinebauch XXL/4,49 €/kg | 0 | 6 fehlend |
| 23 | 9 | Rinderfilet ca. 700 g/24,49 €; Hähnchen-Geschnetzeltes 400 g/3,79 €; Rinderbraten/11,99 €/kg; Putenunterkeule 1 kg/3,99 €; Tomahawk/24,99 €/kg; Nestler Hühnchen 500 g/3,49 €; Crunchy Chicken Patties 500 g/3,69 €; Rindergulasch 500 g/6,49 €; Knusper-Backfisch 280 g/2,69 € | 0 | 9 fehlend |
| **Paket** | **15** | **Packungs- und Kilopreise kartenbezogen** | **0** | **15 fehlend** |

Die unabhängige Soll-Liste stammt aus dem DE5103-Originalprospekt. Das Marktartefakt enthält für Seiten 22–23 keine belastbaren sourcePageNumber-Werte; Kaufland bleibt wegen fehlender Kartenbindung und offener Gesamtseitenabdeckung unvollständig. DE4873 wird nicht als Standortbeleg verwendet.


### Erratum Seiten 22–23 – 2026-11-30

Korrektur: Für den unmittelbar vorherigen Seiten-22–23-Eintrag gilt ausschließlich die vollständige PDF-SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f. Die unabhängige Soll-Liste und die 15 Kartenbefunde bleiben unverändert.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 24–25 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Soll-/Abgrenzung | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 24 | 10 | Kabeljau 100 g/2,79 €; Lachs 100 g/2,29 €; Seelachs 100 g/1,69 €; Räuchergarnelen 100 g/3,59 €; Frico Gouda 100 g/0,99 €; Saint Albray/Chaumes 100 g/1,79 €; Ammerländer Butterkäse 100 g/0,77 €; Kerrygold Cheddar 100 g/0,99 €; Stilfser 100 g/1,79 €; Alma Bergkäse 100 g/1,49 €; Vorbestellflyer nicht als Karten gezählt | 0 | 10 fehlend |
| 25 | 14 | Getrocknete Tomaten/0,89 €; Oliven-Mix/0,89 €; Pick Salami/1,49 €; Wacholderschinken/0,99 €; Leberwurst/0,79 €; Sülze/1,29 €; Adventsschinken/0,99 €; Butterschinken/1,39 €; Krakauer/0,99 €; Rinderrouladen/1,59 €; Rinderhüfte/2,19 €; Rinderbäckchen/1,69 €; Wildschwein/1,99 €; Salsiccia/1,19 € | 0 | 14 fehlend |
| **Paket** | **24** | **Frischethekenkarten, alle Preise je 100 g** | **0** | **24 fehlend** |

Die visuelle Kontrolle von Seite 24 bestätigt die Kartenzählung. Das Marktartefakt enthält für Seiten 24–25 keine belastbaren sourcePageNumber-Werte; Kaufland bleibt wegen fehlender Kartenbindung und offener Gesamtseitenabdeckung unvollständig. DE4873 wird nicht als Standortbeleg verwendet.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 26–27 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 26 | 12 | Tulip Corned Beef 340 g/4,44 €; Bacon 125 g/1,49 €; Milram Gewürzquark 185 g/0,99 €; Prosciutto Cotto 120 g/1,99 €; Jagdwurst 400 g/2,49 €; Weißwürste 300 g/2,49 €; Kabanos 150 g/1,89 €; Serrano 80 g/1,69 €; Minisalami 250 g/3,99 €; Raclette 200 g/2,49 €; Sandwichscheiben 200 g/1,99 €; Twaróg 230 g/1,49 € | 0 | 12 fehlend |
| 27 | 11 | Kinder Maxi King 105 g/1,59 €; Nesquik Snack 208 g/2,22 €; Poppies 184–324 g/2,22 €; Pizzateig 550 g/0,99 €; Köttbullar/Falafel 1 kg/7,99 €; Innocent 250 ml/1,49 € mit XTRA; Curry King 3×220 g/4,99 €; Dorade 1,035 kg/11,99 €; NOA 175 g/1,69 € mit XTRA; Tortelloni 500 g/2,99 €; Garnelen 240–340 g/5,99 € | 0 | 11 fehlend |
| **Paket** | **23** | **Kühl-, Tiefkühl- und Feinkostkarten kartenbezogen** | **0** | **23 fehlend** |

Das Marktartefakt enthält für Seiten 26–27 keine belastbaren sourcePageNumber-Werte; Kaufland bleibt wegen fehlender Kartenbindung und offener Gesamtseitenabdeckung unvollständig. DE4873 wird nicht als Standortbeleg verwendet.


### Kaufland Würzburg-Grombühl DE5103 – PDF-Seiten 28–29 unabhängige Soll-Liste – 2026-11-30

Quelle: offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl, gültig 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f.

| Seite | unabhängige Foodkarten | sichtbare Sollbeispiele | Parserkarten mit Seitenbeleg | Differenz |
|---:|---:|---|---:|---:|
| 28 | 9 | Ziegenweichkäserolle 180 g/1,99 €; Buttermilch-Dessert 200 g/0,59 €; Fruit Trio 12×60 g/1,79 €; Bio-Knusperjoghurt 150 g/0,95 €; Mango-Lassi 250 g/0,99 €; Bio-Buttermilch 500 g/0,89 €; Naturjoghurt 500 g/1,15 €; Trüffelsalami 80 g/1,99 €; Cheddar 175 g/2,19 € | 0 | 9 fehlend |
| 29 | 9 | Vegane Tyrolini 80 g/1,69 €; Kaffee-Drink 230 ml/0,89 €; vegane Schlagcreme 200 ml/0,95 €; vegane Kochcreme 150 g/0,74 €; Cocogurt 400 g/1,29 €; laktosefreie Butter 125 g/1,05 €; laktosefreier Joghurt 500 g/0,89 €; Schmand 200 g/0,99 €; Fruchtjoghurt 150 g/0,49 € | 0 | 9 fehlend |
| **Paket** | **18** | **Milch-, Käse- und pflanzliche Karten vollständig abgegrenzt** | **0** | **18 fehlend** |

Das Marktartefakt enthält für Seiten 28–29 keine belastbaren sourcePageNumber-Werte; Kaufland bleibt wegen fehlender Kartenbindung und offener Gesamtseitenabdeckung unvollständig. DE4873 wird nicht als Standortbeleg verwendet.


### Präzisierung Kaufland DE5103 – Seiten 30–31 vollständige Felder (2026-11-30)

Ergänzung zur bestehenden 12+12-Soll-Liste: Die 24 Karten wurden aus dem Original mit Produkt, Packung und Preis erfasst. Seite 30 umfasst Brot/Toast, Saucen, Öl, Würzmischung, Gewürze, Cappuccino, Tee und Muffins; Seite 31 Süßwaren/Snacks. Die oben genannten Normal-/Aktionspreise und Packungen sind Originalwerte; der Mars/Snickers/Bounty-XTRA-Preis 1,99 € gilt nur unter der sichtbaren Kaufland-XTRA-Bedingung. Es wurden keine benachbarten Karten zusammengeführt. Das Artefakt bindet weiterhin 0/24 Karten belastbar an diese Seiten; vorhandene Fehlbindungen bleiben als solche dokumentiert. Abnahmekriterium nicht erreicht: Kartenbeleg/Parserbindung und Gesamtmarkt-Vollständigkeit fehlen, daher `needs-review`/ `incomplete`, keine Feedfreigabe.


### Präzisierung Kaufland DE5103 – Seiten 32–33 vollständige Felder (2026-11-30)

Ergänzung zur bestehenden Soll-Liste: Alle 19 Karten sind aus dem Original mit Produkt, Packung, Aktionspreis und – soweit sichtbar – Referenz-/Bedingungspreis erfasst. Die 3-für-3-Aktion bei Leibniz Cream sowie Kaufland-XTRA bei Prinzen-Rolle und Manner bleiben bedingte Preise; sie werden nicht als allgemeine Preise verwendet. Das Artefakt bindet weiterhin 0/19 Karten belastbar an diese Seiten und enthält fünf bereits dokumentierte Fehlbindungen aus älteren Seiten. Abnahmekriterium nicht erreicht; Kaufland bleibt `needs-review`/ `incomplete`.


### Präzisierung Kaufland DE5103 – Seiten 34–35 vollständige Felder (2026-11-30)

Ergänzung zur bestehenden Soll-Liste: Alle 23 Getränke-/Spirituosenkarten sind aus dem Original mit Packung, Preis, Referenzpreis und sichtbaren Pfand-/XTRA-Bedingungen erfasst. Die XTRA-Angabe bei WZG (2,99 €) ist kein allgemeiner Preis; Pfandbeträge werden nicht in den Produktpreis eingerechnet. Das Artefakt bindet weiterhin 0/23 Karten belastbar an diese Seiten und enthält fünf bereits dokumentierte Fehlbindungen aus älteren Seiten. Abnahmekriterium nicht erreicht; Kaufland bleibt `needs-review`/ `incomplete`.


### Präzisierung Kaufland DE5103 – Seiten 36–37 Food-/Nonfood-Felder (2026-11-30)

Die zwei sichtbaren Foodkarten wurden mit vollständigen Feldern erfasst: IronMaxx Proteinriegel 30–48 g/1,29 € und Aptamil Kindermilch 800 g/12,95 €. Alle übrigen Karten/Flächen auf diesen Seiten sind als Nonfood, Tierbedarf oder bedingte Drogerie-/Hipp-/Vogelfutteraktion abgegrenzt. Das historische Artefakt bindet 0/2 Foodkarten belastbar an die Originalseiten und enthält stattdessen vier Fehlbindungen aus vorherigen Getränkeseiten. Abnahmekriterium nicht erreicht; Kaufland bleibt `needs-review`/ `incomplete`.


### Präzisierung Kaufland DE5103 – Seiten 46–47 vollständige Felder (2026-11-30)

Die 19 sichtbaren Foodkarten wurden mit Produkt, Packung, Aktions-/Bedingungspreis und – soweit vorhanden – Referenzpreis erfasst. Die XTRA-Preise für Ferrero Stern und Weiss Lebkuchen sind nicht allgemeine Preise; Pfand ist nicht betroffen. Die Geschenksets (Icon Beauty, Adidas, 2in1 Shampoo) wurden als Nonfood ausgeschlossen. Das Artefakt bindet weiterhin 0/19 Foodkarten belastbar an diese Seiten. Abnahmekriterium nicht erreicht; Kaufland bleibt `needs-review`/ `incomplete`.


### Präzisierung Kaufland DE5103 – Seiten 48–49 vollständige Felder (2026-11-30)

Die Pflanzen-/Gartenkarten auf Seite 48 wurden ausdrücklich als Nonfood ausgeschlossen. Die sieben Fleisch-/Fischkarten auf Seite 49 sind mit Menge, Preis, Referenzpreis und Aktionskennzeichnung erfasst; Grundpreise je kg bleiben vom Packungspreis getrennt. Das Artefakt bindet 0/7 Karten belastbar an Seite 49. Abnahmekriterium nicht erreicht; Kaufland bleibt `needs-review`/ `incomplete`.


### Präzisierung Kaufland DE5103 – Seiten 50–51 vollständige Felder (2026-11-30)

Die 17 Foodkarten wurden aus dem Original mit Packung, Aktionspreis, Referenzpreis und sichtbaren XTRA-/Mehrfachbedingungen erfasst. Die 12-für-8-€-Milchaktion und die XTRA-Preise sind bedingte Preise und werden nicht als allgemeiner Einzelpreis ausgegeben. Das Artefakt bindet 0/17 Karten belastbar an diese Seiten. Abnahmekriterium nicht erreicht; Kaufland bleibt `needs-review`/ `incomplete`.


### ALDI SÜD Zellingen – Seiten-24-Korrektur und Datumsgrenze (2026-11-30)

Der Originalbeleg (manifestierte ALDI-PDF, SHA-256 `cc032ef5e2a9db6bab2a294ce2df0c262f4657024495bfdad32c2db6bffecdef`) bestätigt „ab Fr. 4.12.“ und zehn sichtbare Angebotskarten. Der frühere Abschnitt mit „ab Fr. 27.11.“/neun Karten ist als überholter Befund zu behandeln, nicht als aktueller Sollwert. Abgleich: Soll 10, Artefakt 4, davon 4 auf der Seite wiedererkennbar, 6 fehlend; die Entenkeulen-Menge ist im Artefakt unvollständig. Wegen der Gültigkeit ab 04.12. gehört die Seite nicht in die planungsbereite Zielwoche ab 30.11.; alle Karten bleiben `needs-review`. Keine automatische Freigabe.


### Netto Thüngersheim – Seite 1 vollständige Felder (2026-11-30)

Der Originalseitenabgleich bestätigt 7 Foodkarten und 1 abgegrenzte Nonfood-Karte (Persil). Die sichtbaren Netto-App-Preise (Milka 0,85 €, Jacobs 4,49 €, Milram 1,11 €) sowie die Hasseröder-Mehrfachkaufaktion (2 Kisten 15,77 €) wurden nicht als allgemeine Einzelpreise übernommen. Das historische Artefakt liefert 0/7 belastbare Seitenbindungen; Netto bleibt wegen fehlender vollständiger Kartenbindung `needs-review`/ `incomplete`.


### Netto Thüngersheim – Seite 2 vollständige Felder und PAYBACK-Abgrenzung (2026-11-30)

Soll: 5 Foodkarten, 0 Parserkarten mit belastbarem Seitenbeleg, 5 offen/fehlend. App-Preis Paprika 1,29 € bleibt bedingt; die drei PAYBACK-/Markenflächen werden nicht vom Produktpreis abgezogen und nicht als Foodkarten gezählt. Die Coupons sind als separate bedingte Aktionen mit Aktivierung, Mindestumsatz/Warengruppe und Gültigkeit 30.11.–05.12.2026 zu behandeln. Abnahmekriterium nicht erreicht; Netto bleibt `needs-review`/ `incomplete`.


### Netto Thüngersheim – Seite 3 vollständige Mehrfachkauffelder (2026-11-30)

Soll: 3 Getränkekarten, 0 Parserkarten mit belastbarem Seitenbeleg, 3 offen/fehlend. Staffelpreise gelten nur bei der jeweils genannten Menge; Pfand ist nicht Bestandteil des Produktpreises. Keine Karte wird wegen eines Staffelpreises automatisch als allgemeiner Einzelpreis freigegeben. Abnahmekriterium nicht erreicht; Netto bleibt `needs-review`/ `incomplete`.


### Netto Thüngersheim – Seite 4 vollständige Obstfelder (2026-11-30)

Soll: 7 Obstkarten, 0 Parserkarten mit belastbarem Seitenbeleg, 7 offen/fehlend. Referenzpreise und Aktionspreise wurden getrennt erfasst; keine Karte wird aus der sichtbaren Highlight-Fläche ohne Seitenbindung freigegeben. Abnahmekriterium nicht erreicht; Netto bleibt `needs-review`/ `incomplete`.


### Netto Thüngersheim – Seite 5 vollständige Gemüsefelder (2026-11-30)

Soll: 7 Gemüse-/Frischekarten, 0 Parserkarten mit belastbarem Seitenbeleg, 7 offen/fehlend. Aktions- und Referenzpreise sind getrennt erfasst; keine Karte wird ohne Seitenbindung freigegeben. Abnahmekriterium nicht erreicht; Netto bleibt `needs-review`/ `incomplete`.


### Netto Thüngersheim – Seite 6 vollständiger Einzelkartenabgleich (2026-11-30)

Soll 1 Foodkarte, Parser mit belastbarem Seitenbeleg 0, fehlend 1. Die Referenzpreis-/Aktionspreiszuordnung ist eindeutig; ohne Parser-Seitenbindung bleibt der Fall `needs-review`. Keine Feedfreigabe.


### Netto Thüngersheim – Seite 7 vollständiger Einzelkartenabgleich (2026-11-30)

Soll 1 Foodkarte, Parser mit belastbarem Seitenbeleg 0, fehlend 1. Packungsgröße und Referenzpreis sind eindeutig; ohne Parser-Seitenbindung bleibt die Karte `needs-review`. Keine Feedfreigabe.


### Netto Thüngersheim – Seite 8 vollständige Fleisch-/Geflügelfelder (2026-11-30)

Soll: 8 Foodkarten, 0 Parserkarten mit belastbarem Seitenbeleg, 8 offen/fehlend. Grundpreise je 100 g/kg und Packungspreise wurden getrennt erfasst; keine Karte wird ohne Seitenbindung freigegeben. Abnahmekriterium nicht erreicht; Netto bleibt `needs-review`/ `incomplete`.


### Netto Thüngersheim – Seite 9 vollständige PAYBACK-Felder (2026-11-30)

Soll: 8 Foodkarten, 0 Parserkarten mit belastbarem Seitenbeleg, 8 offen/fehlend. Südtiroler Markenspeck und Tulip Frühstücksfleisch erhalten getrennte PAYBACK-Punktefelder; keine Punkte werden automatisch vom Produktpreis abgezogen. Abnahmekriterium nicht erreicht; Netto bleibt `needs-review`/ `incomplete`.


### Netto Thüngersheim – Seite 10 vollständige Fleisch-/Backfelder (2026-11-30)

Soll: 5 Foodkarten, 0 Parserkarten mit belastbarem Seitenbeleg, 5 offen/fehlend. Dauersortimentspreise wurden nicht mit Aktionspreisen vermischt. Ohne Parser-Seitenbindung bleiben die Karten `needs-review`; keine Feedfreigabe.


### EDEKA Zellingen – unabhängiger HTML-Kartendenominator bestätigt (2026-11-30)

Quelle: offizielle [EDEKA-Trabold-Angebotsseite](https://www.edeka.de/maerkte/023738/angebote/), SHA-256 6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed. Eine deterministische Auswertung der eindeutigen promotion_id-Einträge (unabhängig von der Parserausgabe) ergibt 248 Karten mit Gültigkeitsende 05.12.2026. Die Kategorien ergeben 219 sichere Foodkarten (Obst & Gemüse 25, Molkerei & Käse 26, Grundnahrung 40, Tiefkühl 15, Fisch & Meeresfrüchte 4, Fleisch & Wurst 31, Getränke 39, Knabbern & Naschen 39), 21 Nonfood-/Tierbedarfskarten (Drogerie 17, Tiernahrung 4) und 8 Sonstiges-Karten, die nicht automatisch klassifiziert werden. Dies ist ein unabhängiger Kartendenominator, aber kein Seiten-Denominator. Für die vollständige Abnahme fehlen weiterhin der kartenweise Abgleich von Packung, Normal-/Aktionspreis und Bedingungen sowie die Entscheidung zu den 8 Sonstiges-Karten; keine EDEKA-Karte wird dadurch automatisch ready.


### EDEKA Zellingen – Kartenpaket 1–10 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715). Die ersten zehn eindeutigen promotion_id-Karten wurden unabhängig verglichen:

| Karten | Sollquelle | Artefakt | Ergebnis |
|---|---|---|---|
| Salatgurke; Müllermilch; Storck Toffifee; Mövenpick Caffè Crema; Clementinen; Gut & Günstig Salatgurke; EDEKA Herzstücke Apeel Riesenorangen; SanLucar Orangen; SanLucar Clementinen; Granatapfel | Produktname, Packung und Gültigkeit 30.11.–05.12.2026 | 10/10 vorhanden | 10/10 Name/Packung/Gültigkeit gleich; 7 reguläre Preise gleich; 3 App-Preise separat als loyaltyPrice korrekt geführt |

Bei Müllermilch, Mövenpick Caffè Crema und Clementinen entsprechen die offiziellen Kartenpreise den App-Preisen 0,59 €, 12,99 € und 2,99 €. Das Artefakt bewahrt daneben die regulären Preise 0,69 €, 13,99 € und 3,49 €; diese Zuordnung ist kein Fehler. Keine fehlende oder zusätzliche Karte in diesem Paket. Der Seiten-/Gesamtabgleich und die übrigen 238 Karten bleiben offen; EDEKA bleibt unvollständig.


### EDEKA Zellingen – Kartenpaket 11–20 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Karten | unabhängiger Sollwert | Artefaktbefund |
|---|---|---|
| Tafeläpfel rot „Sweetheart“; Bio-Zitronen; Gut & Günstig Erdnüsse; Hokkaido-Kürbis; Grünkohl; Spitzpaprika rot; EDEKA Herzstücke Speisekartoffeln | Produkt, Packung, Preis, Gültigkeit 30.11.–05.12.2026 | 7/7 Foodkarten passend vorhanden |
| Nordmanntanne; Weihnachtsstern Busch rot | Nonfood/Garten | nicht als Food-Planungsangebot ausgegeben |
| Fairtrade Rosen „Mono“/„Harlekin“ | keine sichere Lebensmittelklassifikation | bleibt Review-Fall, nicht `ready` |

Paketbefund: 7/7 Foodkarten stimmen; keine zusätzliche Foodkarte und keine Preis-/Packungsabweichung. Dies ist nur ein begrenzter Kartenabgleich ohne Seiten-Denominator; die übrigen 228 Karten bleiben offen.


### EDEKA Zellingen – Kartenpaket 21–30 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Karten | Ergebnis |
|---|---|
| Chiquita Bananen; Gut & Günstig Champignons braun; Avocado „Hass“; Fränkisches Salat-Trio; Mini-Gurken; Jingold Jumbo Kiwi; Looye Honigtomaten; Mini-Pflaumentomaten; EDEKA Bio Clementinen; Cambozola/Allgäuer Rahmtorten | 10/10 vorhanden; Produktname, Preis, Packung und Gültigkeit 30.11.–05.12.2026 stimmen |

Keine App-/Mehrfachbedingung, keine zusätzliche oder fehlende Foodkarte in diesem Paket. Der Abgleich ist unabhängig vom Seitenlayout, ersetzt aber weder den fehlenden Seiten-Denominator noch die Prüfung der übrigen 218 Karten.


### EDEKA Zellingen – Kartenpaket 31–40 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarte | Artefaktbefund |
|---|---|
| Arla Buko Frischkäse 0,99 €; Arla Finello 150 g/1,49 €; Arla Skyr/Drink 1,49 €; Grünländer 1,49 €; Müller Müllermilch 400 ml/0,59 € App bzw. 0,69 € regulär; Andechser Bio-Joghurt 1,11 € App bzw. 1,29 € regulär; Bauer Joghurt/Kefir 0,49 €; Président Meersalzbutter 250 g/2,79 € | 8/8 vorhanden; vier mit Packung `ready`, vier ohne sichere Packungsgröße `needs-review`; App-/Regulärpreise getrennt korrekt |
| Minus L Sortiment; Mini Babybel | 0/2 vorhanden; zwei bestätigte fehlende Karten |

Paketbefund: 8/10 vorhanden, 2 fehlend, keine Preisvertauschung. Die fehlenden 2 Karten, der Packungsabgleich der Review-Fälle und die übrigen 208 Karten bleiben offen.


### EDEKA Zellingen – Kartenpaket 41–50 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarte | Artefaktbefund |
|---|---|
| Gut & Günstig Käsescheiben 400 g/1,99 €; Weihenstephan H-Milch 1 l/1,00 €; Dolomiten König 100 g/1,99 €; Goldsteig Emmentaler 100 g/0,99 €; Weihenstephan Sahne/Kochsahne 250 g/1,29 €; Milram Gewürzquark 185 g/0,99 €; Starbucks Milchmischgetränk 220 ml/1,49 €; Bergader Käse 100 g/1,79 € | 8/8 vollständig passend, `ready` |
| Castello Käsescheiben 1,79 € | vorhanden, Packungsgröße fehlt, `needs-review` |
| cheestrings | Originalkarte ohne belastbaren Preis; im Artefakt nicht als Food-Angebot vorhanden |

Paketbefund: 9/10 Karten vorhanden, 8 vollständig passend, 1 Review, 1 ungeklärte/fehlende Karte; keine Preisvertauschung. Die übrigen 198 Karten bleiben offen.


### EDEKA Zellingen – Kartenpaket 51–60 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarte | Artefaktbefund |
|---|---|
| Switzerland Appenzeller 100 g/1,99 €; Bären Marke Kaffee-Milch 170 g/0,89 €; Grana Padano 200 g/3,33 €; Mövenpick 1 kg 12,99 € App bzw. 13,99 € regulär; Dallmayr prodomo 500 g/6,99 €; Melitta Kaffee Pads 1,99 € | 6 vorhanden; fünf vollständig passend, Melitta wegen fehlender Packung `needs-review` |
| Landliebe Joghurt 500 g, 30 PAYBACK-Extra-Punkte; Yogi Tea 17er/30,6–37,4 g, 40 PAYBACK-Extra-Punkte | punktbasierte Originalkarten ohne Preis; Landliebe fälschlich als `price=0`, `planningStatus=ready`; Yogi ebenfalls mit `price=0`, aber `needs-review`; beide dürfen nicht als 0-€-Angebot veröffentlicht werden |
| Ferrero Artikel; Nescafé Dolce Gusto Kapseln 3,99 € | 0/2 vorhanden |

Paketbefund: 8/10 Karten technisch vorhanden, 2 fehlend, ein bestätigter Ready-Freigabefehler für eine reine PAYBACK-Aktion. Erforderlicher Fix: Punkteaktionen ohne Preis separat modellieren und aus `planningStatus=ready` ausschließen. Kein Feed-Publish.


### EDEKA Zellingen – Kartenpaket 61–70 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarte | Artefaktbefund |
|---|---|
| Thomy Les Sauces 0,99 €; Maggi Terrine/Noodles 0,99 €; Erasco Eintopf 1,77 € App/1,99 € regulär; Maggi Fix/PAYBACK 20 Punkte; 20 % Rabatt auf Kaffeeprodukte | 0/5 als passende Food-/Aktionskarte vorhanden |
| Knorr Suppenliebe 0,69 €; Thomy Öl 0,75 l/2,22 € App bzw. 2,49 € regulär; Oryza Basis Reis/PAYBACK 30 Punkte; Oatly 1 l/1,79 €; alpro Nussdrink 1 l/1,99 € | 5/5 vorhanden; Knorr wegen Packung `needs-review`, Thomy/Oatly/alpro passend, Oryza fälschlich `price=0` und `ready` trotz punktbasierter Karte ohne Preis |

Paketbefund: 5/10 vorhanden, 5 fehlend. Oryza bestätigt den PAYBACK-Preisfehler erneut; Punkteaktionen müssen ohne Produktpreis separat behandelt werden.


### EDEKA Zellingen – Kartenpaket 71–80 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarte | Artefaktbefund |
|---|---|
| Glück Fruchtaufstrich 230 g/2,49 €; Kölln Haferflocken 500 g/0,79 € App bzw. 0,99 € regulär; Heinz Ketchup/Mayonnaise 800 ml/2,99 €; Jürgen Langbein Fond 500 ml/1,99 € | 0/4 vorhanden |
| Wasa Knäckebrot 1,79 €; Starbucks Nespresso 3,69 €; Dallmayr Gold 200 g/7,49 €; Kühne Feinkostsauce 250 ml/0,99 € | 4/4 vorhanden; Wasa/Starbucks wegen Packung `needs-review`, Dallmayr/Kühne passend |
| Suchard Kakao 500 g, PAYBACK 60 Punkte; Rummo Pasta 500 g, PAYBACK 25 Punkte | 2/2 vorhanden, aber fälschlich `price=0` und `planningStatus=ready` trotz preisfreier Punktekarte |

Paketbefund: 6/10 vorhanden, 4 fehlend. Vier bestätigte PAYBACK-Preisfehler sind jetzt dokumentiert (Landliebe, Oryza, Suchard, Rummo); Punkteaktionen müssen ohne Preis separat modelliert werden.


### EDEKA Zellingen – Kartenpaket 81–90 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarte | Artefaktbefund |
|---|---|
| Ferrero nutella 450 g/2,69 € | vorhanden, Produkt/Preis/Packung/Gültigkeit passend |
| Ponti Essigspezialitäten/Zero Olio (preisfreie Aktion) | vorhanden, aber fälschlich `price=0`, `planningStatus=ready`; nicht als Angebot freigabefähig |
| Maggi Terrine; Mutti zweimal; Dr. Oetker Paradies Creme 0,79 €; Schwartau The Jam; 30 % Dr. Schär; Alpro Meal To Go PAYBACK 50 Punkte; Ferrero Gesamtsortiment | 0/8 vorhanden; preisfreie Aktions-/Punkteflächen werden nicht als Produktpreis gewertet |

Paketbefund: 2/10 technisch vorhanden, 8 fehlend; ein bestätigter 0-€-Freigabefehler bei einer preisfreien Aktion. Kein Feed-Publish.


### EDEKA Zellingen – Kartenpaket 91–100 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarte | Artefaktbefund |
|---|---|
| Giovanni Rana 250 g/2,79 €; Popp Salat 400 g/1,99 €; Eduscho Kaffee 500 g/4,99 €; Wagner Pizza 1,79 € App bzw. 1,99 € regulär; Coppenrath & Wiese 3,49 €; Häagen-Dazs 460 ml/3,49 € App bzw. 3,99 € regulär; 10 frische Eier 2,49 € | 7/7 vorhanden; Eier/Wagner/Coppenrath wegen fehlender Packungsfelder `needs-review`, übrige Preis-/Packungsfelder passend |
| Meggle Baguette 1,11 €; McCain Frites 1,99 €; Tillman’s Toasty/PAYBACK 50 Punkte | 0/3 vorhanden; Tillman’s ist preisfreie Punktekarte |

Paketbefund: 7/10 vorhanden, 3 fehlend; App-/Regulärpreise korrekt getrennt, kein neuer 0‑€‑Fehler.


### EDEKA Zellingen – Kartenpaket 101–110 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarten | Artefaktbefund |
|---|---|
| iglo Schlemmer Filet 2,79 €; iglo Filegro 2,79 €; iglo Goldknusper Filet 2,79 €; Junge Ente 4,99 €; Coppenrath & Wiese Strudel 2,79 €; Dr. Oetker Intermezzo 1,79 €; Frozen Ice Dessert 1,99 €; Ferrero/kinder Gesamtsortiment | 0/8 vorhanden; acht Foodkarten fehlen |
| 30 % Dr. Schär; Mälzer&Fu Ice C.r.e.a.m. Creations | 0/2 vorhanden; preisfreie Rabatt-/Aktionsflächen |

Paketbefund: 0/10 Karten im Artefakt, davon 8 klar bepreiste Foodkarten vollständig übersehen. In diesem Paket kein falscher Preis, aber ein erheblicher Erfassungsfehler.


### EDEKA Zellingen – Kartenpaket 111–120 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarten | Artefaktbefund |
|---|---|
| Hamburger Heringstopf 0,99 €; Kabeljaufilet 2,99 €; Forelle 1,89 €; Sherrymatjes 1,79 €; Herta Finesse 1,39 € | 0/5 vorhanden |
| Serrano-Schinken 100 g/1,66 €; Wiltmann Bio Salami 1,99 €; Familien-Wurstkonserve 250 g/1,99 €; Paprikaschinken/Schinkenwurst 100 g/1,00 €; Wiesbauer Schinken 100 g/1,79 € | 5/5 vorhanden; Wiltmann wegen Packung `needs-review`, übrige vier passend |

Paketbefund: 5/10 vorhanden, 5 fehlend; keine Preisvertauschung und kein neuer 0‑€‑Fehler.


### EDEKA Zellingen – Kartenpaket 121–130 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarten | Artefaktbefund |
|---|---|
| Belgische Leberpasteten 1,89 €; Weißwürstchen 0,99 €; Bauernschätze Bierbeißer 1,99 €; Bayerische Leberknödel 1,29 € | 0/4 vorhanden |
| Gänse-/Steinpilzleberwurst 100 g/1,29 €; Sportsalami 100 g/1,69 €; Wiltmann Original Salami 100 g/2,49 €; Kaiserfleisch 100 g/1,69 €; Bauernschwarzwurst 100 g/1,29 €; Mettwurst 100 g/1,19 € | 6/6 vollständig passend |

Paketbefund: 6/10 vorhanden, 4 fehlend; kein neuer Preis- oder Klassifikationsfehler.


### EDEKA Zellingen – Kartenpaket 131–140 unabhängig abgeglichen (2026-11-30)

Quelle: offizielle EDEKA-Trabold-HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`; Vergleich mit Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Sollkarten | Artefaktbefund |
|---|---|
| Bifi The Original 1,99 €; Handl Tyrolini XXL; irisches falsches Filet 1,66 €; Rinderzunge 1,19 €; Bauernschätze Hackbraten 0,99 € | 0/5 vorhanden |
| Putenbrust in Mandarinensauce 100 g/1,69 €; Berger Schinken 80 g/1,49 €; Schweineschnitzel/Schlegelbraten/Gulasch 100 g/0,66 € App bzw. 0,69 € regulär; Hausmacher Bratwurst 100 g/0,99 €; Hähnchenoberschenkel 100 g/0,99 € | 5/5 vollständig passend; App-/Regulärpreis korrekt getrennt |

Paketbefund: 5/10 vorhanden, 5 fehlend; keine neue Freigabeabweichung.


## EDEKA-Karten 141–150 (unabhängiger Kartenabgleich)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; lokaler HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Die Kartenanker liefern Produkt, Preis, Packung und Gültigkeit 30.11.–05.12.2026. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | Parserabgleich | Ergebnis |
|---|---|---|---|
| 16196642 | Bauernschätze Putengulasch gewürzt, 1,59 €, 100 g | vorhanden, 1,59 €, 100g, ready | passend |
| 16196713 | Schweineschnitzel/-roulade, 0,79 €, 100 g | vorhanden, 0,79 €, 100 g, ready | passend |
| 16196712 | Bernard Matthews Puten Steaks, 5,49 €, 330 g | vorhanden, 5,49 €, 330 g, ready | passend |
| 16196690 | Schweineminutensteaks, 7,49 €, 1 kg | vorhanden, 7,49 €, 1 kg, ready | passend |
| 16196734 | Rinderhackfleisch, 9,99 €, 800 g | vorhanden, 9,99 €, 800 g, ready | passend |
| 16195147 | Söhnlein Brillant Sekt/Sparkling, 2,59 € App bzw. 2,79 € regulär, 0,75 l | keine Karte | fehlt; App-/Regulärpreis nicht abgebildet |
| 16195151 | Rheinberg Kellerei Dornfelder, 2,79 €, 0,75 l | keine Karte | fehlt |
| 16195248 | Jim Beam Whiskey, 10,99 €, 0,7 l | keine Karte | fehlt |
| 16195199 | Jameson Irish Whiskey, 14,99 €, 0,7 l | keine Karte | fehlt |
| 16195250 | Tanqueray Gin, 14,99 €, 0,7 l | keine Karte | fehlt |

Paketbilanz: 5/10 unabhängige Sollkarten im Parserartefakt, 5 fehlend, 0 falsch zugeordnet, 0 neue Klassifikationsfehler. Diese Karten sind Getränke/Lebensmittel und für die Zielwoche gültig. Die EDEKA-Abnahme bleibt offen, weil die offizielle Quelle keine Prospektseitenbindung liefert und weitere Kartenpakete noch nicht abgeglichen sind.


## EDEKA-Karten 151–160 (unabhängiger Kartenabgleich)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | Parserabgleich | Ergebnis |
|---|---|---|---|
| 16196432 | Red Bull Energy Drink, 0,99 €, 0,25 l Dose + 0,25 € Pfand | vorhanden, 0,99 €, 0,25 l, ready | passend |
| 16196430 | Vitrex Mineralwasser, 3,49 €, 6×1,5 l + 1,50 € Pfand | vorhanden, 3,49 €, 6×1,5 l, ready | passend |
| 16196438 | Valensina Saft/Nektar, 1,65 € regulär bzw. 1,40 € App, 1 l + 0,25 € Pfand | vorhanden, regulär 1,65 €, loyaltyPrice 1,40 €, 1 l, ready | passend |
| 16196440 | Coca-Cola/Fanta/Sprite/Mezzo Mix, 1,11 €, 1,25 l + 0,25 € Pfand | vorhanden, 1,11 €, 1,25 l, ready | passend |
| 16196794 | Veltins Pilsener, 11,99 € regulär bzw. 10,99 € App, 20×0,5 l + 3,10 € Pfand | keine Karte | fehlt |
| 16195226 | Sierra Tequila, 9,99 €, 0,7 l | keine Karte | fehlt |
| 16195237 | Grey Goose Vodka, 29,99 € regulär bzw. 27,99 € App, 0,7 l | keine Karte | fehlt |
| 16195132 | Glenmorangie Whisky, 29,99 € regulär bzw. 27,99 € App, 0,7 l | keine Karte | fehlt |
| 16195130 | Rotkäppchen Sekt/Fruchtsecco, 1,00 €, 0,2 l | keine Karte | fehlt |
| 16195249 | Maybach Wein, 7,99 €, 3 l | keine Karte | fehlt |

Paketbilanz: 5/10 unabhängige Sollkarten vorhanden, 5/10 fehlend, 0 falsch zugeordnet, 0 neue Klassifikationsfehler. Die vorhandenen App-/Regulärpreise sind getrennt und Pfandangaben stehen im sichtbaren Beschreibungstext. EDEKA bleibt wegen fehlender Prospektseitenbindung und weiterer Kartenpakete unvollständig.


## EDEKA-Karten 161–170 (unabhängiger Kartenabgleich)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | Parserabgleich | Ergebnis |
|---|---|---|---|
| 16195161 | Hendrick's Gin, 24,99 €, 0,7 l | keine Karte | fehlt |
| 16195168 | Underberg Kräuter-Bitter, 7,99 € regulär bzw. 7,49 € App, 12×20 ml | keine Karte | fehlt |
| 16195198 | Hennessy Very Special Cognac, 29,99 €, 0,7 l | keine Karte | fehlt |
| 16195172 | Fernet-Branca Kräuterlikör, 11,99 €, 0,7 l | keine Karte | fehlt |
| 16195207 | Castell Silvaner/Bacchus/Rotling, 5,99 €, 1 l | keine Karte | fehlt |
| 16195245 | 9 Mile Vodka, 9,99 €, 0,7 l | keine Karte | fehlt |
| 16195222 | Bacardi Rum, 10,99 €, 0,7 l | keine Karte | fehlt |
| 16195253 | Fürst von Metternich Sekt, 4,79 €, 0,75 l | keine Karte | fehlt |
| 16195230 | Alkoholisches Mischgetränk Captain Morgan/Gordon's/Smirnoff/Pitu/Asbach, 1,99 € | keine Karte | fehlt |
| 16196404 | hohes C ALL-IN-ONE Fruchtsaftgetränk, 1,99 €, 0,85 l + 0,25 € Pfand | keine Karte | fehlt |

Paketbilanz: 0/10 vorhanden, 10/10 fehlend, 0 falsch zugeordnet, 0 neue Klassifikationsfehler. Die Sollkarten sind eindeutig bepreiste Getränkeangebote und für die Zielwoche gültig. EDEKA bleibt unvollständig.


## EDEKA-Karten 171–180 (unabhängiger Kartenabgleich)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | Parserabgleich | Ergebnis |
|---|---|---|---|
| 16196424 | Volvic Tee/Touch, 1,19 €, 1,5 l + 0,25 € Pfand | vorhanden, 1,19 €, 1,5 l, ready | passend |
| 16196406 | Knabe Kola/Mix Kola & Orange, 0,99 €, 0,33 l + 0,25 € Pfand | vorhanden, 0,99 €, 0,33 l, ready | passend |
| 16196416 | Capri-Sun, 3,49 €, 10×0,2 l | keine Karte | fehlt |
| 16196484 | true fruits Smoothie, 2,29 €, 250 ml | vorhanden, 2,29 €, 250 ml, ready | passend |
| 16196701 | Bayreuther Hell/Alkoholfrei, 13,99 €, 20×0,5 l + 3,10 € Pfand | keine Karte | fehlt |
| 16196726 | Adelholzener Mineralwasser, 5,99 €, 12×0,75 l + 3,30 € Pfand | vorhanden, 5,99 €, 12×0,75 l, ready | passend |
| 16196718 | flumi Cola-Mix/Limonade, 5,99 €, 20×0,5 l + 3,10 € Pfand | vorhanden, 5,99 €, 20×0,5 l, ready | passend |
| 16196750 | Tyskie Pils, 300 PAYBACK-Extra-Punkte, 20×0,5 l + 3,10 € Pfand, kein Produktpreis | keine Preis-Karte | separat prüfpflichtige Punkteaktion |
| 16196741 | Franken Brunnen/Förstina Schorle, 7,49 €, 12×0,75 l + 3,30 € Pfand | vorhanden, 7,49 €, 12×0,75 l, ready | passend |
| 16196802 | Erdinger Weissbräu, 13,99 € regulär bzw. 12,99 € App, 20×0,5 l + 3,10 € Pfand | keine Karte | fehlt |

Paketbilanz: 6/9 bepreiste Karten vorhanden, 3/9 bepreiste Karten fehlend; die zehnte Kartenfläche (Tyskie) ist eine preisfreie PAYBACK-Aktion und wird nicht als Produktpreis gezählt. Keine falsche Preis-/Packungszuordnung. EDEKA bleibt unvollständig.


## EDEKA-Karten 181–190 (unabhängiger Kartenabgleich)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | Parserabgleich | Ergebnis |
|---|---|---|---|
| 16196785 | Erdinger Brauhaus, 13,99 € regulär bzw. 12,99 € App, 20×0,5 l + 3,10 € Pfand | keine Karte | fehlt |
| 16196777 | Corona, 16,99 €, 20×0,355 l + 3,10 € Pfand | keine Karte | fehlt |
| 16196809 | Krombacher, 3,99 €, 6×0,33 l + 0,48 € Pfand | keine Karte | fehlt |
| 16196796 | schwip schwap/pepsi, 9,99 €, 12×1 l + 3,30 € Pfand | vorhanden, 9,99 €, 12×1 l, ready | passend |
| 16195288 | Lindt Weihnachtsmann, 2,19 € regulär bzw. 1,99 € App, 70 g | keine Karte | fehlt |
| 16195291 | Storck Toffifee, 0,99 €, 125 g | vorhanden, 0,99 €, 125 g, ready | passend |
| 16195330 | Prinzen Rolle, 1,69 € regulär bzw. 1,49 € App | keine Karte | fehlt |
| 16195323 | funny-frisch Chipsfrisch, 1,19 €, Packung im Original ohne Größenangabe | vorhanden, 1,19 €, Packung fehlt, needs-review | prüfpflichtig |
| 16195337 | Twix/Snickers/Bounty/Mars/Milky Way, 2,99 €, 227 g | vorhanden, 2,99 €, 227 g, ready | passend |
| 16195361 | Ritter Sport, 1,69 € regulär bzw. 1,44 € App, Packungsgröße im Originalanker nicht angegeben | vorhanden, regulär 1,69 €, loyaltyPrice 1,44 €, Packung fehlt, needs-review | prüfpflichtig |

Paketbilanz: 5/10 vorhanden, 5/10 fehlend, 0 falsch zugeordnet; 2 vorhandene Karten bleiben wegen fehlender Packungsbelege prüfpflichtig. EDEKA bleibt unvollständig.


## EDEKA-Karten 191–200 (unabhängiger Kartenabgleich)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | Parserabgleich | Ergebnis |
|---|---|---|---|
| 16195363 | Trolli Fruchtgummi, 0,79 €, 150 g | keine Karte | fehlt |
| 16195386 | funny-frisch Ofen Chips, 1,19 €, 115 g | vorhanden, 1,19 €, 115 g, ready | passend |
| 16195393 | funny-frisch Intense, 1,19 €, 110 g | keine Karte | fehlt |
| 16195407 | funny-frisch Erdnuss Flippies, 1,29 €, 175 g | vorhanden, 1,29 €, 175 g, ready | passend |
| 16195416 | M&M's, 40 PAYBACK-Extra-Punkte, kein Produktpreis | keine Preis-Karte | preisfreie Punkteaktion |
| 16195453 | Maoam Kracher, 20 PAYBACK-Extra-Punkte, kein Produktpreis | keine Preis-Karte | preisfreie Punkteaktion |
| 16195499 | Lambertz Compliments, 50 PAYBACK-Extra-Punkte, kein Produktpreis | keine Preis-Karte | preisfreie Punkteaktion |
| 16195461 | Gut & Günstig Stapelchips, 15 PAYBACK-Extra-Punkte, kein Produktpreis | `price=0`, `planningStatus=ready` | bestätigter Parserfehler; muss prüfpflichtig bleiben |
| 16195492 | EDEKA Herzstücke Tafelschokolade, 1,49 €, 100 g | vorhanden, 1,49 €, 100 g, ready | passend |
| 16196304 | 20 % Rabatt auf Max-Balance-Artikel, kein Einzelpreis | keine Preis-Karte | preisfreie Rabattaktion |

Paketbilanz: 4 bepreiste Karten vorhanden, 2 bepreiste Karten fehlend; 4 preisfreie Aktionen separat. Der Gut-&-Günstig-Fall ist ein bestätigter Zero-Price/PAYBACK-Fehler und darf nicht als `ready` gelten. EDEKA bleibt unvollständig.


## EDEKA-Karten 201–210 (unabhängiger Kartenabgleich)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | Parserabgleich | Ergebnis |
|---|---|---|---|
| 16196420 | 20 % Rabatt auf Seeberger-Artikel, kein Einzelpreis | keine Preis-Karte | preisfreie Rabattaktion |
| 16195460 | Bahlsen Comtess Kuchen, 1,79 €, 350 g | vorhanden, 1,79 €, 350 g, ready | passend |
| 16195310 | Ritter Sport mini Mix, 2,99 €, 150 g | keine Karte | fehlt |
| 16195294 | Milka Weihnachtsmann, 1,99 € | keine Karte | fehlt |
| 16195338 | kinder bueno, 2,99 €, 215 g Big Pack | keine Karte | fehlt |
| 16195331 | Storck Knoppers minis, 1,99 €, 200 g | vorhanden, 1,99 €, 200 g, ready | passend |
| 16195353 | Haribo Minis, 1,79 € | keine Karte | fehlt |
| 16195390 | Alpia Schoko Brezeln, 25 PAYBACK-Extra-Punkte, kein Produktpreis, 140 g | `price=0`, `planningStatus=ready` | bestätigter Parserfehler; muss prüfpflichtig bleiben |
| 16195418 | funny-frisch Pom-Bär, 1,11 €, 75 g | keine Karte | fehlt |
| 16195422 | Leibniz Butterkekse Minis, 1,49 €, Packung im Originalanker nicht angegeben | vorhanden, 1,49 €, Packung fehlt, needs-review | prüfpflichtig |

Paketbilanz: 3/8 bepreiste Karten vorhanden, 5/8 bepreiste Karten fehlend; 2 preisfreie Aktionen separat. Alpia ist ein bestätigter Zero-Price/PAYBACK-Fehler. EDEKA bleibt unvollständig.


## EDEKA-Karten 211–220 (unabhängiger Kartenabgleich)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | Parserabgleich | Ergebnis |
|---|---|---|---|
| 16195430 | Storck merci Petits, 1,59 €, 125 g | keine Karte | fehlt |
| 16195507 | Loacker Waffeln, 1,79 €, 135 g | keine Karte | fehlt |
| 16195502 | kinder Schokolade, 1,29 €, 100 g | vorhanden, 1,29 €, 100 g, ready | passend |
| 16195456 | Maoam, 1,99 € | keine Karte | fehlt |
| 16195539 | Storck merci together, 2,29 €, 175 g | keine Karte | fehlt |
| 16195494 | Sarotti Tiamo Trüffel, 2,49 €, 125 g | keine Karte | fehlt |
| 16195512 | Choco Crossies Snack Vibes, 1,99 €, 100 g | vorhanden, 1,99 €, 100 g, ready | passend |
| 16195524 | Schogetten, 0,99 €, 100 g | keine Karte | fehlt |
| 16195510 | Amicelli, 2,99 €, 200 g | keine Karte | fehlt |
| 16195516 | kinder Crispy, 2,99 €, 170 g | keine Karte | fehlt |

Paketbilanz: 2/10 vorhanden, 8/10 fehlend, 0 falsch zugeordnet, 0 neue Klassifikationsfehler. EDEKA bleibt unvollständig.


## EDEKA-Karten 221–230 (Lebensmittel-/Nonfood-Abgrenzung)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | erwarteter Status | Parserabgleich |
|---|---|---|---|
| 16195526 | Ferrero Hanuta, 2,49 €, 220 g | food, bepreist | keine Karte; fehlt |
| 16195534 | Ferrero/kinder Gesamtsortiment, kein Einzelpreis | food, preisfreie Aktion | keine Preis-Karte; separat |
| 16195557 | 33 % App-Rabatt auf Mondelez-Adventskalender, kein Einzelpreis | food, preisfreie Aktion | keine Preis-Karte; separat |
| 16195785 | Persil Vollwaschmittel, 14,00 € App/16,99 € regulär | nonfood | ausgeschlossen |
| 16195765 | Somat Maschinengeschirr-Reiniger, 6,99 € | nonfood | ausgeschlossen |
| 16195741 | Regina Toilettenpapier, 2,99 €, 8×150 Blatt | nonfood | ausgeschlossen |
| 16195734 | Schwarzkopf taft, 2,49 € App/2,99 € regulär | nonfood | ausgeschlossen |
| 16195754 | Tena discreet Hygiene-Einlagen, 2,99 € | nonfood | ausgeschlossen |
| 16195783 | Pampers Höschenwindeln, 80 PAYBACK-Punkte, 7,99 € | nonfood | ausgeschlossen |
| 16195781 | Curafit plus Brausetabletten, PAYBACK-Punkte, kein Preis | nonfood/Apotheke | ausgeschlossen |

Paketbilanz: 1 bepreiste Lebensmittelkarte fehlend, 2 preisfreie Lebensmittelaktionen separat, 7 Nonfoodkarten ausgeschlossen. Keine falsche Lebensmittelzuordnung.


## EDEKA-Karten 231–240 (Lebensmittel-/Nonfood-Abgrenzung)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | erwarteter Status | Parserabgleich |
|---|---|---|---|
| 16195816 | Coral Waschmittel, 3,99 € | nonfood | ausgeschlossen |
| 16195732 | Nivea Deo Roll-on, 2,49 €, 50 ml | nonfood | ausgeschlossen |
| 16195773 | Odol-med 3 Zahncreme, 1,99 €, 75 ml | nonfood | ausgeschlossen |
| 16195784 | Freche Freunde Bio-Früchte-Quetschmus, 0,79 €, 100 g | food, bepreist | keine Karte; fehlt |
| 16195840 | Tena discreet Hygiene-Einlagen, preisfreie Aktion | nonfood | ausgeschlossen |
| 16195830 | 20 % Rabatt auf Dove/Dove Men+Care | nonfood, preisfreie Aktion | ausgeschlossen |
| 16195835 | Rabatt auf elmex-Artikel | nonfood, preisfreie Aktion | ausgeschlossen |
| 16195857 | dusch das Duschgel | nonfood, preisfreie Aktion | ausgeschlossen |
| 16195841 | Garnier Wahre Schätze Shampoo/Spülung | nonfood, preisfreie Aktion | ausgeschlossen |
| 16195886 | L'Oréal Paris men expert Deospray/Roll-on | nonfood, preisfreie Aktion | ausgeschlossen |

Paketbilanz: 1 bepreiste Lebensmittelkarte fehlt, 9 Karten korrekt als Nonfood oder preisfreie Nonfood-Aktionen abgegrenzt. Keine falsche Lebensmittelzuordnung.


## EDEKA-Karten 241–248 (Abschluss des Kartenankerabgleichs)

Quelle: offizielle EDEKA-Trabold-Angebotsseite https://www.edeka.de/maerkte/023738/angebote/; HTML-Snapshot SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`. Vergleichsartefakt: Actions-Lauf #46285594863, Artefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715).

| Kartenanker | unabhängige Sollkarte | erwarteter Status | Parserabgleich |
|---|---|---|---|
| 16195718 | Vitakraft Hunde-Snacks, 1,79 €, 80 g | nonfood/Tiernahrung | ausgeschlossen |
| 16195756 | Purina Gourmet Katzennahrung, 0,39 €, 85 g | nonfood/Tiernahrung | ausgeschlossen |
| 16195815 | Purina felix Katzen-Snack, 0,88 € | nonfood/Tiernahrung | ausgeschlossen |
| 16195775 | Dokas Hunde-Kaustange, 50 PAYBACK-Punkte, 200 g | nonfood/Tiernahrung | ausgeschlossen |
| 16196513 | Mehrkornbrot, 1,69 €, 750 g | food, bepreist | vorhanden, passend, ready |
| 16196506 | Gut & Günstig Nuss-Nougat Croissant, 0,59 €/Stück | food, bepreist | vorhanden, passend, ready |
| 16196494 | Gut & Günstig Baguette, 0,59 €/ca. 250 g | food, bepreist | keine Karte; fehlt |
| 16196582 | Sweet-Peppacaps-Kirschpaprika, 1,99 €, 100 g | food, bepreist | vorhanden, passend, ready |

Paketbilanz: 3/4 Lebensmittelkarten vorhanden, 1/4 fehlend; 4/4 Tiernahrungskarten ausgeschlossen. Damit sind 248/248 offizielle EDEKA-Kartenanker unabhängig geprüft. Der Markt bleibt wegen fehlender Seitenbindung, fehlender bepreister Karten und ungeklärter PAYBACK-Freigaben unvollständig.


## Kaufland DE5103 – Seiten 52–53 unabhängiger Kartenabgleich

Quelle: offizieller Kaufland-Prospekt DE5103/Nürnberger Straße 12, Würzburg-Grombühl, Prospekt-PDF SHA-256 `705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f`. Lokale Textbelege `/tmp/kaufland_p52.txt` und `/tmp/kaufland_p53.txt`; die PDF-Kopfzeile enthält gemischte Startangaben ab 30.11. bzw. 03.12.2026. Vergleichsartefakt: `/tmp/kaufland-result3.json`, offizielle Quelle mit Standortstatus matched.

### Seite 52

| Sollkarte | Beleg | Parserabgleich |
|---|---|---|
| Ültje Erdnüsse, 1,79 €, 150–180 g, 3+1 gratis | PDF-Text und Preisfeld | keine Seitenbindung; offen |
| Funny-Frisch Knuspersnack, 1,11 €, 75–100 g | PDF-Text und Preisfeld | keine Seitenbindung; offen |
| Haribo Fruchtgummis/Lakritze XXL, 340 g, 4 für 3 €; weitere Preisflächen räumlich benachbart | PDF-Text, Mehrfachpreis nicht eindeutig einem Einzelpreis zuordenbar | needs-review; keine Freigabe |
| Elephant Knabbergebäck, 1,69 €, XTRA 1,49 €, 125–180 g | PDF-Text und XTRA-Feld | keine Seitenbindung; offen |

Purina Gourmet, Dokas, Lenor, WC-Frisch und Odol/Dr. Best sind Nonfood/Tiernahrung und werden ausgeschlossen.

### Seite 53

| Sollkarte | Beleg | Parserabgleich |
|---|---|---|
| Original Oettinger Bier, 6,99 €, Kasten 20×0,5 l + Pfand | PDF-Text und Preisfeld | fehlt |
| Erdinger Weißbier, 12,99 €, Kasten 20×0,5 l + Pfand | PDF-Text und Preisfeld | fehlt |
| Sierra Tequila, 10,99 €, 0,7 l | PDF-Text und Preisfeld | fehlt |
| Storck Nimm2, 1,69 €, 200–429 g | PDF-Text und Preisfeld | fehlt |
| merci Together, 2,19 €, 175 g | PDF-Text und Preisfeld | fehlt |
| Gerstacker Glühwein, 2,79 €, 1 l | PDF-Text und Preisfeld | fehlt |
| Fuze Tea, 1,29 €, XTRA 0,99 €, 1,25 l + Pfand | PDF-Text und XTRA-Feld | fehlt |
| Rockstar Energy, 0,88 €, XTRA 0,75 €, 0,5 l + Pfand | PDF-Text und XTRA-Feld | fehlt |
| Ouzo 12/Gold 12, 9,99 €, XTRA 8,99 €, 0,7 l | PDF-Text und XTRA-Feld | fehlt |

Paketbilanz: Seite 52 vier Foodkarten, davon eine needs-review; Seite 53 neun Food-/Getränkekarten, alle ohne belastbare Parser-Seitenbindung. Zusätzlich besteht eine Seiten-53-Fehlzuordnung zur sachfremden K-Classic-H-Milch-Karte. Keine Karte wird als planning-ready übernommen.


## Kaufland DE5103 – Seiten 54–55 unabhängiger Kartenabgleich

Quelle: offizieller Kaufland-Prospekt DE5103/Nürnberger Straße 12, Würzburg-Grombühl, PDF SHA-256 `705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f`. Lokale Textbelege `/tmp/kaufland_p54.txt` und `/tmp/kaufland_p55.txt`; Vergleichsartefakt `/tmp/kaufland-result3.json`.

| Seite | unabhängige Sollkarte | Parserabgleich |
|---|---|---|
| 54 | Ritter Sport Bunte Vielfalt, 100 g, 1,99 € regulär, 0,99 € Aktion, 0,88 € Kaufland-XTRA | fehlt; stattdessen Ültje und Funny-Frisch von Seite 52 an Seite 54 gebunden |
| 55 | Barilla Pesto, 1,59 € statt 3,49 €, 190–200 g | fehlt |
| 55 | Dallmayr Crema d'Oro, 1-kg-Packung, sichtbare 12,99-/11,99-€-Felder, Kaufland-Card-Limit max. 4 | fehlt; Preis-/Card-Zuordnung needs-review |
| 55 | Jack Daniel's Tennessee Whiskey, 14,79 € statt 19,99 €, 0,7 l, max. 3 Flaschen zum Aktionspreis | fehlt |

Paketbilanz: 4 unabhängige Food-/Getränkekarten, 0 belastbare Parserbindungen, 1 bestätigte Seitenfehlzuordnung auf Seite 54. Keine Karte wird freigegeben.


## Kaufland DE5103 – Seiten 56–57 unabhängiger Kartenabgleich

Quelle: offizieller Kaufland-Prospekt DE5103/Nürnberger Straße 12, Würzburg-Grombühl, PDF SHA-256 `705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f`. Lokale Textbelege `/tmp/kaufland_p56.txt` und `/tmp/kaufland_p57.txt`; Vergleichsartefakt `/tmp/kaufland-result3.json`.

| Seite | unabhängige Sollkarte | Parserabgleich |
|---|---|---|
| 56 | Spanischer Eisbergsalat, 0,79 €/Stück | fehlt |
| 56 | K-Purland Hähnchenschenkel XXL, 6,49 €, 2-kg-Großpackung | fehlt |
| 56 | Rama Cremefine/vegane Creme, 0,79 €, 200–250 ml | fehlt |
| 56 | Iglo Fischstäbchen, 2,69 € regulär bzw. 2,49 € XTRA, 360–450 g | fehlt |
| 56 | Bertolli Olivenöl, 4,99 €, 500 ml | fehlt |
| 56 | Lindt Weihnachtsmann, 2,99 €, 125 g | fehlt |
| 56 | Capri-Sun, 2,77 €, 10×0,2 l | fehlt |
| 57 | Bahlsen Gebäckspezialitäten, 2,69 €, 100–125 g | fehlt |
| 56 | K-Classic Toilettenpapier, 5,99 €, Großpackung | nonfood, ausgeschlossen |

Paketbilanz: 8 Foodkarten, 0 belastbare Parserbindungen; 1 Nonfoodkarte ausgeschlossen. Keine Karte wird als planning-ready übernommen.


## Kaufland DE5103 – Seiten-Denominator geklärt

Originalquelle: offizielles DE5103-PDF, SHA-256 `705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f`. Der lokale `pdfinfo`-Nachweis meldet **57 physische PDF-Seiten**. Ein Abgleich der Seiten 58–59 ist daher nicht möglich und nicht erforderlich; diese Seiten existieren im Original nicht. Der Workflow meldete zuvor 59 geladene Viewer-Seiten. Diese Zahl wird als technische Viewer-/Indexmetriken getrennt vom fachlichen PDF-Seiten-Denominator dokumentiert. Abnahmekriterium für Kaufland: vollständige Prüfung der 57 physischen PDF-Seiten, nicht 59 Viewer-Einträge. Die bisher dokumentierten Kartenlücken und fehlenden Seitenbindungen bleiben bestehen.


## Aktuelle unabhängige Abdeckungsmatrix (kein Freigabenachweis)

| Markt | unabhängige Quelle | physische Seiten/Kartenanker | Parserbindung | Status |
|---|---|---:|---:|---|
| ALDI SÜD Zellingen | offizielles KW49-PDF | 34/34 Seiten | einzelne Karten-/Preisfälle offen | unvollständig |
| Lidl Zellingen | offizielles KW49-PDF | 78/78 Seiten | 52 unbekannte Layoutseiten und weitere Kartenlücken | unvollständig |
| EDEKA Zellingen | offizielle HTML-Angebotsquelle | 248/248 Kartenanker | kein physischer Seitendenominator; Kartenlücken/PAYBACK-Fälle offen | unvollständig |
| Netto Thüngersheim | offizielles 83-Seiten-PDF | 83/83 Seiten | Seitenbindungen fehlen im Artefakt | unvollständig |
| Kaufland DE5103 | offizielles 57-Seiten-PDF | 57/57 Seiten | zahlreiche Seiten-/Kartenfehlbindungen, nur DE5103 zulässig | unvollständig |

Die Matrix trennt unabhängige Sollquellen von Parserausgaben. Sie ist kein technischer Verify- oder Vollständigkeitsnachweis und hebt keine Veröffentlichungssperre auf.


## Paketabgleich ALDI und Netto (append-only, 2026-11-30)

### ALDI SÜD Zellingen

Quelle: offizielles KW49-PDF unter https://prospekt.aldi-sued.de/kw49-26-op-mp (34 physische Seiten). Für die Seiten 26–27 wurden 14 Foodkarten unabhängig aus dem PDF abgelesen und alle 14 im Artefakt mit Produkt, Preis und Packung wiedergefunden. Seite 28 enthält 6 Foodkarten; alle 6 sind im Artefakt wiedergefunden. Seite 29 enthält keine Foodkarte. Auf Seite 31 ist „MULTINORM Meerwasser-Nasenspray“ als food/high klassifiziert, weil „wasser“ als Lebensmittelmerkmal matcht; planningStatus bleibt needs-review. Seiten 30–34 liefern ansonsten keine für den Zieltag freigabefähigen Foodkarten (Nahrungsergänzung/Medizin, Reise, Telekom, Nonfood- bzw. künftige Teaserinhalte). Der Filialnachweis und die vollständige Kartenabnahme bleiben offen.

### Netto Marken-Discount Thüngersheim

Quelle: offizielles storeid=4371-PDF, Publikation 30.11.–05.12.2026, 83 physische Seiten. Das Artefakt verwendet KaufDA-Seiten ohne physische PDF-Seitenbindung; daher sind Produktmatches nur Vorabbelege.

| Seiten | unabhängige Sollkarten | Produktmatches | offen/ungebunden | Zusatzbefund |
|---|---:|---:|---:|---|
| 27–29 | 17 | 6 | 11 | Wein-, Fleisch- und Vorratskarten |
| 30–32 | 16 | 2 | 14 | Vorrat/Frühstück/Saucen |
| 33–35 | 22 | 8 | 14 | Getränke/Vorrat; keine Seitenbindung |
| 36–38 | 16 | 4 | 12 | zwei Rumvarianten nur needs-review |
| 39–41 | 11 | 1 | 10 | Gutschein-/Punkteaktionen separat |
| 42–44 | 0 Food | 0 | – | Service/Gutscheine/Hygiene |
| 45–47 | 0 Food | 0 | – | Drogerie/TV/Haushalt |
| 48–50 | 0 Food | 0 | – | Kleidung/Elektronik |
| 51–53 | 0 Food | 0 | – | Nonfood; Seiten 52–53 ab 03.12. |
| 54–56 | 0 am 30.11. | 1 ungebunden | – | 6 Foodkarten erst ab 03.12. |
| 57–59 | 19, erst ab 03.12. | 11 | 8 | zukünftige Super-Wochenend-Ausgabe |

Netto ist damit nicht vollständig abgenommen: Die physische Quelle ist erreichbar und vollständig abgegrenzt, aber die Parserkarten sind überwiegend nicht an konkrete PDF-Seiten gebunden. Historischer Feed und Veröffentlichungsblockade bleiben unverändert.


## Neuer unabhängiger Lidl-Abnahmebeleg (Freigabe 2026-11-30)

- Lidl-Seiten 20–21 wurden gegen das offizielle KW49-PDF geprüft. Seite 20 enthält acht Food-/Getränkekarten; das Artefakt bindet nur Butaris (2,99 €, 250 g, needs-review), sieben Karten fehlen. Seite 21 enthält keine Foodkarte, sondern Lidl-Plus-/Partner- und Streamingvorteile.
- Der Befund ergänzt die bereits dokumentierten Lidl-Seitenpakete. Unbekannte Layouts, fehlende Karten und der Filialnachweis für Am Güßgraben 2 bleiben offen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 22–23 (Freigabe 2026-11-30)

- Lidl-Seiten 22–23 wurden gegen das offizielle KW49-PDF geprüft. Seite 22 enthält eine Fin-Carré-Tafelschokolade; der Parser bindet diese Karte mit 0,65 €, 100 g und needs-review. Seite 23 enthält fünf benachbarte Tafelschokoladenkarten, darunter eine Lidl-Plus-Bedingung; alle fünf fehlen im Artefakt.
- Der Markt bleibt wegen fehlender Karten, unbekannter Layouts und offenem Filialnachweis unvollständig.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 24–25 (Freigabe 2026-11-30)

- Lidl-Seite 24 enthält neun Foodkarten; das Artefakt bindet drei (Bioland Käse, Milbona Weißkäse, Milbona Schmelzkäse-Aktion), zwölf Foodkarten fehlen. Benachbarte Lidl-Plus- und reguläre Preise bleiben getrennt.
- Lidl-Seite 25 enthält sechs Foodkarten und eine Nonfood-Plüschfigur; im Artefakt fehlen alle sechs Foodkarten.
- Der Markt bleibt wegen Kartenlücken, unbekannter Layouts und offenem Filialnachweis unvollständig. Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 26–27 (Freigabe 2026-11-30)

- Seite 26 enthält acht klare Favorina-Foodkarten; Seite 27 enthält zwei klare Foodkarten und drei Mischkarten mit Plüsch-/Nonfoodanteil, die needs-review bleiben. Der Parser bindet keine Karte dieser Seiten.
- Zwei reine Nonfoodkarten (Weihnachtsbaumkugel, Jute-Nikolaus-Sack) wurden ausgeschlossen. Lidl bleibt wegen fehlender Karten, Mischkarten und offenem Filialnachweis unvollständig.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 28–29 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die unabhängige Soll-Liste umfasst 13 Foodkarten: Seite 28 Salami Trio (120 g, 2,99 €), Gourmet-Salami (80 g, 1,99 €), französische Salami (200 g, 3,49 €), Paleta Serrana Reserva (ab 3,75 kg, 42,99 €; Lidl-Plus-Coupon −5 €) und Ziegenfrischkäse im Speckmantel (150 g, 3,99 €); Seite 29 Pizza (430/470 g, 3,29 €; Lidl Plus −17 %), frische gefüllte Eierteigware (250 g, 1,99 €), Pesto (190 g, 1,99 €), Stracciatella di Burrata (140 g, 1,99 €), Parmigiano Reggiano (100 g, 2,69 €), Tête de Moine AOP (400 g, 12,99 €), Vita d’Or Nussöl (250 ml, 3,49 €) und Carpaccio vom Rind (120 g, 3,99 €).

- Parserabgleich: 4 Zeilen auf Seite 28, davon 2 plausibel produkt-/preis-/packungsgebunden; die Ziegenfrischkäsezeile ist mit 5,00 € statt sichtbarer 3,99 € fehlgebunden, die Gourmet-Salami-Zeile ohne sichere Produkt-/Packungsbindung. Seite 29: 0 Parserkarten; 8 Foodkarten fehlen. Keine Karte wird ready.
- Offene Abweichungen: Paleta Serrana und alle acht Seite-29-Karten fehlen; die beiden uneindeutigen Seite-28-Zeilen bleiben needs-review. Die Originalquelle liefert die Sollwerte, nicht die Parserausgabe.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; die Lidl-Vollabnahme bleibt offen.
- Detailbeleg lokal: `/tmp/lidl-pages28-29-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 30–31 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die unabhängige Soll-Liste umfasst 16 Karten: Seite 30 sieben Fleisch-/Tiefkühlkarten (Schweinefilet 750 g/9,00 €, MSC-Hummer 325 g/Lidl Plus 8,99 € statt 9,99 €, Gänsebrust 1 kg/19,99 €, Knusperente 550 g/8,99 €, Kartoffelgratin 400 g/2,99 €, Hirschkeule 800 g–1,8 kg/16,00 €, australische Lammfilets 400 g/12,99 €); Seite 31 neun Wein-/Spirituosenkarten (0,75-l- bzw. 1,5-l-Gebinde und Bordeaux-Weinkiste 3 × 0,75 l mit den im Original sichtbaren Preisen 3,49–19,99 €).

- Parserabgleich: 0/16 Karten mit belastbarer Seitenbindung; alle 16 Karten fehlen im Artefakt.
- App-/Couponbedingungen, variable Gewichte und Alkoholregeln bleiben getrennt; keine Karte wird automatisch `ready`.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen Kartenlücken und offenem Filialnachweis unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages30-31-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 32–33 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Soll-Liste umfasst 16 Karten: Seite 32 acht Käse-/Feinkostkarten (Französische Käseplatte, Cheddar, Steirische Käsespezialitäten, weitere Käsespezialität, Camembert Creme, DULANO Entenbrust/Schweinefilet, Kochschinken, Gourmet Salami); Seite 33 acht Dessert-/Süßwaren-/Getränkekarten (MILBONA Dessert, Mousse au Chocolat, Schokoladenküchlein, Torrone, ANDALÖ Sanddornlikör, gefriergetrocknete Früchte, J.D. GROSS Schokolierte Früchte, Mini Sahne Dessert).

- Parserabgleich: Seite 32 0/8; Seite 33 4/8. Nur Schokoladenküchlein ist bei Produkt, Packung und Preis plausibel. Drei weitere Zeilen bleiben wegen falscher Packung, fehlendem Produktnamen oder falscher Produktbindung needs-review; zwölf Karten fehlen.
- Die Andalö-Karte ist als Alkoholkarte belegt und wird nicht ohne bestehende Alkoholregeln planungsbereit. Kein Karte wird automatisch `ready`.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen Kartenlücken und offenem Filialnachweis unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages32-33-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 34–35 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Soll-Liste umfasst 14 Karten: Seite 34 sechs Weine/Champagner (0,75 l, 4,99–55,00 €); Seite 35 Citadelle Gin (0,7 l/19,99 €), Label 5 Whisky (1 l/12,99 €), Old St. Croix Rum (0,7 l/36,99 €), Glenfarclas (0,7 l/59,99 €), zwei Ben-Bracken-Whiskys (0,7 l/29,99 € bzw. 69,99 €), Botte-del-Conti-Weinpaket (6×0,75 l/32,94 €) und Premium Sahnelikör Schokolade (0,7 l/7,99 €).

- Parserabgleich: 0/6 auf Seite 34 und 1/8 auf Seite 35. Die eine Sahnelikörzeile hat keinen Packungsbeleg und bleibt needs-review; 13 Karten fehlen.
- Die Seiten sind alkohol-/weinlastig. Gebinde, Alkoholbedingungen und bestehende Alkoholregeln bleiben getrennt; keine Karte wird automatisch `ready`.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen Kartenlücken und offenem Filialnachweis unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages34-35-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 36–37 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Soll-Liste umfasst 7 Karten: Comte de Senneval Champagner (0,75 l/21,99 €), Felix Solis Viña Albali (0,75 l/4,99 €), François Dubessy Pouilly-Fumé (0,75 l/11,99 €), Barista Pinotage (0,75 l/7,99 €), Cave St. Pierre Fendant (0,75 l/11,99 €), Tokaji Amethyst (0,5 l/5,59 €) und Heineken 5-Liter-Bierfass (5 l/12,99 €).

- Parserabgleich: 0/7 Karten mit belastbarer Seitenbindung; sieben Karten fehlen.
- Alkohol-, Gebinde- und Gültigkeitsbedingungen bleiben separat; keine Karte wird automatisch `ready`.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen Kartenlücken und offenem Filialnachweis unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages36-37-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 38–39 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Seite 38 liefert neun Sollkarten: Bon Gelati Hörnchen, Waffel-Sandwich-Eis, Gelatelli Protein Ice Bar, Bon Gelati Stieleis Mini, Bon Gelati Stieleis, Gelatelli Premium Eisbecher, Gelatelli Dessertgenuss Eis, Bon Gelati Eiscreme und Bon Gelati Eis Bourbon Vanille. Seite 39 enthält keine Foodkarte, sondern Beschäftigungs-/Serviceinhalt.

- Parserabgleich: 1/9 plausibel (Waffel-Sandwich-Eis), 1/9 needs-review wegen falschem Lidl-Plus-Preis (Bourbon Vanille 1,59 € statt 2,49 €), 8/9 fehlend.
- App-Preise bleiben an die jeweilige Karte gebunden; die Nonfood-/Service-Abgrenzung von Seite 39 ist bestätigt. Kein Karte wird automatisch `ready`.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen Kartenlücken und offenem Filialnachweis unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages38-39-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 40–41 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 9 Nonfoodkarten: Pflanzen, Töpfe und dekorative Weihnachtsartikel. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Die klare Nonfood-Abgrenzung wird nicht als Lebensmittel veröffentlicht. Die Seiten ersetzen keine Prüfung der offenen Food- und Layoutbereiche.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages40-41-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 42–43 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Seiten 42–43 ergeben 0 Foodkarten: Seite 42 Lidl-Fotoservice/Gutscheinaktion, Seite 43 CRIVIT-/LUPILU-Bekleidung sowie Online-/Versandhinweise. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Eindeutige Nonfood-/Servicekarten werden ausgeschlossen und nicht als Lebensmittel veröffentlicht. Diese Seiten ersetzen keine Prüfung der offenen Food- und Layoutbereiche.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages42-43-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 44–45 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 10 Nonfoodkarten: Gusseisen-/Edelstahltöpfe, Pfannen, Kochgeschirrsets, Schnellkochtopf und Organizer. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Eindeutige Haushaltskarten werden ausgeschlossen und nicht als Lebensmittel veröffentlicht. Diese Seiten ersetzen keine Prüfung der offenen Food- und Layoutbereiche.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages44-45-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 46–47 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 11 Nonfoodkarten: Raclette-Grill, Dunstabzugshaube, Vorratsdosen, Weinregal, Schneidebrett, Toaster, Wasserkessel, Backformen, Küchentuch-Set und Nicer Dicer. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Eindeutige Haushaltskarten werden ausgeschlossen und nicht als Lebensmittel veröffentlicht. Diese Seiten ersetzen keine Prüfung der offenen Food- und Layoutbereiche.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages46-47-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 48–49 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 11 Nonfoodkarten: Gusseisen-/Kochgeschirr, Tafelbesteck, Geschirrset, Mikrowelle, OptiGrill, Heißluftfritteuse und Küchenmaschine. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Eindeutige Haushalts-/Elektrokarten werden ausgeschlossen und nicht als Lebensmittel veröffentlicht. Diese Seiten ersetzen keine Prüfung der offenen Food- und Layoutbereiche.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages48-49-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 50–51 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 10 Nonfoodkarten: Reinigungsgeräte, Staubsauger, Raclette, Gefriergerät, Kaffee- und Kühlgeräte. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Eindeutige Haushalts-/Elektrokarten werden ausgeschlossen und nicht als Lebensmittel veröffentlicht. Diese Seiten ersetzen keine Prüfung der offenen Food- und Layoutbereiche.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages50-51-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 52–53 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 9 Nonfoodkarten: LED-Leuchtpanel, Schienen-/Deckenleuchten, Tisch-/Klemmleuchte, Solarstrahler, Wand-/Deckenleuchten und LED-Lampen. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Eindeutige Beleuchtungs-/Elektrokarten werden ausgeschlossen und nicht als Lebensmittel veröffentlicht. Diese Seiten ersetzen keine Prüfung der offenen Food- und Layoutbereiche.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages52-53-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 54–55 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 11 Nonfoodkarten: LUPILU-/ESMARA-Kinderbekleidung, Thermokleidung, Schuhe und Socken. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Eindeutige Bekleidungs-/Schuhkarten werden ausgeschlossen und nicht als Lebensmittel veröffentlicht. Diese Seiten ersetzen keine Prüfung der offenen Food- und Layoutbereiche.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages54-55-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 56–57 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 11 Nonfoodkarten: Weihnachtsdekoration, LED-Lichterkette, künstliche Bäume sowie STRENESSE-Bekleidung. Seite 57 gilt erst ab 03.12. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Eindeutige Dekorations-/Bekleidungskarten werden ausgeschlossen und nicht als Lebensmittel veröffentlicht. Die Datumsgrenze wird separat berücksichtigt.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages56-57-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 58–59 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 14 Nonfoodkarten: ESMARA-/ESMARA-MEN-Bekleidung, Schuhe und Socken. Beide Seiten sind erst ab 03.12. gültig. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Eindeutige Bekleidungs-/Schuhkarten werden ausgeschlossen und wegen des späteren Gültigkeitsbeginns nicht planungsbereit verwendet.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages58-59-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 60–61 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 7 Nonfoodkarten: Funktionsunterwäsche, Socken, Outdoor-Handwärmer, Skihelm, Skibrille und Handschuhe. Beide Seiten gelten erst ab 03.12. Der Parser liefert eine CRIVIT-Ski-Handschuhzeile; sie bleibt wegen Nonfood-Karte und fehleranfälligem Wortmatch `needs-review`.

- Eindeutige Sport-/Bekleidungskarten werden ausgeschlossen und nicht als Lebensmittel veröffentlicht. Die Datumsgrenze wird separat berücksichtigt.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages60-61-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 62–63 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 14 Nonfoodkarten: SANITAS-Heizkissen und Wärmedecken, Massagegeräte, Kinesiologie-Tapes, Bekleidung, Hausschuhe und Diagnosewaage. Beide Seiten sind erst ab 03.12. gültig. Der Parser liefert 0 Karten; es gibt keine Food-Lücke in diesem Paket.

- Eindeutige Gesundheits-/Sport-/Bekleidungskarten werden ausgeschlossen und nicht als Lebensmittel veröffentlicht. Die Datumsgrenze wird separat berücksichtigt.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages62-63-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 64–65 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten: Seite 64 zeigt vier SENSIPLAST-Gesundheits-/Haushaltskarten, Seite 65 eine Apple-Geschenkkarten-Cashback-Aktion und ein Vodafone/Lidl-Connect-Starterpaket. Diese Karten sind Nonfood bzw. Service. Die Angebote auf Seite 64 gelten erst ab 03.12.2026; die Seite-65-Aktionen sind ebenfalls keine Lebensmittelangebote. Der Parser liefert auf Seite 64 eine Wärmflaschenzeile mit 2,99 € und 2 l, klassifiziert sie aber wegen des falschen Matches 'reis' als food; sie bleibt needs-review. Seite 65 liefert 0 Parserzeilen.

- Keine Foodkarte fehlt in diesem Paket; die zusätzliche Fehlklassifikation wird nicht planungsbereit.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages64-65-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 66–67 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und neun Nonfoodkarten: Seite 66 zwei Matratzen sowie Spannbettlaken und Bettwäsche; Seite 67 Thermo-Rollo, Duo-Rollo, Plissee, Drehtürenschrank und Funktionsbett. Der Parser liefert 0 Karten. Das Paket enthält keine Food-Lücke.

- Eindeutige Online-/Haushalts-/Möbelkarten werden ausgeschlossen und nicht planungsbereit.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages66-67-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 68–69 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und elf Nonfoodkarten: Seite 68 fünf PARKSIDE-Werkzeug-/Akkukarten, Seite 69 sechs BAUFIX-Farbkarten. Der Parser liefert 0 Karten. Das Paket enthält keine Food-Lücke.

- Eindeutige Baumarkt-/Farbkarten werden ausgeschlossen und nicht planungsbereit.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages68-69-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 70–71 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt 0 Foodkarten und 13 Nonfood-/Servicekarten: sieben Reiseangebote auf Seite 70 sowie vier Reisen, eine Tropical-Islands-Tageskarte und eine Lidl-Fotos-Gutscheinaktion auf Seite 71. Der Parser liefert 0 Karten. Das Paket enthält keine Food-Lücke.

- Eindeutige Reise-/Freizeit-/Fotokarten werden ausgeschlossen und nicht planungsbereit.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages70-71-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 72–73 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt elf Foodkarten: Seite 72 Mandarinen/Clementinen (1,11 € je 1 kg), Speisekartoffeln (2,29 € je 2,5 kg), Cherrystrauchtomaten (2,99 €, mit Lidl Plus 2,79 €, je 500 g) und Himbeeren (1,79 € je 125 g); Seite 73 sieben Fleisch-/Fischkarten mit sichtbaren Preisen und Packungen. Alle Karten sind erst ab 03.12.2026 gültig. Der Parser liefert 0 Karten; damit fehlen 11 Foodkarten im Abgleich.

- Der Lidl-Plus-Preis der Tomaten wird als bedingter Kartenwert separat vom Normalaktionspreis geführt. Keine Karte wird vor dem Gültigkeitsbeginn planungsbereit.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages72-73-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 74–75 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt zehn Foodkarten und drei Nonfoodkarten auf Seite 74/75. Der Parser bindet Häagen-Dazs und Actimel plausibel, liefert eine Funny-Frisch-Zeile ohne Produktnamen und übersieht sieben Foodkarten. Zusätzlich werden VARTA-Batterien und JAWHARA-Parfum wegen des falschen Matches 'reis' als Food/needs-review ausgegeben. Alle Karten sind erst ab 03.12.2026 gültig.

- Die sieben fehlenden Karten, die unvollständige Funny-Frisch-Bindung und beide Nonfood-Fehlklassifikationen bleiben offen; keine davon wird ready.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages74-75-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seiten 76–77 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt acht Foodkarten und zwei Nonfoodkarten auf Seite 76; Seite 77 enthält keine Angebotskarten. Der Parser liefert 0 Karten; acht Foodkarten fehlen im Abgleich. Alle Foodkarten auf Seite 76 beginnen erst am 03.12.2026.

- Nonfood- und Spendenflächen werden ausgeschlossen und nicht planungsbereit.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt unvollständig.
- Detailbeleg lokal: `/tmp/lidl-pages76-77-audit.json`.


## Neuer unabhängiger Lidl-Abnahmebeleg, Seite 78 (Freigabe 2026-11-30)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-3bde78/ar/0?_ab=1&lf=HHZ). Die Sollprüfung ergibt drei Foodkarten (FOL EPI Käsescheiben 2,49 € je 210/235 g, 3 GLOCKEN Genuss Pur 1,88 € je 1 kg und TUC Cracker 0,79 € je 100 g) sowie vier Nonfoodkarten. Der Parser liefert 0 Karten; drei Foodkarten fehlen. Die Foodkarten gelten erst ab 04.12.2026 und sind am Zieltag nicht planungsbereit.

- Nonfoodkarten und die spätere Gültigkeit werden nicht als Lebensmittelangebote veröffentlicht.
- Mit Seite 78 ist die 78-seitige Lidl-PDF unabhängig seitenweise abgegrenzt; die Angebotskartenabdeckung ist weiterhin nicht vollständig.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/lidl-page78-audit.json`.


## Neuer unabhängiger Netto-Abnahmebeleg, Seiten 60–62 (Freigabe 2026-11-30)

Quelle: offizielles Netto-HZ49/2026-PDF für `storeid=4371`, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Die Sollprüfung ergibt 11 Foodkarten auf Seite 60/61 und acht Feuerwerkskarten als Nonfood auf Seite 61/62. Der Parserartefakt enthält zwar 108 Angebote, jedoch keine physische Seitenbindung (`sourcePageNumber=null` für alle Angebote). Deshalb werden keine Parserkarten als korrekt zugeordnet gezählt; die 11 Foodkarten bleiben offen. Gültigkeit der Foodkarten: 03.–05.12.2026, somit nicht planungsbereit am 30.11.

- Keine Produkt-/Preiszuordnung ohne Seitenbeleg; Netto bleibt `incomplete`.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/netto-pages60-62-audit.json`.


## Neuer unabhängiger Netto-Abnahmebeleg, Seiten 63–65 (Freigabe 2026-11-30)

Quelle: offizielles Netto-HZ49/2026-PDF für `storeid=4371`, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Die Sollprüfung ergibt 15 Foodkarten auf Seiten 64–65 und sieben Feuerwerkskarten als Nonfood auf Seite 63. Der Parserartefakt enthält 108 Angebote, jedoch keine physische Seitenbindung (`sourcePageNumber=null` für alle Angebote). Deshalb werden keine Parserkarten als korrekt zugeordnet gezählt; 15 Foodkarten bleiben offen. Die Karten gelten 03.–05.12.2026 und sind am Zieltag nicht planungsbereit.

- App-Preisfelder und Varianten werden nicht von Nachbarkarten übernommen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/netto-pages63-65-audit.json`.


## Neuer unabhängiger Netto-Abnahmebeleg, Seiten 66–68 (Freigabe 2026-11-30)

Quelle: offizielles Netto-HZ49/2026-PDF für `storeid=4371`, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Die Sollprüfung ergibt 14 Foodkarten, eine Nonfoodkarte und zwei separate PAYBACK-Aktionen. Seite 66 enthält sechs Produktkarten mit Extra-Punkten, Seite 67 Coca-Cola/Fanta, die Pokemon-Box und eine 6-/5-/4fach-Korbaktion, Seite 68 sieben Food-/Getränkekarten. Der Parserartefakt enthält 108 Angebote ohne `sourcePageNumber`; daher werden keine Karten als korrekt seitengebunden gezählt. Alle Karten gelten erst am 04./05.12.2026.

- PAYBACK-Produktpunkte und die einkaufsweite Korbaktion bleiben getrennte bedingte Vorteile; kein Preis wird automatisch reduziert.
- Netto bleibt wegen fehlender Seitenbindung `incomplete`.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/netto-pages66-68-audit.json`.


## Neuer unabhängiger Netto-Abnahmebeleg, Seiten 69–71 (Freigabe 2026-11-30)

Quelle: offizielles Netto-HZ49/2026-PDF für `storeid=4371`, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Die Seiten 69–71 enthalten keine konkreten Angebotskarten: Seite 69 Newsletter-/Gutschein-Hinweise, Seite 70 Netto-plus-App-Vorteile, Seite 71 allgemeine PAYBACK-Informationen. Der Parserartefakt liefert keine seitengebundenen Zeilen; es gibt in diesem Paket keine Food-Lücke.

- Service- und Programminformationen werden nicht als Produktangebote gezählt.
- Netto bleibt wegen fehlender physischer Seitenbindung `incomplete`.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/netto-pages69-71-audit.json`.


## Neuer unabhängiger Netto-Abnahmebeleg, Seiten 72–74 (Freigabe 2026-11-30)

Quelle: offizielles Netto-HZ49/2026-PDF für `storeid=4371`, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Die Seiten 72–73 enthalten zehn bedingte PAYBACK-Kategoriecoupons ohne konkrete Produktkarte; Seite 74 enthält eine Online-Digitalkamera und einen separaten Online-Rabattcode als Nonfood/Service. Der Parserartefakt hat keine physische Seitenbindung (`sourcePageNumber=null`); es werden keine Karten zugeordnet.

- PAYBACK-Aktionen bleiben eigenständige, bedingte Vorteile und werden nicht als Produktpreis veröffentlicht.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/netto-pages72-74-audit.json`.


## Neuer unabhängiger Netto-Abnahmebeleg, Seiten 75–77 (Freigabe 2026-11-30)

Quelle: offizielles Netto-HZ49/2026-PDF für `storeid=4371`, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Die Seiten 75–77 enthalten acht eindeutige Nonfoodkarten (Elektronik, Küche, Möbel, Betten) und eine separate Probierbox-Rabattaktion; Foodkarten sind nicht sichtbar. Der Parserartefakt hat keine physische Seitenbindung (`sourcePageNumber=null`), daher wird keine Karte zugeordnet.

- Keine Food-Lücke in diesem Paket; Netto bleibt wegen fehlender Kartenbindung `incomplete`.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/netto-pages75-77-audit.json`.


## Neuer unabhängiger Netto-Abnahmebeleg, Seite 78 (Freigabe 2026-11-30)

Quelle: offizielles Netto-HZ49/2026-PDF für `storeid=4371`, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Seite 78 enthält nur zwei Nonfoodkarten (Geschenkband sowie Wärmesohlen/Handwärmer) und keine Foodkarten. Der Parserartefakt hat keine physische Seitenbindung; die Seiten 79–83 sind bereits separat abgeglichen.

- Keine Foodkarte fehlt in diesem Paket; Netto bleibt wegen fehlender Kartenbindung `incomplete`.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/netto-page78-audit.json`.


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 25–29 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Die Sollprüfung ergibt 28 Foodkarten: Seite 25 sieben (Parser 4, drei fehlend), Seite 26 sechs (Parser 6), Seite 27 acht (Parser 8), Seite 28 sieben (Parser 6, Riesengarnelen fehlend), Seite 29 keine Foodkarte. Benachbarte Nonfoodkarten wurden nicht in den Fooddenominator aufgenommen. Alle Parserkarten bleiben needs-review; sichtbare Gültigkeitsgrenzen ab 04.12. bzw. Zukunftsseiten werden beachtet.

- Vier Foodkarten bleiben offen; keine neue Karte wird ready.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/aldi-pages25-29-audit.json`.


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 6–7 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Die Sollprüfung ergibt 16 Foodkarten: Seite 6 acht (Parser 6, zwei fehlend), Seite 7 acht (Parser 5, drei fehlend). Fünf Karten bleiben offen; variable Packungs-/Variantenfelder bleiben needs-review. Der Zeitraum 30.11.–05.12.2026 ist belegt.

- Keine neue Karte wird durch diese Dokumentation ready.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/aldi-pages6-7-audit.json`.


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 8–10 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Die Sollprüfung ergibt 24 Food-/Getränkekarten: Seite 8 acht (Parser 5, drei Weine fehlend), Seite 9 sieben (Parser 6, Vanillestange fehlend), Seite 10 neun (Parser 5, vier Karten fehlend). Die Ausgabe gilt 30.11.–05.12.2026; mehrdeutige Packungen bleiben needs-review.

- Acht Karten bleiben offen; keine neue Karte wird ready.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/aldi-pages8-10-audit.json`.


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 11–13 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seiten 11–13 enthalten 20 eindeutig erkennbare Nonfoodkarten (Spielzeug, Elektronik und Bekleidung) und keine Foodkarte. Der Parser liefert 0 Zeilen; es gibt in diesem Paket keine Food-Lücke.

- Eindeutige Nonfoodkarten werden ausgeschlossen und nicht planungsbereit.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg lokal: `/tmp/aldi-pages11-13-audit.json`.


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 14–15 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 14 enthält fünf Nonfoodkarten (UP2FASHION Flanell-Pyjama 12,99 €, UP2FASHION Pyjama 9,99 €, CRANE Thermosocken 6,99 €, RTL+ 25-€-Guthabenkarte 17,00 € nach 15-%-Rabatt und Flix 20-€-Guthabenkarte 21,25 € nach 15-%-Rabatt). Seite 15 enthält fünf Bekleidungs-/Schuhkarten (TOPCRAFT Arbeits-Fleecejacke 9,99 €, UP2FASHION Anti-Rutsch-Socken 3,99 €, UP2FASHION Pantoletten 6,99 €, CRANE Thermo-Jogginghose 8,99 € und UP2FASHION Pullover 9,99 €). Insgesamt 10 Nonfoodkarten, 0 Foodkarten; der Parser liefert 0 Zeilen für diese Seiten.

- Eindeutige Nonfoodkarten werden ausgeschlossen und nicht planungsbereit.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg: `/tmp/aldi-pages14-15-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 16–17 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 16 enthält sechs Nonfoodkarten (Warmhalteplatte, Tischdecken/-läufer, Vorratsdosen, Keramik-Utensilien und Citronensäure); Seite 17 enthält sieben Nonfoodkarten (Fondue/Raclette, Küchenhelfer, Getränke-Zubehör, Bräter, Schüsseln und Vakuumierprodukte). Insgesamt 13 Nonfoodkarten, 0 Foodkarten. Der Parser liefert keine Seite-17-Zeile, aber eine unbenannte 4,99-€-Zeile auf Seite 16 mit food-Match „butter“; diese Fehlklassifikation bleibt needs-review und ist nicht abnahmefähig.

- Eindeutige Nonfoodkarten werden ausgeschlossen; die false-positive Foodzeile wird nicht ready.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg: `/tmp/aldi-pages16-17-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 18–19 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 18 enthält fünf Nonfoodkarten (Heißluftfritteuse, Handrührgerät/Stabmixer, Fritteusenzubehör, Backpapier und Zimmerpflanzen); Seite 19 sieben Nonfoodkarten (Christbaumkerzen, Baumspitze, Weihnachtskugeln, Kokosmatte, Baumständer, Lichterkette und Aufbewahrungstasche/-box). Insgesamt 12 Nonfoodkarten, 0 Foodkarten; der Parser liefert auf beiden Seiten 0 Zeilen.

- Eindeutige Nonfoodkarten werden ausgeschlossen und nicht planungsbereit.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg: `/tmp/aldi-pages18-19-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 20–21 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 20 enthält acht Nonfoodkarten (Weihnachts-/Haushaltsartikel, Batterien und Karten); Seite 21 sechzehn Nonfoodkarten (Feuerwerk, Pflanzen, Kräuter und WORKZONE-Haushalts-/Sicherheitsartikel). Insgesamt 24 Nonfoodkarten, 0 Foodkarten; der Parser liefert auf beiden Seiten 0 Zeilen.

- Eindeutige Nonfoodkarten werden ausgeschlossen und nicht planungsbereit.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg: `/tmp/aldi-pages20-21-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 22–23 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 22: zehn Foodkarten (u. a. Landliebe H-Milch, Arla Buko/Skyr, Alpro, Müller, Melitta, Wiesbauer, Milkana, Ehrmann und Kinder Pinguí); Parser 9, Ehrmann Grand Dessert 0,44 € fehlt. Seite 23: acht Foodkarten (Pasta, Vollkornreis, Zwiebel-/Sauerbraten, Pflaumen, Jamon, Kürbiskernöl, Mini-Salami und Panettone); Parser 6, Gourmet Pflaumen 2,29 € und Panettone 5,99 € fehlen. Insgesamt 18 Sollkarten, 15 Parserzeilen, 3 fehlend; alle gelten erst ab 04.12. und bleiben needs-review.

- Keine Karte wird für den 30.11.-Feed ready.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg: `/tmp/aldi-pages22-23-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 2–3 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 2 enthält keine Angebotskarten. Seite 3 enthält sieben Foodkarten: Äpfel ALDIamo lose, Clementinen, Spitzpaprika rot, Granatapfel, Salatherzen Mini Romana, Kiwi Sungold und Bio-Karotten. Für alle Karten ist im Original ausschließlich ein „TAGES-FRISCHER PREIS“-Badge ohne Zahl sichtbar. Das Parserartefakt liefert sieben unbenannte numerische Zeilen, jedoch keinen unabhängigen numerischen Beleg und keine sichere Produkt-/Preisbindung; alle bleiben needs-review.

- Keine Preiszuordnung wird abgenommen oder ready gesetzt.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg: `/tmp/aldi-pages2-3-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Neuer unabhängiger ALDI-Abnahmebeleg, Seiten 4–5 (Freigabe 2026-11-30)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 4: acht Foodkarten, alle acht Preisanker im Parserartefakt vorhanden, aber ohne belastbare Produktnamen. Seite 5: sechs Foodkarten und zwei Nonfoodkarten (Perwoll, Purina One); Parser 4/6 Foodkarten. Heinz Tomato Ketchup 1,49 € und Dr. Oetker Backmischung 2,00 € fehlen. Alle Zuordnungen bleiben needs-review; keine ready-Freigabe wird aus diesem Paket abgeleitet.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg: `/tmp/aldi-pages4-5-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Abdeckungsstand nach Seitenpaketen

Die unabhängigen Pakete decken den offiziellen ALDI-Prospekt Seite 1 bis Seite 34 ab. Die Seitenabdeckung ist damit dokumentiert; die Kartenabnahme ist weiterhin nicht vollständig, weil konkrete Foodkarten fehlen oder Preis-/Produktbindungen nur needs-review sind. Diese Korrektur ersetzt keine Einzelbefunde und ändert keine Parserdaten.


## Diagnose: ALDI-Seite 16, „Butterdose“-Food-Match

Die unabhängige Karte ist eine CROFTON-Keramik-/Küchenutensilienkarte, nicht Lebensmittel. Die aktuelle Food-Suche matcht den Präfix „butter“ innerhalb „Butterdose“; deshalb entsteht eine prüfpflichtige Foodzeile. Das ist als Parserursache belegt, aber noch nicht behoben. Eine spätere Korrektur muss die Haushaltskomposita abgrenzen und per Regression testen; bis dahin bleibt die Zeile needs-review.


## Technischer Fix für ALDI-Seite 16

Die bestätigte Ursache „Butterdose“ → Food-Match `butter` wurde eng begrenzt behoben: Haushaltskomposita `Butterdose`, `Butterform`, `Butterschale`, `Butterglocke` und `Butterbehälter` werden nicht mehr als Butter-Foodterm gewertet. Eine Regression prüft, dass `CROFTON Butterdose, Keramik` nicht als food klassifiziert wird. Die vollständige Markt-/Kartenabnahme bleibt unabhängig davon offen.


## CI-Nachweis: technischer Butterdose-Fix

Der GitHub-Testlauf [#46455474178](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46455474178) ist auf `a8b5a52e14d30b381c450f77d5c0f677beea6a64` erfolgreich. Der Fix und die Regression sind damit technisch geprüft. Diese Prüfung ersetzt weder die unabhängige Kartenabnahme noch die vollständige Fünf-Markt-Freigabe.


## Neuer unabhängiger EDEKA-Quellennachweis (HTML)

Aus der offiziellen EDEKA-Angebotsseite wurden deterministisch 248 eindeutige `show_promotion`-Karten nach `promotion_id` extrahiert. Die Rohquelle belegt Namen, numerische Preise und Gültigkeitsenden (z. B. Salatgurke 0,69 €, Müllermilch 0,59 €, Toffifee 0,99 €, gültig bis 05.12.2026). Da die HTML-Seite keine Prospektseiten liefert, ersetzt dieser Nachweis keine physische Seiten-/Karten-Soll-Liste und keine unabhängige Foodklassifikation.

- Keine Karte wird allein aus dem HTML-Denom­inator ready gesetzt.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Detailbeleg: `/tmp/edeka-independent-summary.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Technischer Netto-Nachweis: Detail-URL enthält Prospektseite

Die unabhängige Artefaktprüfung zeigt 108 Netto-Angebote mit detailbezogenen KaufDA-URLs und `productId`; deren `page`-Parameter verteilt sich über die offiziellen Prospektseiten (u. a. 1, 8, 56 und 80), während `sourcePageNumber` bisher null war. Der neue eng begrenzte Parserpfad übernimmt die Seite nur aus einer KaufDA-Detail-URL mit `productId`; generische Suchseiten werden nicht als Kartenbeleg verwendet. Die Original-PDF-Abnahme und die vollständige Kartenprüfung bleiben erforderlich.


## CI-Nachweis: Netto-Seitenbindung

Der GitHub-Testlauf [#46456471684](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46456471684) ist auf `3564f0289282c227d614e29807c907048e1d25a4` erfolgreich. Der Parser-/Regressionsteil ist damit technisch geprüft; die unabhängige 83-Seiten-Kartenabnahme bleibt unverändert erforderlich.


## Kaufland DE5103 – Artefaktblocker (2026-11-30)

Das historische Artefakt bestätigt den Standort Nürnberger Straße 12, 97076 Würzburg-Grombühl (DE5103), ist fachlich aber nicht abnahmefähig: 59 Seiten und 447 Indexkarten wurden geladen, jedoch 0 Offers erkannt; `targetPageCount=0`, `imageOcrAttempted=0`, Preisfelder in den Reviewdaten fehlen, und die Reviewliste ist auf 396 Einträge gekürzt. Hinweise nennen fehlende Produkt-/Preiszuordnung im Viewerindex und unlesbaren PDF-Text. Das beweist weder „keine Angebote“ noch Vollständigkeit.

Erforderlich ist ein frisches Artefakt auf dem aktuellen PR-Head mit sichtbaren Seiten-/Kartenbelegen und vollständiger Rohdiagnostik. Andere Marktprüfungen sind davon unabhängig.


## Korrektur Netto-CI-Zuordnung (2026-11-30)

Die frühere Zuordnung nannte für den Netto-Fix die falsche Actions-Run-ID. Der exakte erfolgreiche Testlauf für Code-Head `3564f0289282c227d614e29807c907048e1d25a4` ist [Run #46457220030](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46457220030). [Run #46456471684](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46456471684) gehört zum vorherigen EDEKA-Dokumentations-Head `cc0a79fa4e5774bc297933a2814cf05c85b340bd`. Die technische Regression ist damit korrekt belegt; die unabhängige vollständige Netto-Kartenabnahme bleibt offen.


### Kaufland-Seitenbindung – gezielter Fix (2026-11-30)

Referenz ist der offizielle DE5103-Prospekt mit 57 PDF-Seiten, die vorhandenen
Sollbelege für PDF-Seiten 14–17 sowie das Artefakt
[15331886132 aus Run #46314838616](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46314838616/artifacts/15331886132).
Die bisherige Weitergabe verwendete die Viewer-Seitennummer als
`sourcePageNumber`; bei eingefügten `PROMOTION`-Seiten führte das zu falschen
PDF-Zuordnungen. Der Fix trennt nun `viewerPageNumber`, die navigierbare
`viewerPageUrl`/`sourcePage` und die physische `pdfPageNumber`/
`sourcePageNumber`. Die räumliche PDF-Preiszuordnung sucht weiterhin anhand der
physischen Seite; `evidence.source` bewahrt beide Seitennummern und die
Viewer-URL. Ein Regressionstest prüft eine Karte auf Viewer-Seite 17 gegen
PDF-Seite 14. DE4873 bleibt ohne unabhängigen DE5103-Beleg review-only.

Gezielte Kaufland- und Parser-Tests, Konfigurationsprüfung und
`git diff --check` bestanden. Die vollständige 57-Seiten-/Kartenabnahme bleibt
offen; kein all-check, kein Merge und kein Publish.


### Kaufland – unabhängige Soll-Liste PDF-Seiten 2–3 (2026-11-30)

Quelle: offizieller DE5103-Prospekt, 57 Seiten, PDF-Hash laut `manual-audit/original-source-manifest-2026-11-30.json`; physische PDF-Seiten 2 und 3. Die folgenden Karten wurden unabhängig aus dem PDF-Text und der räumlichen Spaltenanordnung abgelesen. Mengenpreise und XTRA-Bedingungen bleiben getrennte Preisfelder.

| PDF-Seite | Karte | Produkt | Packung | Normalpreis | Aktionspreis/Bedingung |
|---:|---:|---|---|---:|---|
| 2 | 1 | Tafeläpfel, Kl. I | 2-kg-Beutel | 3,79 € | 1,99 € |
| 2 | 2 | Spitzpaprika rot, Kl. I | 500-g-Packung | 2,49 € | 1,79 € |
| 2 | 3 | Kerrygold Butter/Extra | 200-g-Becher oder 250-g-Packung/Becher | – | 1,49 € |
| 2 | 4 | Müller Milchreis/Kokosmilch-Reis/Grießpudding | 160–200-g-Becher | – | 0,44 € |
| 2 | 5 | K-Classic Mini-Mozzarella | 245-g-Packung, 125 g Abtropfgewicht | 1,29 € | 0,99 € |
| 2 | 6 | K-Classic Hirtenkäse | 250-g-Packung | 1,59 € | 1,19 € |
| 2 | 7 | CORNY Riegel | 96–150-g-Packung | 2,39 € | 1,79 € |
| 2 | 8 | Müllermilch | 400-ml-Flasche, zzgl. Pfand | – | 0,69 € |
| 2 | 9 | FERDI FUCHS Mini-Würstchen | 48–130-g-Packung | – | 1,11 € |
| 3 | 1 | RAMA pflanzliches Streichfett | 400–450-g-Becher | – | 1,29 € |
| 3 | 2 | BIRKEL Nudeln | 400–500-g-Packung | – | 1,29 € / 0,99 € ab 4 / 0,89 € ab 6 |
| 3 | 3 | CHIO Chips | 150-g-Packung | 1,99 € | 0,99 € |
| 3 | 4 | FROSTA Fertiggericht | 450–500-g-Beutel | 2,59 € | 2,29 €; XTRA-Bedingung separat, Preis im Text nicht eindeutig |
| 3 | 5 | PHILADELPHIA Frischkäsezubereitung | 100–195-g-Packung | 1,11 € | 0,99 €; XTRA-Bedingung separat |
| 3 | 6 | ROUGETTE Grill-/Ofenkäse | 180-g-Packung | – | 2,49 € |
| 3 | 7 | OATLY Haferdrink Barista | 1-l-Packung | 2,55 € | 1,79 € |
| 3 | 8 | ORO DI PARMA Tomaten/Pizzasauce/Tomatenmark | 200-g-Tube oder 400-g-Dose | – | 1,29 €; XTRA 1,11 € separat |

**Abgleichstatus:** 17 unabhängige Sollkarten erfasst (9 auf Seite 2, 8 auf Seite 3). Ein gleichzeitiger aktueller Marktartefakt-Auszug für diese physischen Seiten liegt im öffentlichen Checkout nicht vor; deshalb werden keine Parserkarten als bestätigt, fehlend oder falsch zugeordnet behauptet. Nächster Prüfschritt: den Kaufland-DE5103-Marktartefaktlauf gezielt auf `pdfPageNumber=2,3` filtern und jede Karte gegen diese Liste abgleichen. Bis dahin bleiben die 17 Karten fachlich offen; DE4873-Links sind kein Standortbeleg.


### Kaufland – Seiten 2–3 Artefaktabgleich und Preis-Sicherheitsfix

Der aktuelle Kaufland-Marktbeleg [Artefakt 15327630847](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15327630847) aus Lauf [#46304199701](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701) wurde gegen die unabhängige Soll-Liste der physischen PDF-Seiten 2–3 gefiltert. Seite 2 enthält 9 Sollkarten; das Artefakt enthält 0 Karten mit `sourcePageNumber=2`: 9 fehlen. Seite 3 enthält 8 Sollkarten; das Artefakt enthält 1 Karte, OATLY Haferdrink Barista. Diese Karte ist nicht korrekt zugeordnet: Das Artefakt führt 1,66 € als aktuellen Preis und 1,79 € als vorherigen Preis, während die Karte sichtbar 2,55 € regulär, 1,79 € Aktionspreis und einen zweiten Rabattanker 1,66 € ohne räumlich eindeutige XTRA-Bedingung zeigt. Damit sind 0/17 Karten korrekt planungsbereit; 16 fehlen und 1 ist ein bestätigter Preis-/Bedingungsfehler.

Der Parser behandelt seit Commit `3359a22bf8c211498ca314736f5e0219b40c4ea4` beziehungsweise der Escape-Korrektur `d557a2b931428579acaa8327e8ae8c67ea5ef1c8` mehrere Rabattpreise ohne eindeutige XTRA-/Bedingungszuordnung fail-closed als `needs-review`, statt einen Preis zu erfinden. Regressionstest und lokale Gesamtprüfungen sind grün; die Remote-Testprüfung folgt über den PR-Head. DE4873 bleibt allein ohne Standortbeleg und wird nicht freigegeben.


### Lidl – unabhängiger Seitenblock PDF 72–73

Quelle: offizieller Lidl-KW49/2026-PDF, 78 Seiten. Die Seiten sind im Prospekt mit `Ab Do. 3.12. bis Sa. 5.12.` gekennzeichnet und liegen damit innerhalb der Angebotswoche, aber nicht am Planungstag 30.11. Die unabhängige Soll-Liste umfasst 11 Lebensmittelkarten; der Lidl-Marktbeleg aus Lauf [#46304199701](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701), Artefakt [15326538618](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15326538618), enthält für `sourcePageNumber=72,73` 0 Parserzeilen.

| PDF-Seite | Produkt | Packung | Aktionspreis | Bedingung |
|---:|---|---|---:|---|
| 72 | Mandarinen/Clementinen | 1 kg | 1,11 € | ab 03.12. |
| 72 | Deutsche Speisekartoffeln | 2,5 kg | 2,29 € | ab 03.12. |
| 72 | Cherrystrauchtomaten | 500 g | 2,99 € / 2,79 € | Lidl Plus für 2,79 € |
| 72 | Himbeeren | 125 g | 1,79 € | ab 03.12. |
| 73 | METZGERFRISCH Hähnchen-Hackfleisch | 800 g | 4,99 € | ab 03.12. |
| 73 | FISCHERSTOLZ MSC Thunfisch Filetportionen | 200 g | 4,49 € | ab 03.12. |
| 73 | METZGERFRISCH Frisches T-Bone Steak | ca. 445 g | 9,79 € | kg-Preis 21,99 € |
| 73 | METZGERFRISCH Cevapcici | 800 g | 6,99 € | ab 03.12. |
| 73 | METZGERFRISCH Cordon Bleu-Schnitte | 1 kg | 6,99 € | ab 03.12. |
| 73 | METZGERFRISCH Frisches Schweinegeschnetzeltes | 800 g | 4,99 € | ab 03.12. |
| 73 | METZGERFRISCH Frische Hähnchen-Oberkeulen-Minutensteaks | 360 g | 3,33 € | ab 03.12. |

Ergebnis: 11 bestätigte fehlende Foodkarten für diesen Seitenblock; keine zusätzliche Parserkarte und keine falsche Zuordnung in diesem Artefaktauszug. Die Lidl-Plus-Tomatenpreise bleiben als getrennte bedingte Preise modelliert. Die 52 unbekannten Layoutseiten und der Filialnachweis für Am Güßgraben 2 bleiben unabhängig davon offen.


### Lidl – unabhängiger Seitenblock PDF 39–42 (2026-12-01)

Quelle: offizielles Lidl-KW49/2026-PDF, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`, 78 Seiten. Die unabhängige Textlagenprüfung grenzt vier Seiten ab: Seite 39 ist redaktionell (Energie/jobs.lidl.de) und enthält 0 Karten; Seite 40 enthält drei Pflanzenkarten, Seite 41 sechs weitere Pflanzenkarten und Seite 42 zwei Lidl-Fotos-Gutschein-/Fotoproduktkarten. Alle elf sichtbaren Karten sind eindeutig Nonfood bzw. Service; Food-Sollkarten: 0.

Der erfolgreiche Tests-Lauf [#46612659244](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46612659244) veröffentlichte kein Marktartefakt. Deshalb wird kein Parserkartenabgleich behauptet; unbekannte Layouts bleiben `needs-review` und tragen nicht zur Vollständigkeit bei. Ereignisbeleg: [2026-12-01-lidl-pages39-42-food-boundary.json](./events/2026-12-01-lidl-pages39-42-food-boundary.json), Commit `3b34de92b2b79cee9b696445466fa79f80b6468c`.

Ergebnis dieses Pakets: 0 Foodkarten, 0 neue `ready`-Angebote, keine Änderung an Parser- oder Sicherheitsregeln. Die vollständige Lidl-Kartenabdeckung und die Fünf-Markt-Abnahme bleiben offen.


### Lidl – unabhängige Nonfood-Abgrenzung PDF-Seiten 50, 65–66, 70–71 und 77 (2026-12-01)

Quelle: offizielles Lidl-KW49/2026-PDF, SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`. Die geprüften Seiten enthalten keine Lebensmittelkarten: Seite 50 vier Elektronik-/Haushaltskarten; Seite 65 zwei Gutschein-/Telekomaktionen; Seite 66 vier Matratzen-/Haushaltskarten; Seiten 70–71 sieben Reiseangebote sowie Reise-/Tropical-Islands-/Lidl-Fotos-Angebote; Seite 77 eine redaktionelle Spendeninformation. Food-Sollkarten: 0 für alle sechs Seiten.

Der erfolgreiche Tests-Lauf [#46612659244](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46612659244) und der nachfolgende Dokumentationslauf lieferten kein Marktartefakt. Deshalb wird kein Parserabgleich behauptet; diese Seiten dürfen nicht als Beleg für vollständige Lidl-Abdeckung dienen. Ereignisbeleg: [2026-12-01-lidl-pages50-65-66-70-71-77-food-boundary.json](./events/2026-12-01-lidl-pages50-65-66-70-71-77-food-boundary.json), Commit `d9fe8023ea88a73d7f7a2a86baea0efb27c744ac`.

Ergebnis: 0 Foodkarten, 0 neue `ready`-Angebote. Die unabhängige Lidl-Vollabnahme und der Gesamtfeed bleiben offen.
