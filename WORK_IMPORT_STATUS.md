# Vorratskompass-Angebotsfeed – aktuelle Übergabe

Stand: 2026-11-29 · Branch: `codex/offer-feed-unified` · PR [#23](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23) bleibt Draft.

## Dokumentationsstand nach Netto-Quellenkorrektur

Quellenkorrektur-Commit: [`2267b94deedd511ddad1c7c3287b79f5fa1bfeb0`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/2267b94deedd511ddad1c7c3287b79f5fa1bfeb0); der aktuelle Dokumentations-Head enthält zusätzlich diese Übergabeaktualisierung. Die beiden automatisch ausgelösten Dokumentations-/Testschecks [#46320304321](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46320304321) (push) und [#46320307708](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46320307708) (Pull Request) sind erfolgreich. Diese Checks prüfen den Dokumentationsstand; sie sind kein neuer fachlicher all-check.

## Aktueller Prüfstand

- Beleg-CI [#46318525661](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46318525661) und Push-Check [#46318523178](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46318523178) auf diesem Dokumentationsstand: erfolgreich.
- Dokumentationssnapshot vor dieser Aktualisierung: PR-Head `e33caf00bf3b2cddf11c2f0d7e0af7174e5ef15e` (reiner Doku-Commit; kein neuer fachlicher Lauf).
- Fachlicher Code-Head des letzten All-checks: `c42c24b4885128b39b177fd0a51ad45327ea53c9`.
- Letzter fachlicher all-check: [#46314838616](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46314838616), `scope=all-check`, `target_date=2026-11-30`; alle fünf Marktjobs und `verify-feed` erfolgreich, `publish` übersprungen.
- Laufwerte: `recognizedOfferCount=819`, `foodOfferCount=403`, `uncertainCount=480`, `planningReadyOfferCount=194`, `targetCardCount=0`, `targetPageCount=195`, `incompleteMarketCount=5`, `completenessStatus=incomplete`, `reviewItemsTruncated=true`.
- CI [Tests #46317654810](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46317654810) und Push-Check [#46317650207](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46317650207) auf diesem Dokumentationssnapshot waren erfolgreich; sie ersetzen keinen neuen fachlichen all-check.
- Der Lauf belegt technische Verify, aber keine vollständige unabhängige Fünf-Markt-Abnahme. Historischer Feed unverändert; kein Feed veröffentlicht.

Historischer Code-Head: [`c9b9396e487cc56795be80748682f0768fd3ae94`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/c9b9396e487cc56795be80748682f0768fd3ae94). Der lokale Checkout enthält zusätzlich die lokale Dokumentationsfortschreibung.

Historischer all-check [#46309809367](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46309809367) lief auf Remote-Head `be02e841d95f9e12c3d70bcee0cbe3c99cbc0755`, endete mit `failure` und ist **kein** Montag-Abnahmelauf: Obwohl TinyFish `target_date=2026-11-30` beabsichtigte, zeigt der `select-markets`-Log `TARGET_DATE:` leer; der Workflow setzte deshalb `planning_date=2026-11-29`. Netto brach ohne gültigen Treffer ab; `verify-feed` und `publish` wurden übersprungen. Ein korrigierter TinyFish-Versuch hängt bei der Navigation und hat noch keine Run-ID; kein dritter Versuch.

Historischer all-check [#46311227687](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46311227687) lief auf `bb77532a43f7f739684148447070fad27570fc8c` mit `TARGET_DATE=2026-11-30`. Alle fünf Marktjobs und `verify-feed` waren erfolgreich, `publish` wurde übersprungen. Das verifizierte Artefakt [15330231645](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46311227687/artifacts/15330231645) meldet `recognizedOfferCount=818`, `foodOfferCount=403`, `uncertainCount=480`, `planningReadyOfferCount=194`, `planningReviewOfferCount=209`, `targetCardCount=0`, `incompleteMarketCount=5` und `completenessStatus=incomplete`. Technische Verifikation ist bestanden; die unabhängige Fünf-Markt-Abnahme bleibt offen.

Der anschließende Lidl-Fix [`c9b9396e`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/c9b9396e487cc56795be80748682f0768fd3ae94) rekonstruiert Produktnamen wie `FUNNY-FRISCH` trotz eingeschobener `UVP`-/Rabattmarker und ignoriert Packungszeilen als Namen. Lokale Tests und Validierung sind grün; dieser Fix ist noch nicht Bestandteil von all-check #125. Kein zweiter Lauf wird automatisch gestartet.

## Historische technische Prüfstände

[all-check #46308126759](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46308126759) · `scope=all-check` · `target_date=2026-11-30` · Code-Head `d0e479340fe48d4a87be74ebf86a2f25bfb473f7`. Alle fünf Marktjobs und `verify-feed` erfolgreich, `publish` übersprungen; der Feed bleibt fachlich unvollständig. Der anschließende Lidl-Namensfix ist jetzt in `c6c919aebba2a9b64cde02a76dd8d1cb82f2c314` enthalten, aber noch nicht durch einen all-check geprüft.

Der automatische Actions-Testlauf [#46309248006](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46309248006) auf `c6c919aebba2a9b64cde02a76dd8d1cb82f2c314` ist erfolgreich. Der manuell ausgelöste Lauf [#46308812826](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46308812826) lief dagegen auf `main` (`e1640209…`) und scheiterte bei Netto (kein gültiger Treffer) und Kaufland (offers[1] ohne gültigen Kern-/Standortstatus); er ist kein Prüfstand für PR #23.

Nach dem Lidl-Layoutfix `0b4dcc1`, dem Nonfood-Fix `544eb96` und dem Folgefix
`b312278`/Remote `c6c919a` (hyphenierte Produktzeilen werden verbunden,
Grundpreis- und generische Sortenzeilen nicht als Produktnamen gewählt)
bestehen die lokalen
Prüfungen (`npm test`, `npm run validate`, `git diff --check`). `4bfe233` ist
noch nicht Bestandteil des letzten all-check-Laufs und wurde daher noch nicht durch
Actions geprüft. Der GitHub-Connector allein kann Workflow-Läufe lesen, stellt
aber keine `workflow_dispatch`-Operation bereit; die lokale CLI-Anmeldung war
ebenfalls nicht verwendbar. Die fachliche Abnahme- und Veröffentlichungssperre
bleibt unverändert.

Der erste TinyFish-Dispatch [Run #46303821178](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46303821178)
lief noch auf dem alten Remote-Head und zählt nicht als Fixprüfung.

Feed-Artefakt [15328901006](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46307035391/artifacts/15328901006): `marketCount=5`, `loadedCardCount=1111`, `recognizedOfferCount=819`, `foodOfferCount=405`, `uncertainCount=483`, `rejectedCount=155`, `unrecognizedCount=279`, `targetCardCount=0`, `planningReadyOfferCount=193`, `planningReviewOfferCount=212`, `reviewItemsTruncated=true`, `incompleteMarketCount=5`, `completenessStatus=incomplete`.

| Markt | Artefakt | Aktueller Beleg | Sperre |
|---|---|---|---|
| ALDI SÜD Zellingen | [15328108041](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46307035391/artifacts/15328108041) | offizieller Prospekt, 34/34 Seiten, 198 Kartenfelder, 195 erkannt, 92 Food | Detailbelege auf Seite 1 und 24 offen |
| Lidl Zellingen | [15328287533](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46307035391/artifacts/15328287533) | offizielles PDF, 78/78 Seiten, 108 Kartenfelder, 92 erkannt, 32 Food | 62 unbekannte Layouts, 300 ungeordnete Preisanker; Seiten 72–78 weiterhin lückenhaft |
| EDEKA Zellingen | [15328860346](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46307035391/artifacts/15328860346) | offizielle Marktseite, 248 Karten erkannt, 123 Food | keine unabhängige Prospekt-Soll-Liste |
| Netto Thüngersheim | [unabhängiger PDF-Evidenzbeleg](manual-audit/netto-2026-11-30-independent.json) | offizielles PDF, 83/83 Seiten, 30.11.–05.12.2026, `storeid=4371` = Am Straßacker 1, SHA `0cc05fd3…c903c`; 419 räumliche Preisanker auf 74 Seiten | Kartenrollen und PDF↔Parser-Abgleich noch `needs-review`; letzter Parserstand war KaufDA-Kachelquelle |
| Kaufland Grombühl | [15328681591](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46307035391/artifacts/15328681591) | offizieller Viewer DE5103, 59 Seiten, 447 Kartenfelder, 184 erkannt, 165 Food | DE4873-Links im DE5103-Prospekt werden nicht pauschal verworfen; Karten-/Preisabgleich offen |

EDEKA-Zusatzbeleg: Clementinen, 2,3-kg-Kiste, 3,49 € regulär bzw. 2,99 €
EDEKA-App, maximal drei Kisten; Gültigkeit 29.11.–05.12. Die 113 übrigen
prüfpflichtigen Karten verhindern weiterhin die Vollabnahme.

## Netto-Quelle korrigiert – 2026-11-29

Die offizielle Netto-Quelle ist erreichbar und gesichert: [Viewerseite](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371) → [barrierefreies PDF](https://view.publitas.com/100989/3576546/pdfs/3ee86651-66d9-4bac-a223-ae60bc2037d3.pdf?response-content-disposition=attachment%3B+filename%2A%3DUTF-8%27%27hz49_kisa.pdf), 83 Seiten, gültig 30.11.–05.12.2026, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`. Die offizielle Filialseite [4371](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371) bestätigt Am Straßacker 1, 97291 Thüngersheim und verlinkt den Montag-Prospekt; der Zielmarkt ist damit eindeutig.

Der neue [parserunabhängige Evidenzbestand](manual-audit/netto-2026-11-30-independent.json) enthält alle 83 Seiten, 74 Seiten mit Preisanker-Evidenz und 419 räumlich gruppierte Kandidaten (216 Food-Kandidatenseiten, 155 Nonfood-/Service-, 48 gemischt/unklar). Kandidaten bewahren Seiten-/Bounding-Box-Belege; Produkt, Packung sowie Normal-/Aktionspreis bleiben bei nicht eindeutiger Kartengrenze `needs-review`. Der historische Parserlauf ist nicht seitenvergleichbar (`loadedPageCount=0`, KaufDA-Kacheln statt PDF-Karten). Netto ist daher nicht mehr `unavailable`, aber weiterhin `incomplete`; kein All-check wurde gestartet.

## Netto-Abgleichspaket Seiten 4–5

Die Original-PDF-Seiten 4 und 5 wurden visuell abgeglichen: 14 getrennte Food-Karten, davon 5 im historischen Parserartefakt vorhanden und 9 bestätigt fehlend. Seite 4: Passionsfrüchte und Erdbeeren erkannt; Ananas, Mango, Bananen, Avocado und Himbeeren fehlen. Seite 5: Gurken, Snackradieschen und Tomaten stimmen bei Produkt, Packung und Preis; Eisbergsalat, Champignons, Chinakohl und Hokkaido fehlen. Die beiden Seite-4-Treffer bleiben needs-review, weil der historische Lauf nur KaufDA-Kacheln ohne PDF-Kartenbeleg enthielt. Details stehen in der Abnahmedatei. Netto bleibt incomplete; kein All-check wurde gestartet.

## Kaufland-Klarstellung: gleiche Angebotslogik, getrennte Herkunft

Die bestätigte Gleichheit der sichtbaren Angebote ändert nichts an der technischen Extraktion: Karten mit einem HTTPS-Link von `filiale.kaufland.de` werden im validierten offiziellen DE5103-Prospekt gemeinsam verarbeitet; ein eingebetteter Detail-Link mit `DE4873` wird dabei nicht als Karte verworfen. Die Herkunft bleibt jedoch getrennt dokumentiert. `parseKauflandFlyerPayload` akzeptiert weiterhin nur die offizielle Viewer-/Regionsbindung `DE_de_KDZ1_5103_D49`/`5103`; ein DE4873-Link allein wird nicht als Standortbeleg für Nürnberger Straße 12 gewertet. Damit werden beide Märkte in der Angebotslogik gleich behandelt, ohne eine nicht belegte Filialzuordnung zu behaupten. Eine eigenständige DE4873-Ausgabe bleibt für den Zielmarkt unmaßgeblich.

## Netto-Abgleichspaket Seiten 8–9

Die unabhängige Sichtprüfung bestätigt 16 Fleisch-/Wurstkarten. Der historische Parser enthält 9: Seite 8 sieben, Seite 9 zwei. Bestätigt fehlend sind Hähnchen-Innenfilet, österreichische Wurstspezialitäten, Gutfried Geflügelfleischwurst, Südtiroler Markenspeck, Tulip Frühstücksfleisch, Bockwurst und Schinkenwürfel. Rinder-Hackfleisch bleibt wegen fehlerhafter Parserpackung needs-review; Tulip-Aktionspreis wurde nicht geraten. Details stehen in der Abnahmedatei. Netto bleibt incomplete; kein All-check wurde gestartet.

## Abgeschlossener begrenzter Abgleich: ALDI PDF-Seite 5

[Abnahmebeleg](manual-audit/acceptance-2026-11-30.md) und [ALDI-Artefakt 15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065) belegen acht sichtbare Karten. Vier Food-Karten stimmen direkt über `sourcePageNumber=5` überein: Iglo Schlemmerfilet 2,49 € / 380 g, Iglo Rahm-Spinat 1,79 € / 750 g, Fuze Tea 0,99 € / 1,25 l und Melitta Filterkaffee 4,99 € / 500 g. Dr. Oetker Backmischung und Heinz Ketchup fehlen; Perwoll und Purina One wurden korrekt nicht als Food ausgegeben. Die übrigen 32 ALDI-Seiten bleiben ungeprüft.

Die Roh-ZIPs des [Gesamtfeeds 15319564621](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319564621) und des [ALDI-Laufs 15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065) wurden extrahiert und direkt geprüft. Das bestätigt die Feedmetriken sowie die zwei fehlenden Food-Karten.

Die anschließende Stichprobe der offiziellen ALDI-PDF-Seite 6 ist in der Abnahmedatei dokumentiert: 8 sichtbare Karten, 6 im Artefakt, Trolli Fruchtgummi und Biscotto Spritzgebäck fehlen; Riesen/Werther’s bleibt wegen Variantenpackung `needs-review`. Die übrigen 27 ALDI-Seiten sind ungeprüft.

Die nächste Stichprobe der offiziellen ALDI-PDF-Seite 7 ist ebenfalls dokumentiert: 8 sichtbare Karten, 5 im Artefakt, Pesto, Pfirsiche/Birnen und Fruchtaufstrich fehlen; Fleischgericht und Rehmedaillons/Rehgulasch bleiben wegen Variantenpackungen `needs-review`. Die übrigen 26 ALDI-Seiten sind ungeprüft.

Die Stichprobe der offiziellen ALDI-PDF-Seite 8 ist dokumentiert: 10 sichtbare Karten, davon 6 Lebensmittelkarten im Artefakt und 4 Weinangebote außerhalb des Food-Angebotsteils. Die Weinzuordnung bleibt als Getränke-Review offen; 25 ALDI-Seiten sind ungeprüft.

Die Stichprobe der offiziellen ALDI-PDF-Seite 9 ist dokumentiert: 7 Kartenfelder, 6 technisch vertreten; Vanillestange fehlt und Kornschatz bleibt wegen fehlender Packungsgröße `needs-review`. 24 ALDI-Seiten sind ungeprüft.

Die Stichprobe der offiziellen ALDI-PDF-Seite 10 ist dokumentiert: 9 Karten, 5 erkannt; H-Milch bleibt wegen mehrerer Preisanker ungeklärt, Jaffa Cake, alkoholfreier Winterpunsch und Glühwein fehlen. 23 ALDI-Seiten sind ungeprüft.

ALDI-PDF-Seite 11 wurde als Nichtlebensmittelseite abgegrenzt: 7 Spielzeug-/Buchkarten, keine Food-/Getränkekarte und folgerichtig keine Food-Angebote im Artefakt. 22 ALDI-Seiten bleiben ungeprüft.

ALDI-PDF-Seite 12 wurde ebenfalls als reine Nichtlebensmittelseite abgegrenzt (Spielzeug, Fanartikel, Elektronik); keine Food-/Getränkekarte und keine Food-Angebote im Artefakt. 21 ALDI-Seiten bleiben ungeprüft.

ALDI-PDF-Seite 13 wurde als reine Bekleidungs-/Schuhseite abgegrenzt; keine Food-/Getränkekarte und keine Food-Angebote im Artefakt. 20 ALDI-Seiten bleiben ungeprüft.

ALDI-PDF-Seiten 14–15 wurden als reine Nichtlebensmittelseiten abgegrenzt (Schlaf-/Arbeitsbekleidung, Socken, Geschenkkarten); keine Food-/Getränkekarten und keine Food-Angebote im Artefakt. 18 ALDI-Seiten bleiben ungeprüft.

ALDI-PDF-Seiten 16–21 wurden gemeinsam als Nichtlebensmittelbereich abgegrenzt (Haushaltswaren, Küchenzubehör, Werkzeuge, Deko, Pflanzen, Spielzeug und Silvester-/Gartenartikel); keine Food-/Getränkekarten. 12 ALDI-Seiten bleiben ungeprüft.

ALDI-PDF-Seiten 22–23 sind als Lebensmittelblock vollständig abgeglichen (15/15 Karten im Artefakt, aber `needs-review` wegen fehlender Vergleichspreise). Seite 24 enthält 10 sichtbare Karten, davon nur 4 im Artefakt; sechs Karten bleiben offen. 9 ALDI-Seiten sind noch ungeprüft.

ALDI-PDF-Seiten 30–34 wurden als Drogerie-/Service-/Telekommunikationsseiten abgegrenzt; keine Food-/Getränkekarten. Der offene ALDI-Rest konzentriert sich damit auf die gemischten Lebensmittel-/Getränkeseiten 25–29.

Der Lebensmittelblock 25–29 ist dokumentiert. Die Zahlen für Seite 25–27 und
Seite 28 stammen aus dem alten Artefakt von Lauf `#46285594863`; Seite 28 war
darin noch als 6/7 beziehungsweise vier Parserkarten gezählt. Nach dem lokalen
Layout-Sicherheitsfix wird diese Seite erst im nächsten Actions-Lauf neu bewertet;
die alte Zählung ist kein aktueller Parsernachweis. Seite 29 hat keine Food-Karte.

Lidl-Seite 20 wurde als zusätzliche Stichprobe abgeglichen: 8 Karten sichtbar, im verfügbaren Seitenartefakt nur Butaris erkannt. Milka, Tillman’s Toasty und Aoste fehlen; fünf Alkohol-/Weinkarten bleiben `needs-review`. Die 62 unbekannten Lidl-Layouts und 300 ungeordneten Preisanker bleiben offen.

Lidl-Seiten 21–22 sind zusätzlich abgegrenzt: Seite 21 enthält keine
Lebensmittelkarte; Seite 22 enthält eine Fin-Carré-Karte (100 g, 0,65 € statt
0,79 €), die im Artefakt vorhanden und `needs-review` ist. Die 62 unbekannten
Layouts und 300 ungeordneten Preisanker bleiben offen.

Lidl-Seite 23 ist unabhängig als fünf Schokoladenkarten abgegrenzt (0,75–1,69 €,
eine Karte mit Lidl Plus). Ein aktuelles Marktartefakt für `sourcePageNumber=23`
lag dabei nicht vor; der Parservergleich bleibt ungeprüft.

Lidl-Seite 24 enthält neun Käsekarten; im vorhandenen Seitenartefakt sind nur
drei vertreten (Schmelzkäse, Bioland Käse, Weißkäse). Sechs Karten, darunter
mehrere Lidl-Plus-Preise, bleiben offen.

Lidl-PDF-Seite 31 wurde als gezielte Stichprobe des unbekannten Layouts gelesen:
Die sichtbaren Karten enthalten ausschließlich Wein beziehungsweise Portwein
(u. a. Chianti, Bordeaux und Dornfelder); eine Lebensmittelkarte ist auf dieser
Seite nicht belegt. Die Seite bleibt technisch `unknown-layout`, zählt aber nicht
als bestätigte Food-Fehlkarte.

Lidl-PDF-Seite 33 wurde als zweite unbekannte Layoutstichprobe gelesen: acht
Lebensmittelkarten (Milbona-Desserts, Schokoladenküchlein, Torrone, Krokant,
gefriergetrocknete Früchte, schokolierte Früchte und Mini-Sahnedessert) sowie
eine separate Likörkarte. Das aktuelle Artefakt enthält auf dieser Seite keine
Karten; die acht Food-Karten sind bestätigte Fehlkarten, die Likörkarte bleibt
Alkohol-Review.

Lidl-PDF-Seiten 39–71 wurden als ein unabhängiges Seitenpaket aus der
unveränderten offiziellen PDF gelesen (Quelle und SHA stehen im
[Quellenmanifest](manual-audit/original-source-manifest-2026-11-30.json)).
Sie enthalten ausschließlich Nonfood-/Servicebereiche: Seite 39
Arbeitsplatzwerbung, 40–41 Blumen/Pflanzen, 42 Lidl-Fotos, 43 Bekleidung,
44–51 Küche/Haushalt, 52–53 Wohnen, 54–61 Mode/Accessoires, 62–64 Sport und
Gesundheit, 65 Apple-Geschenkkarten, 66–67 Wohnen/Online-Textilien, 68–69
Baumarkt/Garten und 70–71 Reisen. Es wurde in diesem Paket keine
Lebensmittel- oder Getränkekarte belegt; diese Seiten dürfen daher nicht als
übersehene Food-Karten gezählt werden. Seite 72 beginnt wieder mit
Lebensmitteln/Obst und Gemüse. Seite 77 ist eine Spenden-/Serviceseite und
ebenfalls kein Food-Soll. Die Food-Seiten 72–76 und 78 bleiben ein getrenntes
Prüfpaket; die 62 unbekannten Lidl-Layouts und die Veröffentlichungssperre
bleiben unverändert.

Lidl-PDF-Seiten 72–78 bilden den nächsten Food-Block. Die unabhängige
Sollzählung aus dem Original ergibt 31 Lebensmittelkarten: Seite 72 = 4,
Seite 73 = 7, Seite 74 = 1, Seite 75 = 8, Seite 76 = 8, Seite 77 = 0
(Spenden-/Service) und Seite 78 = 3. Im Lauf-119-Artefakt waren davon nur
drei Karten auf Seite 75 als Lebensmittel vertreten; 28 Food-Karten fehlten.
Zusätzlich wurden auf Seite 74 VARTA-Batterien und JAWHARA-Eau-de-Parfum als
`food` klassifiziert, obwohl die Originalseite sie als Nonfood zeigt. Der
Klassifikator enthält dafür jetzt die expliziten Begriffe `batterien`,
`parfum`, `eau de parfum`, `eau de toilette` und `wc frisch`; die bestehende
Ausgabe bleibt bis zu einem neuen Actions-Lauf unverändert. Seite 75 enthält
außerdem einen fehlerhaften Produktnamen (`1 kg = 13.22/9.92`) für die
Funny-Frisch-Karte. Die Seiten 72–78 sind damit als bestätigte Differenzen
dokumentiert, aber nicht als vollständig behoben.

Lidl-Seite 25 ist im aktuellen Artefakt vollständig leer (`sourcePageNumber=25`:
0 Angebote), obwohl sieben sichtbare Food-Karten vorhanden sind. Die
musikalische Plüschfigur ist Nonfood; die sieben Food-Karten sind bestätigte
Fehlkarten.

Lidl-Seite 26 ist ebenfalls vollständig leer (`sourcePageNumber=26`: 0
Angebote) bei acht sichtbaren Lebensmittelkarten; alle acht sind bestätigte
Fehlkarten.

Lidl-Seite 27 enthält zwei eindeutige Food-Karten und mehrere Mischkarten mit
Plüsch-/Textilartikeln. Das aktuelle Artefakt liefert 0 Angebote; nur die zwei
eindeutigen Food-Karten werden als bestätigte Fehlkarten gezählt, die Mischkarten
bleiben `needs-review`.

Lidl-Seite 28 zeigt fünf Karten. Im lokalen Code-Stand nach Commit `a0ad719`
behandelt der generische Detektor das unregelmäßige Zwei-zu-Drei-Preisraster
fail-closed als `unknown-layout` (0 automatisch zugeordnete Karten, 5 nicht
zugeordnete Preisanker). Der letzte Actions-Lauf `#46285594863` stammt noch vor
diesem Fix und enthält deshalb weiterhin den alten Artefaktstand. Damit werden
bei einem neuen Lauf die zuvor
beobachteten Fehlzuordnungen (Gourmet-Salami/Datumszeile, Ziegenfrischkäse und
fehlende Paleta Serrana) nicht mehr als verwertbare Karten ausgegeben; die fünf
Originalkarten bleiben bis zu einer layoutunabhängigen Segmentierung `needs-review`.

Der korrigierte Lauf [#46304199701](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701)
lief erfolgreich auf Remote-Head `722bdad66faca52fc9b66585757ffb41444f9696`.
Alle fünf Marktjobs und `verify-feed` bestanden; Veröffentlichung wurde übersprungen.
Das Feed-Artefakt meldet 1.114 geladene Karten, 824 erkannte Angebote,
409 Food-Angebote, 486 unklare, 151 verworfene und 280 nicht erkannte Karten;
`incompleteMarketCount=5` und `completenessStatus=incomplete` bleiben bestehen.

Die Seiten 1–3 sind abgegrenzt: Seite 1 enthält zwei klar fehlende Food-Karten (Pesto 1,19 € und Raclettekäse 2,19 €) sowie ein separates Weinangebot als Alkohol-Review; Geräte und Spielpass sind Nonfood. Seite 2 ist reine Werbung ohne Karten, Seite 3 enthält 7/7 Obst-/Gemüsekarten im Artefakt. Die übrigen ALDI-Detailbelege bleiben offen.

## Regeln und Freigabesperren

### Abgleichstrategie dieses Zyklus

Unabhängige Seiten werden in kleinen Paketen abgearbeitet: Erst werden vorhandene
Artefaktseiten und Kartenkennungen deterministisch gezählt, danach nur bei einer
Abweichung Originalseiten visuell geprüft. Die Zwischenwerte (Seite, Sollkarten,
Parserkarten, Fehlkarten, Mischkarten) bleiben paketweise zusammengefasst; Status
und Abnahmebericht werden jeweils einmal pro Paket aktualisiert. Diese Staffelung
beschleunigt den Ablauf, überspringt aber keine Seiten und ändert keine
Abnahmekriterien.

- Zielmärkte: ALDI SÜD Zellingen, Lidl Zellingen, EDEKA Zellingen, Netto Marken-Discount Thüngersheim, Kaufland Nürnberger Straße 12, 97076 Würzburg-Grombühl.
- Kaufland Lengfeld bleibt das falsche Ziel. `DE4873`-Detail-URLs werden innerhalb eines validierten DE5103-Prospekts wie andere Produktkarten verarbeitet; DE4873 allein ist weiterhin kein Standortbeleg.
- `planningStatus=ready` verlangt `classification=food` mit hoher Konfidenz.
- Offizielle Händlerquellen haben Vorrang; KaufDA ist nur gekennzeichneter Fallback.
- Technischer Verify-Erfolg ersetzt keine unabhängige Soll-Liste und keine vollständige Kartenabdeckung.
- Kein Merge und keine Veröffentlichung bei `completenessStatus=incomplete`; historische Feeds bleiben unverändert.

Historische Laufberichte und vollständige Soll-/Differenzlisten stehen im [Abnahmearchiv](manual-audit/acceptance-2026-11-30.md), im [Quellenmanifest](manual-audit/original-source-manifest-2026-11-30.json) und in der Git-Historie. Die ältere Übergabekopie auf `codex/offer-feed-status` ist veraltet.


## Quellenprüfung und unabhängige Soll-Listen – 2026-11-29

Diese Prüfung verwendet ausschließlich öffentlich erreichbare Händlerquellen. Parserartefakte werden nicht als unabhängige Sollwerte verwendet.

| Markt | Originalbeleg | Bestätigt | Vollständige Soll-Liste / Kartenabgleich |
|---|---|---|---|
| ALDI SÜD Zellingen | [offizielle Angebotsseite](https://www.aldi-sued.de/tools/features/angebote) und gesichertes [KW49-PDF](https://view.publitas.com/73714/3552532/pdfs/10a962c6-a18c-43f6-8b8f-cf65105aa923.pdf) | Offizielle Seite zeigt Angebote ab 30.11.2026; das gesicherte PDF umfasst 34 Seiten (Manifest-Hash unverändert). | Nicht vollständig belegbar: der PDF-Viewer liefert hier keine maschinenlesbare Kartenliste; unabhängige Detailabgleiche bleiben auf dokumentierte Stichprobenseiten begrenzt. |
| Lidl Zellingen | [offizieller Prospektindex](https://www.lidl.de/c/online-prospekte/s10005610) und gesichertes [Aktions-PDF](https://assets.leaflets.schwarz/leaflets/pdfs/01a216f1-9cd1-7c44-8578-8c3f225ff220/Aktionsprospekt-30-11-2026-05-12-2026-01.pdf) | Offizieller Prospekt 30.11.–05.12.2026 bestätigt; PDF umfasst 78 Seiten (Manifest-Hash unverändert). | Seite 19 und dokumentierte Stichproben sind unabhängig abgeglichen. 52 Layoutseiten sowie weitere Food-Seiten fehlen weiterhin in einer vollständigen Kartenliste; Status needs-review. |
| EDEKA Trabold Zellingen | [offizielle Angebotsseite](https://www.edeka.de/maerkte/023738/angebote/) | Marktadresse Würzburger Straße 100, 97225 Zellingen und Gültigkeit 30.11.–05.12.2026 sind sichtbar bestätigt. Die Seite liefert strukturierte Produkt-, Preis-, Packungs-, App- und PAYBACK-Felder. | Eine vollständige strukturierte Kartenliste ist grundsätzlich abrufbar, aber die Quelle liefert keinen Prospektseiten-/Kartendenominator. Deshalb ist kein seitenweiser Vollständigkeitsnachweis möglich; incomplete. |
| Netto Thüngersheim | [offizielle Filialseite](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371) | Adresse Am Straßacker 1, 97291 Thüngersheim und Prospektlink „ab Montag, 30.11.26“ sind sichtbar bestätigt. Der verlinkte Wochenprospekt meldet aktuell „Publikation ist offline“. | Keine unabhängige Soll-Liste möglich, solange der offizielle Viewer keinen Karteninhalt liefert; KaufDA bleibt ohne unabhängigen Denominator. Markt blocked/incomplete. |
| Kaufland Grombühl | [offizielle Filiale DE5103](https://filiale.kaufland.de/service/filiale/wuerzburg-grombuehl-5103.html), [DE5103-Viewer](https://leaflets.kaufland.com/de-DE/DE_de_KDZ1_5103_D49/ar/5103), [DE4873-Filiale](https://filiale.kaufland.de/service/filiale/wuerzburg-lengfeld-4873.html) | DE5103/Nürnberger Straße 12 ist bestätigt. DE4873 gehört zu Würzburg-Lengfeld, Rötelstraße 35, und ist damit eine andere Filiale. | DE4873-Detail-URLs sind kein eigenständiger Standortbeleg. Karten aus dem validierten DE5103-Viewer werden extraktionsseitig gleich behandelt; vollständiger Karten-/Preisabgleich bleibt offen. |

**Abnahmestatus:** Die Quellen- und Standortnachweise sind teilweise bestätigt, aber keine der fünf Märkte besitzt damit bereits eine vollständig unabhängige Seiten-/Karten-Soll-Liste mit geklärten Parserdifferenzen. Keine Freigabe, kein Merge und keine Veröffentlichung.


## GitHub-App-Dispatcher und Check-Run-Reporter – 2026-11-30

Auf dem Branch-Head `602dfa25fe67401a54dd64f677bac3508bf0b9c3` wurde der Check-Run-Reporter ergänzt:

- `src/github-check-reporter.mjs` erstellt bzw. aktualisiert einen Check-Run idempotent über die externe Actions-Run-ID.
- Der App-Dispatcher kann beim Start von `scope=all-check` einen initialen `KaufDA all-check`-Run anlegen; Geheimnisse bleiben ausschließlich in der Dispatcher-Umgebung.
- `.github/workflows/kaufda-check-reporter.yml` aktualisiert den Check bei `workflow_run`-Ereignissen und benötigt nur `actions: read`, `checks: write` und `contents: read`.
- Unit- und Integrationstests sind erfolgreich: [Push #46321514778](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46321514778) und [Pull-Request #46321543256](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46321543256).
- Die Reporterdatei wird erst wirksam, sobald sie auf dem Standardbranch vorhanden ist. Bis dahin bleibt die fachliche All-check-/Abnahmesperre unverändert. Kein All-check, kein Merge und keine Veröffentlichung wurden durch diese Änderung ausgelöst.


## Netto-Abgleichspaket Seiten 12–14

Die offiziellen PDF-Seiten 12–14 wurden unabhängig visuell geprüft. Seite 12 enthält 6 Food-Karten, Seite 13 enthält 6 Food-Karten; die große BioBio-10%-Fläche ist keine einzelne Produktkarte. Seite 14 enthält 7 Food-Karten. Zusammen sind 19 Karten belegt. Im historischen Parserartefakt erscheinen 4: Gnocchetti (12/5), Plätzchenteig (13/6), Hummer (14/1) und Mälzer & Fu Eis (14/4). Damit sind 15 Karten bestätigt fehlend. Die Detailtabelle mit Produkt, Packung, sichtbaren Normal-/Aktions-/App-Preisen und offenen McCain-Preisfeldern steht in [acceptance-2026-11-30.md](manual-audit/acceptance-2026-11-30.md). Netto bleibt `incomplete`; kein neuer All-check wurde gestartet.

## Nachweis Netto-Paket 12–14

Abnahmebeleg-Commit [5b6f9f5](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/5b6f9f5cc4e9ebff5bbd6e220a8257afc736f647) enthält die unabhängige Soll-/Differenzliste für Netto-PDF-Seiten 12–14. Der zugehörige Testlauf [#46322028352](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46322028352) war erfolgreich. Der aktuelle Status-Commit 250b34908b04ccc48a502060b46047cd052e8611 wurde in [#46322054701](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46322054701) ebenfalls erfolgreich getestet. Das Paket belegt 19 unabhängige Food-Karten, 4 historische Parserkarten und 15 bestätigte Fehlkarten; Netto bleibt incomplete. Kein neuer All-check und keine Veröffentlichung.

## Netto-Abgleichspaket Seiten 15–17

Die offiziellen PDF-Seiten 15–17 wurden unabhängig visuell geprüft: 18 Food-Karten insgesamt, 4 im historischen Parserartefakt und 14 bestätigt fehlend. Erkannte Karten sind Schoko-Winterkissen und Buttercroissant (Seite 15), Laugenstange mit Käse (Seite 16) sowie Finntoastbrötchen Roggen (Seite 17). Die kleine Referenz-/Mehrfachpreiszeile der Kaiser-/Mohn-/Sesambrötchen bleibt ungeklärt. Die vollständige Tabelle steht in manual-audit/acceptance-2026-11-30.md. Netto bleibt incomplete; kein neuer Parserlauf, All-check oder Feed wurde gestartet.

## Netto-Abgleichspaket Seiten 18–20

Die offiziellen PDF-Seiten 18 und 20 wurden als reine Nonfood-/Service-/Gewinnspielseiten abgegrenzt. Seite 19 enthält 7 unabhängige Food-Karten; 2 sind im historischen Parserartefakt vorhanden (Lieblings-Clementinen und Orangen), 5 fehlen (Walnüsse, Maronen, Erdnüsse, Nikolaus-Apfel, Clementinen-Jutesack). Netto bleibt incomplete; kein neuer Parserlauf, All-check oder Feed wurde gestartet.

## Netto-Seitenabgrenzung 21–23

Seite 21 ist eine Spendenaktion; Seiten 22–23 sind reine Spielwaren-/Nonfood-Seiten. Keine der drei Originalseiten enthält Food-Karten. Sie werden daher nicht als Parserfehlkarten gezählt. Die vollständige Netto-Abnahme bleibt wegen der offenen Food-Karten anderer Seiten incomplete.


## Netto-Abgleichspaket Seiten 24–26 (2026-11-29)

Die Original-PDF-Seiten 24–26 wurden unabhängig gerendert und abgeglichen; Quelle bleibt das offizielle 83-Seiten-PDF für storeid=4371 (Thüngersheim). Seite 24 enthält 7 Food-/Getränkekarten plus 1 Nonfood-Karte; der historische Kachelparser liefert 3 passende Namen, 4 Food-Karten fehlen. Seite 25 enthält 14 separat bepreiste Food-Karten (6 obere Karten plus 8 nummerierte Milka-Zeilen); der historische Parser liefert 2, 12 fehlen. Seite 26 enthält 7 Getränkekarten; der historische Parser liefert 2, 5 fehlen. Details und Preisbedingungen stehen in manual-audit/acceptance-2026-11-30.md. Die Kachelquelle belegt keine PDF-Kartengrenze; vorhandene Treffer bleiben daher needs-review. Netto bleibt incomplete, kein All-check oder Feed wurde gestartet.

## Kaufland-Linkregel nach Nutzerfreigabe

Angebote aus DE4873-Detail-URLs werden nicht mehr pauschal aus Karten entfernt, wenn sie innerhalb des validierten offiziellen DE5103-Prospekts liegen; der Parser verarbeitet sie wie andere Produktkarten. DE4873 bleibt jedoch kein eigenständiger Standortbeleg. Der Zielmarkt wird ausschließlich durch den offiziellen Viewer/Prospekt DE_de_KDZ1_5103_D49/Region 5103 und die bestätigte Filiale Nürnberger Straße 12, 97076 Würzburg-Grombühl belegt. Damit gilt gleiche Angebotslogik bei getrennt ausgewiesener Herkunft; keine ungeprüfte Filialzuordnung und keine automatische ready-Freigabe.


## Aktueller Dokumentations-Head

Die Netto-Abnahmefortschreibung und die Kaufland-Linkregel liegen nun auf Commit 38e4b7433164604e48f931c1e6b9a9ee92e49196 (PR #23, weiterhin Draft und nicht mergebar). Der letzte fachliche all-check bleibt #46314838616 auf Code-Head c42c24b; dieser neue Commit enthält ausschließlich Dokumentation. Für 1c394f2 wurde beim Statusabgleich noch kein neuer Actions-Lauf zurückgegeben; die bisherigen Dokumentationschecks bleiben der letzte belegte CI-Stand. Kein neuer all-check, kein Merge und keine Veröffentlichung.


## Netto-Abgleichspaket Seiten 27–29 (2026-11-29)

Die unabhängige PDF-Prüfung erfasst 17 sichtbare Lebensmittel-/Getränkekarten: Seite 27 drei Getränkekarten (1 Parser, 2 fehlend), Seite 28 sechs Food-Karten (3 Parser, 2 fehlend, 1 Fehlzuordnung „Obst“ statt Granatapfelkerne), Seite 29 acht Food-Karten (2 Parser, 6 fehlend). Die einzelnen Produkt-, Packungs- und Preisbelege stehen in manual-audit/acceptance-2026-11-30.md. Netto bleibt incomplete; kein All-check oder Feed wurde gestartet.


## Netto-Abgleichspaket Seiten 30–32 (2026-11-29)

Die unabhängige PDF-Prüfung erfasst 16 sichtbare Food-Karten: Seite 30 vier (1 Parser, 3 fehlend), Seite 31 fünf (0 Parser, 5 fehlend), Seite 32 sieben (0 Parser, 7 fehlend). Alle Varianten wurden innerhalb ihrer jeweiligen Karte belassen. Details stehen in manual-audit/acceptance-2026-11-30.md. Netto bleibt incomplete; kein All-check oder Feed wurde gestartet.


## Netto-Abgleichspaket Seiten 33–35 (2026-11-29)

Die unabhängige PDF-Prüfung erfasst 22 sichtbare Karten: Seite 33 acht (4 plausible Parserzuordnungen, 4 fehlend), Seite 34 acht (1, 7 fehlend), Seite 35 sechs (4 plausible, 1 fehlend, 1 ambig). Die Parserzeile „Apfel“ ist ohne Packungs-/Kartenbeleg nicht sicher der Wasser-mit-Geschmack-Karte zuzuordnen. Seite 35 enthält außerdem eine separate Bionade-Payback-Bedingung. Details stehen in manual-audit/acceptance-2026-11-30.md. Netto bleibt incomplete; kein All-check oder Feed wurde gestartet.


## Netto-Abgleichspaket Seiten 36–38 (2026-11-29)

Die unabhängige PDF-Prüfung erfasst 16 Karten: Seite 36 vier (2 Parser, 2 fehlend; beide Parser-Rumzeilen ohne Packung), Seite 37 sechs (2 Parser, 4 fehlend), Seite 38 sechs (1 Parser, 5 fehlend). Details stehen in manual-audit/acceptance-2026-11-30.md. Netto bleibt incomplete; kein All-check oder Feed wurde gestartet.


## Netto-Abgleichspaket Seiten 39–41 (2026-11-29)

Die unabhängige PDF-Prüfung erfasst 6 Food-Karten: Seite 39 fünf (1 Parser, 4 fehlend), Seite 40 eine (ambige Parserzeile ohne sichere Coffee-Balls-Zuordnung), Seite 41 keine Food-Karte. Geschenk-/Serviceflächen und die Kaffeemaschine wurden ausgeschlossen. Details stehen in manual-audit/acceptance-2026-11-30.md. Netto bleibt incomplete; kein All-check oder Feed wurde gestartet.


## Netto-Abgleichspaket Seiten 42–44 (2026-11-29)

Die drei Originalseiten wurden als reine Nichtlebensmittel-/Serviceflächen bestätigt: Geschenkkarten/Prepaid, Holiday-on-Ice-Veranstaltung und Hygieneprodukte. Keine Food-Karten, keine Parserangebote; daher keine Food-Fehlkarten. Details stehen in manual-audit/acceptance-2026-11-30.md. Netto bleibt incomplete.


## Netto-Abgleichspaket Seiten 45–47 (2026-11-29)

Die drei Originalseiten sind reine Nonfood-Seiten (Hygiene, Haushalt/Reinigung, Technik/Wellness). Keine Food-Karten und keine Parserangebote; daher keine Food-Fehlkarten. Details stehen in manual-audit/acceptance-2026-11-30.md. Netto bleibt incomplete.


## Netto-Abgleichspaket Seiten 48–50 (2026-11-29)

Die drei Originalseiten sind reine Nonfood-/Onlinewerbung (Bekleidung, Accessoires, Elektronik und Spielwaren). Keine Food-Karten und keine Parserangebote; daher keine Food-Fehlkarten. Details stehen in manual-audit/acceptance-2026-11-30.md. Netto bleibt incomplete.


## Netto-Abgleichspaket Seiten 51–53 (2026-11-29)

Die drei Originalseiten sind reine Nonfood-Seiten (Garten-/Freizeitgeräte, Bettwäsche, Dekor/Kleidung/Heizkissen). Keine Food-Karten und keine Parserangebote; daher keine Food-Fehlkarten. Details stehen in manual-audit/acceptance-2026-11-30.md. Netto bleibt incomplete.


## Netto-Abgleichspaket Seiten 54–56

Die unabhängige PDF-Prüfung bestätigt Seiten 54–55 als reine Nonfood-/Dekorationsseiten (je 4 Karten, 0 Parserangebote). Seite 56 enthält drei Food-/Getränkekarten (Zott Sahnejoghurt 0,39 € / 140 g; Lorenz Crunchips/NicNac’s 1,00 € / 110–150 g; Rispentomaten 1,99 € / 1 kg) sowie eine konditionale Mehrfachkauf-Alkoholkartenfläche. Der historische Parser liefert nur eine generische „Kräuterlikör oder Winteredition“-Zeile zu 9,99 €; diese bleibt wegen fehlender sicherer Produkt-/Packungs-/Bedingungszuordnung `needs-review`. Drei sichtbare Food-/Getränkekarten fehlen, acht Nonfood-Karten werden korrekt nicht als Food gezählt. Netto bleibt `incomplete`; kein All-check oder Feed wurde gestartet.

## Kaufland-Entscheidung

Die Nutzerfreigabe hebt die pauschale DE4873-Kartensperre auf: DE4873-Detail-URLs werden innerhalb des validierten offiziellen DE5103-Prospekts extraktionsseitig wie andere Karten behandelt. DE4873 ist weiterhin kein eigenständiger Filialbeleg; Viewer/Region 5103 und die bestätigte Nürnberger Straße 12 bleiben erforderlich. Die fachliche Karten-/Preisabnahme ist offen, daher erfolgt keine automatische `ready`-Freigabe und keine Veröffentlichung.


## Netto-Abgleichspaket Seiten 57–59

Die unabhängige PDF-Prüfung erfasst 18 sichtbare Karten: Seite 57 fünf Food-/Getränkekarten plus einen Weichspüler-Nachbarn, Seite 58 sechs Foodkarten plus Rosen, Seite 59 sieben Foodkarten. Historisch vorhanden sind auf Seite 57 Mineralwasser, Heidelbeeren und Fruchtgummi; auf Seite 58 Möhren, Birnen, Kartoffeln und Zwiebeln; auf Seite 59 Wachteln, Schweine-Schinkenbraten und Steinbutt. Bestätigt fehlend: Tafelspitz, Weihnachts-Süßwarengruppe, Zitronen, Rosenkohl, Mini Wiener, Edelsalami, Pfälzer Leberwurst und Spanferkel-Rollbraten. Die Wachtelzeile trägt im Parser die falsche Packungsangabe „21g“ und bleibt `needs-review`. Netto bleibt `incomplete`; kein All-check oder Feed wurde gestartet.


## Netto-Abgleichspaket Seiten 60–62

Die unabhängige PDF-Prüfung erfasst 15 Karten: Seite 60 acht Foodkarten, Seite 61 drei Foodkarten plus vier Feuerwerkskarten, Seite 62 vier Feuerwerkskarten ohne Food. Historisch vorhanden sind nur Milch und Lava Cake auf Seite 60. Neun sichtbare Foodkarten fehlen (Protein Pudding, Lätta, Petrella, Milram, President, Dovgan, funny-frisch, Doritos, Chio Popcorn). Feuerwerk wurde korrekt als Nonfood ausgeschlossen. Netto bleibt `incomplete`; kein All-check oder Feed wurde gestartet.


## Netto-Abgleichspaket Seiten 63–65

Die unabhängige PDF-Prüfung bestätigt Seite 63 als reine Feuerwerks-/Nonfoodseite (8 Karten, 0 Food). Seite 64 enthält 6 Food-/Getränkekarten; der historische Parser erfasst 3, drei fehlen (Meßmer Wintertee, Lavazza Rossa, Jacobs Espresso). Seite 65 enthält 9 Foodkarten; der historische Parser erfasst 4, fünf fehlen (Manner, Griesson, Leibniz, Mulino Bianco, Dr. Oetker). Netto bleibt `incomplete`; kein All-check oder Feed wurde gestartet.


## Netto-Abgleichspaket Seiten 66–68

Die unabhängige PDF-Prüfung erfasst 14 Food-/Getränkekarten plus eine getrennte PAYBACK-Kor­bak­tion. Seite 66: 6 Karten, davon 5 historisch vorhanden; MM Extra Sekt fehlt. Seite 67: Coca-Cola/Fanta mit 1,99 € regulär bzw. 1,11 € mit PAYBACK sowie eigenständige 4-/5-/6-fach-Korbaktion; der Parser hat nur den bedingten Preis ohne Packungsbeleg. Seite 68: 7 Karten, davon 5 historisch vorhanden; Blumenkohl und Merci fehlen, mehrere Varianten-/Packungsfelder bleiben `needs-review`. Netto bleibt `incomplete`; kein All-check oder Feed wurde gestartet.


## Netto-Seitenabgrenzung 69–71

Die Seiten 69–71 sind ausschließlich Newsletter-/Shop-/Netto-plus-/PAYBACK-Werbung ohne Lebensmittelkarten. Der historische Parser liefert 0 Angebote; es entstehen keine Food-Fehlkarten. Netto bleibt wegen offener Foodkarten auf anderen Seiten `incomplete`.


## Netto-PAYBACK-/Online-Seiten 72–74

Seite 72 enthält zwei food-bezogene 44-fach-PAYBACK-Coupons (BioBio Kefir, Pringles). Seite 73 enthält vier food-bezogene Coupons (Babygläschen, yFood, Bio-Nudelsaucen/Pestos, Mondo Italiano Pizzen) sowie vier Nichtfood-/Tieraktionen. Alle Couponkarten gelten einmalig ab 2 € Mindestumsatz mit eCoupon-Aktivierung; sie sind getrennt vom Produktpreis als bedingte Aktionen zu modellieren. Der Parser liefert 0 Karten. Seite 74 ist reine Online-Kamerawerbung. Netto bleibt `incomplete`; kein All-check oder Feed wurde gestartet.


## Netto-Seitenabgrenzung 75–78

Die Seiten 75–78 sind ausschließlich Online-/Haushalts-/Möbel-/Elektronik- bzw. Nonfood-Angebote (Kopfhörer, Notebook, Küchenmöbel, Betten, Geschenkband, Wärmesohlen/Handwärmer). Keine Foodkarten und 0 Parserangebote; keine Food-Fehlkarten. Netto ist bis Seite 78 unabhängig abgegrenzt, Seiten 79–83 bleiben offen.


## Netto-Abnahme Seiten 79–83 abgeschlossen

Die Schlussseiten 79–83 sind unabhängig geprüft: Seiten 79–81 enthalten 13 Foodkarten (3/8/1), Seiten 82–83 je eine Nonfoodkarte. Historisch erkannt wurden auf Seite 80 Quarkiger Genuss, Frische Tortelloni und Delikatess Fleischsalat sowie Seite 81 XOX Pommes; Seite 79 fehlen alle drei Karten, Seite 80 fünf Karten. Die Netto-PDF ist damit vollständig seitenweise abgegrenzt (83/83 Seiten); der Markt bleibt wegen fehlender PDF-Kartenbindung und der bestätigten Parserfehlkarten `incomplete`. Kein All-check oder Feed wurde gestartet.


## Synchronisationsstand nach Netto-Abnahme

Aktueller PR-/Dokumentations-Head: `4d923ec7aece862d1460f5fa5233a5e050f229bc`. Der dazugehörige Abnahmebeleg liegt auf `a00012042cdf706c4bd3f2a7c59f5cc16f965236`. Beide Commits enthalten ausschließlich Dokumentation. PR #23 bleibt Draft; der letzte fachliche all-check bleibt #46314838616 auf Code-Head `c42c24b4885128b39b177fd0a51ad45327ea53c9`. Kein neuer all-check, kein Merge und keine Veröffentlichung.


## ALDI-Abgleichspaket PDF-Seiten 1 und 24

Die unabhängige Prüfung der offiziellen ALDI-PDF-Seiten 1 und 24 bestätigt vier Food-Fehlkarten: Seite 1 Pesto (190 g, 1,19 €) und Raclettekäse (500 g, 2,19 €); Seite 24 Lyttos Olivenöl (500 ml, 7,49 €) und Spießbraten (6,99 €/kg). Seite 24 enthält außerdem Schweinebraten, Entenkeulen und Gewürzmühle, die im offiziellen Artefakt vertreten sind. Geräte sowie Wein-/Spirituosenfelder bleiben getrennte Nonfood-/Getränke-Reviews. ALDI bleibt `incomplete`; kein All-check oder Feed wurde gestartet.


## EDEKA-Abnahmegrenze bestätigt

Der lokal aufbewahrte offizielle EDEKA-Lauf enthält 248 strukturierte Angebotskarten, davon 121 als Food klassifiziert; für alle Karten ist `sourcePageNumber=null` und die Markt-Zusammenfassung meldet `targetPageCount=0`. Die aktuelle offizielle Angebotsseite liefert damit keinen unabhängigen Prospektseiten-/Kartendenominator. Die vorhandenen Kartenanker (Produkt, Packung, Preis, App/PAYBACK-Bedingungen) sind technisch belegt, aber eine vollständige Seitenabdeckung und unabhängige Fehlkartenliste ist aus dieser Quelle nicht ableitbar. EDEKA bleibt deshalb `incomplete`; ein PDF/Prospekt mit Seitenbelegen wäre der nächste notwendige Nachweis. Kein All-check oder Feed wurde gestartet.


## Kaufland-DE5103-Abgleichspaket Seiten 2–3

Die offiziellen DE5103-Seiten 2–3 enthalten 17 eindeutig sichtbare Foodkarten. Der historische Artefaktlauf hat auf Seite 2 keine Zuordnung und auf Seite 3 nur Oatly Haferdrink (1,66 € XTRA); damit sind 16 Karten bestätigt fehlend. Mehrfachpreise und XTRA-Bedingungen bleiben an der jeweiligen Karte. DE4873-Detail-URLs wurden nicht als Standortbeleg verwendet; der Standortnachweis bleibt ausschließlich DE5103/Nürnberger Straße 12. Kaufland bleibt `incomplete`; kein All-check oder Feed wurde gestartet.


## Kaufland-DE5103-Abgleichspaket Seiten 4–5

Die unabhängige Prüfung erfasst 9 sichtbare Food-/Getränkekarten: Seite 4 fünf (Trolli, Knoppers, Ferrero Küsschen, Ferrero Collection, Gerolsteiner), Seite 5 vier Getränke (Mönchshof, Veltins, Freixenet, Lillet). Das historische DE5103-Artefakt liefert für beide Seiten 0 Karten. Finish, Fairy, Schauma, Lenor und Ariel wurden korrekt als Nonfood abgegrenzt. Kaufland bleibt `incomplete`; kein All-check oder Feed wurde gestartet.


## Kaufland DE5103 – Couponseiten 6–7 und DE4873-Regel (2026-11-30)

Die offiziellen PDF-Seiten 6–7 wurden unabhängig geprüft: Seite 6 ist eine reine Drogerie-Rabattseite ohne Food-Karte. Seite 7 enthält zwei bedingte Food-Coupons (K-CLASSIC Käse für den Ofen, 180 g, gratis ab 10 € Einkaufswert; NESTLÉ Cerealien, 330–400 g, gratis ab 10 € Einkaufswert), einen Nonfood-Duschgel-Coupon und eine separate 5-€-Korbaktion ab 75 € für 03.–05.12.2026. Das DE5103-Artefakt liefert auf beiden Seiten 0 Karten. Die Food-Coupons bleiben als bedingte needs-review-Aktionen getrennt von normalen Preisangeboten; kein Feed wird veröffentlicht.

**Entscheidung zur Filialbehandlung:** Die pauschale Sperre von DE4873-Detail-Links ist aufgehoben. Solche Links werden wie andere Produktlinks verarbeitet, sobald sie in einem unabhängig validierten offiziellen DE5103-Prospekt liegen. DE4873 allein ist weiterhin kein Standortnachweis und darf nicht anstelle der bestätigten Ziel-Filiale Nürnberger Straße 12/DE5103 verwendet werden. Damit werden gleiche Angebote gleich behandelt, ohne die Ziel-Filiale zu wechseln.
