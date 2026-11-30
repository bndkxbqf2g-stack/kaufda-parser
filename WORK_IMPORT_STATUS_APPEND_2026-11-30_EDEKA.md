# WORK_IMPORT_STATUS append-only – EDEKA strukturierte Soll-Liste (2026-11-30)

EDEKA besitzt keine unabhängige physische Prospekt-Seitenstruktur. Die offizielle HTML-Quelle liefert 248 eindeutige `show_promotion`-Anker: 227 Food-Kategorien, 17 Drogerie, 4 Tiernahrung; 207 mit Preis, 41 ohne Preis. Die vollständige Ankerliste liegt in [manual-audit/edeka-official-anchor-list-2026-11-30.json](manual-audit/edeka-official-anchor-list-2026-11-30.json), die Auswertung in [manual-audit/edeka-official-anchors-acceptance.md](manual-audit/edeka-official-anchors-acceptance.md).

Der Parserabgleich muss über `promotionId`, Produkt, Preis, Produkt-ID und Gültigkeit erfolgen; fehlende Packungsdaten bleiben needs-review. Kein künstlicher Seiten-denominator, kein automatisches ready und kein Publish.
