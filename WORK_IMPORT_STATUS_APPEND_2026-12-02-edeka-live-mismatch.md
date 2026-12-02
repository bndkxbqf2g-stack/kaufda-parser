# Append-only Status – EDEKA Live-Snapshot-Konflikt

Stand: 2026-12-02

- PR #23 / Branch: codex/offer-feed-unified
- Prüf-Head: 897f4f126183fecb7ad0ad9ea517c683f6ea5967
- Zielmarkt: EDEKA Trabold Zellingen, Markt-ID 023738
- Manifestierter Soll-Snapshot: SHA-256 6f1a73594a13c294db32b272d8d072e7526c222b5430815fd5c983381fd455ed
- Aktueller Live-Abruf: SHA-256 a58067a8136a853f8fb0d7a1775ce61b1e07ff441ad6394ab6d6e22fa449426, 1.842.042 Bytes
- Entscheidung: Live-Abruf nicht als unabhängige Soll-Liste verwenden, weil er nicht bytegleich zum manifestierten Snapshot ist.
- Parsercode unverändert. EDEKA-Kartenpakete bis zur Wiederherstellung des exakten Snapshots blockiert.
- Ereignis: manual-audit/events/2026-12-02-edeka-live-snapshot-mismatch.json
- WORK_IMPORT_STATUS.md wurde nicht überschrieben; der sichere append-only-Update-SHA war nicht mehr gültig.
- Kein all-check, Merge oder Publish.
