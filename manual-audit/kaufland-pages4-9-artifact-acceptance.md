# Kaufland-DE5103-Artefaktabgleich Seiten 4–9 (2026-11-30)

Prüfstand: Workflow-Artefakt '15327630847' aus Lauf '46304199701', ZIP 'kaufland-market.zip', Marktdatei 'parts/Kaufland-Wuerzburg.json'. Die Datei meldet completenessStatus=incomplete, targetCardCount=0, targetPageCount=0, reviewItemsTruncated=true und planningReadyOfferCount=0.

Unabhängige Sollquelle: offizieller DE5103-Prospekt, PDF-SHA-256 '705620daaba7e1c5c4bb83be81c6b91089fd4497e5e72816aecb063a60f2756f', gültig 30.11.–05.12.2026. Die Soll-Listen stehen in kaufland-pages4-5-acceptance.md, kaufland-pages6-7-acceptance.md und kaufland-pages8-9-acceptance.md.

## Kartenabgleich

| physische PDF-Seiten | unabhängige Foodkarten | im Artefakt mit dieser Seitenbindung | Differenz |
|---|---:|---:|---|
| 4–5 | 9 | 0 | 9 fehlend |
| 6–7 | 0 eigenständige Foodkarten; 2 bedingte Food-Coupons auf Seite 7 | 0 | als Korb-/Couponaktionen noch nicht modelliert |
| 8–9 | 11 | 2 | 9 fehlend |

Die zwei vorhandenen Seitenbindungen sind:
- Seite 8: 'Ital./griech. Kiwi, lose', 0,29 €, sourcePageNumber=8, planningStatus=needs-review.
- Seite 9: 'SAUPIQUET Thunfisch-Salat', 1,99 €, 160 g, sourcePageNumber=9, planningStatus=needs-review.

Damit sind 2/20 unabhängigen Foodkarten in den Seiten 4–9 artefaktseitig sichtbar; 18 Karten fehlen im extrahierten Angebotssatz. Die übrigen 60 Foodangebote des Artefakts liegen auf anderen Seiten und dürfen nicht auf dieses Paket angerechnet werden.

Alle Artefaktkarten tragen evidence.source.detailLinkStore=DE4873 bei targetStore=5103 und bleiben deshalb review-only. Der sichtbare offizielle Prospekt-/Viewerpfad verweist auf DE5103; DE4873 ist kein zusätzlicher Standortbeleg.

## Bewertung

- Kein Parser- oder Sicherheitsfix aus diesem Vergleich abgeleitet: die Diagnose bleibt Abdeckungs-/Nachweisproblem.
- Keine Karte wird auf ready heraufgestuft.
- Der Markt bleibt incomplete; kein Publish und keine Vollständigkeitsbehauptung.
- Nächster begrenzter Schritt: den Marktartefakt-Export so filtern, dass sourcePageNumber=4..9 und die zugehörigen Reviewkarten vollständig (nicht gekürzt) ausgegeben werden; danach Karte für Karte gegen diese 20 Sollkarten abgleichen.