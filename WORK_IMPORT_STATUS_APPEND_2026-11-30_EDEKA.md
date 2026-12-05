# WORK_IMPORT_STATUS append-only – EDEKA strukturierte Soll-Liste (2026-11-30)

EDEKA besitzt keine unabhängige physische Prospekt-Seitenstruktur. Die offizielle HTML-Quelle liefert 248 eindeutige `show_promotion`-Anker: 227 Food-Kategorien, 17 Drogerie, 4 Tiernahrung; 207 mit Preis, 41 ohne Preis. Die vollständige Ankerliste liegt in [manual-audit/edeka-official-anchor-list-2026-11-30.json](manual-audit/edeka-official-anchor-list-2026-11-30.json), die Auswertung in [manual-audit/edeka-official-anchors-acceptance.md](manual-audit/edeka-official-anchors-acceptance.md).

Der Parserabgleich muss über `promotionId`, Produkt, Preis, Produkt-ID und Gültigkeit erfolgen; fehlende Packungsdaten bleiben needs-review. Kein künstlicher Seiten-denominator, kein automatisches ready und kein Publish.


## Nachtrag: unbepreiste offizielle Karten (Code-Head d6645e6e)

`src/edeka-official.mjs` verwirft offizielle Karten ohne strukturierten Preis nicht mehr. Sie bleiben mit `price=null` als prüfpflichtige Anker erhalten; `assessOffer` veröffentlicht sie nicht als `ready`. Regression in `tests/edeka-official.test.mjs` deckt diesen Fall ab. GitHub Tests [#46476131513](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46476131513) auf `d6645e6e56c50be76f7a91f7e5259e9f9c82c6c7` erfolgreich. Die unabhängige EDEKA-Vollabnahme bleibt offen: 248 Anker sind belegt, aber keine physische Seitenabdeckung und kein vollständiger Karten-/Bedingungsabgleich.


## Zwischenlauf transparent dokumentiert

Der parallele Test-Commit `287fe09dd3fd22763e6ac079f4d315feaf5bef12` lief in [#46476115670](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46476115670) erwartungsgemäß fehl, weil der Test vor dem Parser-Fix isoliert auf dem alten `Number(null)`-Verhalten lag. Der danach zusammengeführte Code-/Test-Head `d6645e6e56c50be76f7a91f7e5259e9f9c82c6c7` bestand in [#46476131513](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46476131513); die anschließende Dokumentationsprüfung [#46476379769](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46476379769) ist ebenfalls erfolgreich.
