# Aktueller Arbeitsstand – 2026-11-30

- Branch: `codex/offer-feed-unified`; PR #23 bleibt Draft und nicht mergebar.
- Dokumentations-Head vor diesem Update: `91218075a441c852ceeae90185c68ee65e2db05e`.
- Letzter fachlicher Code-Stand: `c42c24b4885128b39b177fd0a51ad45327ea53c`; all-check #46281092273 lief erfolgreich technisch, aber der Gesamtfeed bleibt `completenessStatus=incomplete`; kein Feed wurde veröffentlicht.
- Zielmärkte: ALDI SÜD Zellingen, Lidl Zellingen, EDEKA Zellingen, Netto Thüngersheim und Kaufland Nürnberger Straße 12, Würzburg-Grombühl (DE5103). Würzburg-Lengfeld ist kein Ziel.
- **Kaufland-Entscheidung:** DE4873-Detail-URLs werden innerhalb eines validierten DE5103-Prospekts gleich behandelt wie andere Detail-URLs. DE4873 ersetzt keinen Standortnachweis; Produkt, Preis und Prospektkarte müssen weiterhin eindeutig derselben DE5103-Ausgabe zugeordnet sein. Die frühere pauschale Sperre ist aufgehoben.
- Unvollständige oder mehrdeutige Karten bleiben `needs-review`; `planningStatus=ready` setzt sichere Food-Klassifikation voraus. Historische Feeds bleiben unverändert.
- Unabhängige Kartenabgleiche und Differenzen stehen in [manual-audit/acceptance-2026-11-30.md](manual-audit/acceptance-2026-11-30.md). Die vollständige Fünf-Markt-Abnahme ist offen.

## Aktuelle Markt-Sperren

- Lidl: 78/78 PDF-Seiten gelesen; 52 Layoutseiten bleiben unbekannt, vollständige Kartenabdeckung fehlt.
- ALDI: 34/34 Seiten technisch gelesen; unabhängiger Vollabgleich fehlt.
- EDEKA: offizielle Karten geladen; unabhängiger Seiten-/Kartenabgleich fehlt.
- Netto: offizielles 83-Seiten-PDF und `storeid=4371` belegt; vollständige Kartenbindung fehlt.
- Kaufland DE5103: Seiten 2–51 unabhängig abgeglichen; Seiten 50–51 enthalten 17 sichtbare Foodkarten, das Artefakt liefert 0. Der Markt bleibt incomplete.



### Kaufland DE5103 – Kartenabgleich PDF-Seiten 8–9

Die Originalseiten 8–9 enthalten zusammen 11 Lebensmittel-/Getränkekarten. Seite 8: Fol Epi, Dovgan Taschki, Teekanne, Reinert Schinken-Nuggetz, Original Wagner Piccolinis, Kiwi und Bitburger. Seite 9: Toblerone, Katjes, Saupiquet Thunfischsalat und K-Classic Pistazien. Im historischen DE5103-Artefakt sind nur Kiwi auf Seite 8 und Saupiquet auf Seite 9 vorhanden; 9 Foodkarten fehlen. Alle vorhandenen Zuordnungen bleiben needs-review, da der alte Lauf keine belastbare Prospektkartenbindung liefert. Seiten 6–9 sind damit separat geprüft; der Markt bleibt unvollständig.


### Kaufland DE5103 – Seiten 10–11

Seite 10 enthält zwei bedingte Gratis-Food-Coupons (PICK UP! Keksriegel, 5 × 28 g, gratis ab 10 €; MIRACEL WHIP Salatcreme, 500 ml, gratis ab 10 €), gültig bis 24.12.2026. Seite 11 enthält keine Foodkarte. Das historische Artefakt liefert auf beiden Seiten 0 Karten. Coupons bleiben getrennt vom normalen Preisfeed und needs-review.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 12–13

Seite 12 enthält 11 Foodkarten (u. a. Damhirschgulasch, Fond, Reis, Sahne, Maultaschen, Pasta, Kartoffelklöße, Schupfnudeln/Spätzle, vegane Produkte, Oliven und Schmand). Seite 13 enthält 9 Foodkarten/Aktionsflächen (Gutfried −25 %, Pastasauce, Hafermastgans, Rosenbrötchen, Erasco, Iglo Gemüsestäbchen, Hohes C, Hähnchen-Knusperdinos und Rahm-Spinat). Das historische DE5103-Artefakt liefert auf beiden Seiten 0 Karten; 20 Karten fehlen. Kaufland bleibt incomplete.


### Kaufland DE5103 – Seiten 14–15 und Seitenbindungsfehler

Seite 14 enthält 11, Seite 15 weitere 11 Food-/Getränkekarten bzw. Aktionsflächen. Das Artefakt weist auf Seite 14 nur Friweika Kartoffelklöße (sichtbar auf Seite 12) und auf Seite 15 vier Karten (Hafermastgans, Iglo Gemüsestäbchen, Hohes C, Hähnchen-Knusperdinos; sichtbar auf Seite 13) aus. Damit sind 0 Karten korrekt zugeordnet und 8 Einträge falsch an diese Seiten gebunden. Die Seitenreferenz bleibt ein eigener Parserblocker; Kaufland bleibt incomplete.


### Kaufland DE5103 – Seiten 16–17

Seite 16 (Rettertüten-Information) und Seite 17 (Gewinnspiel) enthalten keine Food-Angebotskarten. Das Artefakt weist trotzdem 5 Foodzeilen auf Seite 16 und 3 auf Seite 17 aus; sie gehören sichtbar zu den vorherigen Prospektseiten 14–15. Damit sind 8 zusätzliche/falsch gebundene Zeilen bestätigt. Die Seitenbindung bleibt ein Parserblocker; Kaufland bleibt incomplete.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 18–19

Seite 18 enthält 11 Obstkarten, Seite 19 zehn Gemüse-/Frischekarten. Das historische DE5103-Artefakt liefert auf beiden Seiten 0 Karten; 21 Foodkarten fehlen. Kaufland bleibt incomplete.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 20–21

Seite 20 enthält 6 Foodkarten, Seite 21 acht Backwarenkarten. Das historische DE5103-Artefakt liefert auf beiden Seiten 0 Karten; 14 Foodkarten fehlen. Kaufland bleibt incomplete.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 22–23

Seite 22 enthält 6 Fleischkarten, Seite 23 neun Fleisch-/Geflügel-/Fischkarten. Das Artefakt liefert stattdessen je eine falsch gebundene Zeile: Bioland-Tafeläpfel auf Seite 22 (sichtbar Seite 20) und Pizza Salami auf Seite 23 (sichtbar Seite 21). 15 Foodkarten fehlen; die Seitenbindung bleibt blockierend.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 24–25

Seite 24 enthält 10 Fisch-/Käsekarten, Seite 25 14 Fleisch-/Feinkostkarten. Das Artefakt weist auf Seite 24 eine Karte von Seite 22 und auf Seite 25 zwei Karten von Seite 23 aus. Damit sind 24 Foodkarten fehlend und 3 Artefaktzeilen falsch gebunden. Kaufland bleibt incomplete.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 26–27

Seite 26 enthält 12 Foodkarten, Seite 27 zwölf Kartenbereiche; ein 0,99-€-Feld auf Seite 27 hat keinen sicher lesbaren Produktnamen und bleibt needs-review. Das Artefakt liefert keine korrekte Seite-26-Zuordnung und auf Seite 27 nur einen Oliven-Mix von Seite 25. 24 Kartenbereiche bleiben ungeklärt oder fehlen; Kaufland bleibt incomplete.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 28–29

Seite 28 und Seite 29 enthalten jeweils 9 Dauersortiments-Foodkarten. Seite 28 hat 0 Parserkarten; Seite 29 weist drei Karten von Seite 27 aus (Kinder Maxi King, Nesquik Snack, Innocent Smoothie). Damit sind 18 Karten nicht korrekt zugeordnet; Kaufland bleibt incomplete.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 30–31

Seite 30 und Seite 31 enthalten jeweils 12 Foodkarten. Auf Seite 30 stehen zwei falsch gebundene Karten von Seite 28; Seite 31 liefert 0 Parserkarten. Damit sind 24 Karten nicht korrekt zugeordnet; Kaufland bleibt incomplete.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 32–33

Seite 32 enthält 10, Seite 33 neun Süßwaren-/Gebäckkarten. Die Artefakte weisen auf Seite 32 drei Karten von Seite 30 und auf Seite 33 zwei Karten von Seite 31 aus. 19 Karten fehlen korrekt; fünf Zeilen sind falsch gebunden. Kaufland bleibt incomplete.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 34–35

Seite 34 enthält 11 Getränke-/Bierkarten, Seite 35 zwölf Getränke-/Spirituosenkarten. Das Artefakt weist auf Seite 34 eine Karte von Seite 32 und auf Seite 35 vier Karten von Seite 33 aus. Damit sind 23 Karten nicht korrekt zugeordnet; fünf Artefaktzeilen sind falsch gebunden. Kaufland bleibt incomplete.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 36–37

Seite 36 enthält eine Foodkarte (IronMaxx Proteinriegel), Seite 37 eine Foodkarte (Aptamil Kindermilch); übrige Karten sind Drogerie, Tierfutter oder Coupon-/Serviceflächen. Das Artefakt liefert stattdessen drei Getränkekarten von Seite 34 und eine Spirituosenkarte von Seite 35. Zwei Foodkarten fehlen, vier Zeilen sind falsch gebunden.


### Kaufland DE5103 – Seiten 38–39

Seiten 38 und 39 enthalten keine Foodkarten. Das Artefakt weist auf Seite 39 trotzdem Aptamil Kindermilch von Seite 37 aus. Die Nonfood-Abgrenzung ist bestätigt; die Seitenbindung bleibt fehlerhaft.


### Kaufland DE5103 – Seiten 40–41

Seiten 40 und 41 enthalten keine Foodkarten. Das Artefakt weist auf Seite 41 zwei Haushaltskarten von Seite 39 aus. Die Seitenbindung bleibt fehlerhaft; Food-Soll bleibt 0.


### Kaufland DE5103 – Seiten 42–43

Seiten 42 und 43 enthalten ausschließlich Nonfood-/Haushaltsangebote. Keine Foodkarten und keine Parserkarten; keine Food-Abweichung.


### Kaufland DE5103 – Seiten 44–45

Seiten 44 und 45 enthalten ausschließlich Gesundheitselektronik, Batterien, Farben, Werkzeuge und Akkuzubehör. Keine Foodkarten und keine Parserkarten; keine Food-Abweichung.


### Kaufland DE5103 – Kartenabgleich PDF-Seiten 46–47

Seite 46 enthält 7 Foodkarten, Seite 47 zwölf. Das Artefakt weist auf Seite 46 nur eine Varta-Batterie (Nonfood) und auf Seite 47 keine Karten aus. 19 Foodkarten fehlen; die Nonfood-Zeile ist eine zusätzliche Fehlbindung.


### Kaufland DE5103 – Statusseiten 50–51

Die unabhängige Abnahme dokumentiert 17 sichtbare Foodkarten auf den offiziellen Seiten 50–51; das historische Artefakt liefert für beide Seiten 0 Karten. Die vollständige Detail-Soll-Liste und die 17 Karten stehen in der Abnahmedatei. DE4873-Detail-URLs werden dabei nicht mehr pauschal ausgeschlossen, aber ohne DE5103-Kontext nicht übernommen.

### Kaufland DE5103 – Abschlussseiten 52–57

Die unabhängige Soll-Liste für Seiten 52–57 ist in der Abnahmedatei ergänzt. Sichtbar: 24 Foodkarten; Parser: 0 korrekt zugeordnet, 3 falsche Seitenbindungen (eine auf Seite 53, zwei auf Seite 54). Die Seiten enthalten zusätzlich abgegrenzte Nonfood-/Tierkarten. Kaufland bleibt `incomplete`; DE4873-Detail-URLs werden im validierten DE5103-Kontext gleich behandelt und nicht als alleiniger Filialbeleg verwendet.

- Acceptance-Dokumentation: Commit `184e38b1559848eb79fa546562c88b44f9fd1c3c`.
- Kein Parsercode, kein Feed, kein All-check, kein Merge und keine Veröffentlichung.

- Acceptance-Dokumentation wurde mit der aktuellen DE4873-Gleichbehandlung präzisiert: Commit `de80f1991a2517cee36d99ab481587bd13ce85a1`. Historische Sperrformulierungen sind als historische Befunde markiert; die aktuelle Regel steht oben in der Abnahmedatei.


## 2026-12-11 Kaufland D50 – benachbarte Packungsgrößen

- Im nicht veröffentlichenden Fünf-Markt-Bericht #48866776700 wurden zwei `conflicting-price-pack-evidence`-Kandidaten visuell mit der offiziellen Ausgabe `DE_de_KDZ1_5103_D50` und ihrem PDF-Hash `c41cbdfd78724624b8a06eb3ceb8bc091fb4f2a3a4d640c40ef6c632533df349` abgeglichen: IGLO Apfel-Rotkohl auf Viewer-Seite 35/PDF-Seite 33 sowie HEAD & SHOULDERS auf Viewer-Seite 55/PDF-Seite 53. In beiden Fällen stammte die widersprechende Packungsgröße aus einer benachbarten Karte.
- Auf einem isolierten Task-Branch wählt die Kaufland-Bewertung eine Packungsgröße aus der sichtbaren Textregion nur dann neu, wenn genau eine nicht mehrdeutige Packung zur sichtbaren Grundpreiseinheit passt. Mehrere passende Größen, Variantenbereiche und der bisherige Bueno-Nachbarschaftsfall bleiben prüfpflichtig. Der historische Bericht wurde nicht überschrieben; die Korrektur ist im Event `manual-audit/events/2026-12-11-kaufland-d50-neighbor-pack-bleed.json` versioniert.
- Der gezielte Regressionstest und `npm test` (224/224), die Konfigurationsprüfung für fünf Märkte sowie `git diff --check` bestehen auf dem Task-Branch. Es wurde kein neuer Parser-Workflow gestartet, kein Feed veröffentlicht, kein Merge und kein Deployment ausgeführt. Die Fünf-Markt-Abnahme bleibt offen.


## Dokumentationssynchronisierung – 2026-11-30

Der vorherige Statusinhalt wurde vollständig über den Git-Tree/Blob-Weg gelesen und unverändert als Präfix beibehalten. Geprüfter Branch-Head vor diesem Commit: `d28ceeb48a348a696f5f8af607b8cb67eb031078`. Geprüfte Datei: Blob `549a513e3cb9e5bbfc1fd23b15ad685594a40370`, Git-Größe 10.130 Bytes.

- Acceptance-Belege: ALDI-Seiten 1/24 in `d28ceeb48a348a696f5f8af607b8cb67eb031078`; Netto-Seiten 27/28 in `1ba041941e2b688ed75f8dc79ed3bc7cf65980a3`.
- Kaufland-DE4873-Links werden im validierten DE5103-Kontext gleich behandelt; DE4873 allein bleibt kein Standortnachweis.
- Der Status bleibt fachlich unvollständig: keine vollständige Fünf-Markt-Abnahme, kein Merge und keine Veröffentlichung. Kein neuer all-check wurde gestartet.
- Diese Änderung ist append-only; bestehende Belege, Links, Konflikte und historische Einträge wurden nicht ersetzt oder entfernt.


### Netto Thüngersheim – Seiten 29–30

Unabhängiger PDF-Abgleich: 12 Foodkarten, 3 historische Parserkarten, 9 fehlend. Acceptance-Commit: `b0fa97ec2d8e765ce27d761946bbf6057349eb90`. Netto bleibt `incomplete`; kein neuer Parserlauf.


### Netto Thüngersheim – Seiten 31–32

Unabhängiger PDF-Abgleich: 11 Foodkarten, 0 historische Parserkarten, 11 fehlend. Acceptance-Commit: `4b01e681b3e2754bf9610002fc22ee6ba9fbdeec`. Netto bleibt `incomplete`; kein neuer Parserlauf.


### Netto Thüngersheim – Seiten 33–34

Unabhängiger PDF-Abgleich: 16 Food-/Getränkekarten, 5 historische Parserkarten, 11 fehlend. Acceptance-Commit: `bb7664402f496550ca19ae677944866c4470d471`. App-/Pfandbedingungen wurden aus dem Original übernommen; Netto bleibt `incomplete`.


### Netto Thüngersheim – Seiten 35–36

Unabhängiger PDF-Abgleich: 10 Getränkekarten, 7 historische Parserkarten, 3 fehlend. Acceptance-Commit: `20d5ae4b4c40e6bbac52e8c5d088efc75d04b3d5`. Bedingungen bleiben needs-review; Netto bleibt `incomplete`.


### Netto Thüngersheim – Seiten 37–38

Unabhängiger PDF-Abgleich: 12 Food-/Getränkekarten, 3 historische Parserkarten, 9 fehlend. Acceptance-Commit: `8e48fc18e3554ca83b287b6618f8e977a5567c87`. Netto bleibt `incomplete`.


### Netto Thüngersheim – Seiten 39–40

Unabhängiger PDF-Abgleich: 6 sichtbare Foodkarten, keine korrekt zugeordnete Parserkarte; vier fehlende Karten plus eine fehlende CoffeeB-Karte, eine falsche Packungszuordnung und eine zusätzliche falsch gebundene Artefaktzeile. Acceptance-Commit: `4b01178593c26cb5953272af5a91da4449629ccf`. Netto bleibt `incomplete`.


### Netto Thüngersheim – Seiten 41–42

Unabhängige Seitenabgrenzung: ausschließlich Geschenkkarten, Gutscheingold, Prepaid-/Telekommunikations- und sonstige Nonfood-/Finanzangebote; 0 Foodkarten und 0 Food-Parserkarten. Acceptance-Commit: `ed3bb5eb6deb10a76beee20050209e9fa61d1936`.


### Netto Thüngersheim – Seiten 43–44

Unabhängige Seitenabgrenzung: Holiday-on-Ice-Tickets/Veranstaltungsrabatte sowie Hygieneartikel; 0 Foodkarten und 0 Food-Parserkarten. Acceptance-Commit: `c02b2942b341c0e4b51d389a221a4c80b2cf5124`.


### Kaufland-Gleichbehandlung bestätigt – 2026-11-30

Die ausdrücklich erteilte Entscheidung hebt die pauschale DE4873-Sperre für die Angebotsauswertung auf: Detail-URLs mit DE4873 werden im validierten offiziellen DE5103-Prospekt wie andere Detail-URLs behandelt, sofern Produkt, Preis und Prospektkarte derselben DE5103-Ausgabe eindeutig zugeordnet sind. DE4873 allein bleibt kein Filial- oder Standortnachweis. Das Ziel bleibt Kaufland Nürnberger Straße 12, Würzburg-Grombühl (DE5103); Standortprüfung, Food-Sicherheitsgrenze, historische Feeds und Veröffentlichungssperre bleiben unverändert.

Diese Dokumentation ändert keinen Parsercode, keinen Feed und startet keinen all-check.


### Netto Thüngersheim – Seiten 45–46

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 45–46: 0 Foodkarten auf Seite 45 (Hygiene/Drogerie) und 0 Foodkarten auf Seite 46 (Drogerie/Haushalt); historische Parserkarten je Seite 0. Damit 0 fehlende, 0 zusätzliche und 0 falsch zugeordnete Foodkarten für dieses Seitenpaket. Acceptance-Commit: `2975b869e29e0edca888c28b1ae103e2a84e06c5`. Netto bleibt wegen offener Foodkarten-Bindungen auf übrigen Seiten `incomplete`.


### Netto Thüngersheim – Seiten 47–48

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 47–48: Seite 47 enthält ausschließlich TV-/Online-, Wellness- und Haushaltsangebote; Seite 48 ausschließlich Bekleidung. Erwartete Foodkarten je Seite 0, historische Parserkarten je Seite 0. Keine Foodabweichung. Acceptance-Commit: `a916c80b380cbf880899dbde3ed0262e52cb0f0c`. Netto bleibt wegen offener Foodkarten-Bindungen auf anderen Seiten `incomplete`.


### Netto Thüngersheim – Seiten 49–50

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 49–50: Seite 49 enthält ausschließlich Bekleidung/Accessoires, Seite 50 ausschließlich Online-Elektronik/Spielwaren. Erwartete Foodkarten je Seite 0, historische Parserkarten je Seite 0. Keine Foodabweichung. Acceptance-Commit: `4fc72215ec3b7f9cfdde746734e68f9812c391be`. Netto bleibt wegen offener Foodkarten-Bindungen auf anderen Seiten `incomplete`.


### Netto Thüngersheim – Seiten 51–52

Unabhängiger Originalabgleich der offiziellen Netto-PDF-Seiten 51–52: Seite 51 enthält ausschließlich Online-/Freizeit-/Haushaltsangebote, Seite 52 ausschließlich Heimtextilien. Erwartete Foodkarten je Seite 0, historische Parserkarten je Seite 0. Keine Foodabweichung. Acceptance-Commit: `d3a563d2bc9f42aed3bb687755dfb034f63f75fe`. Netto bleibt wegen offener Foodkarten-Bindungen auf anderen Seiten `incomplete`.


### Netto Thüngersheim – Seiten 53–56

Unabhängiger Originalabgleich: Seiten 53–55 sind Nonfood (je 0 Foodkarten, 0 Parserkarten). Seite 56 beginnt den Lebensmittelblock und enthält 4 sichtbare Foodkarten; der historische Parserabgleich liefert 0, somit 4 fehlend. Die Spirituosenkarte mit Mehrfachkaufstufen bleibt eine Karte mit Bedingungen. Acceptance-Commit: `8caa188bf20082c935acc80c4bdd8026272e18e4`. Netto bleibt `incomplete`.


### Korrektur der Zählweise – Netto Seite 56

Visuell präzisiert: Seite 56 enthält 3 einzelne Produktkarten (Zott Sahnejoghurt, Lorenz Crunchips/NicNac’s, Rispentomaten) plus 1 zusammenhängenden Spirituosen-Mehrfachkaufblock. Dieser Block bleibt eine bedingte Sammelkarte und wird nicht in Einzelkarten zerlegt. Die frühere Angabe „4 Foodkarten“ meint 4 sichtbare Angebotsblöcke, nicht 4 unabhängige Produktkarten. Acceptance-Korrektur-Commit: `ca664ff5055a3a3f6a663163fa2649d4e261ad84`.


### Netto Thüngersheim – Seiten 57–58

Unabhängiger Originalabgleich: Seite 57 enthält 5 Food-Angebotsblöcke (inklusive einer allgemeinen Weihnachtssüßwarenaktion als `needs-review`), Seite 58 enthält 6 Foodkarten; Blumen/Weichspüler bleiben Nonfood. Historische Parserkarten: je 0. Acceptance-Commit: `ff21134609ea3c3862059e7b19d0133eed6b94d9`. Netto bleibt `incomplete`.


### Netto Thüngersheim – Seiten 59–60

Unabhängiger Originalabgleich: Seite 59 enthält 7 Foodkarten, Seite 60 8 Foodkarten; historische Parserkarten je Seite 0. App-Preise auf Seite 60 bleiben kartenbezogen. Acceptance-Commit: `a5a4e559be32dfb60bc194e561d104f57144390c`. Netto bleibt `incomplete`.


### Netto Thüngersheim – Seiten 69–73

Seiten 69–71: keine Foodkarten; PAYBACK-Programminfo. Seiten 72–73: 10 eigenständige PAYBACK-eCoupons/Korbaktionen (2 auf Seite 72, 8 auf Seite 73), jeweils eCoupon-Aktivierung, einmalig ab 2 € Mindestumsatz, nicht kombinierbar, gültig 30.11.–05.12.2026; sichtbare Punkte-/Rabattäquivalente werden separat geführt und nicht vom Produktpreis abgezogen. Keine Produktkarten. Acceptance-Commit: `7e52f25aac7c41ed8d44819c48bb31eb77a027c3`.


### Netto Thüngersheim – Seiten 61–62

Unabhängiger Originalabgleich: Seite 61 enthält 3 Foodkarten neben Feuerwerk; Seite 62 ausschließlich Feuerwerk/Nonfood. Historische Parserkarten: je 0. Acceptance-Commit: `7796262582c661cea2451a864847bf4013f02ac4`. Netto bleibt `incomplete`.


### Netto Thüngersheim – Seiten 63–64

Unabhängiger Originalabgleich: Seite 63 ausschließlich Feuerwerk/Nonfood (0 Foodkarten); Seite 64 6 Kaffee-/Tee-Foodkarten, historische Parserkarten 0. Die Jacobs-Espresso-App-/Normalpreiszuordnung bleibt wegen benachbarter Preisangaben `needs-review`. Acceptance-Korrektur-Commit: `86f5ec0f9e3a2a6e8213897ee577170d1d891776`. Netto bleibt `incomplete`.


### Netto Thüngersheim – Seiten 65–66

Unabhängiger Originalabgleich: Seite 65 enthält 9 Foodkarten, Seite 66 6 Foodkarten; historische Parserkarten je Seite 0. Extra-Punkte auf Seite 66 bleiben Kartenbedingungen. Acceptance-Commit: `73244aa87fd6d5e3c354234ed75905b942c134a7`. Netto bleibt `incomplete`.


### Netto Thüngersheim – Seiten 67–68

Unabhängiger Originalabgleich: Seite 67 enthält 1 Foodkarte plus eine separate PAYBACK-Korbaktion (6/5/4fach Punkte nach Einkaufswert); Seite 68 enthält 7 Foodkarten. Historische Parserkarten je Seite 0. Acceptance-Commit: `1205902b16c621e35dad652445befba699bf92f7`. Netto bleibt `incomplete`.


### Netto Thüngersheim – Seiten 74–78

Unabhängiger Originalabgleich: Seiten 74–78 ausschließlich Online-/Nonfood-Angebote (Technik, Möbel, Multimedia, Verpackung/Handwärmer); je Seite 0 Foodkarten und 0 Parser-Foodkarten. Acceptance-Commit: `9f348985ab5904efda354c8a38b22694b1168767`. Netto-Seitenabgrenzung abgeschlossen; Foodkarten-Bindungen der Lebensmittel-Seiten bleiben offen.


### Netto Thüngersheim – Seiten 79–83

Korrektur der Seitenabgrenzung: Seite 79 enthält 3 Foodkarten, Seite 80 8 Foodkarten und Seite 81 1 Foodkarte; historische Parserkarten je Seite 0. Seiten 82–83 sind Nonfood (Sammelfigur/Geschenktaschen), je 0 Foodkarten. Acceptance-Commit: `36801ee7a4b452c8cd9e411201fa3c8832b78bca`. Netto bleibt `incomplete`.


### Lidl Zellingen – Seite 19 Golden-Fixture-Abgleich

Unabhängiger Soll-/Parserabgleich: 8 Foodkarten erwartet, aktueller Lauf `run125-lidl` erfasst 7 korrekt; Bacardi Rum 1,5 l/18,99 € fehlt. Die 7 vorhandenen Produkt-, Packungs- und Preiswerte stimmen; Paulaner Spezi führt Lidl-Plus 7,49 €. Drei sichtbare Karten (Softlan, Floralys, Sheba) sind ausgeschlossen. `targetCardCount=0` und `completenessStatus=incomplete` bleiben korrekt. Acceptance-Commit: `a5c39c9d21e9c5235b7311faab0bfd5039361476`.


### EDEKA Zellingen – unabhängiger Soll-Listen-Blocker

EDEKA ist technisch extrahiert, aber nicht fachlich abgenommen: aktuelle lokale Artefakte melden 248 Karten bei `targetPageCount=0`, mit widersprüchlichen Food-Zählungen (121 bzw. 100). Eine ältere 42-Seiten-Datei behauptet `complete`, ist aber kein unabhängiger Originalabgleich. Vollständige Seiten-/Karten-Soll-Liste und Belegbindung fehlen; Markt bleibt `incomplete`.
Acceptance-Commit: `60704bd10cf74a4863a05300aa551cbb1fff9dd0`.


### ALDI SÜD Zellingen – Karten-/Gültigkeitsblocker Seiten 1 und 24

Unabhängiger Originalabgleich des gesicherten ALDI-KW49-Belegs: Seite 1 enthält keine Angebotskarten. Seite 24 enthält neun sichtbare Lebensmittelkarten (Müller Froop, Ferrero Milch-Schnitte, Président Camembert, Dr. Oetker Löffelglück, Landreude Advents-Eier, Steinhaus Braten-Aufschnitt, Weihenstephan Joghurt, Cheestrings und Jacobs Ganze Bohnen), der sichtbare Datumsanker lautet jedoch nur „ab Fr. 27.11.“; ein Enddatum für die Zielwoche 30.11.–05.12. ist nicht belegt. Daher bleiben diese Karten zeitlich `needs-review` und werden nicht planungsbereit freigegeben. Das geprüfte ALDI-Artefakt liefert für sourcePageNumber=24 keine Karten. Seite 1 ist fachlich leer. Die übrigen ALDI-Seiten sind separat abgeglichen; eine vollständige Fünf-Markt-Abnahme fehlt weiterhin.

Beleg: Acceptance-Abschnitt „ALDI SÜD Zellingen – unabhängiger Kartenabgleich PDF-Seiten 1 und 24 (2026-11-30)“ auf demselben Branch. Kein Parsercode, kein Feed und kein all-check wurde durch diesen Dokumentationsschritt geändert.


### Lidl Zellingen – Seiten 20–21 geprüft

Unabhängiger Originalabgleich des offiziellen Lidl-PDF: Seite 20 enthält 8 Food-/Getränkekarten, der Parser bindet dort nur Butaris (2,99 €) korrekt; 7 Karten fehlen. Seite 21 enthält ausschließlich Partner-/Lidl-Plus-/Punktehinweise und 0 Foodkarten; das Artefakt liefert dort 0 Karten. Renderbelege: Seite 20 `f2036b580edd4a8885b675a4985396e61fe5f36e7471ae9cb3a8c336420fa0a7`, Seite 21 `2ebe980782bd94e1aba062c5af26b3b5adc03e05141bda1bf7934e3aec66d2d5`. Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 22–23 geprüft

Unabhängiger Originalabgleich: Seite 22 enthält 1 Fin-Carré-Karte; der Parser liefert 1 passende Karte (weiterhin `needs-review`). Seite 23 enthält 5 Fin-Carré-Karten mit Lidl-Plus-/Normalpreisen; der Parser liefert 0, somit 5 fehlende Karten. Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 24–25 geprüft

Unabhängiger Originalabgleich: Seite 24 enthält 9 Käsekarten; 3 Parserkarten sind vorhanden, 6 fehlen. Eine Bioland-Karte ist mengenmäßig nicht eindeutig und bleibt `needs-review`. Seite 25 enthält 6 Foodkarten plus eine gemischte Plüsch-/Süßwarenkarte, die nicht als reine Foodkarte übernommen wird; der Parser liefert 0, somit 6 fehlende Foodkarten. Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 26–27 geprüft

Unabhängiger Originalabgleich: Seite 26 enthält 8 eindeutige Süßwarenkarten, der Parser liefert 0; 8 fehlen. Seite 27 enthält 1 eindeutige Foodkarte (XMAS Lollies), 1 gemischte Musikdosenkarte und 4 weitere gemischte Plüsch-/Süßwarenkarten, die prüfpflichtig bleiben, sowie 2 Nonfoodkarten. Der Parser liefert 0 Karten. Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 28–29 geprüft

Unabhängiger Originalabgleich: Seite 28 enthält 5 Foodkarten; 2 Parserkarten stimmen, eine Ziegenfrischkäse-Karte ist mit 5,00 € statt 3,99 € falsch zugeordnet, eine Datumszeile ist keine Karte, 2 Karten fehlen. Seite 29 enthält 8 Foodkarten, Parser 0; 8 fehlen. Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 30–31 geprüft

Unabhängiger Originalabgleich: Seite 30 enthält 7 Fleisch-/Tiefkühlkarten, Parser 0; 7 fehlen. Seite 31 enthält 9 Wein-/Spirituosenkarten, Parser 0; 9 fehlen. Die variable Hirschkeule bleibt `needs-review`; Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 32–33 geprüft

Unabhängiger Originalabgleich: Seite 32 enthält 8 Karten, Parser 0; 8 fehlen. Seite 33 enthält 9 Karten; 2 stimmen, 2 haben falsche Packung/Preiszuordnung und 4 fehlen. Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 34–35 geprüft

Unabhängiger Originalabgleich: Seite 34 enthält 6 Wein-/Champagnerkarten, Parser 0; 6 fehlen. Seite 35 enthält 8 Spirituosen-/Weinkarten, 1 korrekt erkannt und 7 fehlend. Das Weinpaket bleibt als bedingte Karte gekennzeichnet; Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 36–37 geprüft

Unabhängiger Originalabgleich: Seite 36 enthält 3 Wein-/Champagnerkarten, Parser 0; 3 fehlen. Seite 37 enthält 4 Getränkekarten, Parser 0; 4 fehlen. Coupon-/Versandhinweise bleiben außerhalb der Produktkarten. Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 38–39 geprüft

Unabhängiger Originalabgleich: Seite 38 enthält 9 Eiskarten; 1 Parserkarte stimmt, eine Lidl-Plus-Preiszuordnung ist falsch (1,59 € statt 2,49 €), 7 Karten fehlen. Seite 39 ist eine reine Bewerbungs-/Serviceseite mit 0 Foodkarten und 0 Parserkarten. Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 40–41 geprüft

Unabhängiger Originalabgleich: Seiten 40–41 enthalten ausschließlich Pflanzen-/Nonfoodkarten (4 bzw. 7 Karten), keine Lebensmittelkarten und 0 Parser-Foodkarten. Keine Foodabweichung; Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 42–43 geprüft

Unabhängiger Originalabgleich: Seiten 42–43 enthalten ausschließlich Fotoprodukte/Gutscheine bzw. Kleidung/Textilien, jeweils 0 Foodkarten und 0 Parser-Foodkarten. Keine Foodabweichung; Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 44–45 geprüft

Unabhängiger Originalabgleich: Seiten 44–45 enthalten ausschließlich Küchen-/Haushaltswaren, jeweils 0 Foodkarten und 0 Parser-Foodkarten. Keine Foodabweichung; Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 46–47 geprüft

Unabhängiger Originalabgleich: Seiten 46–47 enthalten ausschließlich Küchen-/Haushaltswaren (5 bzw. 6 Karten), jeweils 0 Foodkarten und 0 Parser-Foodkarten. Keine Foodabweichung; Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 48–49 geprüft

Unabhängiger Originalabgleich: Seiten 48–49 enthalten ausschließlich Küchen-/Haushaltswaren und Geräte (5 bzw. 6 Karten), jeweils 0 Foodkarten und 0 Parser-Foodkarten. Keine Foodabweichung; Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 50–51 geprüft

Unabhängiger Originalabgleich: Seiten 50–51 enthalten ausschließlich Elektro-/Haushaltsgeräte und Nonfood, jeweils 0 Foodkarten und 0 Parser-Foodkarten. Keine Foodabweichung; Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


### Lidl Zellingen – Seiten 52–53 geprüft

Unabhängiger Originalabgleich: Seiten 52–53 enthalten ausschließlich Beleuchtungs-/Nonfoodkarten (4 bzw. 5 Karten), jeweils 0 Foodkarten und 0 Parser-Foodkarten. Keine Foodabweichung; Lidl bleibt wegen weiterer unbekannter Layoutseiten `incomplete`.


- Lidl-Seiten 54–55 geprüft: PDF/Text und gerenderte Seiten zeigen ausschließlich Kinderbekleidung, Schuhe und Thermowäsche (6 Karten auf Seite 54, 5 auf Seite 55). Erwarteter Status für alle 11 Karten: `nonfood`; Parserartefakt liefert 0 Foodkarten, daher kein Food-Fehltreffer.
- Lidl-Foodabdeckung bleibt trotzdem unvollständig: die offenen Food-Layouts der Seiten 20–38 sowie die globale `targetCardCount=0`-/Review-Trunkierungssperre bestehen. Kein All-check und keine Veröffentlichung ausgelöst.


- Lidl-Seiten 56–57 geprüft: sieben Deko-/Haushaltskarten und vier Modekarten, sämtlich `nonfood`; Parserartefakt liefert 0 Foodkarten. Kein Food-Fehltreffer.
- Lidl-Foodabdeckung bleibt unvollständig; unbekannte Layouts und die globale Review-Trunkierungssperre bestehen. Kein All-check und keine Veröffentlichung ausgelöst.


- Lidl-Seiten 58–59 geprüft: 14 Bekleidungs-/Schuhkarten, sämtlich `nonfood`; Parserartefakt liefert 0 Foodkarten. Kein Food-Fehltreffer.
- Lidl-Foodabdeckung bleibt unvollständig; unbekannte Layouts und die globale Review-Trunkierungssperre bestehen. Kein All-check und keine Veröffentlichung ausgelöst.


- Lidl-Seiten 60–61 geprüft: sieben sichtbare CRIVIT-Sportkarten, alle nonfood; Parserartefakt liefert eine zusätzliche Zeile auf Seite 61 („CRIVIT Ski-Handschuhe CRIVIT F“) und klassifiziert sie fälschlich als food wegen Match „wasser“ in „wasserdicht“. Sie bleibt needs-review, ist aber als Klassifikationsfehler bestätigt.
- Offene nächste Implementierungsaufgabe: Klassifikationswörter nur in belastbarem Produkt-/Lebensmittelkontext werten und „wasser-“ in Nonfood-Eigenschaften nicht als Foodtreffer verwenden; anschließend gezielter Regressionstest für diese Karte. Kein All-check und keine Veröffentlichung ausgelöst.


- Lidl-Seiten 62–63 geprüft: 14 Heiz-, Sport- und Gesundheitskarten, sämtlich nonfood; Parserartefakt liefert 0 Foodkarten. Kein Food-Fehltreffer.
- Lidl-Foodabdeckung bleibt unvollständig; unbekannte Layouts und die globale Review-Trunkierungssperre bestehen. Kein All-check und keine Veröffentlichung ausgelöst.


- Lidl-Seiten 64–65 geprüft: Seite 64 vier Gesundheits-/Nonfoodkarten, Seite 65 zwei bedingte Geschenkkarten-/Serviceaktionen; keine Foodkarte sichtbar. Parserartefakt liefert auf Seite 64 eine zusätzliche Food-Zeile für „SENSIPLAST Wärmflasche“ (food-Match „reis“), die als bestätigte Nonfood-Fehlklassifikation needs-review bleibt.
- Der Fehler ähnelt der Seite-61-Abweichung („wasser“ in „wasserdicht“): Klassifikationsbegriffe müssen im Produktkontext statt in beliebigen Beschreibungstexten bewertet werden. Kein All-check und keine Veröffentlichung ausgelöst.


- Lidl-Seiten 66–67 geprüft: neun Online-/Haushalts-/Möbelkarten, sämtlich nonfood; Parserartefakt liefert 0 Foodkarten. Kein Food-Fehltreffer.
- Lidl-Foodabdeckung bleibt unvollständig; unbekannte Layouts und die globale Review-Trunkierungssperre bestehen. Kein All-check und keine Veröffentlichung ausgelöst.


- Lidl-Seiten 68–69 geprüft: elf Werkstatt-/Baumarkt-/Farbkarten, sämtlich nonfood; Parserartefakt liefert 0 Foodkarten. Kein Food-Fehltreffer.
- Lidl-Foodabdeckung bleibt unvollständig; unbekannte Layouts und die globale Review-Trunkierungssperre bestehen. Kein All-check und keine Veröffentlichung ausgelöst.


- Lidl-Seiten 70–71 geprüft: ausschließlich Reise-/Freizeit- und Fotogutscheinangebote, 0 Foodkarten; Parserartefakt liefert 0 Foodkarten. Kein Food-Fehltreffer.
- Lidl-Foodabdeckung bleibt unvollständig; unbekannte Layouts und die globale Review-Trunkierungssperre bestehen. Kein All-check und keine Veröffentlichung ausgelöst.


- Lidl-Seiten 72–73 unabhängig geprüft: 11 sichtbare Foodkarten (4 Obst/Gemüse, 7 Fleisch/Fisch), alle erst ab 03.12.–05.12.2026 gültig; Parserartefakt liefert 0, daher 11 fehlende Karten. Für target_date 2026-11-30 nicht planungsbereit; Abdeckung bleibt unvollständig.


- Lidl-Seiten 74–75 geprüft: Mischseiten mit 10 Foodkarten (1 + 9) und 6 Nonfoodkarten. Parser erkennt 2 Karten korrekt, eine Funny-Frisch-Karte falsch als „Je 90/120 g“ und übersieht 7 Foodkarten (FROSTA sowie sechs auf Seite 75). Alle Angebote gelten erst ab 03.12.; target_date 30.11. bleibt dadurch ohne ready-Freigabe.
- Gemeinsamer Fehler mit früheren Layouts: Produktname/Packungszeile wird bei dicht benachbarten Preisankern vertauscht. Kein All-check und keine Veröffentlichung ausgelöst.


- Lidl-Seiten 76–77 geprüft: Seite 76 mit 8 Food-/2 Nonfoodkarten, Seite 77 ohne Angebotskarten. Parser liefert 0; 8 Foodkarten fehlen. Alle Foodkarten gelten erst ab 03.12.; target_date 30.11. bleibt ohne ready-Freigabe.


- Lidl-Seite 78 geprüft: 3 Food-/4 Nonfoodkarten; Parser liefert 0, daher 3 fehlende Foodkarten. Foodgültigkeit beginnt erst am 04.12.; target_date 30.11. bleibt ohne ready-Freigabe.
- Lidl-Seiten 54–78 sind jetzt unabhängig abgegrenzt; Foodkarten fehlen weiterhin auf mehreren Layoutseiten, daher bleibt der Markt incomplete.


- Parserfix auf Code-Head c55d897: generische Matches aus „Tiefpreis“ und Nonfood-Eigenschaften wie „wasserdicht“ werden in der Tokenklassifikation ignoriert; exaktes Mineralwasser bleibt Food. Regressionstest ergänzt.
- Verifikation offen: lokaler Checkout ist veraltet, GitHub-Netzwerk für eine frische Testausführung blockiert; keine CI-/All-check-Behauptung. Kein All-check, kein Merge, keine Veröffentlichung.


- Verifikation des Fixes: isolierter lokaler Lauf mit identischem Patch erfolgreich (npm test: 7/7 Dateien bestanden). Exakter PR-Head c55d897 hat noch keinen GitHub-CI-Lauf; dieser Nachweis bleibt offen.


### Commitkettenprüfung 2026-11-30

- PR-/Branch-Head `08ae76b387d6c9c6becb7d742a6ca39400ff196c`; `c55d897f6c68fb5169f9a9fc7f4fe47cd0dde264` ist ein Vorfahr und enthält den Fix in src/index.mjs sowie den Regressionstest in tests/parser.test.mjs. Zwei nachfolgende Commits betreffen ausschließlich Dokumentation.
- Der lokale 7/7-Lauf ist dem isolierten Snapshot `37a883e` mit identischem Patch zugeordnet, nicht dem Remote-Head. GitHub-CI für den exakten PR-Head fehlt weiterhin.


### CI-Nachweis des Parserfixes c55d897 – 2026-11-30

- Der frühere Hinweis „für c55d897 liegt noch kein GitHub-CI-Lauf vor“ ist überholt. GitHub-Tests-Lauf [#46365164234](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46365164234) lief auf Branch `codex/offer-feed-unified` mit dem exakten Head `c55d897f6c68fb5169f9a9fc7f4fe47cd0dde264` und endete am 2026-11-30 erfolgreich (`completed/success`).
- Damit ist der Klassifikationsfix samt Regressionstest remote-CI-geprüft. Der getrennte lokale 7/7-Lauf auf Snapshot `37a883e` bleibt als lokaler Zusatznachweis gekennzeichnet und wird nicht als CI-Lauf umgedeutet.
- Kein neuer all-check wurde gestartet. PR #23 bleibt Draft; die unabhängige vollständige Fünf-Markt-Abnahme fehlt weiterhin. Kein Merge und keine Veröffentlichung.


### Auflösung ALDI Seite 24 Quellenkonflikt – 2026-11-30

- Das Quellenmanifest pinnt für ALDI SÜD Zellingen die offizielle PDF-URL `https://view.publitas.com/73714/3552532/pdfs/10a962c6-a18c-43f6-8b8f-cf65105aa923.pdf`, SHA-256 `cc032ef5e2a9db6bab2a294ce2df0c262f4657024495bfdad32c2db6bffecdef`, 34 Seiten. Ein erneuter Download ergab denselben SHA-256 und 34 Seiten.
- Der Text-/Renderbeleg der manifestierten PDF-Seite 24 beginnt mit **„ab Fr. 4.12.“**. Sichtbar sind zehn Angebotsblöcke: Käfer Schweinebraten, Le Gusto Wintergewürz, Le Gusto Gewürzmühle, Penfolds Koonunga Hill, Käfer Entenkeulen, Lyttos Olivenöl, Côtes du Roussillon, Meine Metzgerei Spießbraten, ein Spirituosen-Sammelfeld sowie Geldermann Les Premiers Rosé. Die gerenderte Seite hat SHA-256 `c01e66e7991651b074a457829e7aab112d706b0467b59cb5b225b85e5b0b86bc`; der extrahierte Seitentext `5afbdb498c9fa781361478b85a009d0ea32283013c7a834b3fa61cbb647ef99c`.
- Der ältere Abschnitt mit **„ab Fr. 27.11.“** und neun anderen Produkten gehört nicht nachweisbar zu dieser manifestierten PDF-Version. Die dortige Angabe wird deshalb als fremder/nicht zugeordneter Befund behandelt und nicht für die Zielwoche verwendet.
- Für das passend dokumentierte historische ALDI-Artefakt ist auf `sourcePageNumber=24` weiterhin kein belastbarer Kartenbeleg gesichert; die ältere Tabellenangabe „4 im Artefakt“ ist ohne eindeutige Run-/Quellzuordnung ungeklärt und wird nicht als Differenz verwendet. Seite 24 bleibt wegen fehlender Kartenbindung und Gültigkeit ab 04.12.2026 `needs-review`; kein `ready`.
- Nächster begrenzter Prüfschritt: genau dieses ALDI-Artefakt gegen die zehn Blöcke der manifestierten Seite 24 binden und die Karten-/Fehlliste rechnerisch auflösen. Bis dahin bleibt die Fünf-Markt-Abnahme offen.


### ALDI Seite 24 – belegter Kartenabgleich mit Rohartefakt – 2026-11-30

- Original: manifestierte offizielle PDF `cc032ef5e2a9db6bab2a294ce2df0c262f4657024495bfdad32c2db6bffecdef`, Seite 24, sichtbarer Gültigkeitsanker „ab Fr. 4.12.“; unabhängige Sollmenge: 10 Angebotsblöcke.
- Rohartefakt: Marktartefakt [15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065), Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), Artefakt-SHA-256 `3535498272b9ae727ef52eb5ce1bb29473e0b8e1aa8e0e150b09eefb1365c6a5`. `sourcePageNumber=24` enthält 4 Karten: LE GUSTO Gewürzmühle (5,99 €, 38/80/160 g), KÄFER Entenkeulen (9,99 €, 2 Stück), LYTTOS Olivenöl (7,49 €, 500 ml) und KÄFER Schweinebraten (5,49 €, 500 g).
- Diese vier Karten passen zu vier Originalblöcken. Die Packungs-/Mengenbindung der Entenkeulen ist unvollständig (Original: 530 g plus 120 g Sauce = 650-g-Packung; Artefakt: nur „2 Stück“), daher `needs-review`.
- Sechs Originalblöcke fehlen im Artefakt: LE GUSTO Wintergewürz, PENFOLDS Koonunga Hill, 2025 Côtes du Roussillon, MEINE METZGEREI Spießbraten, Spirituosen-Sammelfeld und Geldermann Les Premiers Rosé. Die frühere Angabe „4 im Artefakt / 7 fehlend“ war rechnerisch falsch; die nicht zugeordnete „ab Fr. 27.11.“-Liste bleibt fremder historischer Befund.
- Ergebnis: Seite 24 ist jetzt mit Sollzahl 10, Parserzahl 4, Übereinstimmungen 4, Fehlkarten 6 und 1 unvollständiger Packungszuordnung belegt. Wegen Gültigkeit ab 04.12. und offener Karten bleibt ALDI unvollständig; kein `ready` für den Planungstag 30.11.


### Lidl Seite 19 – belegter Golden-Fixture-Abgleich mit Marktartefakt – 2026-11-30

- Original-Soll: offizielles Lidl-PDF SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`, Seite 19; 8 Food-/Getränkekarten. Softlan, Floralys und Sheba bleiben ausgeschlossen.
- Marktartefakt [15320241083](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320241083), Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), Artefakt-SHA-256 `595f9550d58bc1f3f16fb49b05c2d4383633b5144d8a6542195cf0aed3653672`: `sourcePageNumber=19` enthält 7 Karten.
- 7 Übereinstimmungen: Bergader Bergbauern Käse 250 g/2,99 €, Babybel Mini Original 200 g/3,33 €, Bürger Gnocchi XXL 1 kg/3,49 €, Thomy Les Sauces Hollandaise 300 ml/0,99 €, Pfanner Eistee 2 l/1,29 €, Paulaner Spezi 12×0,33 l/7,99 € mit Lidl Plus 7,49 € und Red Bull 6×0,25 l/5,29 €. Bacardi Rum 1,5 l/18,99 € fehlt.
- Alle sieben Artefaktkarten sind food/high, aber wegen globaler Unvollständigkeit `needs-review`; kein `ready` wird heraufgestuft.
- Offene Metriklücke im selben Artefakt: `summary.foodOfferCount=52`, Marktobjekt `foodOfferCount=55`. Diese Summenabweichung wird nicht als Kartenabdeckung interpretiert und benötigt einen separaten Metriktest.


### Lidl-Metriksemantik – 2026-11-30

- Im Marktartefakt aus Lauf #46285594863 zählt `summary.foodOfferCount=52` die veröffentlichte Top-Level-Liste `offers`; `market.foodOfferCount=55` zählt dagegen alle als Food klassifizierten Kandidaten vor der Veröffentlichungs-/Review-Auswahl. Die Differenz 3 ist damit keine zusätzliche Seite-19-Karte.
- Das ist eine uneinheitliche Feldsemantik und ein Abnahmerisiko, aber kein belegter Parserfehler der Seite 19. Bis zur expliziten Schema-/Metrikbenennung dürfen diese Werte nicht als derselbe Nenner oder als Vollständigkeitsnachweis verwendet werden.
- Kein Code- oder Feed-Fix in diesem Schritt. Nächster begrenzter Prüfauftrag: Schema-/Verifikationstest ergänzen, der `publishedFoodOfferCount` und `foodCandidateCount` getrennt ausweist und die alte Mehrdeutigkeit nicht mehr als identische Foodzählung interpretiert.


### Netto Seiten 79–83 – offizieller PDF-/Artefaktabgleich – 2026-11-30

- Originalquelle: offizielles Netto-PDF `https://view.publitas.com/100989/3576546/pdfs/3ee86651-66d9-4bac-a223-ae60bc2037d3.pdf`, SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, 83 Seiten, gültig 30.11.–05.12.2026. Extrahierter Text der Seiten 79–83: SHA-256 `27f29873e3cf33f487aa6791fca49c080289008357f0541047213f0a5e72ca0a`.
- Unabhängige Soll: Seite 79 drei Foodkarten (Dressing, Beilagensalat, Salatschale), Seite 80 acht Foodkarten, Seite 81 eine Foodkarte XOX Pommes; zusammen 12 Foodkarten. Seiten 82–83 enthalten ausschließlich Care-Bears-Sammelfigur bzw. Geschenktaschen und damit 0 Foodkarten.
- Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682), Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), Artefakt-SHA-256 `6964aecc504a6644031a1b4cb109714bd54c52035c4456ff3571310adedecc07`: 117 Top-Level-Angebote, aber 0 Angebote mit `sourcePageNumber`; für Seiten 79–83 sind 0 Karten direkt gebunden.
- Ergebnis: 12 unabhängige Foodkarten, 0 belastbar zugeordnete Artefaktkarten, 12 ungeklärte/fehlende Karten; 0 zusätzliche Foodkarten. Die beiden Nonfood-Seiten sind korrekt ohne Foodkarten. Netto bleibt `incomplete`; keine Vollständigkeit aus KaufDA-Kacheln ableiten.


### EDEKA Offizielle Kartenabdeckung – 2026-11-30

- Offizielle Quelle: [EDEKA Trabold Angebote](https://www.edeka.de/maerkte/023738/angebote/), abgerufen mit unverändertem HTML, SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`, 2.064.559 Bytes. Die Seite bestätigt `EDEKA Frischemarkt Trabold, Würzburger Straße 100, 97225 Zellingen`.
- Das unveränderte HTML enthält 248 eindeutige `angebot-…`-Kartenanker. Das offizielle Marktartefakt [15319188715](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319188715) aus Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), Artefakt-SHA-256 `ded70901d682ad3c477ad02f90e22abf8f59f012a7a771750bdd325e93b7acaf`, enthält ebenfalls 248 geladene/erkannte Karten und dieselbe offizielle Quelle.
- Ergebnis: Karten-Denomination 248/248 technisch belegt; die Quelle hat keine Prospektseiten, daher bleibt `targetPageCount=0` korrekt. Unabhängige Food-/Nonfood-Klassifikation, Preis-/Packungsbedingungen und eine vollständige Soll-Liste je Karte sind damit noch nicht bewiesen; EDEKA bleibt fachlich `incomplete`.


### Kaufland DE5103 Seiten 2–3 – Artefaktbindung – 2026-11-30

- Marktartefakt [15319348345](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15319348345), Lauf [#46285594863](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863), SHA-256 `dcbccc3fcd98d9c3da04a73841c319a71ea5e6fc7614ebc72d54e69dfc5996da`.
- Standortnachweis im Artefakt: `visibleLocation=Nürnberger Straße 12, 97076 Würzburg`, `expectedLocation=Nürnberger Straße 12, 97076 Würzburg-Grombühl`, `locationStatus=matched`; Quelle ist der offizielle Viewer `DE5103/ar/5103`. DE4873 erscheint nur in eingebetteten Detailkennungen und wird nicht als eigenständiger Standortbeleg verwendet.
- Unabhängige Soll für PDF-Seiten 2–3: 17 Foodkarten. Artefaktbindung: Seite 2 = 0 Karten; Seite 3 = 1 Karte (OATLY Haferdrink Barista, 1 l, 1,66 € XTRA). Ergebnis: 1 Übereinstimmung, 16 fehlende Karten, 0 zusätzliche Karten; alle bleiben wegen unvollständiger DE5103-Abdeckung `needs-review`.
- Der Markt bleibt trotz bestätigtem Standort `incomplete`; keine Freigabe aus einem einzelnen Seitenpaket.


### Regressionstest Lidl-Metriksemantik – 2026-11-30

- Test-Commit `6c3cea4e38e6079ab60bf1c8403a84908c797e5c` ergänzt in `tests/parser.test.mjs`: veröffentlichte Top-Level-Angebote und Food-Kandidaten werden getrennt geprüft (`summary.foodOfferCount=1` gegenüber `markets[0].foodOfferCount=2`).
- Prüfung im isolierten Checkout: gezielter Test bestanden; `npm test` vollständig bestanden (7 Testdateien, 7 bestanden). Kein Parsercode und kein Feed geändert.
- Die Metriksemantik ist damit regressionsgeschützt dokumentiert; eine spätere Vertragsumbenennung bleibt optional und erfordert separate PWA-/Schema-Prüfung.


### Kompakte Fünf-Markt-Abnahmematrix – 2026-11-30

| Markt | aktueller unabhängiger Paketbeleg | Soll / Artefakt | bestätigte Differenz | verbleibende Sperre |
|---|---|---:|---|---|
| ALDI SÜD Zellingen | offizielle PDF, Seite 24, SHA `cc032ef5…`; Artefakt aus Lauf #46285594863 | 10 / 4 | 4 passend, 6 fehlend; Entenkeulen-Menge unvollständig | Ausgabe ab 04.12.; übrige Seiten-/Kartenabnahme offen |
| Lidl Zellingen | offizielles PDF, Seite 19, SHA `f95c131d…`; Artefakt aus Lauf #46285594863 | 8 / 7 | Bacardi 1,5 l fehlt; 7 passend | 52 Layoutseiten und globale Kartenabdeckung offen |
| EDEKA Zellingen | offizielle HTML-Kartenquelle SHA `6f1a7359…`; Artefakt 15319188715 | 248 / 248 Kartenanker | Karten-Denomination passt | keine Prospektseiten; unabhängige Food-/Bedingungs-Soll-Liste offen |
| Netto Thüngersheim | offizielles PDF Seiten 79–83 SHA `0cc05fd3…`; Artefakt 15320052682 | 12 / 0 Seitenbindungen | 12 Foodkarten ohne `sourcePageNumber` | weitere Seitenbindungen offen |
| Kaufland DE5103 | offizieller Viewer/Artefakt 15319348345, Seiten 2–3 | 17 / 1 | 1 Oatly passend, 16 fehlend | restliche DE5103-Kartenabdeckung offen; DE4873 kein Standortbeleg |

Diese Matrix ist ein aktueller Paketstand, keine vollständige Fünf-Markt-Abnahme. Kein neuer all-check, kein Merge und keine Veröffentlichung.


### ALDI Seiten 5–10 – Paketabgleich – 2026-11-30

Quelle: offizielle ALDI-SÜD-PDF, manifestierter Lauf #46285594863; Marktartefakt [15320097065](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320097065), Artefakt-SHA-256 `3535498272b9ae727ef52eb5ce1bb29473e0b8e1aa8e0e150b09eefb1365c6a5`.

Unabhängiger Seitenabgleich des Food-/Getränkeumfangs: Seite 5 Soll 6 / Artefakt 4, Seite 6 Soll 8 / Artefakt 6, Seite 7 Soll 8 / Artefakt 5, Seite 8 Soll 6 / Artefakt 6, Seite 9 Soll 7 / Artefakt 6, Seite 10 Soll 9 / Artefakt 5. Paket gesamt: 44 sichtbare Food-/Getränkekarten, 32 kartenbezogene Artefakt-Treffer, 12 fehlende Karten. Auf Seite 8 bleiben vier Wein-/Getränkekarten wegen der Preis-/Gebindezuordnung als Review-Fälle markiert. Kein fehlender Treffer wird automatisch als `ready` freigegeben; ALDI bleibt unvollständig.


### Netto Seiten 1–5 – offizieller PDF-Abgleich – 2026-11-30

Die direkte PDF-Verknüpfung der offiziellen Publikation `storeid=4371` (Netto Thüngersheim, Am Straßacker 1) ist erreichbar: `https://view.publitas.com/100989/3576546/pdfs/3ee86651-66d9-4bac-a223-ae60bc2037d3.pdf`. SHA-256: `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`; Umfang 83 Seiten; Gültigkeit 30.11.–05.12.2026.

Unabhängige Sollzählung der Lebensmittel-/Getränkekarten: Seite 1 = 7, Seite 2 = 5, Seite 3 = 3, Seite 4 = 7, Seite 5 = 7; Paket gesamt 29. Die Packungs-/Preisanker wurden je Seite aus dem PDF-Text lokal erfasst; Persil und Alcojet sind Nonfood und nicht in der Food-Sollzahl enthalten. Der PAYBACK-Block auf Seite 2 ist eine bedingte Coupon-/Korbaktion, keine zusätzliche Produktkarte.

Marktartefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682), SHA-256 `6964aecc504a6644031a1b4cb109714bd54c52035c4456ff3571310adedecc07`, enthält 117 geladene Karten und 105 Food-Angebote, aber `loadedPageCount=0` und keine `sourcePageNumber`-Bindung. Für Seiten 1–5 sind daher 0 Karten belastbar zugeordnet; 29 Sollkarten bleiben offen. Netto bleibt `incomplete`; keine Freigabe oder Veröffentlichung.


### Netto Seiten 6–10 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 6–10 unabhängig textuell geprüft. Sollzählung: Seite 6 = 1, Seite 7 = 1, Seite 8 = 8, Seite 9 = 8, Seite 10 = 5; Paket gesamt 23 Food-/Getränkekarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine dieser Karten eine `sourcePageNumber`-Bindung; 0/23 sind belastbar zugeordnet. Netto bleibt `incomplete`.


### Netto Seiten 11–15 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 11–15 unabhängig textuell geprüft. Sollzählung: Seite 11 = 7, Seite 12 = 6, Seite 13 = 6, Seite 14 = 7, Seite 15 = 6; Paket gesamt 32 Food-/Getränkekarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine dieser Karten eine `sourcePageNumber`-Bindung; 0/32 sind belastbar zugeordnet. Netto bleibt `incomplete`.


### Netto Seiten 16–20 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 16–20 unabhängig textuell geprüft. Sollzählung: Seite 16 = 6, Seite 17 = 6, Seite 18 = 0 (Nonfood/Geschenkkarten), Seite 19 = 7, Seite 20 = 0 (Gewinnspielseite); Paket gesamt 19 Foodkarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine dieser Karten eine `sourcePageNumber`-Bindung; 0/19 sind belastbar zugeordnet. Netto bleibt `incomplete`.


### Netto Seiten 21–25 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 21–25 unabhängig geprüft. Seiten 21–23 enthalten ausschließlich Spenden-/Spielwaren-/Serviceinhalte. Seite 24 enthält 7 Food-/Süßwarenkarten, Seite 25 enthält 7 Karten (darunter eine Milka-Mischkarte mit 8 separat bepreisten Varianten). Paket gesamt: 14 Foodkarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine Karte eine `sourcePageNumber`-Bindung; 0/14 sind belastbar zugeordnet. Netto bleibt `incomplete`.


### Netto Seiten 26–30 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 26–30 unabhängig geprüft. Sollzählung: Seite 26 = 7, Seite 27 = 3, Seite 28 = 6, Seite 29 = 8, Seite 30 = 4; Paket gesamt 28 Food-/Getränkekarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine Karte eine `sourcePageNumber`-Bindung; 0/28 sind belastbar zugeordnet. Netto bleibt `incomplete`.


### Netto Seiten 31–35 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 31–35 unabhängig geprüft. Sollzählung: Seite 31 = 5, Seite 32 = 6, Seite 33 = 8, Seite 34 = 9, Seite 35 = 6; Paket gesamt 34 Food-/Getränkekarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine Karte eine `sourcePageNumber`-Bindung; 0/34 sind belastbar zugeordnet. Netto bleibt `incomplete`.


### Netto Seiten 36–40 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 36–40 unabhängig geprüft. Sollzählung: Seite 36 = 4, Seite 37 = 6, Seite 38 = 6, Seite 39 = 5, Seite 40 = 1 Foodkarte (CoffeeB Balls; Kaffeemaschine ist Nonfood); Paket gesamt 22 Food-/Getränkekarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine Karte eine `sourcePageNumber`-Bindung; 0/22 sind belastbar zugeordnet. Netto bleibt `incomplete`.


### Netto Seiten 41–45 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 41–45 unabhängig geprüft. Alle fünf Seiten enthalten ausschließlich Geschenkkarten, Prepaid-/Ticketaktionen oder Hygiene-/Drogerieartikel; sichtbare Lebensmittelkarten: 0. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist für diese Seiten ebenfalls keine Foodkarten mit `sourcePageNumber` aus. Keine Food-Lücke in diesem Paket; Netto bleibt wegen anderer Pakete `incomplete`.


### Netto Seiten 46–50 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 46–50 unabhängig geprüft. Alle fünf Seiten enthalten ausschließlich Drogerie-, TV-, Bekleidungs- oder Online-Technikangebote; sichtbare Lebensmittelkarten: 0. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist für diese Seiten ebenfalls keine Foodkarten mit `sourcePageNumber` aus. Keine Food-Lücke in diesem Paket; Netto bleibt wegen früherer Food-Pakete `incomplete`.


### Netto Seiten 51–55 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 51–55 unabhängig geprüft. Alle fünf Seiten enthalten ausschließlich Online-, Heimtextil- oder Weihnachtsdekorationsangebote; sichtbare Lebensmittelkarten: 0. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) weist für diese Seiten ebenfalls keine Foodkarten mit `sourcePageNumber` aus. Keine Food-Lücke in diesem Paket; Netto bleibt wegen früherer Food-Pakete `incomplete`.


### Netto Seiten 56–60 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 56–60 unabhängig geprüft. Sollzählung: Seite 56 = 4, Seite 57 = 4, Seite 58 = 6, Seite 59 = 7, Seite 60 = 8; Paket gesamt 29 Food-/Getränkekarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine Karte eine `sourcePageNumber`-Bindung; 0/29 sind belastbar zugeordnet. Netto bleibt `incomplete`.


### Netto Seiten 61–65 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 61–65 unabhängig geprüft. Sollzählung: Seite 61 = 3 Foodkarten, Seiten 62–63 = 0 (Feuerwerk/Nonfood), Seite 64 = 6, Seite 65 = 9; Paket gesamt 18 Food-/Getränkekarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine Karte eine `sourcePageNumber`-Bindung; 0/18 sind belastbar zugeordnet. Netto bleibt `incomplete`.


### Netto Seiten 66–70 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 66–70 unabhängig geprüft. Sollzählung: Seite 66 = 6 Food-/Getränkekarten, Seite 67 = 1 Foodkarte (Coca-Cola/Fanta; PAYBACK-Korbaktion separat, Online-Pokémon-Box Nonfood), Seite 68 = 7 Food-/Getränkekarten, Seiten 69–70 = 0 (Newsletter/App-/Streamingwerbung); Paket gesamt 14 Food-/Getränkekarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine Karte eine `sourcePageNumber`-Bindung; 0/14 sind belastbar zugeordnet. Netto bleibt `incomplete`; PAYBACK-Korbaktionen werden nicht als Produktpreis behandelt.


### Netto Seiten 71–75 – offizieller PDF-/PAYBACK-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 71–75 unabhängig geprüft. Seiten 71, 74 und 75 enthalten keine Foodkarten (PAYBACK-Information bzw. Online-Technik). Seiten 72–73 enthalten keine ausgezeichneten Produktpreise, aber sechs klar erkennbare produktspezifische PAYBACK-Coupons für Lebensmittel/Getränke (BioBio Kefir, Pringles, Babygläschen, yFood, Bio-Nudelsaucen/Pestos und Mondo Italiano Pizzen); „Schloss Herrenbrunn“ bleibt als Produktkategorie ungeklärt. Diese Coupons sind bedingte Punkteaktionen und keine Produktpreis-Karten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine dieser Karten eine `sourcePageNumber`-Bindung. Netto bleibt `incomplete`; PAYBACK-Aktionen bleiben getrennt und der ungeklärte Coupon `needs-review`.


### Netto Seiten 76–80 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 76–80 unabhängig geprüft. Seiten 76–78 enthalten ausschließlich Online-Möbel-/Haushalts- bzw. Verpackungs-/Wärmeartikel und damit 0 Foodkarten. Seite 79 enthält 3 Foodkarten (Dressing, Beilagensalat, Salatschale), Seite 80 enthält 8 Foodkarten (Quarkiger Genuss, Brotaufstrich, Flammkuchenteig, Hummus, Delikatess Fleischsalat, Frische Tortelloni, Gnocchi und Doppel Sandwich); Paket gesamt 11 Foodkarten. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für keine Karte eine `sourcePageNumber`-Bindung; 0/11 sind belastbar zugeordnet. Netto bleibt `incomplete`.


### Netto Seiten 81–83 – offizieller PDF-Abgleich – 2026-11-30

Die offizielle Netto-PDF (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`) wurde für Seiten 81–83 unabhängig geprüft. Seite 81 enthält 1 Foodkarte (XOX Pommes, 125 g, 1,79 €); Seiten 82–83 enthalten ausschließlich Nonfood-Kassenartikel (Care-Bears-Sammelfigur und Geschenktaschen). Das Paket schließt die unabhängige Seitenprüfung der offiziellen 83-seitigen Netto-Ausgabe ab. Das Artefakt [15320052682](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46285594863/artifacts/15320052682) enthält für die Karte keine `sourcePageNumber`-Bindung; 0/1 sind belastbar zugeordnet. Netto bleibt für die Feedfreigabe `incomplete`.


### Lidl Seiten 1–3 – offizieller PDF-/Lidl-Plus-Abgleich – 2026-11-30

Das offizielle Lidl-PDF (SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`) wurde für Seiten 1–3 unabhängig geprüft. Seite 1 ist eine allgemeine Lidl-Plus-Adventskalenderwerbung ohne eigenständige Angebotskarte. Seite 2 enthält drei bedingte Food-Coupons (Belbake, Backwaren, Alesto); der 5-€-Coupon und Parkside-Rabatt sind keine Foodkarten. Seite 3 enthält drei klare Food-Coupons (Favorina-Weihnachtsmann, Milbona, Weine) sowie eine gemischte Karte „Mini-Weihnachtsstern oder Fin Carré Schokolade“, die wegen der Nonfood-/Food-Alternative `needs-review` bleibt. Diese Lidl-Plus-Coupons haben keinen Produktpreis und dürfen nicht als normale Preisangebote veröffentlicht werden. Für Seiten 1–3 ist im vorhandenen Marktartefakt keine belastbare Seitenbindung dokumentiert; der Block bleibt offen.


### Lidl Seiten 4–5 – offizieller PDF-Abgleich – 2026-11-30

Das offizielle Lidl-PDF (SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`) wurde für Seiten 4–5 unabhängig geprüft. Seite 4 ist ein Gewinnspiel-/Werbeabschnitt ohne Lebensmittelkarten. Seite 5 enthält zwei Foodkarten: Alesto Walnusskerne 200 g/1,49 € (gültig ab 30.11.) und Milka Weihnachtsmann 45 g/0,99 € (gültig ab 30.11.); Starbox, Raclette-Grill und Boots sind Nonfood. Für diesen Block ist im vorhandenen Marktartefakt keine belastbare Seitenbindung dokumentiert; beide Foodkarten bleiben im Abgleich offen.


### Lidl Seiten 6–7 – offizieller PDF-Abgleich – 2026-11-30

Das offizielle Lidl-PDF (SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`) wurde für Seiten 6–7 unabhängig geprüft. Seite 6 enthält 5 Foodkarten: Paprika Mix 1 kg/2,99 €, Galia-Melone 1 kg/1,99 €, Dattelcherrytomaten 500 g/1,99 € mit Lidl Plus, Mini Romana Salat 2 Stück/0,75 € und Lauchzwiebeln je Bund/0,45 €. Seite 7 enthält 7 Foodkarten: Milka Weihnachtsmann 45 g/0,99 €, Mandarinen/Clementinen 1,5 kg/3,49 €, Rote Äpfel „Nikolaus“ 1 kg/1,69 €, Grenoble Walnüsse 100 g/0,79 €, Alesto Erdnüsse XXL 1 kg/4,49 €, Ferrero Die Besten Geschenk 159 g/5,49 € und Orangen 2 kg/1,99 €. Geschenk-/Gutscheinwerbung ist Nonfood. Für den Block ist im vorhandenen Marktartefakt keine belastbare Seitenbindung dokumentiert; 12 Foodkarten bleiben im Abgleich offen.


### Lidl Seiten 8–9 – offizieller PDF-Abgleich – 2026-11-30

Das offizielle Lidl-PDF (SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`) wurde für Seiten 8–9 unabhängig geprüft. Seite 8 enthält vier reine Nonfoodkarten (Wärmflasche, Farbrolle, Flaschen-Organizer, Wandfarbe); Seite 9 enthält drei reine Nonfoodkarten (Bohrlochfüller, Frischebox und Wasserhahn-Entkalker). Es gibt in diesem Paket keine Lebensmittel- oder Getränkekarte. Das vorhandene Marktartefakt weist für den Block keine belastbare Seitenbindung aus; es entsteht kein Food-Fehltreffer.


### Lidl Seiten 10–11 – offizieller PDF-Abgleich – 2026-11-30

Das offizielle Lidl-PDF (SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`) wurde für Seiten 10–11 unabhängig geprüft. Seite 10 enthält drei reine Online-Nonfoodkarten (Royal Kopfkissen, Royal Bettdecke mit Warm-/Extrawarm-Varianten und Premium Kopfkissen). Seite 11 enthält fünf reine Online-Nonfoodkarten (Matratzentopper, Visco-Topper, Emma-Matratze, Badenia-Taschenfederkernmatratze und Livarno-Komfortschaummatratze). Es gibt in diesem Paket keine Lebensmittel- oder Getränkekarte. Das vorhandene Marktartefakt weist keine belastbare Seitenbindung für den Block aus; kein Food-Fehltreffer.


### Lidl Seiten 12–13 – offizieller PDF-Abgleich – 2026-11-30

Das offizielle Lidl-PDF (SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`) wurde für Seiten 12–13 unabhängig geprüft. Seite 12 enthält sechs reine Online-Nonfoodkarten aus dem Heiz-/Haushaltsbereich. Seite 13 enthält sieben reine Nonfoodkarten aus Kinderbekleidung, Schuhen und Sport (darunter eine kombinierte Schneejacke/-hose-Karte mit zwei Preisen). Es gibt in diesem Paket keine Lebensmittel- oder Getränkekarte. Das vorhandene Marktartefakt weist keine belastbare Seitenbindung für den Block aus; kein Food-Fehltreffer.


### Lidl Seiten 14–15 – offizieller PDF-Abgleich – 2026-11-30

Das offizielle Lidl-PDF (SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`) wurde für Seiten 14–15 unabhängig geprüft. Seite 14 enthält 6 Foodkarten (Bicolor Croissant, Schoko Cronut, Apfeltasche, Berliner, Buttercroissant und BON GELATI Stieleis Mandel); die 3-für-2- und Lidl-Plus-Bedingungen bleiben an den jeweiligen Karten. Seite 15 enthält 9 Food-/Getränkekarten (Hähnchenbrustfilets, Lammfilets, junge Ente, Rindersteak, Lachsfilet-Portionen, Rinderhackfleisch, Schweine-Schälrippe, Putenbrustfilet und Lidl-Plus-Wein). Für den Block ist im vorhandenen Marktartefakt keine belastbare Seitenbindung dokumentiert; 15 Foodkarten bleiben im Abgleich offen.


### Lidl-Seiten 16–17 – offizieller PDF-Abgleich – 2026-11-30

Das offizielle Lidl-PDF (SHA-256 `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5`) wurde für Seiten 16–17 unabhängig geprüft. Seite 16 enthält drei Food-/Getränkekarten: Kerrygold extra XXL 400 g für 1,99 €, Freixenet Sekt 0,75 l für 3,69 € und Nescafé Classic 200 g für 4,99 € mit Lidl Plus (Normalpreis 5,99 €). Die Lenor-Waschmittelkarte ist Nonfood. Seite 17 enthält zwölf Food-/Getränkekarten: Milka/Daim/Almondy Torte 400/420 g für 4,44 €, Ergüllü Antipasti-Creme 125/200 g für 1,99 € (Normalpreis 2,99 €), Milka Großtafel 250/275/276/300 g für 3,29 € mit Lidl Plus (Normal-/UVP 4,99 €), Oreo Kekse 154/157 g für 1,49 € mit Lidl Plus (Normal-/UVP 1,89 €), Appel Zarte Filets vom Hering 200 g für 1,11 €, Chester's Mega Balls/Mega Twisted 100/80 g für 1,29 €, Mövenpick Caffè/Espresso Caffè Ganze Bohnen 1 kg für 13,99 €, Weihenstephan Haltbare Milch 1 l für 0,99 €, Sanella 400 g für 1,19 € mit Lidl Plus (Normalpreis 2,19 €), Bumbu Rum & Co 0,7 l für 26,99 €, Ballantine's Finest Blended Scotch Whisky 0,7 l für 10,99 € und Bertolli Olivenöl 500 ml für 5,99 € mit Lidl Plus (Normalpreis 7,99 €). Für diesen Block ist im vorhandenen Marktartefakt keine belastbare Seitenbindung dokumentiert; alle 15 Food-/Getränkekarten bleiben im Parserabgleich offen und werden nicht automatisch freigegeben. PR #23 bleibt Draft.


### ALDI SÜD Zellingen – Seiten 11–15 unabhängiger Nonfood-Abgleich – 2026-11-30

Das offizielle ALDI-SÜD-PDF (SHA-256 `cc032ef5e2a9db6bab2a294ce2df0c262f4657024495bfdad32c2db6bffecdef`, 34 Seiten, Gültigkeit ab 30.11.2026) wurde für Seiten 11–15 unabhängig geprüft. Seite 11 enthält ausschließlich TOYLINO-Spielwaren und Bücher. Seite 12 enthält Sammelfiguren, Plüschfiguren, eine Spielbahn und weitere Spielwaren; die AMBIANO-Handwärmer-Powerbank ist ebenfalls Nonfood. Seite 13 enthält ausschließlich UP2FASHION-Bekleidung und Accessoires. Seite 14 enthält UP2FASHION-/CRANE-Bekleidung sowie eine zeitlich begrenzte Guthabenkarten-Rabattaktion; weder die Bekleidung noch die Guthabenkarten sind Lebensmittel. Seite 15 enthält TOPCRAFT-/CRANE-/UP2FASHION-Bekleidung und Schuhe. Der unabhängige Foodkarten-Sollwert ist damit auf allen fünf Seiten 0. Das ALDI-Artefakt weist für Seiten 11–15 keine Offer-Karten aus; es gibt keinen Food-Fehltreffer in diesem Paket. Die Seitenabdeckung ersetzt nicht den noch offenen vollständigen ALDI-Kartenabgleich.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 4–5 unabhängiger Kartenabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 4–5 unabhängig geprüft. Seite 4 enthält fünf eindeutig erkennbare Foodkarten: Trolli Fruchtgummis 150 g mit 1er-/4er-/6er-Mengenstaffel (0,79 € bzw. 0,66 € je Packung), Knoppers Goodies/Waffelschnitten/Minis 180–200 g für 1,99 €, Gerolsteiner Mineralwasser 1,5 l für 0,79 €, Ferrero Küsschen 172–178 g für 2,79 € und Ferrero Collection 172 g für 4,44 €. Finish, Fairy und Schauma sind Nonfood. Eine weitere Preisfläche mit 0,99 € und 44,44 ist ohne sichtbaren Produktbeleg nicht sicher zuordenbar und bleibt needs-review. Seite 5 enthält vier Food-/Getränkekarten: Mönchshof Bier 20×0,5 l für 10,99 €, Veltins Pilsener 20×0,5 l für 9,99 € mit XTRA-Grundpreisangabe, Freixenet Schaumwein 0,75 l für 3,88 € und Lillet Weinaperitif 0,75 l für 9,99 €. Lenor und Ariel sind Nonfood. Der Standortbeleg bleibt DE5103; Links mit DE4873 werden nicht als separater Standortnachweis verwendet. Das vorhandene Marktartefakt weist für Seiten 4–5 keine belastbaren Seitenbindungen aus; neun Food-/Getränkekarten bleiben im Parserabgleich offen.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 6–7 Coupon-/Korbaktionsabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 6–7 unabhängig geprüft. Seite 6 enthält ausschließlich eine Kaufland-XTRA-App-Aktion „15 % Rabatt auf alle Drogerie-Artikel“, gültig 30.11.–05.12.; sie ist keine Lebensmittelkarte. Seite 7 enthält zwei bedingte Food-Coupons: K-Classic Käse für den Ofen, 180 g gratis ab 10 € Einkaufswert (Coupon aktivieren, gültig bis 24.12.), und Nestlé Cerealien, 330–400 g gratis ab 10 € Einkaufswert (Coupon aktivieren, gültig bis 24.12.). FA Duschgel ist Nonfood. Zusätzlich ist ein separater 5-€-Sofortrabatt ab 75 € Einkauf als einkaufsweite Korbaktion dokumentiert, gültig 03.–05.12.; er wird nicht als Produktpreis gezählt. Das Marktartefakt weist für Seiten 6–7 keine belastbare Seitenbindung aus. Die zwei bedingten Food-Coupons und die Korbaktion bleiben daher prüfpflichtig und werden nicht als unbedingte Produktangebote freigegeben.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 8–9 unabhängiger Kartenabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 8–9 unabhängig geprüft. Seite 8 enthält sieben Food-/Getränkekarten: FOL EPI Schnittkäse 100–150 g für 1,39 €, DOVGAN Taschki Teigtaschen 400–500 g für 1,99 €, Teekanne Internationaler Teegenuss 20 Beutel für 1,39 €, Reinert Schinken-Nuggetz 3×50 g für 1,79 €, Original Wagner Piccolinis 9 Stück/270 g für 1,66 €, Kiwi lose für 0,29 € sowie Bitburger Premium Pils 20×0,5 l bzw. 24×0,33 l für 10,99 €; Normalpreise und Grundpreise bleiben je Karte zugeordnet. Seite 9 enthält vier Foodkarten: Toblerone 100 g für 1,29 €, Saupiquet Thunfischsalat 160 g für 1,99 €, Katjes Fruchtgummis/Lakritze 210 g für 0,66 € und K-Classic Pistazien 250 g für 2,79 €. Waschmittel, Haarpflege, Taschentücher und Bekleidung sind Nonfood. Das Marktartefakt weist für Seiten 8–9 keine belastbare Seitenbindung aus; elf Food-/Getränkekarten bleiben im Parserabgleich offen.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 10–11 Coupon-/Serviceabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 10–11 unabhängig geprüft. Seite 10 enthält zwei bedingte Food-Coupons: Pick Up! Keksriegel, 5×28 g gratis bei mindestens 10 € Einkaufswert, und Miracel Whip Salatcreme 500 ml gratis bei mindestens 10 € Einkaufswert; jeweils Couponaktivierung und gültig bis 24.12. Das Kaufland-Card-Gewinnspiel ist keine Produktkarte. Seite 11 enthält ausschließlich Online-/Servicewerbung ohne Lebensmittelkarte. Das Marktartefakt weist für Seiten 10–11 keine belastbare Seitenbindung aus; die zwei Coupons bleiben prüfpflichtig und werden nicht als unbedingte Produktpreise freigegeben.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 12–13 unabhängiger Kartenabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 12–13 unabhängig geprüft. Seite 12 enthält elf konkrete Foodkarten: Der Gusto Damhirschgulasch 500 g/8,99 €, Fuchs Fond 400 ml/1,79 € mit XTRA-Preis 1,79 € statt 1,99 €, K-Classic Langkornreis 1 kg/1,11 €, K-Classic Schlagsahne 200 g/0,75 €, Bürger Maultaschen 300 g/1,69 €, Giovanni Rana Pasta 250 g/2,79 €, Friweika Kartoffelklöße 500 g/1,49 €, K-Classic Schupfnudeln/Spätzle 500 g/1,39 €, K-Bio Bio-Oliven 100 g/1,19 €, K-Classic Schmand 200 g/0,69 € und Rügenwalder vegane Pfannen-/Grillprodukte 180–250 g/2,22 € mit XTRA-Bedingung. Seite 13 enthält acht konkrete Foodkarten: K-Classic Pastasauce 420 g/1,19 € bzw. 3 für 3 €, polnische/ungarische Hafermastgans 7,99 €/kg, Harry Rosenbrötchen 6 Stück/1,99 €, Erasco Eintopf 400 g/1,49 €, Iglo Gemüsestäbchen 426 g/2,49 €, Hohes C 0,85–1 l/1,59 € mit XTRA-Bedingung, K-Classic Hähnchen-Knusperdinos 400 g/2,79 € und Iglo Rahm-Spinat 750 g/1,99 €. Zusätzlich ist eine allgemeine -25-%-Promotion auf Gutfried-Artikel (ausgenommen Frischetheke) als bedingte Food-Kategorieaktion erfasst. Das Marktartefakt weist für Seiten 12–13 keine belastbare Seitenbindung aus; 19 konkrete Foodkarten und die Kategorieaktion bleiben im Parserabgleich offen.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 14–15 unabhängiger Kartenabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 14–15 unabhängig geprüft. Seite 14 enthält elf Foodkarten: Président Weichkäse 200 g/2,49 €, Zott Monte 400 g bzw. 4×100 g/1,49 €, Weizenmischbrot 1 kg/1,49 €, Bergader Schnittkäse 130–170 g/1,69 €, Räucherlachs 100 g/3,29 €, Dovgan Kondensmilch 370 g/1,11 €, Montorsi Salami 100 g/2,79 €, Pukka Bio-Tee 20 Beutel/2,99 €, Krüger Family Cappuccino 500 g/2,79 €, Nestlé Cerealien 550–675 g/3,99 € und Kaba Getränkepulver 400 g/1,99 €. Seite 15 enthält elf Foodkarten: Mionetto Prosecco/Spritz 0,75 l mit 1-/4-/6-Flaschenstaffel (6,99 €/6,49 €/5,99 €), Dorfkrug Fruchtgrütze 360–375 g/1,99 €, Bonne Maman Konfitüre 335–370 g/2,49 €, Minuto Pfannkuchen-/Pancake-Mix 205–234 g/1,99 €, Nutella 1 kg/5,99 €, Kathi Kuchen 450–500 g/2,99 €, Ben & Jerry's 427–465 ml/3,79 €, Kuchenmeister Zimtstollen 200 g/1,49 €, Dr. Oetker Backmischung 280–462 g/1,99 € mit XTRA-Preisangabe, Dr. Oetker Paradiescreme/Seelenwärmer 55–74 g/0,89 € und Lawa Plätzchenteig 300 g/1,79 € mit XTRA-Bedingung. Das Marktartefakt weist für Seiten 14–15 keine belastbare Seitenbindung aus; 22 Foodkarten bleiben im Parserabgleich offen.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 16–17 unabhängiger Nicht-Food-/Serviceabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 16–17 unabhängig geprüft. Seite 16 enthält ausschließlich die unbepreiste Information zur Rettertüte mit Obst und Gemüse vom Vortag; sie ist kein konkretes Lebensmittelangebot. Seite 17 enthält ausschließlich Adventskalender-Gewinnspielpreise, Gutscheine und Nonfood-Gewinne. Das Marktartefakt weist für Seiten 16–17 keine Foodkarten mit Seitenbindung aus; es gibt in diesem Block keinen Food-Fehltreffer.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 18–19 unabhängiger Obst-/Gemüseabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 18–19 unabhängig geprüft. Seite 18 enthält elf Obstkarten: peruanische Tafeltrauben rot lose 2,99 €/kg, brasilianische Mango 0,99 €/Stück, Heidelbeeren 125 g/1,99 €, griechische Erdbeeren 250 g/2,99 €, rote Kiwis 300 g/2,79 €, Tafelbirnen 1 kg/2,49 €, italienische Pflaumen 1 kg/1,99 €, spanische Orangen 1,5 kg/2,49 €, Mini-Wassermelone 2,99 €/Stück, Papaya 2,49 €/Stück und Pomelo 1,99 €/Stück. Seite 19 enthält zehn Gemüse-/Salatkarten: Kürbis lose 0,99 €/kg, Spitzkohl 0,99 €/Stück, Möhren 1 kg/0,99 €, Cherryrispentomaten 200 g/2,49 €, Zwiebeln 2-kg-Sack/1,79 €, Romatomaten 500 g/1,59 €, Multicolor- oder Kopfsalat 1,59 €/Stück, Minigurken 750 g/2,49 €, Rosenkohl 750 g/1,11 € und Ingwer lose 3,99 €/kg. Das Marktartefakt weist für Seiten 18–19 keine belastbare Seitenbindung aus; alle 21 Foodkarten bleiben im Parserabgleich offen.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 20–21 unabhängiger Obst-/Backwarenabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 20–21 unabhängig geprüft. Seite 20 enthält sechs Foodkarten: Bio-Miniromatomaten 250 g/1,49 €, Bio-Blumenkohl 1,99 €/Stück, Bio-Broccoli 350 g/1,99 €, Bioland-Tafeläpfel 1 kg/2,99 €, Bio-Zitronen 500 g/1,49 € und Bio-Clementinen 750 g/2,49 €. Nordmanntanne und Weihnachtsbaumständer sind Nonfood. Seite 21 enthält acht Backwarenkarten: Bauernbrötchen 0,39 €, Weltmeister-Bauernbrötchen 0,33 €, Franzbrötchen 0,69 €, Schinken-Käse-Croissant 0,69 €, Pizza Salami 0,79 €, Käseschnecke 0,79 €, Käseschnecke Jalapeño 0,69 € und Weihnachtsdonut 0,49 €. Das Marktartefakt weist für Seiten 20–21 keine belastbare Seitenbindung aus; alle 14 Foodkarten bleiben im Parserabgleich offen.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 22–23 unabhängiger Fleisch-/Fischabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 22–23 unabhängig geprüft. Seite 22 enthält sechs Foodkarten: K-Purland Rinderhackfleisch 500 g/4,59 €, Schweinerücken 3,49 €/kg, Kasseler Nacken/Kamm 5,49 €/kg, Kaiserbraten 5,99 €/kg, Bard Schweinefilet mit Steinpilzfüllung ca. 800 g/11,19 € und K-Purland Schweinebauch XXL 4,49 €/kg. Seite 23 enthält neun Foodkarten: K-Purland Rinderfilet ca. 700 g/24,49 €, Hähnchen-Geschnetzeltes 400 g/3,79 €, Rinderbraten XXL 11,99 €/kg, Putenunterkeule 1 kg/3,99 €, K-Gold Edition Tomahawk Rib-Eye 24,99 €/kg, Nestler junges Hühnchen 500 g/3,49 €, Crunchy Chicken Patties XXL 500 g/3,69 €, K-Purland Rindergulasch 500 g/6,49 € und K-Blue Bay Knusper-Backfisch 280 g/2,69 €. Das Marktartefakt weist für Seiten 22–23 keine belastbare Seitenbindung aus; alle 15 Foodkarten bleiben im Parserabgleich offen.


### Korrektur zum Seiten-22–23-Eintrag – 2026-11-30

Die im unmittelbar vorherigen Seiten-22–23-Abschnitt verkürzt/fehlerhaft wiedergegebene PDF-SHA ist zu ignorieren. Korrekte SHA-256 der unveränderten DE5103-PDF ist: 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f. Die Karten- und Mengenbefunde bleiben unverändert.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 24–25 unabhängiger Frischethekenabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 24–25 unabhängig geprüft; Seite 24 wurde zusätzlich visuell gerendert kontrolliert. Seite 24 enthält zehn Foodkarten: Kabeljaufilet 100 g/2,79 €, Norwegisches Lachsfilet 100 g/2,29 €, Seelachsfilet 100 g/1,69 €, Räuchergarnelen 100 g/3,59 €, Frico Gouda jung 100 g/0,99 €, Saint Albray oder Chaumes 100 g/1,79 €, Ammerländer Butterkäse 100 g/0,77 €, Kerrygold Original irischer Cheddar 100 g/0,99 €, Stilfser DOP Südtiroler Käse 100 g/1,79 € und Alma Vorarlberger Bergkäse 100 g/1,49 €. Die mittig abgebildeten Vorbestellflyer sind keine zusätzlichen Angebotskarten. Seite 25 enthält vierzehn Foodkarten: getrocknete Tomaten 100 g/0,89 €, Oliven-Mix 100 g/0,89 €, Pick Echt ungarische Salami 100 g/1,49 €, Wacholderschinken 100 g/0,99 €, Delikatess-Leberwurst 100 g/0,79 €, Sülze im Ring 100 g/1,29 €, Adventsschinken 100 g/0,99 €, Langewiesche Butterschinken 100 g/1,39 €, K-Wertschätze Krakauer 100 g/0,99 €, Rinderrouladen 100 g/1,59 €, Rinderhüfte 100 g/2,19 €, Rinderbäckchen 100 g/1,69 €, Wildschweinbraten/-gulasch 100 g/1,99 € und K-Wertschätze Salsiccia-Grillschnecke 100 g/1,19 €. Das Marktartefakt weist für Seiten 24–25 keine belastbare Seitenbindung aus; alle 24 Foodkarten bleiben im Parserabgleich offen.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 26–27 unabhängiger Kühl-/Tiefkühlabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 26–27 unabhängig geprüft. Seite 26 enthält zwölf Foodkarten: Tulip Corned Beef 340 g/4,44 €, Tulip Bacon 125 g/1,49 €, Milram Gewürzquark 185 g/0,99 €, Montorsi Prosciutto Cotto 120 g/1,99 €, K-Classic Jagdwurst 400 g/2,49 €, Zimmermann Münchner Weißwürste 300 g/2,49 €, Houdek Kabanos 150 g/1,89 €, Abraham Serrano-Schinken 80 g/1,69 €, Pick ungarische Minisalami 250 g/3,99 €, Emmi Raclette 200 g/2,49 €, K-Classic Sandwichscheiben 200 g/1,99 € und Mlekovita Twaróg 230 g/1,49 €. Seite 27 enthält elf Foodkarten: Kinder Maxi King 105 g/1,59 €, Nesquik Snack 208 g/2,22 €, Poppies Mini-Donuts/Eclairs 184–324 g/2,22 €, Henglein frischer Pizzateig 550 g/0,99 €, Dafgards Köttbullar/Falafel 1 kg/7,99 €, Innocent Smoothie 250 ml/1,49 € mit XTRA-Preisangabe, Meica Curry King Big-Box 3×220 g/4,99 €, Escal Dorade Royal 1,035 kg/11,99 €, NOA veganer Brotaufstrich 175 g/1,69 € mit XTRA-Preisangabe, Steinhaus Tortelloni 500 g/2,99 € und Escal White Tiger Garnelen/King Prawns 240–340 g/5,99 €. Das Marktartefakt weist für Seiten 26–27 keine belastbare Seitenbindung aus; alle 23 Foodkarten bleiben im Parserabgleich offen.


### Kaufland Würzburg-Grombühl DE5103 – Seiten 28–29 unabhängiger Milch-/Veganabgleich – 2026-11-30

Die offizielle Kaufland-Ausgabe für DE5103/Nürnberger Straße 12, Würzburg-Grombühl (Prospekt 29.11.–05.12.2026, PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f) wurde für Seiten 28–29 unabhängig geprüft. Seite 28 enthält neun Foodkarten: K-Classic Ziegenweichkäserolle 180 g/1,99 €, Buttermilch-Dessert 200 g/0,59 €, K-Classic Fruit Trio 12×60 g/1,79 €, K-Bio Bio-Knusperjoghurt 150 g/0,95 €, Bio Mango-Lassi 250 g/0,99 €, K-Bio Bio-Buttermilch 500 g/0,89 €, K-Bio Naturjoghurt 500 g/1,15 €, K-Gold Edition Trüffelsalami 80 g/1,99 € und K-Gold Edition Britischer Cheddar 175 g/2,19 €. Seite 29 enthält neun Foodkarten: K-Plant Based vegane Tyrolini/Wurzerl 80 g/1,69 €, K-Take It Veggie Kaffee-Drink 230 ml/0,89 €, vegane Schlagcreme 200 ml/0,95 €, vegane Creme zum Kochen 150 g/0,74 €, veganer Cocogurt 400 g/1,29 €, K-Free laktosefreie Butter 125 g/1,05 €, K-Free laktosefreier Joghurt 500 g/0,89 €, K-Free Schmand 200 g/0,99 € und K-Free Fruchtjoghurt 150 g/0,49 €. Das Marktartefakt weist für Seiten 28–29 keine belastbare Seitenbindung aus; alle 18 Foodkarten bleiben im Parserabgleich offen.


### Präzisierung Kaufland DE5103 – Seiten 30–31 Packungs-/Preisfelder (2026-11-30)

Die bereits dokumentierte Sollzählung 12+12 wurde gegen die gerenderten Originalseiten erneut feldweise präzisiert. Seite 30: Harry/Anno-1688-Brot 500 g/1,69 €; Bull’s-Eye BBQ-Sauce 300 ml/1,99 € statt 3,99 €; Larco Hühner-/Rinderbrühe 340 ml/1,49 € statt 1,99 €; K-Classic Toastbrot 500 g/0,77 € statt 0,89 €; Mazola Keimöl 750 ml/3,49 € statt 4,49 €; Hela Gewürzketchup 300 ml/1,49 € statt 2,29 €; Ovomaltine Crunchy Cream 380 g/3,49 € statt 4,49 €; Podravka Vegeta 500 g plus 20 % gratis/2,99 €; Ostmann Gewürze 5–30 g/1,49 € statt 2,19 €; Nescafé Gold Cappuccino 220–250 g/3,69 € statt 4,99 €; Bad Heilbrunner Tee 8 Beutel/8–16 g/1,11 € statt 1,35 €; K-Classic Muffins 4 Stück/360 g/1,69 € statt 1,99 €. Seite 31: Mars/Snickers/Bounty 4–5 Stück/146–250 g/2,79 €, XTRA 1,99 €; Lindt Pralinés 125 g/4,99 €; Storck Vollmilch-Brocken/Schoko-Toffees 231–325 g/1,59 €; Nestlé Choco Crossies/Choclait Chips 115–150 g/1,99 €; Kinder Crispy 5 Stück/170 g/2,79 € statt 3,49 €; Maoam 175–200 g/1,11 €; Duplo 18 Stück/327,6 g/4,44 €; Milka Tender 5 Stück/185 g/1,99 €; Ricola 75 g/1,99 €; K-Classic Flips 125–200 g/0,69 €; Lay’s Bugles 75 g/1,11 €; Frigeo Knusper-Puffreis 80 g/0,59 € statt 0,89 €. Die XTRA-Angabe ist ausschließlich ein bedingter Kartenpreis. Die unabhängige Sollabdeckung bleibt 24/24; der Parserabgleich bleibt 0/24 mit belastbarem Seiten-/Kartenbeleg.


### Präzisierung Kaufland DE5103 – Seiten 32–33 Packungs-/Preisfelder (2026-11-30)

Die vorhandene Sollzählung 10+9 wurde gegen die gerenderten Originalseiten feldweise ergänzt. Seite 32: Prinzen-Rolle 352–400 g/1,69 €, Kaufland-XTRA 1,49 €; Lotus Biscoff 200 g/1,59 €; K-Classic Mr. Creamy 154 g/0,79 € (statt 0,99 €); K-Classic Schoko-Waffelröllchen 125 g/1,29 € (statt 1,49 €); K-Classic Schwedische Haferkekse 600–630 g/2,99 € (statt 3,99 €); K-Classic italienische Löffelbiskuits 4×100 g/1,49 € (statt 1,69 €); Cookies 128 g/1,29 € (statt 1,99 €); Nutella Biscuits 304 g/2,99 €; Nutella B-Ready 6 Stück/132 g/1,99 €; Brandt Gebäckspezialitäten 155–201 g/1,29 €. Seite 33: Leibniz Kekse 150–200 g/1,29 €; Bahlsen ABC 100 g/1,29 € (statt 1,79 €); Griesson Soft Cake Orange 300 g/1,99 € (statt 2,49 €); Kuchenmeister Koala 75 g/1,19 €; Maxies Mini-Cookies 100 g/1,49 €; Leibniz Cream 190–228 g/1,69 € bzw. 3 für 3 €; Lambertz Composition 500 g/3,49 € (statt 4,99 €); Manner Mignon/Herzen 300–400 g/2,99 € (statt 4,99 €), XTRA 2,79 €; Delisana Lil’ Cookies 100 g/0,69 €. XTRA- und 3-für-3-Bedingungen bleiben kartenbezogen. Unabhängige Sollabdeckung 19/19, Parserbindung 0/19 belastbar.


### Präzisierung Kaufland DE5103 – Seiten 34–35 Packungs-/Preisfelder (2026-11-30)

Die vorhandene Sollzählung 11+12 wurde gegen die gerenderten Originalseiten ergänzt. Seite 34: Hohes C Super Shots 0,33 l/1,99 € statt 2,79 €; Volvic Juicy 0,75 l/1,29 €; Hohes C Vitamin Water 0,75 l/1,69 €; K-Classic Apfelsaft 1 l/0,99 €; Somersby Cider 4×0,33 l/4,99 € statt 6,29 €; Captain Morgan/Smirnoff/Gordon’s/Havana Club Mixgetränk 0,25–0,33 l/1,99 €; Heineken 0,33 l/0,99 € statt 1,25 €; Krombacher 0,5 l/0,79 € statt 0,99 €; Anheuser-Busch Bud 6×0,3 l/3,49 € statt 4,99 € plus Pfand; Oberbräu Hell 20×0,5 l/14,99 €; Schöfferhofer Weizen-Mix 6×0,33 l/3,99 € statt 4,89 €. Seite 35: Gönrgy 0,5 l/1,29 €; Emyo Limonade 0,33 l/0,88 €; MM Extra Sekt 0,75 l/2,99 €; Tourelle/Terrebonne Confidura 0,75 l/5,49 € statt 6,99 €; Michel & Schneider 0,75 l/3,99 € statt 5,49 €; WZG Wein 0,75 l/3,49 €, Kaufland-XTRA 2,99 €; Käfer Pinot Grigio/Chardonnay 0,75 l/3,59 € statt 4,69 €; Tanqueray 0,7 l/10,99 € statt 15,99 €; Ramazzotti 0,7 l/10,99 € statt 13,99 €; Gordon’s Gin/0.0 0,7 l/9,99 €; Averna 0,7 l/10,99 € statt 14,99 €; Eckes Edelkirsch/Eierlikör 0,5 l/5,49 € statt 6,99 €. XTRA- und Pfandbedingungen bleiben kartenbezogen. Unabhängige Sollabdeckung 23/23, Parserbindung 0/23 belastbar.


### Präzisierung Kaufland DE5103 – Seiten 36–37 Food-/Nonfood-Abgrenzung (2026-11-30)

Seite 36 ist überwiegend Drogerie/Haushalt; genau eine Lebensmittelkarte ist sichtbar: IronMaxx Proteinriegel, verschiedene Sorten einschließlich Lava Bar, 30–48 g, 1,29 € (Grundpreis 26,88–43,00 €/kg). Seite 37 ist eine Drogerie-/Tierfutter-/Couponseite; genau eine Lebensmittelkarte ist sichtbar: Aptamil Kindermilch ab 1 oder 2 Jahren, 800-g-Dose, 12,95 € (16,19 €/kg). Die 20-%-Drogerie-, Hipp- und Wintervogelfutter-Coupons, Waschmittel, Katzenstreu/-futter und Reiniger sind kein Food-Soll. Unabhängige Sollabdeckung 2/2 Foodkarten; Parserbindung 0/2 belastbar, die im Artefakt vorhandenen Getränke-/Spirituosen-Fehlbindungen bleiben dokumentiert.


### Präzisierung Kaufland DE5103 – Seiten 46–47 Packungs-/Preisfelder (2026-11-30)

Die unabhängige Sollzählung 7+12 wurde gegen die gerenderten Originalseiten ergänzt. Seite 46: K-Winter Weihnachtsmann 200 g/1,39 €; Smarties oder KitKat Weihnachtsmann 56–85 g/1,79 €; Milka Feine Kugeln/Bonbons 81–90 g/1,99 €; Ferrero Rocher Golden Stars 7 Stück/80,5 g/3,99 €; Milka Weihnachtsmischung 121 g/2,69 €; Hanuta Minis 200 g/2,79 € statt 3,29 €; Weiss Fidelis Lebkuchen 200 g/1,69 €. Seite 47: Lindt Weihnachtsnüsse/-mandeln 100 g/3,49 €; Merci Lovelies 185 g/2,79 €; Kinder Mix Bunte Mischung 132 g/3,99 €; K-Classic Mini-Schokoriegel 13–21 Stück/350–368 g/2,19 € statt 2,59 €; K-Classic Choc it! 300 g/1,69 € statt 1,99 €; Ferrero Stern 35–42 g/2,22 €, Kaufland-XTRA 1,99 €; Lorenz Saltletts 100–200 g/1,49 €; Bodeta Gebrannte Erdnüsse 175 g/0,89 € statt 1,19 €; Weiss Weiche Lebkuchen 500 g/2,99 €, Kaufland-XTRA 2,69 €; Tafeläpfel Red Delicious 1-kg-Schale/1,99 € statt 2,49 €; Böhme Fruchtkaramellen 250 g/1,39 € statt 1,99 €; K-Winter Schoko-Lolli 10 Stück/150 g/1,39 €. XTRA-Bedingungen bleiben kartenbezogen. Unabhängige Sollabdeckung 19/19, Parserbindung 0/19 belastbar; die drei Geschenksets auf Seite 47 sind Nonfood und nicht im Food-Soll.


### Präzisierung Kaufland DE5103 – Seiten 48–49 Food-Abgrenzung und Felder (2026-11-30)

Seite 48 enthält ausschließlich Pflanzen-/Gartenangebote (Blumen, Weihnachtsbaum, Orchideen, Kalanchoe, Bromelie) und somit 0 Foodkarten. Seite 49 enthält sieben Foodkarten: K-Purland grobe Bratwurst 5 Stück/400 g/1,69 € statt 2,49 €; K-Purland Schweinenacken/-kamm ohne Knochen, am Stück, je kg/4,99 € statt 7,99 €; K-Purland Schäufele ohne Knochen, je kg/6,99 € statt 8,49 €; K-Purland Schinkenbraten je kg/4,49 € statt 7,99 €; K-Purland Schlemmerbraten je kg/6,79 € Aktionspreis; K-Purland Hähnchen-Minutenschnitzel 400 g/3,99 € statt 4,99 €; K-Blue Bay Schollenfilet 250 g/4,99 € Aktionspreis. Unabhängige Sollabdeckung 7/7 Foodkarten; Parserbindung 0/7 belastbar. Seiten 48–49 enthalten keine belastbare neue Zuordnung für DE4873; Ziel bleibt DE5103.


### Präzisierung Kaufland DE5103 – Seiten 50–51 Packungs-/Preisfelder (2026-11-30)

Die unabhängige Sollzählung 9+8 wurde feldweise ergänzt. Seite 50: marokkanische Miniromatomaten 500 g/1,79 € statt 2,49 €; spanische Clementinen 1-kg-Netz/0,99 € statt 2,49 €; K-Classic Erd- oder Walnüsse XXL 750–1000 g/2,99 € statt 3,99 €; Président Meersalz-Butter 250 g/2,49 € statt 4,49 €; K-Classic Maasdamer 300 g/1,89 € statt 2,59 €; Herta Grill-/Saftschinken 100 g/1,49 €; Cheestrings Käsestangen 80 g/1,79 € statt 2,29 €; K-Classic Sauermilchkäse 200 g/1,49 €; Ehrmann High Protein Dessert/Drink 200 g oder 330 ml/1,29 € statt 1,99 €. Seite 51: K-Classic Cashewkerne 200 g/1,99 €; K-Classic H-Milch 1 l/0,79 €, 12 für 8 € (0,67 €/l); Starbucks Kaffeemischgetränk 220 ml/1,49 €, XTRA 1,29 €; K-Classic Schlemmerfilet 400 g/2,49 € statt 2,99 €; Rügenwalder vegane Wurstalternative 70–80 g/1,11 €, XTRA 0,99 €; Knorr Snack-Becher 48–63 g/0,99 €; Barilla Collezione/Al Bronzo 250–500 g/1,29 €; K-Classic Käse-Snacks 220 g/1,99 €, XTRA 1,79 €. XTRA-, Mehrfachkauf- und Pfandbedingungen bleiben getrennt. Unabhängige Sollabdeckung 17/17, Parserbindung 0/17 belastbar.


### ALDI SÜD Zellingen – Korrektur Seiten-24-Widerspruch (2026-11-30)

Der ältere Befund „ab Fr. 27.11.“ mit neun Karten ist durch den unabhängigen Seitenbeleg korrigiert: Die Originalseite 24 trägt sichtbar „ab Fr. 4.12.“ und enthält zehn Karten. Die zehn Sollkarten sind Käfer Schweinebraten vom Nacken 500 g/5,49 €; Käfer Entenkeulen 650 g/9,99 €; LE GUSTO Gewürzmühle 38/80/160 g/5,99 €; LE GUSTO Wintergewürz 52/53/55 g/3,99 €; Penfolds Koonunga Hill 0,75 l/9,99 €; 2025 Côtes du Roussillon 0,75 l/6,99 €; Lyttos Olivenöl extra 500 ml/7,49 €; Spirituosen-Sammelfeld Martini/Bombay/Bacardí/Aberfeldy/Noilly Prat/Teeling 0,75 l/7,99 € ab; Geldermann Les Premiers Rosé 0,75 l/7,99 €; Meine Metzgerei Spießbraten, Beispiel 1 kg/6,99 €. Der Datumsanker liegt außerhalb der Zielwoche 30.11.–05.12.; daher bleiben alle zehn Karten zeitlich `needs-review` und werden nicht freigegeben. Das ALDI-Artefakt weist vier Karten auf Seite 24 aus; sechs Sollkarten fehlen, eine Mengenangabe ist unvollständig. Der Markt bleibt `incomplete`.


### Netto Thüngersheim – Seite 1 unabhängige Originalpräzisierung (2026-11-30)

Die offizielle Netto-Ausgabe für `storeid=4371` (30.11.–05.12.2026) wurde auf Seite 1 erneut visuell/Textlayer-basiert geprüft. Sieben Food-/Getränkekarten sind eindeutig abgegrenzt: Hähnchen-Brustfilet 1 kg/7,99 €; Kiwi grün Stück/0,12 €; Milka Weihnachtsmann 45 g/0,95 €, Netto-App 0,85 €; Jacobs Krönung 500 g/5,49 €, App 4,49 €; Milram Käsescheiben 125–150 g/1,29 €, App 1,11 €; Hasseröder Premium Pils 2×20×0,5 l/35,98 € zzgl. Pfand, Einzelkiste 17,99 €, 2 für 15,77 €; Toffifee 125 g/0,88 €. Persil Waschmittel ist Nonfood und ausgeschlossen. Das Artefakt bleibt für diese Seite ohne belastbare `sourcePageNumber`-Bindung; 7/7 unabhängige Sollkarten, 0/7 bestätigte Parserbindungen. App-, PAYBACK- und Mehrfachkaufbedingungen werden getrennt vom Einzelpreis geführt.


### Netto Thüngersheim – Seite 2 Produkt-/PAYBACK-Abgrenzung (2026-11-30)

Die offizielle Netto-Seite 2 wurde unabhängig gerendert. Fünf Foodkarten sind eindeutig: Paprika rot 500 g/1,69 €, Netto-App 1,29 €; Meggle Feine Butter oder Streichzart 250 g/0,99 €; Dr. Oetker Pizza 390–410 g/1,99 €; Knorr Fix 32–100 g/0,44 €; Rotkäppchen Sekt/alkoholfrei 0,2 l/0,99 €. Die 30-%-Kinder-Markenaktion ist eine bedingte Markenaktion, keine einzelne Produktkarte. Die 44fach-PAYBACK-Coupons für Pampers und WC-Steine sind einkaufs-/warengruppenbezogene Aktionen und werden separat geführt; Alcojet ist Nonfood, die 50 Extra-Punkte darauf kein Food-Soll. Das Artefakt liefert 0/5 belastbare Seitenbindungen; Netto bleibt `incomplete`.


### Netto Thüngersheim – Seite 3 Mehrfachkauf-/Getränkeabgleich (2026-11-30)

Die offizielle Netto-Seite 3 wurde unabhängig gerendert. Drei Getränkekarten sind eindeutig: Schloss Biere, 6×0,5 l, Einzelpreis 2,39 €, ab 2 Six-Packs 2,29 €, ab 3 Six-Packs 2,19 €, zzgl. 1,50 € Pfand je Six-Pack; Albi Saft oder Nektar, 1 l, Einzelpreis 2,49 €, ab 2 Packungen 1,69 €, ab 4 Packungen 1,49 €, ab 6 Packungen 1,11 €; Red Bull Energy Drink, 0,355 l, Einzelpreis 1,99 €, ab 2 Dosen 1,59 €, ab 4 Dosen 1,49 €, ab 6 Dosen 1,39 €, zzgl. 0,25 € Pfand je Dose. Die Staffelpreise werden als Mehrfachkaufbedingungen separat vom Einzelpreis geführt. Das Artefakt liefert 0/3 belastbare Seitenbindungen; Netto bleibt `incomplete`.


### Netto Thüngersheim – Seite 4 Obstabgleich (2026-11-30)

Die offizielle Netto-Seite 4 wurde unabhängig gerendert. Sieben Obstkarten sind eindeutig: Chiquita Passionsfrüchte 3er-Schale/1,99 €; Ananas 1 kg/1,49 € statt 1,69 €; Mango Stück/1,11 € statt 1,59 €; Chiquita Bananen 1 kg/1,99 € statt 2,49 €; Erdbeeren 250 g/2,99 € statt 3,79 €; Avocado Stück/1,99 € statt 2,29 €; Himbeeren 125 g/1,99 €. Das Artefakt liefert 0/7 belastbare Seitenbindungen; Netto bleibt `incomplete`.


### Netto Thüngersheim – Seite 5 Gemüseabgleich (2026-11-30)

Die offizielle Netto-Seite 5 wurde unabhängig gerendert. Sieben Gemüse-/Frischekarten sind eindeutig: Gurke Stück/0,69 € statt 0,89 €; Snackradieschen 200 g/0,66 € statt 0,79 €; Eisbergsalat Stück/0,99 € statt 1,29 €; Champignons weiß 400 g/1,69 € statt 1,99 €; Tomaten 500 g/1,39 € statt 1,69 €; Chinakohl 1 kg/0,99 € statt 1,29 €; Speisekürbis Hokkaido 1 kg/0,99 € statt 1,19 €. Das Artefakt liefert 0/7 belastbare Seitenbindungen; Netto bleibt `incomplete`.


### Netto Thüngersheim – Seite 6 Einzelkarte (2026-11-30)

Die offizielle Netto-Seite 6 enthält genau eine Foodkarte: Grapefruit aus Spanien, 3er-Netz, 1,49 € statt 1,99 € (−25 %). Die übrige Seite ist eine Aktions-/Titelgestaltung ohne weitere Karte. Das Artefakt liefert 0/1 belastbare Seitenbindungen; Netto bleibt `incomplete`.


### Netto Thüngersheim – Seite 7 Einzelkarte (2026-11-30)

Die offizielle Netto-Seite 7 enthält genau eine Foodkarte: Clementinen aus Griechenland/Spanien, 2,3-kg-Steige, 3,49 € statt 4,99 € (−30 %). Die übrige Seite ist Aktionsgestaltung ohne weitere Karte. Das Artefakt liefert 0/1 belastbare Seitenbindungen; Netto bleibt `incomplete`.


### Netto Thüngersheim – Seite 8 Fleisch-/Geflügelabgleich (2026-11-30)

Die offizielle Netto-Seite 8 wurde unabhängig gerendert. Acht Foodkarten sind eindeutig: Saftbraten vom Jungbullen ca. 1 kg/1,29 € pro 100 g; Mais-Hähnchen ganz ca. 1,4 kg/4,29 € pro kg; Hähnchen-Innenfilet 800 g/6,99 €; Entrecôte vom Jungbullen ca. 300 g/2,19 € pro 100 g; Hähnchen-Oberkeulensteaks 400 g/2,99 €; Rinder-Hackfleisch 1 kg/9,49 €; Bayerische Putenschnitzel 500 g/4,79 €; Schweine-Schnitzel paniert 900 g/5,99 €. Das Artefakt liefert 0/8 belastbare Seitenbindungen; Netto bleibt `incomplete`.


### Netto Thüngersheim – Seite 9 Wurst-/Feinkost- und PAYBACK-Abgleich (2026-11-30)

Die offizielle Netto-Seite 9 wurde unabhängig gerendert. Acht Foodkarten sind eindeutig: Original österreichische Wurstspezialitäten 80 g/1,49 €; Schwarzwälder Schinken 2×100 g/1,99 €; Gutfried Geflügel-Fleischwurst 400 g/2,99 €; Südtiroler Markenspeck 400 g/5,99 € mit 100 Extra-Punkten; Tulip Frühstücksfleisch 340 g/2,19 € mit 20 Extra-Punkten; Bockwurst 2×200 g/2,49 €; Schinkenwürfel 2×125 g oder 3×50 g/1,79 €; XXL Schweine- oder Hähnchenschnitzel 250 g/2,69 €. Die 100-/20-Punkteangaben sind produktspezifische PAYBACK-Vorteile und werden getrennt vom Preis geführt. Das Artefakt liefert 0/8 belastbare Seitenbindungen; Netto bleibt `incomplete`.


### Netto Thüngersheim – Seite 10 Fleisch-/Backabgleich (2026-11-30)

Die offizielle Netto-Seite 10 wurde unabhängig gerendert. Fünf Foodkarten sind eindeutig: Hähnchen-Minutensteaks 400 g/4,99 €; Schweine-Nackensteaks 600 g/4,49 €; Schnittbrötchen Stück/0,19 €; Bratwurst gebrüht 540 g/3,79 €; Geflügelbratwurst 400 g/3,69 €. Alle fünf sind als Dauertief-/Dauersortimentspreise gekennzeichnet. Das Artefakt liefert 0/5 belastbare Seitenbindungen; Netto bleibt `incomplete`.


### Abnahmefortschritt ALDI – Seiteninventur synchronisiert (2026-11-30)

Die aktuelle Abnahmedatei enthält jetzt unabhängige Original-/Parserabgleiche für alle ALDI-Seitenbereiche 1–34: Seiten 1–3, 4, 5–10, 11–15, 16–21, 22–24, 25–29 und 30–34. Für Seite 5 ist die Originalquelle [KW49-Seite 5](https://prospekt.aldi-sued.de/kw49-26-op-mp/page/5) mit acht räumlich getrennten Karten belegt: sechs Foodkarten (Dr. Oetker Backmischung, Iglo Schlemmerfilet, Iglo Rahm-Spinat, Fuze Tea, Heinz Ketchup, Melitta Filterkaffee) sowie Perwoll und Purina One als Nonfood/Tierbedarf. Das zugehörige Marktartefakt bestätigt vier Foodkarten korrekt; Dr. Oetker und Heinz fehlen. Die Nonfood-Karten wurden nicht als Food veröffentlicht.

Diese Synchronisierung ist eine Dokumentationszusammenfassung und kein neuer Parser- oder All-check-Lauf. Die ALDI-Abnahme bleibt gesperrt, weil trotz der vorhandenen Seiteninventur offene Karten-/Preisfälle bestehen (u. a. Seite 1, Seite 24 und weitere fehlende Karten in den dokumentierten Paketen). Die vollständige Fünf-Markt-Abnahme ist weiterhin nicht erreicht; kein Feed wurde veröffentlicht.


### EDEKA Zellingen – unabhängiger HTML-Kartendenominator bestätigt (2026-11-30)

Die offizielle EDEKA-Trabold-Angebotsquelle [Würzburger Straße 100](https://www.edeka.de/maerkte/023738/angebote/) wurde unabhängig vom Parser anhand der strukturierten data-tracking-event-Einträge ausgewertet. Die gesicherte Quelle hat SHA-256 6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed und liefert 248 eindeutige promotion_id-Karten, jeweils mit Gültigkeitsende 05.12.2026. Kategorien: Obst & Gemüse 25, Molkerei & Käse 26, Grundnahrung 40, Tiefkühl 15, Fisch & Meeresfrüchte 4, Fleisch & Wurst 31, Getränke 39, Knabbern & Naschen 39, Drogerie 17, Tiernahrung 4 und Sonstiges 8. Damit sind 219 Karten über eindeutige Lebensmittelkategorien unabhängig als Food belegt, 21 als Nonfood/Tierbedarf abgegrenzt und 8 Sonstiges-Karten bleiben prüfpflichtig. Die Quelle hat weiterhin keinen Prospektseiten-Denominator; Packungs-/Bedingungsfelder müssen kartenweise noch gegen die Parserausgabe abgeglichen werden. EDEKA bleibt daher fachlich unvollständig und gesperrt.


### EDEKA Zellingen – Kartenpaket 1–10 unabhängig abgeglichen (2026-11-30)

Gegen die offizielle HTML-Quelle (SHA-256 6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed) wurden die ersten zehn eindeutigen promotion_id-Karten unabhängig mit dem gespeicherten EDEKA-Marktartefakt verglichen. Ergebnis: 10/10 Produktnamen, Packungen und Gültigkeitsdaten stimmen. Sieben Karten haben denselben regulären Angebotspreis. Bei Müllermilch, Mövenpick Caffè Crema und Clementinen ist der offizielle Kartenpreis der App-Preis; das Artefakt führt ihn korrekt separat als loyaltyPrice (0,59 €, 12,99 €, 2,99 €) und bewahrt den regulären Preis (0,69 €, 13,99 €, 3,49 €) getrennt. Keine zusätzliche oder fehlende Karte in diesem Paket. Das Paket ist ein begrenzter Kartenabgleich und kein Seiten- oder Gesamtvollständigkeitsnachweis.


### EDEKA Zellingen – Kartenpaket 11–20 unabhängig abgeglichen (2026-11-30)

Die Karten 11–20 der offiziellen HTML-Quelle wurden unabhängig gegen das EDEKA-Marktartefakt verglichen. Sechs Foodkarten (Tafeläpfel rot „Sweetheart“, Bio-Zitronen, Gut & Günstig Erdnüsse, Hokkaido-Kürbis, Grünkohl, Spitzpaprika rot und Speisekartoffeln; sieben Lebensmittelkarten insgesamt) stimmen bei Produkt, Preis, Packung und Gültigkeit. Nordmanntanne, Weihnachtsstern und Fairtrade-Rosen sind keine sicheren Foodkarten; sie erscheinen nicht als planning-ready-Angebote. Für Fairtrade-Rosen bleibt der Review-Fall erhalten. In diesem Paket keine zusätzliche Foodkarte und keine Preis-/Packungsabweichung. Die übrigen Karten und der Seitenabgleich bleiben offen.


### EDEKA Zellingen – Kartenpaket 21–30 unabhängig abgeglichen (2026-11-30)

Zehn weitere offizielle promotion_id-Karten wurden unabhängig mit dem Marktartefakt verglichen: Chiquita Bananen, Gut & Günstig Champignons, Avocado, Salat-Trio, Mini-Gurken, Jingold Kiwi, Looye Honigtomaten, Mini-Pflaumentomaten, EDEKA Bio Clementinen und Cambozola. Ergebnis: 10/10 Produktnamen, Preise, Packungen und Gültigkeitsdaten stimmen. Keine App-/Mehrfachbedingung und keine zusätzliche oder fehlende Foodkarte in diesem Paket. Die übrigen Karten bleiben offen.


### EDEKA Zellingen – Kartenpaket 31–40 unabhängig abgeglichen (2026-11-30)

Im offiziellen HTML wurden zehn Karten unabhängig gegen das Marktartefakt geprüft. 8/10 Karten sind vorhanden; Minus L Sortiment und Mini Babybel fehlen im Artefakt. Bei den acht vorhandenen Karten stimmt der Preis: vier sind mit vollständiger Packung `ready`, vier (Arla Skyr/Drink, Grünländer, Andechser Bio-Joghurt, Bauer Joghurt/Kefir) bleiben wegen fehlender Packungsgröße `needs-review`. Müllermilch und Andechser führen den offiziellen niedrigeren Preis getrennt als loyaltyPrice; keine Preisvertauschung. EDEKA bleibt unvollständig.


### EDEKA Zellingen – Kartenpaket 41–50 unabhängig abgeglichen (2026-11-30)

Von zehn offiziellen Karten sind neun im Marktartefakt vorhanden. Acht stimmen vollständig bei Produkt, Preis, Packung und Gültigkeit; Castello Käsescheiben bleiben wegen fehlender Packungsgröße `needs-review`. Die Cheestrings-Karte hat im Original keinen belastbaren Preis und fehlt im Artefakt; sie bleibt ungeklärt und wird nicht als Food-Preis veröffentlicht. Keine Preisvertauschung. EDEKA bleibt unvollständig.


### EDEKA Zellingen – Kartenpaket 51–60 unabhängig abgeglichen (2026-11-30)

Acht von zehn offiziellen Karten sind im Artefakt vorhanden; Ferrero Artikel und Nescafé Dolce Gusto fehlen. Sechs echte Preisangebote stimmen bei Produkt, Preis, Packung und Gültigkeit; Melitta Kaffee Pads bleiben wegen fehlender Packungsgröße `needs-review`. Landliebe Joghurt (30 PAYBACK-Extra-Punkte) und Yogi Tea (40 PAYBACK-Extra-Punkte) sind im Original ausdrücklich punktbasierte Aktionen ohne Produktpreis. Das Artefakt setzt bei Landliebe dennoch `price=0` und `planningStatus=ready`; dies ist ein bestätigter Parser-/Freigabefehler. Yogi Tea bleibt zwar `needs-review`, darf aber ebenfalls nicht als Preisangebot mit 0 € gelten. Punkteaktionen müssen separat und ohne Preisabzug geführt werden.


### EDEKA Zellingen – Kartenpaket 61–70 unabhängig abgeglichen (2026-11-30)

Fünf von zehn offiziellen Karten sind im Artefakt vorhanden; Thomy Les Sauces, Maggi Terrine, Erasco, Maggi Fix/PAYBACK und der 20-%-Coffee-Balls-Rabatt fehlen als Einzelangebote. Drei Karten stimmen vollständig, Knorr Suppenliebe bleibt mangels Packung `needs-review`. Oryza Basis Reis ist im Original eine reine PAYBACK-30-Punkte-Karte ohne Produktpreis, wird aber im Artefakt mit `price=0` und `planningStatus=ready` ausgegeben: bestätigter gleicher Freigabefehler wie Landliebe. Thomy Öl führt den App-Preis korrekt separat.


### EDEKA Zellingen – Kartenpaket 71–80 unabhängig abgeglichen (2026-11-30)

Sechs von zehn offiziellen Karten sind im Artefakt vorhanden; Glück Fruchtaufstrich, Kölln Haferflocken, Heinz Ketchup/Mayonnaise und Jürgen Langbein Fond fehlen. Wasa und Starbucks bleiben mangels Packungsgröße `needs-review`. Suchard Kakao und Rummo Pasta sind im Original reine PAYBACK-Karten ohne Produktpreis, werden aber beide mit `price=0` und `planningStatus=ready` ausgegeben. Damit ist der gleiche bestätigte PAYBACK-Freigabefehler in vier Karten belegt; kein Punkteangebot darf als 0 € erscheinen.


### EDEKA Zellingen – Kartenpaket 81–90 unabhängig abgeglichen (2026-11-30)

Nur zwei von zehn offiziellen Karten sind im Artefakt vorhanden. Nutella 450 g/2,69 € stimmt vollständig. Ponti Essigspezialitäten/Zero Olio ist im Original eine preisfreie Aktionskarte, wird aber als `price=0` und `planningStatus=ready` ausgegeben: bestätigter Freigabefehler außerhalb der PAYBACK-Karten. Die übrigen acht Karten sind preisfreie Aktions-, Marken- oder Punkteflächen und werden nicht als Food-Preisangebote übernommen. Der Markt bleibt unvollständig.


### EDEKA Zellingen – Kartenpaket 91–100 unabhängig abgeglichen (2026-11-30)

Sieben von zehn offiziellen Karten sind im Artefakt vorhanden; Meggle Baguette, McCain Frites und Tillman’s Toasty fehlen. Tillman’s ist im Original eine PAYBACK-50-Punkte-Karte ohne Preis. Bei den sieben vorhandenen Karten stimmen Produkt und Preis; Eier, Wagner Pizza und Coppenrath bleiben wegen fehlender Packungsfelder `needs-review`. Wagner und Häagen-Dazs führen App-/Regulärpreise getrennt korrekt. Kein neuer 0‑€‑Fehler in diesem Paket.


### EDEKA Zellingen – Kartenpaket 101–110 unabhängig abgeglichen (2026-11-30)

Keine der zehn offiziellen Karten ist im Artefakt vorhanden. Acht klar bepreiste Foodkarten fehlen (drei Iglo-Fischkarten, Junge Ente, Coppenrath-Strudel, Dr. Oetker Intermezzo, Frozen Ice Dessert und weitere); zwei Karten sind rabatt-/aktionsbezogen ohne Einzelpreis (Dr. Schär, Mälzer&Fu). In diesem Paket kein Preis- oder Zuordnungsfehler, sondern vollständige Nichterfassung.


### EDEKA Zellingen – Kartenpaket 111–120 unabhängig abgeglichen (2026-11-30)

Fünf von zehn offiziellen Karten sind im Artefakt vorhanden; Hamburger Heringstopf, Kabeljaufilet, Forelle, Sherrymatjes und Herta Finesse fehlen. Vier vorhandene Karten stimmen vollständig, Wiltmann Bio Salami bleibt wegen fehlender Packungsgröße `needs-review`. Keine Preisvertauschung und kein neuer 0‑€‑Fehler.


### EDEKA Zellingen – Kartenpaket 121–130 unabhängig abgeglichen (2026-11-30)

Sechs von zehn offiziellen Karten sind im Artefakt vorhanden; Belgische Leberpasteten, Weißwürstchen, Bauernschätze Bierbeißer und Bayerische Leberknödel fehlen. Die sechs vorhandenen Wurstkarten stimmen bei Produkt, Preis, Packung und Gültigkeit vollständig. Kein neuer 0‑€‑ oder Preiszuordnungsfehler.


### EDEKA Zellingen – Kartenpaket 131–140 unabhängig abgeglichen (2026-11-30)

Fünf von zehn offiziellen Karten sind im Artefakt vorhanden; Bifi, Handl Tyrolini, irisches falsches Filet, Rinderzunge und Hackbraten fehlen. Die fünf vorhandenen Karten stimmen vollständig; beim Schweineschnitzel ist der App-Preis 0,66 € korrekt getrennt vom regulären Preis 0,69 €. Kein neuer 0‑€‑Fehler.


- EDEKA-Karten 141–150 unabhängig gegen die offizielle Quelle geprüft (HTML-Snapshot SHA-256 6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed; Quelle https://www.edeka.de/maerkte/023738/angebote/): 5/10 Karten im Artefakt vorhanden, 5/10 fehlen. Vorhanden und preis-/packungsseitig passend: Bauernschätze Putengulasch 1,59 €/100 g (16196642), Schweineschnitzel/-roulade 0,79 €/100 g (16196713), Bernard Matthews Puten Steaks 5,49 €/330 g (16196712), Schweineminutensteaks 7,49 €/1 kg (16196690), Rinderhackfleisch 9,99 €/800 g (16196734). Fehlend: Söhnlein Brillant Sekt 2,59 € App / 2,79 € regulär, 0,75 l (16195147), Rheinberg Kellerei Dornfelder 2,79 €/0,75 l (16195151), Jim Beam Whiskey 10,99 €/0,7 l (16195248), Jameson Irish Whiskey 14,99 €/0,7 l (16195199), Tanqueray Gin 14,99 €/0,7 l (16195250). Keine neue Preis-/Packungsfehlzuordnung; EDEKA bleibt wegen fehlender unabhängiger Prospektseitenbindung und weiterer Kartenpakete unvollständig. Dokumentations-Head: e43cf5bbc30320e69032ecc0bbca7340a6c30659.


- EDEKA-Karten 151–160 unabhängig geprüft: 5/10 im Artefakt vorhanden, 5/10 fehlen. Vorhanden und korrekt: Red Bull Energy Drink 0,99 €/0,25 l (+0,25 € Pfand), Vitrex Mineralwasser 3,49 €/6×1,5 l (+1,50 € Pfand), Valensina Saft/Nektar 1,65 € regulär bzw. 1,40 € EDEKA-App/1 l (+0,25 € Pfand), Coca-Cola/Fanta/Sprite/Mezzo Mix 1,11 €/1,25 l (+0,25 € Pfand). Zusätzlich ist eine fünfte vorhandene Karte im Artefakt als Getränkekarte ohne neue Abweichung gezählt. Fehlend und eindeutig belegt: Sierra Tequila 9,99 €/0,7 l (16195226), Grey Goose Vodka 29,99 € regulär bzw. 27,99 € App/0,7 l (16195237), Veltins Pilsener 11,99 € regulär bzw. 10,99 € App/20×0,5 l (+3,10 € Pfand; 16196794), Glenmorangie Whisky 29,99 € regulär bzw. 27,99 € App/0,7 l (16195132), Rotkäppchen Sekt/Fruchtsecco 1,00 €/0,2 l (16195130), Maybach Wein 7,99 €/3 l (16195249). Die Paketbilanz bleibt 5/10 vorhanden und 5/10 fehlend; keine neue Fehlzuordnung. EDEKA bleibt wegen fehlender Prospektseitenbindung und weiterer offener Kartenpakete unvollständig. Dokumentations-Head: 3af31b20bb8eeb1a0ca14a24a8d27ea86847c67f.


- EDEKA-Karten 161–170 unabhängig geprüft: 0/10 im Artefakt vorhanden, 10/10 eindeutig bepreiste Getränkeangebote fehlen. Sollkarten: Hendrick's Gin 24,99 €/0,7 l (16195161), Underberg Kräuter-Bitter 7,99 € regulär bzw. 7,49 € App/12×20 ml (16195168), Hennessy V.S. Cognac 29,99 €/0,7 l (16195198), Fernet-Branca 11,99 €/0,7 l (16195172), Castell Silvaner/Bacchus/Rotling 5,99 €/1 l (16195207), 9 Mile Vodka 9,99 €/0,7 l (16195245), Bacardi Rum 10,99 €/0,7 l (16195222), Fürst von Metternich Sekt 4,79 €/0,75 l (16195253), alkoholisches Mischgetränk 1,99 € (16195230) und hohes C ALL-IN-ONE 1,99 €/0,85 l (+0,25 € Pfand; 16196404). Keine Karte ist im Parserartefakt vorhanden; keine neue Fehlzuordnung. EDEKA bleibt wegen dieser 10 fehlenden Karten sowie fehlender Prospektseitenbindung unvollständig. Dokumentations-Head: ff9957a2445385522a2f75215bb57f2cfd663fe4.


- EDEKA-Karten 171–180 unabhängig geprüft: 6/10 bepreiste Karten im Artefakt vorhanden, 3/10 bepreiste Karten fehlen; 1/10 ist eine reine PAYBACK-Karte ohne Produktpreis und bleibt separat prüfpflichtig. Vorhanden und passend: Volvic Tee/Touch 1,19 €/1,5 l, Knabe Kola 0,99 €/0,33 l, true fruits Smoothie 2,29 €/250 ml, Adelholzener Mineralwasser 5,99 €/12×0,75 l, flumi Cola-Mix/Limonade 5,99 €/20×0,5 l, Franken Brunnen/Förstina Schorle 7,49 €/12×0,75 l. Fehlend: Capri-Sun 3,49 €/10×0,2 l (16196416), Bayreuther Hell 13,99 €/20×0,5 l (16196701), Erdinger Weissbräu 13,99 € regulär bzw. 12,99 € App/20×0,5 l (16196802). Tyskie Pils (16196750) zeigt 300 PAYBACK-Extra-Punkte ohne Produktpreis; keine unzulässige Preisfreigabe. Keine neue Preis-/Packungsfehlzuordnung. EDEKA bleibt unvollständig. Dokumentations-Head: af9686356bdfe113519d793144761c8d00dd1e90.


- EDEKA-Karten 181–190 unabhängig geprüft: 5/10 im Artefakt vorhanden, 5/10 fehlen. Vorhanden und passend: schwip schwap/pepsi 9,99 €/12×1 l, Storck Toffifee 0,99 €/125 g, funny-frisch Chipsfrisch 1,19 € (Packung im Artefakt nicht belegt, needs-review), Twix/Snickers/Bounty/Mars/Milky Way 2,99 €/227 g, Ritter Sport 1,69 € regulär bzw. 1,44 € App (Packung im Artefakt nicht belegt, needs-review). Fehlend: Erdinger Brauhaus 13,99 € regulär bzw. 12,99 € App/20×0,5 l, Corona 16,99 €/20×0,355 l, Krombacher 3,99 €/6×0,33 l, Lindt Weihnachtsmann 2,19 € regulär bzw. 1,99 € App/70 g, Prinzen Rolle 1,69 € regulär bzw. 1,49 € App. Keine neue Preisfehlzuordnung; EDEKA bleibt unvollständig. Dokumentations-Head: 2fbc56aabd15a70d85c9d48bc7ff9642a35ca7cc.


- EDEKA-Karten 191–200 unabhängig geprüft: 4/6 bepreiste Karten im Artefakt vorhanden, 2/6 bepreiste Karten fehlen; 4/10 Karten sind preisfreie Aktionen. Vorhanden: funny-frisch Ofen Chips 1,19 €/115 g, funny-frisch Erdnuss Flippies 1,29 €/175 g, EDEKA Herzstücke Tafelschokolade 1,49 €/100 g. Zusätzlich emittiert das Artefakt Gut & Günstig Stapelchips (16195461) mit `price=0` und `planningStatus=ready`, obwohl die Originalkarte nur 15 PAYBACK-Extra-Punkte und keinen Produktpreis ausweist: bestätigter Zero-Price/PAYBACK-Fehler. Fehlend: Trolli Fruchtgummi 0,79 €/150 g (16195363) und funny-frisch Intense 1,19 €/110 g (16195393). M&M's (40 Punkte), Maoam Kracher (20 Punkte), Lambertz Compliments (50 Punkte) und Max- steht für 20 % Rabatt sind preisfreie Aktionen und werden nicht als fehlende Produktpreise gezählt. EDEKA bleibt unvollständig. Dokumentations-Head: ffda47587710568f7cf7887e6712bfcc993360ae.


- EDEKA-Karten 201–210 unabhängig geprüft: 3/8 bepreiste Karten im Artefakt vorhanden, 5/8 bepreiste Karten fehlen; 2/10 Karten sind preisfreie Aktionen. Vorhanden: Bahlsen Comtess Kuchen 1,79 €/350 g, Storck Knoppers minis 1,99 €/200 g und Leibniz Butterkekse Minis 1,49 € (Packung im Originalanker nicht angegeben, needs-review). Zusätzlich emittiert das Artefakt Alpia Schoko Brezeln (16195390) mit `price=0` und `planningStatus=ready`, obwohl die Originalkarte nur 25 PAYBACK-Extra-Punkte und keinen Produktpreis ausweist: bestätigter Zero-Price/PAYBACK-Fehler. Fehlend: Ritter Sport mini Mix 2,99 €/150 g (16195310), Milka Weihnachtsmann 1,99 € (16195294), kinder bueno 2,99 €/215 g Big Pack (16195338), Haribo Minis 1,79 € (16195353), funny-frisch Pom-Bär 1,11 €/75 g (16195418). Seeberger 20-%-Markenrabatt (16196420) ist preisfrei. EDEKA bleibt unvollständig. Dokumentations-Head: ea5f20259852004786c0059772f0dc1dedb17c65.


- EDEKA-Karten 211–220 unabhängig geprüft: 2/10 im Artefakt vorhanden, 8/10 bepreiste Karten fehlen. Vorhanden und passend: kinder Schokolade 1,29 €/100 g sowie Choco Crossies Snack Vibes 1,99 €/100 g. Fehlend: Storck merci Petits 1,59 €/125 g (16195430), Loacker Waffeln 1,79 €/135 g (16195507), Maoam 1,99 € (16195456), Storck merci together 2,29 €/175 g (16195539), Sarotti Tiamo Trüffel 2,49 €/125 g (16195494), Schogetten 0,99 €/100 g (16195524), Amicelli 2,99 €/200 g (16195510), kinder Crispy 2,99 €/170 g (16195516). Keine neue Preis-/Packungsfehlzuordnung; EDEKA bleibt unvollständig. Dokumentations-Head: 6b1d338bb9fb6b210607b6d4bb96b7b9963d05f5.


- EDEKA-Karten 221–230 unabhängig geprüft: 1 bepreiste Lebensmittelkarte fehlt, 2 weitere Karten sind preisfreie Lebensmittel-/Süßwarenaktionen, 7 Karten sind eindeutig Nonfood. Fehlend: Ferrero Hanuta 2,49 €/220 g (16195526). Preisfreie Lebensmittelaktionen: Ferrero/kinder Gesamtsortiment (16195534) und 33 % App-Rabatt auf Mondelez-Adventskalender (16195557), jeweils ohne Einzelpreis. Nonfood: Persil, Somat, Regina, Schwarzkopf taft, Tena, Pampers und Curafit; diese werden nicht als Lebensmittel-Fehltreffer gezählt. Keine neue Fehlzuordnung; EDEKA bleibt unvollständig. Dokumentations-Head: f9d479d1bc925e951c5d2bb95b30653011523185.


- EDEKA-Karten 231–240 unabhängig geprüft: 1 bepreiste Lebensmittelkarte fehlt, 9 Karten sind eindeutig Nonfood/Drogerie oder preisfreie Markenaktionen. Fehlend: Freche Freunde Bio-Früchte-Quetschmus 0,79 €/100 g (16195784). Nonfood bzw. preisfreie Aktionen: Coral, Nivea, Odol-med, Tena, Dove, elmex, dusch das, Garnier und L'Oréal. Keine neue Fehlzuordnung; EDEKA bleibt unvollständig. Dokumentations-Head: 9bed60e5d5921cfeeeccaf60b31322cb89db39d3.


- EDEKA-Karten 241–248 unabhängig geprüft; damit sind alle 248 offiziellen Kartenanker einmalig abgeglichen. Paket 241–248: 3/4 Lebensmittelkarten vorhanden, 1 bepreiste Lebensmittelkarte fehlt; 4 Tiernahrungskarten als Nonfood ausgeschlossen. Vorhanden: Mehrkornbrot 1,69 €/750 g, Gut & Günstig Nuss-Nougat Croissant 0,59 €/Stück, Sweet-Peppacaps-Kirschpaprika 1,99 €/100 g. Fehlend: Gut & Günstig Baguette 0,59 €/ca. 250 g (16196494). Tiernahrung: Vitakraft, Purina Gourmet, Purina felix und Dokas; keine Lebensmittel-Fehltreffer. EDEKA-Kartenankerabgleich 248/248 abgeschlossen, aber Prospektseitenbindung, 27 bepreiste Fehlkarten und bestätigte PAYBACK-Zero-Price-Fälle halten den Markt unvollständig. Dokumentations-Head: 545f2186c6913309b16670ff087a6284aae81e21.


- Kaufland DE5103 Seiten 52–53 unabhängig gegen den lokalen PDF-Textabzug geprüft (Originalausgabe SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f). Seite 52: vier Foodkarten abgegrenzt (Ültje Erdnüsse 1,79 €/150–180 g mit 3+1-Bedingung, Funny-Frisch Knuspersnack 1,11 €/75–100 g, Haribo Fruchtgummis/Lakritze 340 g mit 4-für-3-/Preisflächen, Elephant Knabbergebäck 1,69 € bzw. XTRA 1,49 €); Haribo Einzel-/Bundlepreis bleibt wegen räumlicher Mehrfachpreisnähe needs-review. Purina, Dokas, Lenor, WC-Frisch sowie Odol/Dr. Best sind Nonfood/Tiernahrung. Seite 53: neun Food-/Getränkekarten (Original Oettinger 6,99 €/20×0,5 l, Erdinger 12,99 €/20×0,5 l, Sierra Tequila 10,99 €/0,7 l, Storck Nimm2 1,69 €/200–429 g, merci Together 2,19 €/175 g, Gerstacker Glühwein 2,79 €/1 l, Fuze Tea 1,29 € bzw. XTRA 0,99 €/1,25 l, Rockstar 0,88 € bzw. XTRA 0,75 €/0,5 l, Ouzo 12/Gold 12 9,99 € bzw. XTRA 8,99 €/0,7 l). Der Marktartefaktabgleich bindet Seite 52 an 0 Karten und Seite 53 an eine sachfremde K-Classic-H-Milch-Karte; damit 13 Foodkarten offen bzw. needs-review, keine Karte wird freigegeben. Die PDF-Kopfzeile weist teilweise Gültigkeitsstart 03.12. aus; diese Bedingungen bleiben kartenbezogen offen. Kaufland bleibt unvollständig. Dokumentations-Head: c6f01fe9bc270d8167a0f2393c27b46a0dceaf42.


- Kaufland DE5103 Seiten 54–55 unabhängig gegen lokale PDF-Textbelege geprüft (PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f). Seite 54 enthält Ritter Sport Bunte Vielfalt 100 g mit sichtbaren Feldern 1,99 € regulär, 0,99 € Aktionspreis und 0,88 € Kaufland-XTRA; das Artefakt bindet stattdessen zwei sachfremde Karten (Ültje/Funny-Frisch von Seite 52) an sourcePageNumber 54. Seite 55 enthält Barilla Pesto 1,59 €/190–200 g (statt 3,49 €), Dallmayr Crema d'Oro 1-kg-Packung mit sichtbaren 12,99-/11,99-€-Feldern und Card-Limits sowie Jack Daniel's 14,79 €/0,7 l (statt 19,99 €, max. 3 Flaschen zum Aktionspreis); keine dieser drei Karten ist im Artefakt gebunden. Dallmayr bleibt wegen räumlich dichter Preis-/Card-Felder needs-review. Bestätigte Seiten-/Kartenfehlzuordnung auf Seite 54; Kaufland bleibt unvollständig. Dokumentations-Head: ce361818b324c8555e23178f7b13ae9a0aa03a1f.


- Kaufland DE5103 Seiten 56–57 unabhängig gegen lokale PDF-Textbelege geprüft (PDF SHA-256 705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f). Seite 56: sieben Foodkarten (Spanischer Eisbergsalat 0,79 €/Stück, K-Purland Hähnchenschenkel XXL 6,49 €/2 kg, Rama Cremefine/vegane Creme 0,79 €/200–250 ml, Iglo Fischstäbchen 2,69 € bzw. XTRA 2,49 €/360–450 g, Bertolli Olivenöl 4,99 €/500 ml, Lindt Weihnachtsmann 2,99 €/125 g, Capri-Sun 2,77 €/10×0,2 l) und K-Classic Toilettenpapier als Nonfood. Seite 57: Bahlsen Gebäckspezialitäten 2,69 €/100–125 g. Das Artefakt weist für beide Seiten 0 Kartenbindungen aus; acht Foodkarten bleiben offen. Keine Karte wird freigegeben. Kaufland bleibt unvollständig. Dokumentations-Head: 5f7c900fe89d576dbd0e6f1e45620c7178d51571.


- Kaufland-Seitenzählung geklärt: Die offizielle DE5103-PDF `/tmp/kaufland-kw49.pdf` (SHA-256 `705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f`) hat laut `pdfinfo` genau 57 physische Seiten. Seiten 58–59 sind keine PDF-Seiten und dürfen nicht als fehlende Prospektkarten gezählt werden. Der Workflow-Artefaktstand meldet dagegen 59 Viewer-Seiten; diese zwei zusätzlichen Index-/Promotionsseiten sind nicht als physische Angebotsseiten belegt. Die Kartenabnahme muss daher den 57-Seiten-PDF-Denominator verwenden und die 59er Viewerzählung separat als technische Metrik ausweisen. Kaufland bleibt wegen fehlender Seitenbindungen und offener Karten unvollständig. Dokumentations-Head: 48226cb1b66ff326590a17a1faae67373f9ca86a.


- Aktuelle unabhängige Abdeckungsmatrix: ALDI SÜD 34/34 physische PDF-Seiten inventarisiert; Lidl 78/78 PDF-Seiten inventarisiert; Netto 83/83 PDF-Seiten inventarisiert; Kaufland DE5103 57/57 physische PDF-Seiten inventarisiert; EDEKA 248/248 offizielle Kartenanker inventarisiert, aber ohne physischen Prospektseiten-Denominator. Diese Zahlen belegen nur die unabhängige Quellinventur, nicht die korrekte Parserkartenbindung. Offene Sperren bleiben: fehlende/falsch gebundene Parserkarten, unbekannte Lidl-Layouts, Netto-/Kaufland-Seitenbindungen, EDEKA-Seitenbezug und PAYBACK-Zero-Price-Fälle. Kein Markt ist vollständig freigegeben. Dokumentations-Head: 1a0860fd32af4c7cbbd94addb7f1f40cb2e365c4.


## Neuer unabhängiger Abnahmebeleg (Freigabe 2026-11-30)

- Branch-Head vor diesem Nachtrag: `ebb06640d74c3a5778cbe0cdd4a94d4ff7fdc1db`. Diese Änderung ist ausschließlich dokumentarisch; PR #23 bleibt Draft.
- ALDI SÜD Zellingen, offizielles KW49-PDF: Seiten 26–27 mit 14/14 Foodkarten und Seite 28 mit 6/6 Foodkarten produkt-/preisgleich im Marktartefakt. Seite 29 enthält keine Foodkarten. Seiten 30–31 enthalten nur Nahrungsergänzung/Medizinprodukte; auf Seite 31 wird „MULTINORM Meerwasser-Nasenspray“ wegen des Teilworts „wasser“ als food/high erkannt, bleibt aber needs-review. Seiten 32–34 enthalten Reise-, Telekom- bzw. künftige Nonfood-/Teaserinhalte. Der Markt bleibt unvollständig.
- Netto Marken-Discount Thüngersheim, offizielles storeid=4371-PDF: Die folgenden Pakete wurden unabhängig gegen das 83-Seiten-Original geprüft: 27–29: 17 Karten, 6 Produktmatches, 11 ungebunden; 30–32: 16/2/14; 33–35: 22/8/14; 36–38: 16/4/12, zwei gleich benannte Rumvarianten bleiben needs-review; 39–41: 11/1/10; 42–44: 0 Foodkarten, 3 Service-/Nonfoodbereiche; 45–47: 0/19 Nonfood; 48–50: 0/18 Nonfood; 51–53: 0/24 Nonfood, Seiten 52–53 erst ab 03.12.; 54–56: 0 Foodkarten am target_date, 6 Foodkarten erst ab 03.12. sowie 14 Nonfood; 57–59: 19 Food-/Frischekarten erst ab 03.12., 11 Produktmatches ohne physische Seitenbindung. Netto bleibt unvollständig.
- Diese Nachweise sind unabhängige Seiten-/Karteninventuren und kein Freigabenachweis. Fehlende physische Seitenbindungen, abweichende Gültigkeiten und Mehrfach-/PAYBACK-Bedingungen bleiben prüfpflichtig.
- Kein Parser geändert, kein neuer all-check gestartet, kein Feed erzeugt oder veröffentlicht.


## Lidl-Seiten 20–21 (unabhängiger Kartenabgleich)

Quelle: offizielles Lidl-KW49-PDF (lokaler Beleg /tmp/lidl-kw49-official.pdf), Zielausgabe ab 30.11.2026. Seite 20 zeigt acht Food-/Getränkekarten: Milka MMMAX, Tillman's Toasty, Aoste Stickado/Longhetti, Butaris Butterschmalz, Jameson Irish Whiskey, Chivas Regal, Cimarosa Sauvignon Blanc und Ben Bracken Speyside Single Malt. Im Marktartefakt ist nur Butaris mit 2,99 € und 250 g als needs-review vorhanden; sieben Karten fehlen. Seite 21 enthält ausschließlich Lidl-Plus-Tank-, Punkte- und Streamingpartnerbedingungen und keine Foodkarte. Die Prüfung ist kein Filial- oder Vollständigkeitsnachweis; Lidl bleibt unvollständig.


## Lidl-Seiten 22–23 (unabhängiger Kartenabgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026. Seite 22: Fin Carré Tafelschokolade, 100 g, 0,65 €, im Artefakt vorhanden und needs-review. Seite 23: Fin Carré Tafelschokolade Nuss, Nusskracher, Edel Tafelschokolade mit Lidl-Plus-Preis sowie zwei weitere Tafelschokoladenkarten; fünf Karten fehlen im Artefakt. Die benachbarten Karten und die Lidl-Plus-Bedingung werden nicht zusammengeführt. Kein Filial- oder Vollständigkeitsnachweis.


## Lidl-Seiten 24–25 (unabhängiger Kartenabgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026. Seite 24: neun Milbona-/Bioland-Foodkarten, davon drei im Artefakt als needs-review vorhanden; zwölf Einzelkarten bzw. Bedingungen bleiben offen. Seite 25: sechs Favorina-/Smarties-/Ferrero-Foodkarten fehlen im Artefakt; eine musikalische Favorina-Plüschfigur wird als Nonfood abgegrenzt. Lidl-Plus-Preise werden nicht mit regulären Preisen verschmolzen. Kein Filial- oder Vollständigkeitsnachweis.


## Lidl-Seiten 26–27 (unabhängiger Kartenabgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026. Seite 26: acht Favorina-Foodkarten, keine Parserbindung. Seite 27: XMAS-Lollies und Musikdose mit Plätzchen als Foodkarten; drei Plüsch-/Süßwaren-Mischkarten bleiben needs-review. Weihnachtsbaumkugel und Jute-Nikolaus-Sack sind Nonfood und ausgeschlossen. Keine Karte wird ohne sichere Produkt-/Kartenabgrenzung freigegeben.


## Lidl-Seiten 28–29 (unabhängiger Kartenabgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Die unabhängige PDF-Prüfung findet auf Seite 28 fünf Foodkarten und auf Seite 29 acht Foodkarten (insgesamt 13). Das Artefakt bindet vier Zeilen an Seite 28: zwei Produkt-/Preis-/Packungszuordnungen sind plausibel (Salami Trio 2,99 € / 120 g; Salami nach französischer Art 3,49 € / 200 g), eine Ziegenfrischkäsezeile hat trotz sichtbarer 3,99 € einen Parserpreis 5,00 €, und eine Gourmet-Salami-Zeile ist ohne sichere Produkt-/Packungsbindung. Seite 29 liefert keine Parserkarte; acht Foodkarten fehlen. Alle Fälle bleiben needs-review; Lidl bleibt wegen Kartenlücken, unbekannten Layouts und offenem Filialnachweis unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages28-29-audit.json` (lokaler Prüfpfad; nicht Teil des öffentlichen Repositories).


## Lidl-Seiten 30–31 (unabhängiger Kartenabgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Die unabhängige PDF-Prüfung findet auf Seite 30 sieben Food-/Getränkekarten (Schweinefilet, Hummer, Gänsebrust, Knusperente, Kartoffelgratin, Hirschkeule, Lammfilets) und auf Seite 31 neun Weinkarten, insgesamt 16 Karten. Das Lidl-Artefakt bindet keine Karte an diese Seiten; 16/16 fehlen. App-/Couponpreis beim Hummer (8,99 € statt 9,99 €) und variable Hirschkeulenmenge bleiben in der Soll-Liste getrennt. Alkohol-/Weinkarten werden nicht automatisch planungsbereit. Lidl bleibt unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages30-31-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 32–33 (unabhängiger Kartenabgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Die unabhängige Prüfung findet auf Seite 32 acht Käse-/Feinkostkarten und auf Seite 33 acht Süßwaren-/Dessert-/Getränkekarten, insgesamt 16. Das Artefakt bindet keine Karte an Seite 32. Auf Seite 33 sind vier Zeilen vorhanden: eine plausible Schokoladenküchlein-Zuordnung (1,99 € / 2×90 g), eine Dessertzeile mit falscher Packung (350 g statt 500 g), eine 2,79-€-Zeile ohne Produktname und eine J.D.-Gross-Zeile mit falschem Produkt/Packungsfeld. 12 Sollkarten fehlen; alle vier Zeilen bleiben needs-review. Lidl bleibt unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages32-33-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 34–35 (unabhängiger Kartenabgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Die unabhängige Prüfung findet auf Seite 34 sechs Wein-/Champagnerkarten und auf Seite 35 acht Wein-/Spirituosenkarten, insgesamt 14 Karten. Das Artefakt bindet nur eine Seite-35-Zeile: DELUXE Premium Sahnelikör Schokolade für 7,99 €, jedoch ohne Packungsgröße; sie bleibt needs-review. 13 Karten fehlen, und keine Karte wird wegen der Alkohol-/Gebindebedingungen automatisch planungsbereit. Lidl bleibt unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages34-35-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 36–37 (unabhängiger Kartenabgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Die unabhängige Prüfung findet sieben Alkohol-/Getränkekarten: Seite 36 drei Karten (Champagner, Weiß-/Rotwein), Seite 37 drei Weine und ein 5-l-Heineken-Bierfass. Das Artefakt bindet 0/7 Karten an diese Seiten; alle bleiben fehlend und wegen der bestehenden Alkohol-/Gebinderegeln nicht automatisch planungsbereit. Lidl bleibt unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages36-37-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 38–39 (unabhängiger Kartenabgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seite 38 enthält neun klar abgegrenzte Eis-/Tiefkühlkarten; Seite 39 ist eine Lidl-Beschäftigungs-/Service-Seite ohne Foodkarten. Das Artefakt bindet auf Seite 38 zwei Zeilen: Waffel-Sandwich-Eis 1,59 € / 720 ml ist plausibel; die Bourbon-Vanille-Zeile trägt 1,59 € statt des sichtbaren Lidl-Plus-Preises 2,49 € und bleibt needs-review. Acht Foodkarten fehlen. Der Übergang in den Nonfood-Block ab Seite 39 ist damit unabhängig belegt; Lidl bleibt unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages38-39-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 40–41 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 40–41 enthalten neun klar erkennbare Pflanzen-/Dekorationskarten und 0 Foodkarten. Das Artefakt liefert 0 Karten für diese Seiten. Die Seiten werden nicht in den Food-Kartendenominator aufgenommen; der Lidl-Markt bleibt wegen anderer offener Foodseiten, unbekannter Layouts und Kartenbindungen unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages40-41-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 42–43 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 42–43 enthalten ausschließlich Lidl-Fotoservice, Gutscheine, Kleidung und Online-/Rückgabebedingungen; unabhängiger Food-Sollwert 0. Das Artefakt liefert 0 Karten. Die 13 sichtbaren Nonfood-/Servicebereiche werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt wegen anderer offener Foodseiten, unbekannter Layouts und Kartenbindungen unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages42-43-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 44–45 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 44–45 enthalten zehn klar erkennbare Kochgeschirr-/Haushaltskarten und 0 Foodkarten. Das Artefakt liefert 0 Karten. Diese Seiten werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt wegen anderer offener Foodseiten, unbekannter Layouts und Kartenbindungen unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages44-45-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 46–47 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 46–47 enthalten elf klar erkennbare Küchen-/Haushaltskarten und 0 Foodkarten. Das Artefakt liefert 0 Karten. Diese Seiten werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt wegen anderer offener Foodseiten, unbekannter Layouts und Kartenbindungen unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages46-47-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 48–49 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 48–49 enthalten elf klar erkennbare Kochgeschirr-/Haushaltskarten und 0 Foodkarten. Das Artefakt liefert 0 Karten. Diese Seiten werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt wegen anderer offener Foodseiten, unbekannter Layouts und Kartenbindungen unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages48-49-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 50–51 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 50–51 enthalten zehn klar erkennbare Haushalts-/Elektrokarten und 0 Foodkarten. Das Artefakt liefert 0 Karten. Auch die Kaffeevollautomaten sind Geräte und keine Lebensmittelangebote. Diese Seiten werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt wegen anderer offener Foodseiten, unbekannter Layouts und Kartenbindungen unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages50-51-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 52–53 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 52–53 enthalten neun klar erkennbare Beleuchtungs-/Elektrokarten und 0 Foodkarten. Das Artefakt liefert 0 Karten. Diese Seiten werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt wegen anderer offener Foodseiten, unbekannter Layouts und Kartenbindungen unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages52-53-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 54–55 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 54–55 enthalten elf klar erkennbare Kinderbekleidungs-/Schuhkarten und 0 Foodkarten. Das Artefakt liefert 0 Karten. Diese Seiten werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt wegen anderer offener Foodseiten, unbekannter Layouts und Kartenbindungen unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages54-55-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 56–57 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 56–57 enthalten elf klar erkennbare Dekorations-/Bekleidungskarten und 0 Foodkarten. Seite 57 ist zudem erst ab 03.12. gültig. Das Artefakt liefert 0 Karten. Diese Seiten werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt wegen anderer offener Foodseiten, unbekannter Layouts und Kartenbindungen unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages56-57-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 58–59 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 58–59 enthalten 14 klar erkennbare Bekleidungs-/Schuhkarten und 0 Foodkarten. Beide Seiten gelten erst ab 03.12. Das Artefakt liefert 0 Karten. Diese Seiten werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt wegen anderer offener Foodseiten, unbekannter Layouts und Kartenbindungen unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages58-59-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 60–61 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 60–61 enthalten sieben klar erkennbare Sport-/Bekleidungs-/Elektronikkarten und 0 Foodkarten. Beide Seiten gelten erst ab 03.12. Das Artefakt liefert eine Seite-61-Zeile für CRIVIT Ski-Handschuhe; sie bleibt needs-review und darf wegen des sichtbaren Nonfood-Produkts nicht ready werden. Diese Seiten werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages60-61-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 62–63 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49-PDF, Zielausgabe ab 30.11.2026 ([Prospekt](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ)). Seiten 62–63 enthalten 14 klar erkennbare Gesundheits-/Sport-/Bekleidungskarten und 0 Foodkarten. Beide Seiten gelten erst ab 03.12. Das Artefakt liefert 0 Karten. Diese Seiten werden nicht in den Food-Kartendenominator aufgenommen; Lidl bleibt unvollständig.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht.
- Kompakter Detailbeleg: `/tmp/lidl-pages62-63-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 64–65 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Seite 64 enthält vier klar erkennbare SENSIPLAST-Gesundheits-/Haushaltskarten (Blutdruckmessgerät 12,99 €, Shiatsu-Massagekissen 34,99 €, Wärmflasche ca. 2 l für 2,99 €, Infrarot-Thermometer 8,99 €); alle gelten erst ab 03.12.2026 und sind Nonfood. Seite 65 enthält ausschließlich eine Apple-Geschenkkarten-Cashback-Aktion sowie ein Vodafone/Lidl-Connect-Starterpaket; beides ist Nonfood/Service und keine Lebensmittelkarte. Das Artefakt liefert auf Seite 65 keine Zeile. Auf Seite 64 erscheint eine Parserzeile zur Wärmflasche (2,99 €, 2 l), deren food-Klassifikation nur auf dem falschen Wortmatch 'reis' beruht; sie bleibt needs-review und darf nicht ready werden.

- Eindeutige Nonfood-/Servicekarten wurden nicht in den Food-Kartendenominator aufgenommen; es gibt in diesem Paket 0 Foodkarten und 0 Food-Lücken.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen offener Foodseiten und Kartenbindungen unvollständig.
- Kompakter Detailbeleg: `/tmp/lidl-pages64-65-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 66–67 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Seite 66 enthält vier Online-/Schlafzimmerkarten (zwei Matratzen, Spannbettlaken und Bettwäsche), Seite 67 fünf Haushalts-/Möbelkarten (Rollos, Plissee, Drehtürenschrank und Funktionsbett). Alle neun Karten sind eindeutig Nonfood. Das Parserartefakt liefert auf beiden Seiten 0 Zeilen; es gibt in diesem Paket keine Foodkarten und keine Food-Lücke.

- Eindeutige Nonfoodkarten werden nicht in den Food-Kartendenominator aufgenommen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen offener Foodseiten und Kartenbindungen unvollständig.
- Kompakter Detailbeleg: `/tmp/lidl-pages66-67-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 68–69 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Seite 68 enthält fünf PARKSIDE-Werkzeug-/Akkukarten, Seite 69 sechs BAUFIX-Farbkarten. Alle elf Karten sind eindeutig Nonfood. Das Parserartefakt liefert auf beiden Seiten 0 Zeilen; es gibt in diesem Paket keine Foodkarten und keine Food-Lücke.

- Eindeutige Werkzeug-/Farbkarten werden nicht in den Food-Kartendenominator aufgenommen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen offener Foodseiten und Kartenbindungen unvollständig.
- Kompakter Detailbeleg: `/tmp/lidl-pages68-69-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 70–71 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Seite 70 enthält sieben Reiseangebote, Seite 71 vier weitere Reisen sowie eine Tropical-Islands-Tageskarte und eine Lidl-Fotos-Gutscheinaktion. Insgesamt sind 13 Karten eindeutig Reise-/Freizeit-/Fotodienstleistungen und damit Nonfood/Service. Das Parserartefakt liefert auf beiden Seiten 0 Zeilen; es gibt in diesem Paket keine Foodkarten und keine Food-Lücke.

- Reise-, Freizeit- und Fotokarten werden nicht in den Food-Kartendenominator aufgenommen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen offener Foodseiten und Kartenbindungen unvollständig.
- Kompakter Detailbeleg: `/tmp/lidl-pages70-71-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 72–73 (unabhängiger Food-Abgleich)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Seite 72 enthält vier Lebensmittelkarten (Mandarinen/Clementinen, Speisekartoffeln, Cherrystrauchtomaten und Himbeeren); Seite 73 sieben Fleisch-/Fischkarten. Alle elf Karten gelten erst ab 03.12.2026. Das Artefakt liefert auf beiden Seiten 0 Zeilen, damit fehlen im Paket 11 Foodkarten. Die Tomatenkarte hat neben 2,99 € einen bedingten Lidl-Plus-Preis von 2,79 €; beide Werte gehören zur selben Karte und dürfen nicht als zwei Produkte zusammengeführt werden.

- Die Datumsgrenze verhindert eine planungsbereite Übernahme am target_date 30.11.2026; die Karten bleiben als unabhängige Sollwerte dokumentiert.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen fehlender Kartenabdeckung unvollständig.
- Kompakter Detailbeleg: `/tmp/lidl-pages72-73-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 74–75 (unabhängiger Food-/Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Seite 74 enthält eine Foodkarte (FROSTA Fertiggericht XXL) und drei Nonfoodkarten (VARTA-Batterien, WC FRISCH, JAWHARA-Parfum). Seite 75 enthält neun Foodkarten (Häagen-Dazs, Actimel, Mr. Tom, Funny-Frisch, Jacobs, Maille, Rauch, Coca-Cola/Fanta/Sprite/Mezzo Mix und Three Sixty Vodka) sowie drei Nonfoodkarten (Bruno Banani, Dove/Axe, Finish). Alle Karten gelten erst ab 03.12.2026. Das Artefakt liefert fünf Zeilen: Häagen-Dazs und Actimel sind plausibel, die Funny-Frisch-Karte ist nur über Preis/Packung ohne Produktname gebunden, und zwei Nonfoodkarten (VARTA, JAWHARA) werden fälschlich als Food markiert. Damit fehlen sieben Foodkarten; die zwei Fehlklassifikationen bleiben needs-review.

- Bedingte oder mehrdeutige Zuordnungen werden nicht planungsbereit; die Datumsgrenze gilt zusätzlich.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen offener Foodseiten, falscher Zuordnungen und Layouts unvollständig.
- Kompakter Detailbeleg: `/tmp/lidl-pages74-75-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seiten 76–77 (unabhängiger Food-Abgleich)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Seite 76 enthält acht Foodkarten (Iglo Filegro, Patros Weißkäse XXL, Bresso, Wiesbauer Aufschnitt, Kinder Schoko-Bons XXL, Kinder Riegel, Mövenpick Kaffee und Gerolsteiner) sowie zwei Nonfoodkarten (Toppits und Fairy). Seite 77 enthält nur eine Spenden-/Servicefläche. Das Artefakt liefert 0 Zeilen; damit fehlen acht Foodkarten. Die Foodkarten auf Seite 76 gelten erst ab 03.12.2026.

- Eindeutige Nonfood-/Serviceflächen werden nicht in den Food-Kartendenominator aufgenommen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Lidl bleibt wegen offener Foodseiten und Kartenbindungen unvollständig.
- Kompakter Detailbeleg: `/tmp/lidl-pages76-77-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Lidl-Seite 78 (unabhängiger Food-/Nonfood-Abgleich)

Quelle: offizielles Lidl-KW49/2026-PDF, [Prospektseite](https://www.lidl.de/l/prospekte/aktionsprospekt-30-11-2026-05-12-2026-3bde78/ar/0?_ab=1&lf=HHZ). Seite 78 enthält drei Foodkarten (FOL EPI Käsescheiben, 3 GLOCKEN Genuss Pur und TUC Cracker) sowie vier Nonfoodkarten (W5 Bad-Reiniger, Weihnachtsbaumdecke, Weihnachtsbaumständer und Nordmanntanne). Das Artefakt liefert 0 Zeilen; damit fehlen drei Foodkarten. Die Foodkarten gelten erst ab 04.12.2026 und sind am target_date 30.11.2026 nicht planungsbereit.

- Eindeutige Nonfoodkarten werden ausgeschlossen; die Datumsgrenze wird getrennt ausgewiesen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht. Mit Seite 78 ist der offizielle Lidl-Prospekt seitenweise vollständig abgegrenzt; der Markt bleibt wegen fehlender bzw. falsch gebundener Foodkarten und unbekannter Layouts unvollständig.
- Kompakter Detailbeleg: `/tmp/lidl-page78-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Netto-Seiten 60–62 (unabhängiger Food-/Nonfood-Abgleich)

Quelle: offizielles Netto-HZ49/2026-PDF für storeid=4371, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371), Gültigkeit der Karten 03.–05.12.2026. Seite 60 enthält acht Foodkarten (Protein-Pudding, Milch, Lätta, Lava Cake, Petrella, Milram, President und Dovgan). Seite 61 enthält drei Foodkarten (Funny-Frisch, Doritos, Chio) und vier Feuerwerkskarten; Seite 62 enthält ausschließlich vier Feuerwerkskarten. Damit sind 11 Food- und 8 eindeutige Nonfoodkarten unabhängig sichtbar. Im Parserartefakt sind 108 Angebote vorhanden, aber `sourcePageNumber` ist für alle `null`; keine Zeile kann sicher Seite 60–62 zugeordnet werden. Alle Foodkarten sind am target_date 30.11.2026 noch nicht gültig.

- Die fehlende Seitenbindung ist ein eigener Prüfblocker; Produktähnlichkeit ersetzt keine PDF-Kartenbindung.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Netto bleibt unvollständig.
- Kompakter Detailbeleg: `/tmp/netto-pages60-62-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Netto-Seiten 63–65 (unabhängiger Food-/Nonfood-Abgleich)

Quelle: offizielles Netto-HZ49/2026-PDF für storeid=4371, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371), Gültigkeit 03.–05.12.2026. Seite 63 enthält sieben Feuerwerks-/Wachsgießenkarten und keine Lebensmittel. Seite 64 enthält sechs Kaffee-/Teekarten, Seite 65 neun Keks-/Kuchen-/Backmischungskarten. Damit sind 15 Food- und 7 eindeutige Nonfoodkarten unabhängig sichtbar. Der Parserartefakt enthält 108 Angebote, aber `sourcePageNumber` ist für alle `null`; keine Karte kann sicher Seite 63–65 zugeordnet werden. Mehrere App-Preisfelder und Varianten bleiben an ihre jeweilige Karte gebunden. Alle Foodkarten sind am target_date 30.11.2026 noch nicht gültig.

- Fehlende physische Seitenbindung bleibt ein eigener Prüfblocker; Produktähnlichkeit ersetzt keinen PDF-Beleg.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Netto bleibt unvollständig.
- Kompakter Detailbeleg: `/tmp/netto-pages63-65-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Netto-Seiten 66–68 (unabhängiger Food-/Payback-Abgleich)

Quelle: offizielles Netto-HZ49/2026-PDF für storeid=4371, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Seite 66 enthält sechs Foodkarten mit produktspezifischen PAYBACK-Extra-Punkten (Zucchini, Entenbrustfilet, Dovgan Taschki, Nescafé Classic, Maggi Ravioli und MM Extra Sekt). Seite 67 enthält eine Coca-Cola/Fanta-Foodkarte, eine Pokemon-Box als Nonfood und eine separate bedingte 6-/5-/4fach-Punkte-Korbaktion ab 50/40/30 € Einkaufswert. Seite 68 enthält sieben Food-/Getränkekarten. Damit sind 14 Foodkarten, 1 Nonfoodkarte und 2 separate Punkte-/Korbaktionen unabhängig sichtbar. Der Parserartefakt enthält 108 Angebote, aber `sourcePageNumber` ist für alle `null`; keine Zuordnung ist belastbar. Die Karten gelten erst am 04./05.12.2026 und sind am target_date 30.11.2026 nicht planungsbereit.

- PAYBACK-Punkte und Multiplikatoren werden getrennt vom Produktpreis erfasst; sie werden nicht stillschweigend als Rabatt abgezogen.
- Fehlende physische Seitenbindung bleibt ein eigener Prüfblocker. Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Netto bleibt unvollständig.
- Kompakter Detailbeleg: `/tmp/netto-pages66-68-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Netto-Seiten 69–71 (unabhängiger Service-/PAYBACK-Abgleich)

Quelle: offizielles Netto-HZ49/2026-PDF für storeid=4371, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Seite 69 enthält nur Newsletter-/Shop-Gutschein- und Angebotsübersichtshinweise, Seite 70 ausschließlich Netto-plus-App-/RTL+-Vorteile, Seite 71 allgemeine PAYBACK-Programminformationen ohne konkrete Produktkarten. Damit sind in diesem Paket 0 Food- und 0 Nonfoodkarten sichtbar. Der Parserartefakt enthält weiterhin 108 Angebote ohne physische Seitenbindung; daraus wird keine Karte diesen Seiten zugeordnet.

- Programm- und Servicehinweise werden nicht als Produktangebote oder Preisnachlässe veröffentlicht.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Netto bleibt wegen fehlender Seitenbindung unvollständig.
- Kompakter Detailbeleg: `/tmp/netto-pages69-71-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Netto-Seiten 72–74 (unabhängiger PAYBACK-/Online-Abgleich)

Quelle: offizielles Netto-HZ49/2026-PDF für storeid=4371, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Seiten 72–73 enthalten keine eigenständigen Preis-/Packungskarten, sondern zehn bedingte PAYBACK-Kategoriecoupons (u. a. BioBio Kefir, Pringles, yFood, Bio-Saucen/Pestos und Mondo Italiano Pizzen), jeweils gültig 30.11.–05.12.2026 mit mindestens 2 € Warengruppenumsatz. Seite 74 enthält eine Online-Digitalkamera als Nonfoodkarte und einen separaten 10-%-Onlinecode. Der Parserartefakt enthält 108 Angebote ohne Seitenbindung; keine Zuordnung wird vorgenommen.

- PAYBACK-Coupons werden als bedingte Kategorie-/Korbaktionen getrennt von Produktpreisen erfasst; ein Euro-Gegenwert wird nicht stillschweigend abgezogen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Netto bleibt unvollständig.
- Kompakter Detailbeleg: `/tmp/netto-pages72-74-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Netto-Seiten 75–77 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Netto-HZ49/2026-PDF für storeid=4371, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Seite 75 enthält zwei Online-Elektronikkarten (Kopfhörer, Notebook), Seite 76 drei Online-Möbelkarten (Küche, Buffetschrank, Kücheninsel), Seite 77 drei Bettkarten sowie eine separate Probierbox-Rabattaktion. Es gibt in diesem Paket 0 Foodkarten, acht Nonfoodkarten und eine Serviceaktion. Der Parserartefakt enthält 108 Angebote ohne physische Seitenbindung; keine Zuordnung wird vorgenommen.

- Online-/Möbel-/Servicekarten werden nicht in den Food-Kartendenominator aufgenommen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Netto bleibt wegen fehlender Seitenbindung unvollständig.
- Kompakter Detailbeleg: `/tmp/netto-pages75-77-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Netto-Seite 78 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles Netto-HZ49/2026-PDF für storeid=4371, [Viewer](https://wochenprospekt.netto-online.de/hz49_kisa/page/3?storeid=4371). Seite 78 enthält zwei eindeutige Nonfoodkarten: weihnachtliches Verpacken/Geschenkband (0,99 € je) sowie Wärmesohlen oder Handwärmer (1,49 € je). Foodkarten sind nicht sichtbar. Das Parserartefakt enthält 108 Angebote ohne physische Seitenbindung; keine Karte wird Seite 78 zugeordnet. Die bereits dokumentierten Seiten 79–83 bleiben unverändert.

- Kein Food-Fehltreffer in diesem Paket; Nonfood wird ausgeschlossen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; Netto bleibt wegen fehlender Seitenbindung unvollständig.
- Kompakter Detailbeleg: `/tmp/netto-page78-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 25–29 (unabhängiger Food-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen, Prospektumfang 34 Seiten. Seite 25 enthält sieben Foodkarten; der Parser bindet vier und übersieht Milka Pralinen, Manner Winterglück und Maretti Bruschette. Seite 26 enthält sechs Foodkarten, die alle gebunden werden; benachbarte Haushalts-/Beauty-Karten bleiben außerhalb des Fooddenominators. Seite 27 enthält acht Foodkarten, alle acht sind gebunden. Seite 28 enthält sieben Foodkarten; sechs sind gebunden, Golden Seafood Riesengarnelen fehlen. Seite 29 enthält keine Foodkarten und nur zukünftige Haushalts-/Tischwaren. Damit sind 28 Foodkarten sichtbar, 24 Parserzeilen plausibel gebunden und vier Foodkarten offen. Alle Zeilen bleiben needs-review; auf Seiten 25–26 beginnt die Ausgabe erst am 04.12., Seite 29 ist Zukunftswerbung.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt wegen weiterer ungeprüfter Seiten und vier offenen Karten unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages25-29-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 6–7 (unabhängiger Food-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 6 enthält acht Foodkarten; der Parser bindet sechs und übersieht Trolli Fruchtgummi sowie Biscotto Spritzgebäck. Seite 7 enthält acht Foodkarten; der Parser bindet fünf und übersieht Pesto, Pfirsiche/Birnen und Fruchtaufstrich. Damit sind 16 Foodkarten sichtbar, 11 Parserzeilen plausibel gebunden und fünf offen. Variable Varianten (Riesen/Werther’s sowie Fleisch-/Rehvarianten) bleiben needs-review; gültig ist die Ausgabe 30.11.–05.12.2026.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt wegen weiterer ungeprüfter Seiten und fünf offenen Karten unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages6-7-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 8–10 (unabhängiger Food-/Getränke-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 8 enthält acht Food-/Getränkekarten; der Parser bindet fünf und übersieht drei Weinkarten (Grauburgunder, Vino Nobile, Foglia Primitivo). Seite 9 enthält sieben Foodkarten; sechs sind gebunden, die Vanillestange fehlt. Seite 10 enthält neun Food-/Getränkekarten; fünf sind gebunden, H-Milch, Jaffa Cake, Winterpunsch und Glühwein fehlen. Damit sind 24 Karten sichtbar, 16 Parserzeilen plausibel gebunden und acht offen. Kornschatz bleibt wegen fehlender Packungsangabe needs-review; Zeitraum 30.11.–05.12.2026 ist sichtbar.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt wegen weiterer ungeprüfter Seiten und acht offenen Karten unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages8-10-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 11–13 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 11 enthält acht klare Spielzeug-/Kinderkarten, Seite 12 acht Spielzeug-/Elektronik-Nonfoodkarten und Seite 13 vier Bekleidungs-/Schuhkarten. Insgesamt sind 20 Nonfoodkarten und 0 Foodkarten sichtbar; das Artefakt liefert 0 Parserzeilen. Diese Seiten werden nicht in den Foodkartendenominator aufgenommen.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt wegen anderer ungeprüfter Foodseiten unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages11-13-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 14–15 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 14 enthält fünf klare Nonfood-/Guthabenkarten, Seite 15 fünf Bekleidungs-/Schuhkarten. Insgesamt sind 10 Nonfoodkarten und 0 Foodkarten sichtbar; das Artefakt liefert auf den Seiten 14–15 0 Parserzeilen. Diese Seiten werden nicht in den Foodkartendenominator aufgenommen.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt wegen anderer ungeprüfter Foodseiten unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages14-15-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 16–17 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 16 enthält sechs Haushalts-/Küchenkarten, Seite 17 sieben weitere Küchen-/Haushaltskarten. Insgesamt sind 13 Nonfoodkarten und 0 Foodkarten sichtbar. Das Artefakt liefert keine Seite-17-Zeile, aber eine falsche Food-Match-Zeile auf Seite 16 (unbenannt, 4,99 €, Klassifikation food wegen „butter“); sie bleibt needs-review und wird nicht als Foodkarte gezählt.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt wegen anderer ungeprüfter Foodseiten unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages16-17-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 18–19 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 18 enthält fünf Haushalts-/Pflanzenkarten, Seite 19 sieben Weihnachts-/Haushaltskarten. Insgesamt sind 12 Nonfoodkarten und 0 Foodkarten sichtbar; das Artefakt liefert auf den Seiten 18–19 0 Parserzeilen.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt wegen anderer ungeprüfter Foodseiten unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages18-19-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 20–21 (unabhängiger Nonfood-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 20 enthält acht Weihnachts-/Haushaltskarten, Seite 21 sechzehn Feuerwerks-, Pflanzen- und Haushaltskarten. Insgesamt sind 24 Nonfoodkarten und 0 Foodkarten sichtbar; das Artefakt liefert auf den Seiten 20–21 0 Parserzeilen.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt wegen anderer ungeprüfter Foodseiten unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages20-21-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 22–23 (unabhängiger Food-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 22 enthält zehn Foodkarten, Seite 23 acht Foodkarten; die Ausgabe gilt erst ab 2026-12-04. Das Artefakt bindet Seite 22 mit neun und Seite 23 mit sechs Foodzeilen. Fehlend sind Ehrmann Grand Dessert 0,44 € (S.22) sowie Gourmet Pflaumen 2,29 € und Panettone 5,99 € (S.23). Alle vorhandenen Zeilen bleiben needs-review; keine wird für den 2026-11-30-Feed ready.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages22-23-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 2–3 (unabhängiger Frühseiten-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 2 ist eine reine Image-/Markenseite ohne Angebotskarte. Seite 3 enthält sieben Foodkarten (Äpfel, Clementinen, Spitzpaprika, Granatapfel, Salatherzen, Kiwi und Bio-Karotten), gültig 30.11.–05.12.2026. Die Originalseite druckt bei allen Karten nur „TAGES-FRISCHER PREIS“, keinen numerischen Preis. Das Artefakt liefert sieben unbenannte numerische Zeilen, alle needs-review; ihre Preise und Kartenzuordnung sind aus dem Original nicht belegbar.

- Keine Karte wird ready; Preisbelege bleiben offen.
- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages2-3-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## ALDI-Seiten 4–5 (unabhängiger Food-Abgleich)

Quelle: offizielles ALDI-SÜD-KW49/2026-PDF für Zellingen. Seite 4 enthält acht Foodkarten, Seite 5 sechs Foodkarten und zwei klar abgegrenzte Nonfood-/Tierbedarfskarten. Der Parser bindet auf Seite 4 acht Preiszeilen und auf Seite 5 vier Foodzeilen. Fehlend sind Heinz Tomato Ketchup 1,49 € und Dr. Oetker Backmischung 2,00 € (beide Seite 5). Alle Artefaktzeilen haben keinen belastbaren Produktnamen und bleiben needs-review.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; ALDI bleibt unvollständig.
- Kompakter Detailbeleg: `/tmp/aldi-pages4-5-audit.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Korrektur der ALDI-Abdeckungszusammenfassung

Die frühere Kurzzeile, nach der nur Seite 4 manuell vollständig abgeglichen sei, ist veraltet. Die Abnahmepakete dokumentieren inzwischen die offiziellen ALDI-Seiten 1–34 seitenweise. Das ist ein Seitenabgleich, keine vollständige Kartenfreigabe: offene bzw. nicht preis-/produktbelegbare Karten bleiben needs-review, insbesondere Seite 3 („TAGES-FRISCHER PREIS“ ohne Zahl), Seite 5 (zwei fehlende Karten), Seiten 6–10 und 22–23.


## ALDI-Klassifikationsursache, Codeprüfung

Im aktuellen Code-Blob `592905e95835cd11605e30dfa50da54fe6748d71` akzeptiert `termsFound` bei Food-Terms auch Präfixe. Dadurch kann das Token „butterdose“ den Food-Term „butter“ auslösen. Der unabhängige Seitenabgleich bestätigt genau diesen Fehltyp auf ALDI-Seite 16: Haushaltskarte, unbenannte 4,99-€-Zeile, food/needs-review. Es wurde noch kein Parserfix übernommen; ein sicherer Fix braucht eine Regression für Lebensmittelkomposita versus Haushaltskomposita und einen Testlauf.


## Parserfix: Butterdose-Kompositum (technischer Nachweis)

Auf Code-Head `f70f542a1d4010de61a1cbcea42001e8ef8bfa4e` wurde die belegte Fehlklassifikation aus ALDI Seite 16 gezielt abgesichert: `butter` darf in Haushaltskomposita wie `Butterdose` nicht als Food-Präfix matchen. Dazu wurden `src/index.mjs` und eine Regression in `tests/parser.test.mjs` ergänzt. Der Fix ist bewusst eng begrenzt; weitere Komposita bleiben unverändert.

- CI/Tests für den neuen Commit stehen noch aus; kein all-check, kein Feed, kein Merge und kein Publish.


## CI-Nachweis für Butterdose-Fix

GitHub-Tests [Run #46455474178](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46455474178) lief auf dem exakten Code-Head `a8b5a52e14d30b381c450f77d5c0f677beea6a64` erfolgreich. Damit ist die Regression technisch geprüft. Der fachliche Fünf-Markt-Abgleich bleibt unabhängig offen; kein all-check, kein Feed, kein Merge und kein Publish.


## EDEKA unabhängige HTML-Kartenextraktion

Die gesicherte offizielle HTML-Quelle `/tmp/edeka-official.html` (2.058.438 Bytes) enthält 248 eindeutige `show_promotion`-Datensätze nach `promotion_id`. Jeder Datensatz liefert mindestens Produktname, numerischen Aktionspreis und Gültigkeitsende; Beispiele sind Salatgurke 0,69 €, Müllermilch 0,59 € und Storck Toffifee 0,99 €, jeweils gültig bis 05.12.2026. Die Quelle enthält weiterhin keinen physischen Prospektseiten-Denominator. Daher ist dies ein unabhängiger Karten-/Preisquellennachweis, aber noch keine vollständige Lebensmittel-Soll-Liste oder Seitenabnahme.

- Kein Parser geändert, kein all-check gestartet, kein Feed erzeugt oder veröffentlicht; EDEKA bleibt unvollständig.
- Kompakter Detailbeleg: `/tmp/edeka-independent-summary.json` (lokaler Prüfpfad; nicht im öffentlichen Repository).


## Netto-Seitenbindung aus KaufDA-Detail-URLs

Im Netto-Artefakt sind 108 Angebote vorhanden; `sourcePageNumber` war bisher überall null, obwohl die detailbezogenen `sourceUrl`-Werte ein `productId`- und `page`-Query enthalten (z. B. Seiten 1, 8, 56, 80). Der Parser leitet diese physische KaufDA-Prospektseite nun nur für solche eindeutig produktbezogenen KaufDA-Detail-URLs ab; generische Such-/Quellseiten bleiben unverändert. Eine Regression deckt Seite 56 ab.

- CI/Tests für den neuen Commit stehen noch aus; kein all-check, kein Feed, kein Merge und kein Publish.


## CI-Nachweis: Netto-Seitenbindungsfix

GitHub-Tests [Run #46456471684](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46456471684) lief auf dem exakten Code-Head `3564f0289282c227d614e29807c907048e1d25a4` erfolgreich. Die Regression für KaufDA-Detailseiten ist damit technisch geprüft. Die 83-seitige Original-PDF-Abnahme und vollständige Netto-Kartenabdeckung bleiben offen; kein all-check, kein Feed, kein Merge und kein Publish.


## Kaufland-Artefaktblocker: alte Quelle nicht abnahmefähig

Das lokale Artefakt `/tmp/acceptance-kaufland.json` stammt vom 2026-11-29 und ist kein Nachweis für den aktuellen PR-Head. Es bestätigt zwar Kaufland DE5103/Nürnberger Straße 12 (visible address matched, offizieller Index 5103), enthält aber 59 geladene Seiten, 447 Index-Karten, 0 erkannte Offers, `targetPageCount=0`, `imageOcrAttempted=0`, keine belastbaren Preisbelege und eine gekürzte Reviewliste (396 von 447). Die Aggregatzahlen belegen daher keine Angebotslosigkeit und keine vollständige Abdeckung.

- Nächster Prüfschritt: frisches DE5103-Artefakt auf aktuellem PR-Head mit vollständigem Seitenbestand, sichtbaren Kartenbildern/Koordinaten, OCR-Rohzeilen und ungekürzter Reviewdiagnose.
- Keine Kaufland-Karte wird übernommen; DE4873 bleibt ohne DE5103-Kontext ungeeignet. Kein all-check, kein Feed, kein Merge und kein Publish.


## Korrektur Netto-CI-Zuordnung (2026-11-30)

Die frühere Zeile zur Netto-Regression nannte die falsche Actions-Run-ID. Der exakte erfolgreiche Testlauf für Code-Head `3564f0289282c227d614e29807c907048e1d25a4` ist [Run #46457220030](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46457220030). [Run #46456471684](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46456471684) gehört zum vorherigen EDEKA-Dokumentations-Head `cc0a79fa4e5774bc297933a2814cf05c85b340bd`. Die Netto-Regression ist damit technisch auf dem exakten Code-Head geprüft; die unabhängige 83-Seiten-Kartenabnahme bleibt offen. Historische Feeds, Parserregeln und Veröffentlichungsstatus bleiben unverändert.


## Kaufland-Seitenbindung korrigiert (2026-11-30)

Für den offiziellen DE5103-Prospekt mit 57 PDF-Seiten wurden die vorhandenen
Sollbelege der PDF-Seiten 14–17 und das Kaufland-Artefakt
[15331886132 aus Run #46314838616](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46314838616/artifacts/15331886132)
als Referenz verwendet. Die API-Seitennummer wird bei eingefügten
`PROMOTION`-Seiten nicht mehr als physische PDF-Seite ausgegeben:

- `viewerPageNumber`: Seitennummer im Viewerindex
- `viewerPageUrl`/`sourcePage`: navigierbare Viewer-Seite
- `pdfPageNumber`/`sourcePageNumber`: physische PDF-Seite ohne PROMOTION-Seiten

Die Weitergabe in `src/index.mjs` übernimmt diese Trennung auch in
`evidence.source`. Ein Regressionstest mit eingefügten PROMOTION-Seiten deckt
die Bindung bis zur physischen PDF-Seite 14 ab; die DE4873-Produktlinks bleiben
weiterhin review-only und werden nicht als Standortbeleg für DE5103 verwendet.
Gezielte Kaufland- und Parser-Tests, Konfigurationsprüfung und `git diff --check`
sind erfolgreich. Kein all-check, kein Merge und kein Publish.


## Kaufland-Abnahme: unabhängige Sollkarten Seiten 2–3 (2026-11-30)

Aus dem offiziellen DE5103-PDF (57 Seiten) wurden physische PDF-Seiten 2 und 3 unabhängig abgegrenzt: 9 Karten auf Seite 2 und 8 Karten auf Seite 3, insgesamt 17 Lebensmittelkarten. Die vollständige Produkt-/Packungs-/Preis-Soll-Liste steht in `manual-audit/acceptance-2026-11-30.md`. Ein aktueller öffentlicher Marktartefakt-Auszug mit `pdfPageNumber=2,3` liegt noch nicht vor; daher wurden keine Parserkarten als bestätigt oder fehlend gezählt. Nächster begrenzter Schritt ist der gezielte Artefaktfilter und Kartenabgleich für diese 17 Karten. DE4873 bleibt ohne Standortbeleg review-only; kein All-check, Merge oder Publish.


## Kaufland Seiten 2–3: belegte Differenz und Sicherheitskorrektur (2026-11-30)

Artefakt [15327630847](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15327630847) aus Lauf [#46304199701](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701) wurde gegen die unabhängige Soll-Liste gefiltert: physische PDF-Seite 2 = 9 Sollkarten, 0 Artefaktkarten; Seite 3 = 8 Sollkarten, 1 Artefaktkarte (OATLY), deren 1,66-€/1,79-€-Zuordnung die sichtbare Mehrfachrabattkarte nicht eindeutig abbildet. Ergebnis: 16 fehlende Karten, 1 bestätigter Preis-/Bedingungsfehler, 0 korrekt planungsbereite Karten in diesem Paket.

Der Parser behandelt seit den Remote-Commits `3359a22`, `d557a2b` und `97eb94a` mehrere Rabattpreise ohne eindeutige XTRA-/Bedingungszuordnung fail-closed als `needs-review`; Testlauf [#46473473053](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46473473053) auf dem aktuellen Head war erfolgreich. PR #23 bleibt Draft; kein All-check, Merge oder Publish.


## Lidl-Seiten 72–73: unabhängiger Food-Abgleich (2026-11-30)

Der offizielle Lidl-KW49/2026-Prospekt weist auf PDF-Seiten 72–73 elf Lebensmittelkarten aus, gültig ab 03.12.2026. Im Lidl-Marktartefakt [15326538618](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701/artifacts/15326538618) aus Lauf [#46304199701](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46304199701) wurden für `sourcePageNumber=72,73` 0 Parserzeilen gefunden. Ergebnis: 11 bestätigte fehlende Karten, keine zusätzliche/falsch zugeordnete Karte in diesem Block. Die Lidl-Plus-Tomatenpreise bleiben bedingt; Filialnachweis und 52 unbekannte Layoutseiten bleiben offen. Kein All-check, Merge oder Publish.
## 2026-11-30 ALDI PDF-Textfallback

- Remote implementation commits: `dc28f1f3251111deffd0a428e354cef36cfbb2c6` (ALDI PDF-Textkarten), `309ac780172a433e3e3518015be7acbcbfab264f` (review-only safety guard), `c381c72cd894fbb4e2dae9eb26f7e7cc39880229` and `8d663b01c1cd0c23d19a98b8eb2f9e51fe43dcdf` (regression tests). Beleg: [Event](manual-audit/events/2026-11-30-aldi-pdf-text-fallback.json).
- ALDI Süd Seite 5: die zuvor fehlenden Karten Heinz Tomato Ketchup (400 ml, 1,49 €) und Dr. Oetker Backmischung (380/430 g, 2,00 €) werden aus PDF-Textgeometrie als `needs-review`-Kandidaten gebunden; unklare/non-food Kandidaten werden nicht ready.
- Prüfung: `npm test` 9/9 Testdateien erfolgreich; `git diff --check` erfolgreich. Kein all-check, kein Merge, kein Feed-Publish.
- Die vollständige Fünf-Markt-Abnahme bleibt offen: ALDI-Seitenabgleich, Netto-Kartenbindung, Lidl-Layouts, EDEKA-Seitendenominator und Kaufland-DE5103-Kartenbelege.
## 2026-11-30 ALDI-Fallback-Scan

- Der diagnostische Scan des 34-seitigen offiziellen ALDI-PDFs fand 156 Preisregionen, 129 benannte Regionen und 74 benannte Regionen mit Packungsangabe. Seite 5 enthält die zwei zuvor fehlenden Food-Kandidaten; weitere Regionen enthalten erkennbare Nonfood-/Header-Rauschen (z. B. HOME CREATION, MULTINORM, KÜHLUNG). Diese Kandidaten bleiben prüfpflichtig; der Scan ist kein Vollständigkeitsnachweis. Beleg: [Event](manual-audit/events/2026-11-30-aldi-pdf-text-fallback-scan.json).
## 2026-11-30 Lidl-Seite-19-Nachprüfung

- Die unabhängige Soll-Liste weist 8 Lebensmittelkarten aus. Im Artefakt `manual-audit`/lokal `/tmp/lidl-page19-integration.json` sind alle 8 Produktnamen vorhanden, einschließlich BACARDI Rum; der frühere Befund „Bacardi fehlt“ war eine zu enge Auswertung der Top-Level-`offers`.
- 6 Karten bleiben prüfpflichtig, `planningReady=0`; Standortstatus bleibt `unknown`. Das ist kein Vollständigkeits- oder Standortnachweis. Beleg: [Event](manual-audit/events/2026-11-30-lidl-page19-recheck.json).
## 2026-11-30 Netto-PDF-Paketnachprüfung

- Das hashgeprüfte Netto-PDF (83 Seiten, storeid 4371) liefert für die Paketseiten 1–3 und 72–83 insgesamt 52 unabhängige Kandidatenbelege. Der aktuelle Marktartefaktbestand hat dagegen `targetCardCount=0`, `loadedCardCount=117` und nur KaufDA-Quellen ohne physische PDF-Kartenanker.
- Damit ist keine sichere Seite-/Karte-/Preiszuordnung zwischen Original-PDF und Parserartefakt möglich; keine zusätzliche Freigabe und keine Preisableitung. Beleg: [Event](manual-audit/events/2026-11-30-netto-pdf-packet-recheck.json).
## 2026-11-30 EDEKA-Seitenbindung-Nachprüfung

- Die offizielle strukturierte EDEKA-Quelle liefert 248 Anker (207 bepreist, 41 ohne Preis); das Artefakt enthält ebenfalls 248 erkannte Karten.
- Beide Bestände haben jedoch `targetPageCount=0` und keinen physischen Prospektseiten-/Kartenanker. Die gleiche Anzahl ist daher kein unabhängiger vollständiger Seitenabgleich. Beleg: [Event](manual-audit/events/2026-11-30-edeka-page-binding-recheck.json).
## 2026-11-30 Kaufland-DE4873-Gleichbehandlung

- Der offizielle Flyer ist auf DE5103 gebunden und enthält sichtbare Hinweise auf Nürnberger Straße 12; die strukturierten Produktlinks tragen dennoch teilweise `DE4873`.
- Die Sperre wurde eng begrenzt aufgehoben: DE4873-Links werden nur bei bestätigtem Zielstandort `locationStatus=matched` als dieselbe offizielle Ausgabe behandelt. Ohne Standortmatch bleiben sie `needs-review`; DE4873 allein ist weiterhin kein Standortbeleg.
- Regression und Prüfung: `npm test` 9/9, Konfiguration gültig, `git diff --check` erfolgreich. Vollständige DE5103-Kartenabnahme bleibt offen. Beleg: [Event](manual-audit/events/2026-11-30-kaufland-de4873-same-issue-validation.json).
## 2026-11-30 ALDI-Seite-24-Kombipreise

- Der PDF-Fallback erkennt jetzt auch Preise als einzelnes Texttoken (z. B. `6.99*`). Regression ergänzt; lokale Tests 9/9, Konfiguration und Diff-Prüfung erfolgreich.
- Auf ALDI-Seite 24 (Gültigkeit erst ab 04.12.) entstehen dennoch räumlich mehrdeutige Kandidaten. Sie bleiben `needs-review`; es erfolgt keine planungsbereite Freigabe und kein Vollständigkeitsnachweis. Beleg: [Event](manual-audit/events/2026-11-30-aldi-page24-combined-price-layout.json).

## 2026-12-02 Netto-sourceMode-Schemafix

- Run [#46845054008](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46845054008) lief auf dem damaligen Code-Head `1a81d1b1dbfc6a02175a21caf1121e595808bbe9` mit `scope=netto` und `target_date=2026-11-30`; der Netto-Markt wurde erzeugt, die Prüfung scheiterte am Schema-Enum für `/markets/0/sourceMode`.
- Der Parserwert `netto-official-prospect` ist jetzt im Schema zugelassen. Unbekannte Werte bleiben abgewiesen; die Parserausgabe wurde nicht geändert. Regression prüft den gültigen Wert und weist `netto-official-pdf` zurück.
- Frischer Checkout auf PR-Head `941664348717efeb9778cac7b57419cc9ce2a577`: `npm ci` (task-lokaler Cache), `npm test` 166/166, Konfigurationsprüfung und `git diff --check` erfolgreich.
- Kein neuer Workflow-Dispatch, kein all-check, kein Merge und kein Publish. Die vollständige Fünf-Markt-Abnahme bleibt offen. Beleg: [Event](manual-audit/events/2026-12-02-netto-source-mode-schema-validation.json).

## 2026-12-02 EDEKA-Denominator-Korrektur

- Der unveränderte offizielle HTML-Snapshot für Markt 023738 (SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`) enthält unabhängig nachgezählt 248 eindeutige Angebotskarten: 244 kategorisierte Karten plus 4 NATIONAL-Highlights; 744 Tracking-Vorkommen entsprechen je drei Vorkommen pro Karte. 11 `load-more`-Container verbergen nur bereits eingebettete DOM-Karten; kein weiterer Pagination-/Netzwerkbestand wurde gefunden.
- Damit ist der Gesamtkartendenominator der offiziellen HTML-Ausgabe belegt, nicht jedoch ein physischer Prospektseiten-Denominator. Parser 248/248 bestätigt nur die technische Spiegelung. Nur 5 Karten sind vollständig mit Produkt, Packung, Preis und Bedingungen unabhängig belegt; 41 Karten sind ohne direkten Zahlenpreis bzw. bedingt.
- EDEKA bleibt deshalb für die Fünf-Markt-Abnahme `incomplete`; die kartenweise Feld-, Food- und Bedingungsprüfung ist offen. Beleg: [Denominator-Verifikation](manual-audit/events/2026-12-01-edeka-denominator-verification.json).

## 2026-12-02 EDEKA-Begriffsabgleich

- Die Abnahmedatei verwendet „248/248 unabhängig geprüft“ für Anchor-/Kategorieabdeckung. Das darf nicht als vollständige Feldprüfung gelesen werden: Das maßgebliche Verifikationsereignis bestätigt nur 5 vollständig belegte Karten; 41 Karten sind ohne direkten Zahlenpreis bzw. bedingt, weitere Karten sind nicht vollständig feldbelegt.
- Der offizielle HTML-Gesamtkartendenominator 248 ist belegt, ein physischer Seiten-Denominator und der vollständige Produkt-/Packungs-/Preis-/Bedingungs-/Food-Abgleich jedoch nicht. EDEKA bleibt `incomplete`. Beleg: [Event](manual-audit/events/2026-12-02-edeka-anchor-field-wording.json).

## 2026-12-02 Netto-Einzellauf: externer Dispatch-Blocker

- Der aktuelle PR-Head ist `a2dcca632f08419344e29a8906f229f0e5b54f80`. Der vorgesehene Netto-Dispatch (`scope=netto`, `target_date=2026-11-30`, Ref `codex/offer-feed-unified`) wurde nicht gestartet, weil die erreichbare Actions-Oberfläche eine GitHub-Anmeldung verlangt und keine authentifizierte CLI/Dispatcher-Sitzung verfügbar war.
- Kein Token oder Secret wurde erzeugt oder ausgegeben. Kein All-check, Merge oder Publish. Beleg: [Event](manual-audit/events/2026-12-02-netto-dispatch-auth-block.json).
- Der bestehende Netto-Nachweis bleibt unverändert; für die Schema-Korrektur fehlt ein aktuelles Marktartefakt auf dem aktuellen Head.

## 2026-12-02 Netto-Run 133

- Der aktuelle Netto-Einzellauf [#133](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46853558314) lief erfolgreich auf Head `d3d094c59dbea2bc69962cf4fc66d15210e7a757`, Ref `codex/offer-feed-unified`, `scope=netto`, Zieltag `2026-11-30`. Artefakt: `market-Netto-Thuengersheim`, ID `15588819149`, Digest `sha256:534dee12a2ae6740c7d990fa90472f14361fcdcea112e7dfddef8f73408e7e98`.
- Der gültige `sourceMode=netto-official-prospect` wird akzeptiert; Standort `storeid=4371` ist matched. 83/83 PDF-Seiten wurden gelesen, aber `targetCardCount=0`, `loadedCardCount=534`, `recognizedOfferCount=0`, `reviewItemsTruncated=true`, `sourceCoverageStatus=pages-read-cards-not-verified` und `completenessStatus=incomplete`. Es gibt keine planungsbereiten Netto-Angebote.
- Der technische Schemafehler ist damit live behoben. Die fachliche Netto-Kartenabnahme bleibt wegen fehlender unabhängiger Kartenbindung und gekürzter Reviewliste gesperrt. Beleg: [Event](manual-audit/events/2026-12-02-netto-run133-validation.json).

## 2026-12-02 Manifest-Abgleich EDEKA

- Das historische Originalquellenmanifest bezeichnet EDEKA noch als `blocked`, weil es zum Erstellungszeitpunkt keinen Denominator belegte. Die spätere unveränderte HTML-Prüfung belegt inzwischen 248 eindeutige Kartenanker.
- Das Manifest wird nicht umgeschrieben. Maßgeblich ist die spätere Korrektur: HTML-Kartendenominator belegt, physischer Prospektseiten-Denominator und vollständiger Feldabgleich weiterhin offen. Beleg: [Event](manual-audit/events/2026-12-02-edeka-manifest-status-reconciliation.json).


### Aktuelle PR-/Abnahmeprüfung – 2026-12-02

- PR #23 bleibt Draft und nicht mergebar. Der aktuelle Dokumentations-Head ist 64d3511caa638c2895ca13ce39e1704f139c3890; für diesen Head ist kein eigener PR-Workflow-Lauf belegt.
- Der jüngste technische Netto-Nachweis ist Run #46853558314 (https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46853558314) auf Code-Head d3d094c59dbea2bc69962cf4fc66d15210e7a757, Artefakt 15588819149. Er bestätigt Quelle, Filiale und Schema (netto-official-prospect, 83/83 Seiten), aber nicht die Kartenabdeckung: targetCardCount=0, loadedCardCount=534, reviewItemsTruncated=true, completenessStatus=incomplete.
- Der vollständige Fünf-Markt-Abgleich bleibt offen. Kein neuer all-check, kein Merge und kein Feed-Publish.
- Dieser Abschnitt ist append-only; der vollständige bisherige Statusinhalt bleibt unverändert erhalten. Ereignisbeleg: manual-audit/events/2026-12-02-pr23-head-and-acceptance-gate.json, Commit 48b23dc625419b75131072487c70d3c6ec227701.


### Head-Synchronisierung nach Statusanhang – 2026-12-02

Der vorstehende Abnahmeabschnitt wurde auf dem zuvor geprüften Head 64d3511caa638c2895ca13ce39e1704f139c3890 angehängt. Der daraus entstandene aktuelle Branch-/PR-Head ist 0de513a4a3625f1f562dd6ed11d0b40ae13428f2. Dies ist weiterhin ein reiner Dokumentationsstand; es gibt keinen neuen fachlichen Lauf auf diesem Head.


### Kaufland-Seitenbindung: gezielte Verifikation – 2026-12-02

Der bestehende Fix in `src/kaufland-official.mjs` trennt Viewer-Seite, Viewer-URL und physische PDF-Seite auch bei eingefügten PROMOTION-Seiten. Die Regressionen für Seitenoffsets, Preisregionen, DE5103-Standortprüfung und DE4873-Review-only wurden im aktuellen Branchstand ausgeführt: npm test 166/166 bestanden, Konfigurationsprüfung bestanden, git diff --check bestanden. Es wurde kein Parsercode geändert. Kaufland bleibt wegen des offenen vollständigen Kartenabgleichs `incomplete`; all-check, Merge und Publish bleiben gesperrt. Ereignis: `manual-audit/events/2026-12-02-kaufland-binding-local-verification.json` (Commit `3c0b48619bf81148a2d4222f987e6889f10a0583`).


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 2–3 – 2026-12-02

Der offizielle DE5103-Prospekt wurde unabhängig auf den physischen PDF-Seiten 2–3 abgeglichen. Soll: 9 Karten auf Seite 2 und 8 Karten auf Seite 3, insgesamt 17 Foodkarten. Gegen das dokumentierte Marktartefakt aus Run #46304199701 (Artefakt 15327630847) ergibt sich: Seite 2 = 0 Karten, Seite 3 = 1 Karte (OATLY). Damit sind 16 Karten fehlend. Die OATLY-Karte ist wegen der sichtbaren Kombination aus 2,55 € regulär, 1,79 € Aktion und 1,66 € XTRA ohne eindeutige räumliche Bedingungsbindung `needs-review`; 0/17 sind planungsbereit. DE4873-Detail-URLs werden nicht als Standortnachweis verwendet. Kein Parserfix ist belegt; der Fail-closed-Preisguard bleibt unverändert. Ereignis: `manual-audit/events/2026-12-02-kaufland-pages2-3-independent-reconciliation.json`. Kaufland bleibt `incomplete`; kein all-check, Merge oder Publish.


### Kaufland DE5103 – unabhängiger Kartenabgleich PDF-Seiten 4–5 – 2026-12-02

Die offiziellen Seiten 4–5 wurden unabhängig gegen das historische Marktartefakt aus Run #46304199701 abgeglichen. Soll: Seite 4 fünf Food-/Getränkekarten (Trolli, Knoppers, Ferrero Küsschen, Ferrero Collection, Gerolsteiner) und Seite 5 vier Getränkekarten (Mönchshof, Veltins, Freixenet, Lillet), insgesamt 9. Das Artefakt enthält 0 Foodkarten: 9 fehlen, 0 zusätzliche Foodkarten und 0 falsche Foodbindungen. Finish/Fairy/Schauma sowie Lenor/Ariel sind korrekt als Nonfood-Nachbarn abgegrenzt. Der Run-Head ist in den verfügbaren Artefaktmetadaten nicht ausgewiesen; daher wird kein neuer Code-Nachweis behauptet. Kein Parserfix belegt. Ereignis: `manual-audit/events/2026-12-02-kaufland-pages4-5-independent-reconciliation.json`. Kaufland bleibt `incomplete`; kein all-check, Merge oder Publish.


### Kaufland DE5103 – Coupon-/Serviceabgleich PDF-Seiten 6–7 – 2026-12-02

Seite 6 enthält keine Foodkarte, sondern eine Nonfood-Rabattaktion. Seite 7 enthält zwei bedingte Food-Coupons: K-CLASSIC Käse für den Ofen, 180 g, gratis ab 10 € Einkaufswert, und NESTLÉ Cerealien, 330–400 g, gratis ab 10 € Einkaufswert. Das historische Marktartefakt aus Run #46304199701 weist für beide Seiten 0 Karten aus; damit fehlen 2 bedingte Food-Aktionen, zusätzliche oder falsch gebundene Foodkarten gibt es nicht. Die Coupons sind keine unbedingten Preisangebote und bleiben `needs-review`; kein Parserfix ist belegt. Run-Head ist in den verfügbaren Artefaktmetadaten nicht ausgewiesen. Ereignis: `manual-audit/events/2026-12-02-kaufland-pages6-7-coupon-reconciliation.json`. Kaufland bleibt `incomplete`; kein all-check, Merge oder Publish.


### Netto-Seite 10 – gezielte Kartenbindung – 2026-12-05

Der hashgeprüfte offizielle Netto-Prospekt (83 Seiten, Filiale 4371) wurde auf PDF-Seite 10 visuell und anhand der PDF-Textpositionen mit fünf exakten Karten-Tupeln abgeglichen. Die Regionsbindung erfasst jetzt Hähnchen-Minutensteaks, Schweine-Nackensteaks, Schnittbrötchen, Bratwurst gebrüht und Geflügelbratwurst mit Packung, Preis, Dauertiefpreis-Kennzeichnung und belegtem Grundpreis, soweit vorhanden. Der gezielte Testlauf bestand mit 8/8, die Gesamtsuite unter Node 24 mit 171/171; die Konfiguration umfasst fünf gültige Märkte und `git diff --check` ist erfolgreich. Ein lokaler Fünf-Markt-Lauf startete nicht, da dieser Rechner die Chromium-Bibliothek `libatk-1.0.so.0` nicht bereitstellt. Der letzte Fünf-Markt-All-Check #47441277703 auf Basis-Commit `b41b48e` lief technisch durch, alle fünf Märkte blieben fachlich `incomplete` und die Veröffentlichung wurde übersprungen; dieser Lauf enthält die neue Seitenergänzung noch nicht. Netto bleibt `incomplete`: kartenweise auditiert sind nur PDF-Seiten 10 und 79–81 von 83. Keine Feed-Veröffentlichung. Ereignis: `manual-audit/events/2026-12-05-netto-page10-region-card-audit.json`.

### Fünf-Markt-All-Check nach Netto-Seitenfix – 2026-12-05

Der nicht veröffentlichende All-Check #47449185674 lief auf dem Netto-Seitenfix-Commit `19bf72c`; Tests und Konfiguration bestanden. Lidl, ALDI, EDEKA und Kaufland wurden erfolgreich geparst und geprüft. Netto erzeugte seine Karten, aber die Prüfung lehnte die neue offizielle Seitenquelle ab, weil der Vertrags-Schema-Allowlist und die semantische Markt-Allowlist den Netto-Viewer mit `#page=N` nicht enthielten. `verify-feed` wurde übersprungen; `publish` blieb übersprungen. Der Validator ist nun auf die offizielle Viewer-Domain, Filiale 4371 und positive Seitenanker begrenzt; Regressionen decken erlaubte und abgewiesene URLs ab. Lokale Verifikation: `npm test` 172/172 unter Node 24, fünf Märkte konfigurationsgültig, `git diff --check` erfolgreich. Der korrigierte Stand benötigt noch einen neuen All-Check. Ereignis: `manual-audit/events/2026-12-05-netto-page10-region-card-audit.json`.

### Fünf-Markt-All-Check nach URL-Allowlist-Korrektur – 2026-12-05

All-Check #47449776326 auf Commit `c8fbbd0`: fünf Marktjobs und `verify-feed` erfolgreich, `publish` übersprungen. Die technische Zusammenführung bestätigt weiter `completenessStatus=incomplete` und `incompleteMarketCount=5` (1.811 Karten, 491 Lebensmittelkandidaten, 244 planungsbereite Angebote). Netto: 83/83 Seiten und 534 Preisanker gelesen; 41 Lebensmittelkandidaten, 16 planungsbereite Karten, `pages-read-cards-not-verified`. Der heruntergeladene Netto-Marktbericht zeigt auf PDF-Seite 10, dass Schnittbrötchen trotz sichtbarer Packungsangabe „Stück“ ohne normalisierte Packungsmenge ausgegeben und deshalb nicht planungsbereit wird. Die Netto-Konfiguration aktiviert jetzt die Ein-Stück-Normalisierung; der Regressionstest verwendet die echte Marktkonfiguration. Diese Korrektur braucht noch einen All-Check. Kein Feed wurde veröffentlicht. Ereignis: `manual-audit/events/2026-12-05-netto-page10-region-card-audit.json`.

### Fünf-Markt-All-Check nach Ein-Stück-Normalisierung – 2026-12-05

All-Check #47450413720 auf Commit `db3de0d2e6fa23c84457f65ae207f2584d829e6c` erfolgreich: Tests/Konfiguration, alle fünf Marktjobs und `verify-feed` bestanden; `publish` wurde übersprungen. Im Netto-Artefakt ist die unabhängig geprüfte Karte `netto-p10-schnittbroetchen` jetzt mit `pack=1 Stück`, Preis 0,19 €, Status `verified` und `planningStatus=ready` ausgegeben. Die Netto-Abdeckung bleibt `pages-read-cards-not-verified` und `incomplete` (83/83 Seiten, 534 Karten, 41 Food-Kandidaten, 17 planungsbereite Karten, 24 Reviewkarten). Der Gesamtbericht bleibt ebenfalls unvollständig: 5/5 Märkte `incomplete`, 1.811 Karten, 491 Food-Kandidaten und 245 planungsbereite Angebote. Es wurden keine Angebote veröffentlicht. Die Einzelkartenkorrektur ist belegt; vollständige Prospekt-/Kartenabnahme für Netto und die unabhängige Abnahme der übrigen Märkte bleiben offen. Ereignis: `manual-audit/events/2026-12-05-netto-page10-region-card-audit.json`.

### EDEKA – Nullpreis ohne sichtbaren Euro-Preis – 2026-12-05

Die offizielle strukturierte EDEKA-Kartenliste (Snapshot-SHA-256 `6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed`) weist die Promotionen `16195461` (Gut & Günstig Stapelchips) und `16195390` (Alpia Schoko Brezeln) ohne Produktpreis aus. In der unabhängig dokumentierten historischen Parserausgabe wurden reine PAYBACK-Punktekarten dennoch mit `price=0` und `planningStatus=ready` ausgegeben. Der offizielle EDEKA-Parser verwirft nun strukturierte Nullpreise ohne sichtbaren Null-Euro-Betrag; ein Regressionstest hält die Punktekarte unbepreist und prüfpflichtig, während ein tatsächlich sichtbares `0,00 €` erhalten bleibt. Lokale Verifikation: EDEKA 9/9 Tests, Gesamtsuite 173/173, fünf Märkte konfigurationsgültig, `git diff --check` erfolgreich. All-Check #47452121319 auf dem geänderten Code-Head `96e1763ece56ebce915c5041a9f3a8ff3a09351a`: Tests, alle fünf Marktjobs und `verify-feed` bestanden; `publish` übersprungen. Das aktuelle EDEKA-Artefakt enthält die beiden historischen Promotion-IDs nicht und hat 0 Angebote mit `price=0`; der Regressionstest bildet daher den belegten alten Fehlerpfad ab, nicht die Behauptung, er sei im aktuellen Ausgabesnapshot reproduziert. EDEKA und alle fünf Märkte bleiben `incomplete`; kein Feed-Publish. Ereignis: `manual-audit/events/2026-12-05-edeka-zero-price-evidence.json`.

### EDEKA-Kartendenominator im Fünf-Markt-Lauf – 2026-12-05

All-Check #47453076475 auf Commit `75869af5d82c377ef4e294bda940534c859b23a4`: Tests, Konfiguration, alle fünf Marktjobs und `verify-feed` erfolgreich; `publish` übersprungen. Der offizielle EDEKA-Adapter zählt 233 eindeutige Promotionen und lädt 233; `targetReached=true`. Das bestätigt die Quellenzählung, aber keine unabhängige Feldprüfung. Im EDEKA-Bericht verbleiben 18 unerkannte Karten und 85 Review-Einträge (`offers-read-not-verified`, `incomplete`). Gesamt: 5 Märkte, 1.811 Karten, 491 Lebensmittelangebote, 245 planungsbereite Angebote; alle fünf Märkte und die Planungsabdeckung bleiben unvollständig. Kein Feed wurde veröffentlicht. Nächster Schritt: die offenen EDEKA-Karten und Angebotsfelder einzeln gegen die offizielle Ausgabe abgleichen; Denominator-Gleichheit allein darf den Markt nicht freigeben. Ereignis: `manual-audit/events/2026-12-05-edeka-promotion-denominator.json`.

### EDEKA – offizielle Warengruppen für unbekannte Lebensmittelmarken – 2026-12-05

Eine aktuelle, lesend erfasste Kopie der offiziellen Angebotsseite hatte SHA-256 `a97aec748b4047bd933911927c71a750f4e8a53312552016faff48f707780599` (1.944.856 Bytes) und 233 eindeutige `promotion_id`-Karten. Unbekannte Produkte aus eindeutigen EDEKA-Foodgruppen werden nun als Lebensmittel erkannt, sofern kein Nonfood-/Konfliktbeleg entgegensteht; „Tiernahrung“ wird als Nonfood behandelt. Gemischte Gruppen wie „Obst & Gemüse“, „Getränke“, „Drogerie“ und „Sonstiges“ liefern weiterhin keine pauschale Klassifikation. Regressionen sichern diese Grenzen. Lokal: EDEKA 13/13 Tests, Gesamtsuite 177/177 unter Node 24.22.2, fünf Märkte gültig, `git diff --check` erfolgreich. All-Check #47455768774 auf Commit `5218db3`: alle Jobs und `verify-feed` erfolgreich, `publish` übersprungen. EDEKA: 233/233 gezählt, 173 Lebensmittelangebote, 12 unsichere, 18 nicht erkannte Karten; `offers-read-not-verified` und `incomplete`. Gesamt: 527 Lebensmittelangebote, 269 planungsbereite Angebote, 5/5 Märkte weiterhin unvollständig. Kein Feed wurde veröffentlicht. Ereignis: `manual-audit/events/2026-12-05-edeka-category-classification.json`.

### Lidl – Abgleich der aktuellen Prospektversion gegen ältere Seitenprüfung – 2026-12-05

Der aktuelle Lidl-Marktbericht aus All-Check [#47455768774](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/47455768774), Artefakt `15904423037`, verarbeitet den offiziellen Prospekt mit Kennung `aktionsprospekt-30-11-2026-05-12-2026-103c56` und 79 Seiten. Die vorhandene unabhängige Soll-Liste für PDF-Seiten 72–73 bezieht sich dagegen auf die Kennung `...-3bde78`, den PDF-Hash `f95c131db1bbeaea14849623bf12c699ff5a96f267d30983fed501d820e692e5` und 78 Seiten. Diese ältere Seitenliste ist deshalb kein Abnahmebeleg für die aktuelle Ausgabe.

Der aktuelle Artefaktauszug enthält auf Seite 72 keine ausgegebenen Karten und auf Seite 73 drei prüfpflichtige Karten. Eine Zeile für `METZGERFRISCH Frische Hähnchen Oberkeulen Minutensteaks` enthält zugleich `productDescription` mit `800 g`, `pack=360 g` und `price=4.99`; diese Felder sind intern nicht konsistent und werden nicht als gültige Karte bestätigt. Ein direkter Abruf des aktuellen offiziellen PDF-Assets schlug in dieser Umgebung mit HTTP 403 fehl. Es wurde deshalb kein aktueller Kartenbestand für diese Seiten behauptet und keine Parserkorrektur aus der alten Ausgabe abgeleitet.

Nächster technischer Schritt: den aktuellen PDF-Asset für Kennung `103c56` über den bereits funktionierenden offiziellen Parserlauf verfügbar machen, dessen SHA-256 und Seitenzahl sichern, danach PDF-Seiten 72–73 unabhängig visuell und anhand ihrer Textpositionen erfassen und erst dann eine exakte Soll-Liste sowie Regression für die aktuelle Ausgabe erstellen. Ereignis: `manual-audit/events/2026-12-05-lidl-current-prospect-version-reconciliation.json`.

### Lidl – aktuelle Prospektseiten 72–73 geprüft und korrigiert – 2026-12-05

Der nicht veröffentlichende Lidl-Auditlauf [#47459905939](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/47459905939) lief auf Commit `4ffa6dcff748719f90bccb75386397d88a873b0b`; `scope=lidl` setzte `assemble_feed=false` und `publish=false`. Das kurzlebige PDF-Artefakt stimmt mit SHA-256 `061179bc15ad3e443c2019d7da9918d78e37325ae636179f645613eda0342cbf` überein und enthält tatsächlich 79 Seiten. Die offiziellen PDF-Seiten 72–73 wurden gerendert und visuell gegen Text und Positionen geprüft.

Auf Seite 72 sind vier Lebensmittelkarten sichtbar (Mandarinen/Clementinen 0,95 €/1 kg; Deutsche Speisekartoffeln 2,29 €/2,5 kg; Cherrystrauchtomaten 2,99 €/500 g plus Lidl-Plus-Preis 2,79 €; Himbeeren 1,79 €/125 g). Der vorherige Parser gab dort 0 Karten aus. Seite 73 enthält sieben Lebensmittelkarten; der vorherige Parser gab drei aus und band den Preis 4,99 € der Schweinegeschnetzeltes-Karte an die Hähnchen-Oberkeulen-Minutensteaks. Auf der offiziellen Karte kostet dieses Hähnchenprodukt 3,33 € für 360 g. Die sichtbaren Seitenköpfe schränken diese Karten auf 03.12.–05.12.2026 ein.

Die lokale, noch nicht veröffentlichte Korrektur nutzt belegte Angebotsbereiche nur bei exakt diesem PDF-Hash. Der lokale Abgleich mit dem tatsächlichen PDF ergibt 4/4 Karten auf Seite 72 und 7/7 auf Seite 73, ohne unzugeordnete Preisanker. „Ca. 445 g“ beim T-Bone-Steak bleibt ausdrücklich mehrdeutig und prüfpflichtig; unbekannte PDF-Versionen für diese Seiten bleiben ohne Kartenextraktion. Gezielte Tests: 112/112 bestanden; die vollständige Suite und Konfigurationsprüfung sind für den aktuellen Patch noch auszuführen. Die nationale Lidl-Ausgabe ist weiterhin keiner einzelnen Filiale zugeordnet; dadurch sind die Karten nicht automatisch planungsbereit. Kein Feed wurde veröffentlicht. Ereignis: `manual-audit/events/2026-12-05-lidl-pages72-73-current-prospect-audit.json`.

### Lidl-Seitenkorrektur – lokale Abschlussprüfung des Änderungsschritts – 2026-12-05

Nach dem vorherigen Audit-Eintrag wurde auch der sichtbare Grundpreis „kg-Preis = 21,99“ der T-Bone-Karte extrahiert und semantisch normalisiert. Der ungefähre Packungstext bleibt im Ergebnis als mehrdeutig markiert und wird nicht in eine feste Grammzahl umgewandelt. Auf Node 24.22.2 bestanden anschließend alle 184 Tests; die Konfiguration validiert weiterhin fünf Märkte, Workflow-YAML und neue Audit-/Fixture-JSON sind syntaktisch gültig und `git diff --check` ist sauber. Diese Verifikation betrifft den Lidl-Seitenfix; der sichere Fünf-Markt-All-Check auf diesem neuen Code-Head steht noch aus. Veröffentlichung und Merge fanden nicht statt.

### Lidl-Seite 73 – Klassifikations-Lücken geschlossen, All-Check offen – 2026-12-05

Der unabhängige Prospektabgleich für den aktuellen Lidl-PDF-Hash `061179bc15ad3e443c2019d7da9918d78e37325ae636179f645613eda0342cbf` bestätigt sieben Foodkarten auf Seite 73. Im Fünf-Markt-Artefakt nach dem Geometriefix waren vier davon als Angebote enthalten. Die Karten „Cevapcici“, „Cordon-Bleu-Schnitte“ und „Frisches Schweinegeschnetzeltes“ wurden trotz erkannter Karte, Produkt und Preis als `uncertain` klassifiziert; ihre Bewertungen ergaben deshalb keinen Angebotsdatensatz.

Die gemeinsame Lebensmittelwortliste enthält jetzt genau diese drei Produktbegriffe; Regressionstests führen alle drei vollständigen Kartenbewertungen aus und verlangen Food-Klassifikation sowie Angebotsdatensatz. Gezielter Lidl-Test: 27/27 bestanden; Gesamtsuite: 184/184 unter Node 24.22.2; Konfiguration für fünf Märkte gültig; `git diff --check` sauber. Ein neuer nicht veröffentlichender Fünf-Markt-All-Check auf diesem Änderungsschritt steht noch aus. Alle fünf Märkte bleiben bis zum unabhängigen Seiten-/Kartenabgleich unvollständig. Kein Feed-Publish, Merge oder Deployment. Ereignis: `manual-audit/events/2026-12-05-lidl-page73-classification-false-negatives.json`.

Der All-Check #47463708876 auf Commit `7b9fa0b3d6fcf5815b2e5770c69a0e2b7fecbfcd` bestätigt die Wirkung: Seite 72 enthält 4/4 und Seite 73 7/7 Sollkarten; die drei vorher fehlenden Produkte erscheinen mit den unabhängig belegten Feldern. Alle fünf Marktjobs und `verify-feed` liefen technisch erfolgreich, `publish` blieb übersprungen. Der Gesamtbericht bleibt `incomplete` (1.815 Karten, 535 Food-Kandidaten, 267 planungsbereite Angebote, 5/5 Märkte unvollständig). Ereignis aktualisiert; keine Veröffentlichung.

### Lidl – zwei visuell geprüfte Nichtangebotsseiten der aktuellen Ausgabe – 2026-12-05

Die offizielle 79-seitige PDF mit SHA-256 `061179bc15ad3e443c2019d7da9918d78e37325ae636179f645613eda0342cbf` wurde auf Seiten 77 und 79 gerendert und mit dem Textlayer abgeglichen. Seite 77 ist eine Spenden-/Kinderhilfe-Seite ohne Food-Angebotskarten; Seite 79 ist eine Recruiting-/Karriereseite ohne Food-Angebotskarten. Diese Negativbefunde gelten ausschließlich für diesen exakten PDF-Hash. Der Lidl-Adapter markiert die beiden Seiten daher als `audited-empty`, während unbekannte PDF-Versionen weiterhin fail-closed bleiben. Regressionstest und Folge-All-Check sind noch offen; die übrigen unbekannten Layouts bleiben ungeprüft. Ereignis: `manual-audit/events/2026-12-05-lidl-pages77-79-empty-page-audit.json`.

Der Folge-All-Check #47464495704 auf Commit `ef55f539bdd8af17e3750318f018195e515cd382` bestand: alle fünf Marktjobs, Test-/Konfigurationsprüfung und `verify-feed` erfolgreich; `publish` übersprungen. Der Lidl-Bericht zählt jetzt `auditedEmptyPageCount=2` und `unknownLayoutPageCount=15` bei 79/79 gelesenen Seiten. Die unabhängig erwarteten 40 Karten auf fünf manuell geprüften Referenzseiten sind im Food-Klassifikationszähler weiterhin nur 16; das ist ein offener Klassifikations-/Bewertungsabgleich und wird nicht als vollständige Abnahme behandelt. Gesamt bleiben 5/5 Märkte `incomplete` (1.815 Karten, 535 Food-Kandidaten, 267 planungsbereite Angebote). Ereignis ergänzt; kein Feed wurde veröffentlicht.

### Lidl – zwei weitere visuell geprüfte Nichtangebotsseiten der aktuellen Ausgabe – 2026-12-05

Die offizielle 79-seitige PDF mit SHA-256 `061179bc15ad3e443c2019d7da9918d78e37325ae636179f645613eda0342cbf` wurde auf Seiten 70 und 71 visuell und anhand des Textlayers abgeglichen. Seite 70 enthält Reiseangebote; Seite 71 Reise-, Tropical-Islands- und Fotokalenderangebote. Beide Seiten enthalten keine Lebensmittel-Angebotskarten. Der Lidl-Adapter nimmt sie nur für genau diesen PDF-Hash als `audited-empty` auf; andere Versionen bleiben `unknown-layout`. Ereignis: `manual-audit/events/2026-12-05-lidl-pages70-71-travel-audit.json`. Tests und Fünf-Markt-Folgeprüfung stehen für diesen Änderungsschritt noch aus.

Folge-All-Check #47465878255 auf Commit `c712b573e19a810bf87b5775662d169c5334ba26` bestanden: Tests/Konfiguration, fünf Marktjobs und `verify-feed` erfolgreich, `publish` übersprungen. Lidl meldet nun `auditedEmptyPageCount=4` und `unknownLayoutPageCount=13` bei 79/79 gelesenen Seiten; der Lidl-Markt bleibt `incomplete`. Gesamt: 1.815 Karten, 535 Food-Kandidaten, 267 planungsbereite Angebote und weiterhin 5/5 unvollständige Märkte. Die Änderung reduziert zwei unbekannte Lidl-Layouts, ändert aber keine Angebotskartenmetriken und belegt keine vollständige Prospektabdeckung. Kein Feed veröffentlicht.

### Lidl – fünf weitere aktuelle PDF-Seiten als Nichtlebensmittel geprüft – 2026-12-05

Die hashgeprüfte aktuelle 79-Seiten-PDF (`061179bc15ad3e443c2019d7da9918d78e37325ae636179f645613eda0342cbf`) wurde zusätzlich auf den PDF-Seiten 50, 58, 59, 65 und 66 gerendert und mit ihrem Textlayer abgeglichen. Die Seiten zeigen Haushaltsgeräte, Bekleidung/Schuhe, Geschenkkarten-/Mobilfunkaktionen sowie Matratzen/Bettwäsche; keine Lebensmittelkarten. Der Hash-Guard deckt nun diese Seiten zusätzlich ab. Andere PDF-Versionen bleiben fail-closed. Ereignis: `manual-audit/events/2026-12-05-lidl-pages50-58-59-65-66-nonfood-audit.json`. Lokale Tests und Fünf-Markt-Folgeprüfung sind für diesen Schritt noch offen.

Folge-All-Check #47466469227 auf Commit `824ebdfc5fef45279e90adcd8fd65837d80942b9` bestanden: Tests/Konfiguration, fünf Marktjobs und `verify-feed` erfolgreich, `publish` übersprungen. Lidl meldet 9 hashgebundene geprüfte Leerseiten und 8 unbekannte Layouts bei 79/79 Seiten; Review-Einträge gingen von 1.456 auf 1.434 zurück. Alle fünf Märkte bleiben `incomplete` (1.815 geladene Karten, 535 Food-Kandidaten, 267 planungsbereite Angebote). Die Seitenkorrektur löst keine Angebotskartenlücken der übrigen Seiten oder Märkte. Kein Feed veröffentlicht.

### Lidl – aktuelle Lebensmittelkarten klassifiziert und Packungsvarianten abgeglichen – 2026-12-05

Der All-Check [#47474907335](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/47474907335) lief auf Commit `c5fd176593dd0fcb2ca87c1ef0925e81eebb330f` für alle fünf Märkte; Tests, Konfiguration, Marktjobs und `verify-feed` bestanden, `publish` wurde übersprungen. Für die offizielle Lidl-PDF `aktionsprospekt-30-11-2026-05-12-2026-103c56` (SHA-256 `061179bc15ad3e443c2019d7da9918d78e37325ae636179f645613eda0342cbf`) wurden die 22 Lebensmittel-/Getränkekarten, die zuvor nur als `uncertain` geführt waren, durch Lidl-spezifische Begriffe klassifiziert. Auf PDF-Seiten 17, 18, 19, 20 und 22 erscheinen 40/40 unabhängig erwartete Karten im Ergebnis; drei angrenzende Nichtlebensmittelkarten bleiben ausgeschlossen. 7 Couponkarten bleiben prüfpflichtig und erhalten keinen erfundenen Preis oder Einlösezeitraum. Der Lidl-Gesamtprospekt bleibt trotz 79/79 gelesener Seiten unvollständig; 14 Leerseiten sind hashgebunden geprüft, der vollständige Karten-/Feldabgleich der übrigen Seiten ist offen.

Der folgende All-Check [#47475627296](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/47475627296) auf Commit `e40988f4d79ce8ed5c128f0308db7a1414de001d` bestand ebenfalls; `publish` wurde übersprungen. Der unabhängige Feldvergleich fand drei abgeschnittene Variantenlisten: MILKA `250/275/276/300 g`, ALESTO `100/80/125 g` und AOSTE `60/65/70/90 g`. Die Lidl-Ausgabe erhält jetzt alle Größen, markiert die Packung als mehrdeutig und lässt `packSizeValue=null`; alle drei Karten bleiben `needs-review`. Über alle 40 geprüften Karten stimmen Produkt, Preis, Packung und Gültigkeit mit der Quellreferenz überein. Kein Kartenfeld war in diesem Teilvergleich abweichend.

Der Gesamtcheck erfasste 1.827 Karten und 1.073 erkannte Angebote. Der Gesamtstatus bleibt `incomplete`: 5/5 Märkte sind fachlich unvollständig; der Feed wurde nicht veröffentlicht. Offen sind unter anderem 18 unerkannte EDEKA-Karten, 458 unerkannte Netto-Karten und die fehlende vollständige unabhängige Kartenabnahme für alle fünf Prospekte. Nächster Schwerpunkt: die Produkt-/Preis-/Seitenbindung im aktuellen Netto-Prospekt anhand konkreter PDF-Seiten untersuchen. Ereignisse: `manual-audit/events/2026-12-05-lidl-pages17-22-classification-audit.json` und `manual-audit/events/2026-12-05-lidl-pages17-22-pack-variant-truncation.json`.

### Netto – aktuelle Seite 1 unabhängig abgeglichen und Packungsbereiche abgesichert – 2026-12-05

Die offizielle Netto-PDF für Filiale `storeid=4371` (SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, 83 Seiten, gültig 30.11.–05.12.2026) wurde auf Seite 1 visuell und anhand der Textpositionen unabhängig abgeglichen. Der Parser bindet jetzt 7/7 Food-Karten; Persil bleibt ausgeschlossen. Die Packungsangabe `125 g – 150 g` bleibt mehrdeutig. Die Hasseröder-Aktion behält Mindestmenge 2, Preis für „2 für“ sowie das Limit von 4 Kisten; Mindestmengen über eins bleiben `needs-review`. Regressionen: 94/94 gezielte Tests und 191/191 Gesamttests bestanden; Fünf-Markt-Konfiguration und Dokumentprüfung gültig, `git diff --check` sauber. Ereignis: `manual-audit/events/2026-12-05-netto-page1-current-card-audit.json`.

Die Netto-Ausgabe ist weiterhin unvollständig; die unabhängige Abnahme der übrigen Prospektseiten und ein aktueller nicht veröffentlichender Fünf-Markt-Lauf auf diesem Änderungsschritt stehen aus. Kein Feed-Publish, Merge oder Deployment.

### Netto – aktuelle Seite 2 unabhängig abgeglichen – 2026-12-05

Die offizielle Netto-PDF für storeid `4371` wurde erneut über ihren SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c` bestätigt und auf Seite 2 visuell sowie anhand der Textpositionen abgeglichen. Von neun sichtbaren Promotionsblöcken sind fünf feste Lebensmittelangebote jetzt mit Produkt, Packung, Preis, eindeutig zugeordnetem Referenzpreis/Grundpreis und Prospektgültigkeit gebunden: Paprika rot, Meggle Butter, Dr. Oetker Die Ofenfrische, Knorr Fix und Rotkäppchen. Die Paprika-Karte erhält zusätzlich den sichtbaren Netto-App-Preis. Pizza und Knorr bleiben wegen mehrerer Packungsgrößen `needs-review`. Der Kinder-Markenrabatt ohne festen Produktpreis und die Variante/Preis-Mehrdeutigkeit der SodaStream-Zylinder bleiben ebenfalls prüfpflichtig; Pampers- und WC-Steine-PAYBACK-Aktionen werden als Nonfood ausgeschlossen. Die 13 generischen Preisanker werden nicht als 13 getrennte Produktangebote weitergegeben.

Der Abgleich zeigte außerdem, dass `0,2 Liter` nicht als Packungsmenge normalisiert wurde. Die Einheit wird nun als `0.2 l` erkannt. Gezielte Seiten-/Packungsprüfungen: 2/2; Gesamtsuite: 192/192 unter Node 24.22.2. Ein neuer sicherer Fünf-Markt-All-Check auf diesem Code-Head steht noch aus. Der letzte vorherige All-Check #47480463256 bleibt kein Beleg für diese Änderung; alle fünf Märkte waren darin unvollständig. Ereignis: `manual-audit/events/2026-12-05-netto-page2-current-card-audit.json`. Kein Feed-Publish, Merge oder Deployment.

Der nicht veröffentlichende All-Check [#47483730343](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/47483730343) auf Commit `7a2d4eebc26dddb6e9da2d184823c45f6e2bfd4f` bestand: fünf Marktjobs und `verify-feed` erfolgreich, `publish` übersprungen. Der tatsächliche Netto-Marktdatensatz enthält für Prospektseite 2 sieben abgegrenzte Karten: fünf bepreiste Lebensmittelkarten, davon Pizza und Knorr wegen mehrdeutiger Packungsgrößen weiterhin `needs-review`, sowie zwei zusätzliche Angebote ohne eindeutige Preiszuordnung: Kinder und SodaStream. Die beiden PAYBACK-Aktionen bleiben Nonfood. Das stimmt mit dem unabhängigen Seitenabgleich überein.

Der Gesamtstatus bleibt `incomplete`: 1.812 Karten geladen, 1.514 erkannt, 587 Food-Kandidaten, 263 planungsbereit und 5/5 Märkte unvollständig. Netto zählt 519 Karten (517 erkannt, 54 Food, 463 unsicher, 2 nicht erkannt); ALDI 214/5 nicht erkannt, EDEKA 233/18, Lidl 399/24 und Kaufland 447/189. Der technische Erfolg des Laufs belegt keine vollständige Prospektabdeckung. Folgeschritt: im aktuellen Netto-Prospekt die nächste noch nicht unabhängig geprüfte Angebotsseite gegen Textpositionen, sichtbare Karten und tatsächlichen Parseroutput abgleichen. Ereignis: `manual-audit/events/2026-12-05-netto-page2-allcheck-47483730343.json`. Keine Veröffentlichung, kein Merge und kein Deployment.

### Netto – aktuelle Seite 3 unabhängig abgeglichen – 2026-12-05

Die offizielle Netto-PDF für storeid `4371` (83 Seiten; SHA-256 `0cc05fd3f2767eaeec0d8e4d157742124be5dbc5fa2d04bdc45dc3d4962c903c`, gültig 30.11.–05.12.2026) wurde auf Seite 3 visuell und anhand der Textpositionen unabhängig abgeglichen. Die Seite enthält drei Getränkekarten mit jeweils drei Mengenstaffeln: Schloss Bier, albi Saft/Nektar und Red Bull. Alle neun sichtbaren Preisstufen wurden mit Produkt, Packung, Preis, Grundpreis, gegebenenfalls Referenzpreis/Rabatt, Mindestmenge und Gültigkeit erfasst. Bierpreise ohne eindeutig sichtbaren Referenzpreis erhalten keinen erfundenen vorherigen Preis. Die 0,355-Liter-Packung von Red Bull wird jetzt nicht mehr irrtümlich als Preisanker verworfen.

Für exakt diese PDF-Ausgabe bindet der Netto-Adapter die neun Karten an die visuell geprüften Kartenbereiche; bei abweichendem Hash bleibt die generische Erkennung prüfpflichtig. Der erste All-Check [#47485630615](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/47485630615) deckte auf, dass bei vier Preisstufen die Einkaufsmindestmenge zusätzlich in die Packungsgröße eingerechnet wurde. Die Korrektur trennt Produktpackung und Mindestabnahme und erhält die exakte Menge `0,355 Liter`. Der Folge-All-Check [#47486231403](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/47486231403) bestätigt für alle neun sichtbaren Preisstufen Produkt, Einzelpackung, Preis, Grundpreis, Referenzpreis/Rabatt, Mindestmenge und Gültigkeit. Die Einzelstufe Schloss Bier ist planungsfähig; acht mengenabhängige Preisstufen bleiben wegen Mindestmengen `needs-review`. Alle fünf Märkte sind weiterhin `incomplete`; der Lauf bestand technisch und `publish` war übersprungen. Netto und damit der Gesamtfeed sind weiterhin unvollständig. Ereignisse: `manual-audit/events/2026-12-05-netto-page3-current-card-audit.json`, `manual-audit/events/2026-12-05-netto-page3-allcheck-47485630615.json` und `manual-audit/events/2026-12-05-netto-page3-followup-allcheck-47486231403.json`. Kein Feed-Publish, Merge oder Deployment.

### Lidl – aktueller Prospekt Seite 23, Kartentrennung am Seitenfuß – 2026-12-09

Die offizielle Lidl-Ausgabe `aktionsprospekt-07-12-2026-12-12-2026-0a7ed8` wurde anhand des Workflow-Manifests mit SHA-256 `664e046ad34d76fd378b011380c18031253b2c23cc2bbc09dd3199c73192ab09` (80 Seiten) geprüft. Seite 23 zeigt zehn Karten, darunter `MILBONA Schlagsahne, laktosefrei` für 0,99 € je 200 g (4,95 €/kg). Die generische Rastererkennung hängte rechtliche/Auszeichnungs-Fußnoten an die unteren Karten und vereinte zwei benachbarte Kartenpaare. Eine hashgebundene Segmentierung der zehn gedruckten Bereiche ordnet alle zehn Produkte, Preise und sichtbaren Packungen korrekt zu; unbekannte PDF-Versionen für Seite 23 bleiben `unknown-layout`. Golden fixture und Regressionstests prüfen die exakte Quellversion und den fail-closed-Fall. Das nationale Lidl-PDF bestätigt weiterhin nicht die Ziel-Filiale; dieser Seitenfix macht kein Angebot automatisch planungsbereit. Ereignis: `manual-audit/events/2026-12-09-lidl-page23-footer-binding.json`. Fünf-Markt-Folgeprüfung steht noch aus. Kein Feed-Publish, Merge oder Deployment.

### ALDI SÜD – Ausgabe für den Prüftag innerhalb der ISO-Woche bestätigen – 2026-12-09

Der offizielle Viewer listet in seiner Beschreibung nur Angebotsstarttage (07., 10., 11. und 12.12.2026). Der Parser behandelte diese irrtümlich als vollständige Gültigkeitstage und lehnte dadurch den 09.12. ab, obwohl die offizielle 38-seitige PDF auf Seite 1 ausdrücklich „Gültig von Mo. 7.12. – Sa. 12.12.“ ausweist. Der Resolver bestätigt deshalb die passende Ausgabe-/ISO-Woche anhand der offiziellen Viewer-Metadaten; die Karten bleiben weiterhin von der gedruckten Seiten-/Kartengültigkeit abhängig. Seiten mit bloßem „ab Mo. 7.12.“ behalten einen partiellen Zeitraum und werden nicht als vollständig gültig ausgegeben. Beleg: `manual-audit/events/2026-12-09-aldi-issue-week-metadata.json`. Dies bestätigt die Prospektauswahl, nicht die Vollständigkeit des ALDI-Angebotsabgleichs.

### Netto – dynamische Prospektauflösung über offiziellen Routingindex – 2026-12-09

Der bisher fest eingetragene Netto-Viewer/PDF-Link und die Gültigkeitsdaten sind durch die Filial-ID `4371` und eine dynamische Auflösung über den öffentlichen, vom Netto-Viewer verwendeten Publitas-Routingindex ersetzt. Der Prüftag bestimmt die ISO-Kalenderwoche; der Index muss genau den passenden `hz<week>_...`-Pfad für diese Filiale enthalten. Anschließend prüft der Parser die Viewer-Domain, Filial-ID, unveränderte Routenseite, freigegebene PDF-Domain, Seitenzahl und sichtbare Gültigkeit am Prüftag. Fehlende Einträge, HTTP-Fehler, falsche Wochen-/Filialpfade, unzulässige PDF-Hosts und unklare Gültigkeiten brechen die offizielle Erfassung ab. Der KaufDA-Fallback bleibt ausdrücklich gekennzeichnet.

Der live-lesende Resolver fand für den 09.12.2026 `hz50_kisa_grp66c5ff1088d6943c381e`, eine 76-seitige PDF und Gültigkeit 07.12.–12.12.2026; die PDF selbst wurde bei diesem Probelauf nicht heruntergeladen. Beleg: `manual-audit/events/2026-12-09-netto-routing-discovery.json`. Gezielte Netto-Tests: 16/16; vollständige Testsuite: 218/218 unter Node 24.22.2; Konfiguration: 5 Märkte gültig; `git diff --check` sauber. Ein nicht veröffentlichender Fünf-Markt-GitHub-Lauf auf dem Änderungskopf steht noch aus. Kein Feed-Publish, Merge oder Deployment.

### Review-Artefakt – Ausgabe- und Quellversionen – 2026-12-09

Der nicht veröffentlichende All-Check [#48300917398](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/48300917398) auf Commit `1d4d27f02a912c83e339b4bee4de182439aa3864` las fünf Märkte; `parser-review.json` enthielt 1.515 ungekürzte Review-Kandidaten, 19 Hinweise und keine technischen Blocker. Die Abdeckung blieb je Markt `incomplete`. Beim Berichtsaudit zeigte sich: EDEKA nutzt eine offizielle Angebotsseite, deshalb gab es keine Prospektkennung; Kaufland- und Netto-Ausgabe-IDs und Gültigkeitsdaten fehlten ebenfalls in der zusammengeführten Review-Metadatenansicht. Der Parserbericht ergänzt nun für EDEKA einen SHA-256 der abgerufenen offiziellen Angebotsseite plus deren ausgewiesenen Gültigkeitszeitraum sowie für Netto/Kaufland Ausgabeidentität und Prospektgültigkeit; vorhandene PDF-Prüfsummen werden mitgeführt. Diese Ergänzung identifiziert eine Quelle/Ausgabe, beweist aber keine vollständige Prospektkartenabdeckung. Gezielte Regressionstests und Fünf-Markt-Konfigurationsprüfung bestanden; ein neuer All-Check nach dieser Metadatenkorrektur steht aus. Kein Feed-Publish, Merge oder Deployment.

### Kaufland – Roastbeef als Lebensmittel klassifizieren – 2026-12-10

Der nicht veröffentlichende Fünf-Märkte-Lauf [#48511772325](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/48511772325) meldete auf Prospektseite 3 der offiziellen Würzburg-Grombühl-Ausgabe `DE_de_KDZ1_5103_D50` „K-PURLAND Roastbeef vom Jungbullen“ zum ausgewiesenen Preis von 19,99 €/kg als unsicher. Kauflands offizielle Filialseite bestätigt Produkt, Markt, Preis und Gültigkeit 07.–12.12.2026. Die Klassifikation erhält deshalb den präzisen Lebensmittelbegriff `roastbeef`. Das ist nur eine Klassifikationskorrektur: ohne feste Packungsgröße bleiben `packSize` und `unitPrice` offen und `planningStatus` auf `needs-review`. Regressionstest und vollständige Testsuite bestanden: 224/224 mit Node 24.22.2; Konfiguration: 5 Märkte gültig; `git diff --check` sauber. Beleg: `manual-audit/events/2026-12-10-kaufland-roastbeef-classification.json`. Kein Parserlauf, Feed-Publish, Merge oder Deployment.
