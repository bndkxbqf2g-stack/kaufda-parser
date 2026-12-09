# WORK_IMPORT_STATUS_APPEND — Abnahme-Snapshot 2026-11-30

Remote-Stand: PR #23 Draft, Branch codex/offer-feed-unified, Head 02e8724a0077860cf82331925f4cce86055a0a4d, mergeable=false. Letzter CI-Lauf 46482756386: success (Dokumentationslauf).

| Markt | unabhängiger Belegstand | Parser-/Abnahmestatus |
|---|---|---|
| ALDI Süd Zellingen | Offizielles PDF, 34 Seiten; 107 Foodkarten unabhängig abgegrenzt. | Nur Teilpakete mit Parserzahlen belegt (Seiten 6–10 und 25–29); 17 Karten darin fehlend. Nicht vollständig. |
| Lidl Zellingen | Offizielles PDF, 78 Seiten; Seiten 74–78 unabhängig abgegrenzt. | 2/10 Foodkarten auf 74–75, 0/8 auf 76–77, 0/3 auf 78; diese Karten gelten erst ab 03./04.12. und sind am 30.11. nicht ready. Filialnachweis und übrige Layouts offen. |
| EDEKA Zellingen | Offizielle Anchor-Liste und Karten mit Produkt-/Preisfeldern vorhanden. | Unabhängige vollständige Kartenabdeckung des Prospekts nicht belegt; unbepreiste Karten bleiben needs-review. |
| Netto Thüngersheim | Offizielle PDF für storeid=4371, 83 Seiten, 30.11.–05.12.2026; Seiten 79–81: 12 Foodkarten, 82–83 Nonfood. | 0 belastbare Parser-Seitenbindungen in diesem Block; Markt unvollständig. |
| Kaufland DE5103/Nürnberger Straße 12 | Offizielles 57-Seiten-PDF; unabhängige Soll-/Abgleichblöcke 2–25 sowie weitere dokumentierte Seitenblöcke vorhanden. | Historisches Artefakt zeigt Seitenfehlbindungen und DE4873-Detailkennungen; aktueller Seitenbindungsfix ist noch nicht durch einen neuen fachlichen Marktartefaktlauf abgenommen. Unvollständig. |

Kein Markt erfüllt derzeit die vollständige unabhängige Kartenabnahme. `planningStatus=ready` wird nicht aus diesen Teilbelegen heraufgestuft. Kein all-check, kein Merge und kein Feed-Publish.