# Sicherer GitHub-App-Dispatcher

`src/github-app-dispatcher.mjs` startet ausschließlich
`.github/workflows/kaufda-offers.yml` im Repository
`bndkxbqf2g-stack/kaufda-parser`. Er fordert mit einem kurzlebigen RS256-JWT
ein Installationstoken an, prüft `workflow_dispatch`, übermittelt `ref`,
`scope=all-check` und `target_date` und wartet auf die zugehörige Run-ID.
Merge- und Veröffentlichungsoperationen sind nicht enthalten.

## Sichere Konfiguration

Die drei Werte werden ausschließlich als Umgebungsvariablen gelesen:

- `GITHUB_APP_ID=5982987`
- `GITHUB_APP_INSTALLATION_ID=187263900`
- `GITHUB_APP_PRIVATE_KEY` (vollständiger PEM-Schlüssel)

Lokal dürfen sie nur in einer geschützten Shell oder einem Secret-Store gesetzt
werden, niemals in `.env`, Git-Dateien, Chatnachrichten oder Logs. Für eine
automatisierte Ausführung gehören sie in die verschlüsselten GitHub-Repository-
oder Environment-Secrets unter **Settings → Secrets and variables → Actions**.
Der private Schlüssel wird nicht ausgegeben oder persistiert.

```sh
GITHUB_APP_ID=5982987 \
GITHUB_APP_INSTALLATION_ID=187263900 \
GITHUB_APP_PRIVATE_KEY="$APP_PRIVATE_KEY" \
npm run dispatch:github -- --ref codex/offer-feed-unified --scope all-check --target-date 2026-11-30
```

Bei Erfolg gibt das Programm ausschließlich eine JSON-Zeile mit `workflowId`,
`runId` und `runUrl` aus. Fehlermeldungen enthalten keine Tokens oder Schlüssel.

