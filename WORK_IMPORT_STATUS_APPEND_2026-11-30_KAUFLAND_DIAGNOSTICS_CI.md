# WORK_IMPORT_STATUS_APPEND — Kaufland Diagnose-Metrik CI-Korrektur

Branch: codex/offer-feed-unified
Fehlerlauf: https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46491294804
Fehlerursache: Der Regressionstest erwartete offerCountByPdfPage im Kaufland-Marktobjekt, die erste Implementierung hatte das Feld versehentlich im Lidl-Zweig angehängt. Der Testlauf meldete 144/145 Tests erfolgreich.

Korrektur-Commit: e6570e164b3cfa7c7ce4e065c7f68b0c0f33fca4
Folgelauf: https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46491560629 — success.

Die Diagnosemetrik zählt nun Kaufland-Angebote je physischer PDF-Seite, ohne Freigaberegeln zu lockern. Kein all-check, kein Merge und kein Publish.