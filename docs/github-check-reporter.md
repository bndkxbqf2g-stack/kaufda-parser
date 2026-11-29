# GitHub-Check-Run-Reporter

Der Reporter stellt jeden Lauf von KaufDA-Angebote aktualisieren als idempotenten GitHub-Check dar. Er reagiert auf requested, in_progress und completed und ordnet den Check über die Actions-Run-ID zu.

## Berechtigungen

Der Reporter-Workflow benötigt:

- actions: read
- checks: write
- contents: read

Für den externen GitHub-App-Dispatcher bleiben Actions: Read and write, Contents: Read und Checks: Read and write erforderlich. Der private App-Schlüssel gehört ausschließlich in den Secret-Store des Dispatchers und wird nicht im Repository gespeichert.

## Sicherheit

Der Reporter verwendet nur GITHUB_TOKEN aus dem Workflow. Er liest keine Zugangsdaten aus dem Quellcode, protokolliert keine Tokens und verändert weder Feeddaten noch fachliche Veröffentlichungssperren.

## Prüfung

Die Tests laufen mit:

    npm test

Der Check ersetzt keine Parser- oder Feed-Verifikation und hebt keine unvollständige Fünf-Markt-Abnahme auf.
