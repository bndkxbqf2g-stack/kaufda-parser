# Lokale Verifikation – PR-Head 89f4a4b

Stand: 2026-11-30, temporärer frischer Checkout von `codex/offer-feed-unified`.

- Geprüfter Commit: `89f4a4b2d581cf6e4ba908ae8f9a098a64a48c5c`.
- PR #23 bleibt Draft und nicht mergebar: https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/23
- `npm ci` wurde im isolierten Checkout mit einem separaten temporären npm-Cache vervollständigt.
- `npm test`: 8/8 Testdateien erfolgreich, 0 Fehler.
- `node src/cli.mjs validate --config kaufda-parser.config.json`: fünf Märkte gültig.
- `git diff --check`: erfolgreich.
- Kein all-check gestartet; kein Parsercode, kein Feed, kein Merge und keine Veröffentlichung geändert.
- Die PR-Beschreibung nennt noch einen älteren Dokumentations-Head; die tatsächliche PR-Head-SHA ist oben maßgeblich.

Die fachliche Fünf-Markt-Abnahme bleibt offen: Lidl-Kartenabdeckung, ALDI-Vollabgleich, EDEKA-Seiten-/Foodabgleich, Netto-Kartenbindung und Kaufland-Seiten-/Kartenbindung sind nicht vollständig unabhängig belegt.
