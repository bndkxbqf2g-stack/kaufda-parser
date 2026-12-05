# GitHub-App-Dispatcher und Check-Run-Reporter

## Zweck

Der bestehende Dispatcher startet den erlaubten Workflow all-check direkt über die GitHub-App. Der neue Reporter stellt den zugehörigen Workflow-Lauf als GitHub-Check dar. Dadurch sind Start, Laufstatus und Abschluss in GitHub sichtbar, ohne Browser, TinyFish oder Zugangsdaten im Chat.

Der Reporter reagiert auf workflow_run-Ereignisse des Angebotsworkflows und aktualisiert denselben Check-Run bei requested, in_progress und completed. Die Zuordnung erfolgt über die GitHub-Run-ID als external_id.

## Berechtigungen

| Komponente | Erforderlich |
|---|---|
| GitHub-App | Actions: Read and write; Contents: Read; Checks: Read and write |
| Reporter-Workflow | actions: read; checks: write; contents: read |
| Dispatcher-Umgebung | GITHUB_APP_ID, GITHUB_APP_INSTALLATION_ID, GITHUB_APP_PRIVATE_KEY |

Der private Schlüssel gehört ausschließlich in den vorgesehenen Secret-Store oder eine geschützte Umgebungsvariable. Er wird weder ausgegeben noch protokolliert noch committed.

## Testen

Die Unit-Tests laufen mit:

    npm test

Ein echter Dispatcher-Start benötigt die drei Dispatcher-Variablen. Der Dispatcher bleibt auf das Repository, den Angebotsworkflow und scope=all-check begrenzt:

    npm run dispatch:github -- --ref codex/offer-feed-unified --target-date 2026-11-30

Der Check-Run ersetzt weder die fachliche Verify-Prüfung noch die unabhängige Fünf-Markt-Abnahme und entsperrt keine Veröffentlichung.

## Aktivierung

Der Reporter-Workflow wird wirksam, sobald seine Workflowdatei auf dem Standardbranch vorhanden ist. Der Branch enthält damit die Implementierung und kann über den bestehenden Draft-PR geprüft werden. Bis zur Aktivierung auf dem Standardbranch bleibt der fachliche All-check unverändert.
