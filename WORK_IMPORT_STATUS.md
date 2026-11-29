# Vorratskompass-Angebotsfeed – aktuelle Übergabe

Stand: 2026-11-29 · Branch: `codex/offer-feed-unified` · PR [#23](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23) bleibt Draft.

Fachlicher Remote-Code-Head: [`722bdad66faca52fc9b66585757ffb41444f9696`](https://github.com/bndkxbqf2g-stack/kaufda-parser/commit/722bdad66faca52fc9b665857ffb41444f9696).

## Letzter technischer Prüfstand

[all-check #46304199701](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701) · `scope=all-check` · `target_date=2026-11-30`. Alle fünf Marktjobs und `verify-feed` erfolgreich, `publish` übersprungen; der Feed bleibt fachlich unvollständig.

Feed-Artefakt [15327472105](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15327472105): `marketCount=5`, `loadedCardCount=1114`, `recognizedOfferCount=824`, `foodOfferCount=409`, `uncertainCount=486`, `rejectedCount=151`, `unrecognizedCount=280`, `targetCardCount=0`, `planningReadyOfferCount=194`, `planningReviewOfferCount=215`, `reviewItemsTruncated=true`, `incompleteMarketCount=5`, `completenessStatus=incomplete`.

| Markt | Artefakt | Aktueller Beleg | Sperre |
|---|---|---|---|
| ALDI SÜD Zellingen | [15327451964](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15327451964) | offizieller Prospekt, 34/34 Seiten, 198 Kartenfelder, 195 erkannt, 92 Food | Seiten visuell abgegrenzt; Detailbelege auf Seite 1 und 24 offen |
| Lidl Zellingen | [15326538618](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15326538618) | offizielles PDF, 78/78 Seiten, 108 Kartenfelder, 95 erkannt, 31 Food | 62 unbekannte Layouts, 300 ungeordnete Preisanker; Seite 28 fail-closed |
| EDEKA Zellingen | [15327171725](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15327171725) | offizielle Marktseite, 248 Karten | keine unabhängige Prospekt-Soll-Liste |
| Netto Thüngersheim | [15327228001](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15327228001) | KaufDA-Fallback, 117 Kartenfelder, 106 erkannt | keine belastbare Kartensollzahl |
| Kaufland Grombühl | [15327630847](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15327630847) | offizieller Viewer DE5103, 59 Seiten, Standort matched, 62 Food-Karten | jeder Kartenbeleg `detailLinkStore=DE4873` bei `targetStore=5103`; alle review-only |

EDEKA-Zusatzbeleg: Clementinen, 2,3-kg-Kiste, 3,49 € regulär bzw. 2,99 €
EDEKA-App, maximal drei Kisten; Gültigkeit 29.11.–05.12. Die 113 übrigen
prüfpflichtigen Karten verhindern weiterhin die Vollabnahme.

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

Der Lebensmittelblock 25–29 ist dokumentiert: Seite 25 enthält 7 Food-Karten, davon 4 erkannt; Seite 26 6/6; Seite 27 8/8; Seite 28 6/7 (Riesengarnelen fehlen); Seite 29 hat keine Food-Karte. Neue bestätigte Fehlkarten: drei auf Seite 25 und eine auf Seite 28.

Lidl-Seite 20 wurde als zusätzliche Stichprobe abgeglichen: 8 Karten sichtbar, im verfügbaren Seitenartefakt nur Butaris erkannt. Milka, Tillman’s Toasty und Aoste fehlen; fünf Alkohol-/Weinkarten bleiben `needs-review`. Die 62 unbekannten Lidl-Layouts und 300 ungeordneten Preisanker bleiben offen.

Lidl-Seiten 21–22 sind zusätzlich abgegrenzt: Seite 21 enthält keine
Lebensmittelkarte; Seite 22 enthält eine Fin-Carré-Karte (100 g, 0,65 € statt
0,79 €), die im Artefakt vorhanden und `needs-review` ist. Die 52 unbekannten
Layouts bleiben offen.

Lidl-Seite 23 ist unabhängig als fünf Schokoladenkarten abgegrenzt (0,75–1,69 €,
eine Karte mit Lidl Plus). Ein aktuelles Marktartefakt für `sourcePageNumber=23`
lag dabei nicht vor; der Parservergleich bleibt ungeprüft.

Lidl-Seite 24 enthält neun Käsekarten; im vorhandenen Seitenartefakt sind nur
drei vertreten (Schmelzkäse, Bioland Käse, Weißkäse). Sechs Karten, darunter
mehrere Lidl-Plus-Preise, bleiben offen.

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

Lidl-Seite 28 zeigt fünf Karten. Im korrigierten Lauf bleibt das unregelmäßige Raster fail-closed: 0 automatisch zugeordnete Karten und 5 ungeordnete Preisanker. Die frühere Fehlbenennung, falsche Ziegenfrischkäse-Zuordnung und fehlende Paleta-Karte werden nicht als verwertbare Karten ausgegeben.

Die Seiten 1–3 sind abgegrenzt: Seite 1 enthält zwei klar fehlende Food-Karten (Pesto 1,19 € und Raclettekäse 2,19 €) sowie ein separates Weinangebot als Alkohol-Review; Geräte und Spielpass sind Nonfood. Seite 2 ist reine Werbung ohne Karten, Seite 3 enthält 7/7 Obst-/Gemüsekarten im Artefakt. Die übrigen ALDI-Detailbelege bleiben offen.

## Regeln und Freigabesperren

- Zielmärkte: ALDI SÜD Zellingen, Lidl Zellingen, EDEKA Zellingen, Netto Marken-Discount Thüngersheim, Kaufland Nürnberger Straße 12, 97076 Würzburg-Grombühl.
- Kaufland Lengfeld und `DE4873` werden nicht der Ziel-Filiale `DE5103` zugeordnet.
- `planningStatus=ready` verlangt `classification=food` mit hoher Konfidenz.
- Offizielle Händlerquellen haben Vorrang; KaufDA ist nur gekennzeichneter Fallback.
- Technischer Verify-Erfolg ersetzt keine unabhängige Soll-Liste und keine vollständige Kartenabdeckung.
- Kein Merge und keine Veröffentlichung bei `completenessStatus=incomplete`; historische Feeds bleiben unverändert.

Historische Laufberichte und vollständige Soll-/Differenzlisten stehen im [Abnahmearchiv](manual-audit/acceptance-2026-11-30.md), im [Quellenmanifest](manual-audit/original-source-manifest-2026-11-30.json) und in der Git-Historie. Die ältere Übergabekopie auf `codex/offer-feed-status` ist veraltet.


### Aktueller Remote-Prüfstand

- PR #23 / Branch `codex/offer-feed-unified` steht für den Lidl-Fix auf Remote-Head `722bdad66faca52fc9b66585757ffb41444f9696` (Parser- und Regressionstest-Synchronisierung).
- [all-check #46304199701](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701) wurde mit `scope=all-check` und `target_date=2026-11-30` gestartet und war beim letzten Abruf `in_progress`.
- Der frühere Lauf [#46303821178](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46303821178) lief noch auf dem alten Head `402bdbeda1219e0bc1fa1833086562f3a2be2a56` und gilt nicht als Prüfung des Lidl-Fixes.


### Abgeschlossener Fix-Lauf

- [all-check #46304199701](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701) lief auf Head `722bdad66faca52fc9b66585757ffb41444f9696`; alle fünf Marktjobs und `verify-feed` erfolgreich, Veröffentlichung übersprungen.
- Feed-Artefakt: [15327472105](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15327472105). Zusammenfassung: 5 Märkte, 1114 geladene Karten, 824 erkannte Angebote, 409 Food-Angebote, 486 unklare, 151 verworfene, 280 nicht erkannte; `incompleteMarketCount=5`, `completenessStatus=incomplete`, `reviewItemsTruncated=true`.
- Marktartefakte: ALDI 15327451964, Lidl 15326538618, EDEKA 15327171725, Netto 15327228001, Kaufland 15327630847.
- Lidl-Artefakt: 78/78 Seiten gelesen, 108 Karten geladen, 95 erkannt, 31 Food-Karten; Seite 28 liefert nach dem Layoutfix keine automatisch zugeordneten Karten und bleibt prüfpflichtig.
- Die technische Verifikation ist bestanden; die unabhängige vollständige Fünf-Markt-Abnahme fehlt weiterhin.


Lidl-PDF-Seite 31 wurde als gezielte Stichprobe des unbekannten Layouts gelesen: Die sichtbaren Karten enthalten ausschließlich Wein beziehungsweise Portwein; eine Lebensmittelkarte ist auf dieser Seite nicht belegt. Die Seite bleibt technisch `unknown-layout`, zählt aber nicht als bestätigte Food-Fehlkarte.
