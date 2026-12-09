# kaufda-security

## Zweck

Secrets, GitHub-App-Dispatcher, SSH-, VPS- und Workflow-Berechtigungen prüfen.

## Regeln

- Private Schlüssel und Tokens ausschließlich aus Umgebungsvariablen oder einem
  Secret-Store lesen; niemals ausgeben, loggen oder committen.
- Der Dispatcher darf ausschließlich den festgelegten Repository-Workflow mit
  `scope=all-check` starten. `all-check` im CLI läuft standardmäßig als
  Dry-run; ein echter Start verlangt `--dispatch`.
- Keine Merge- oder Publish-Funktion hinzufügen.
- Fehlertexte müssen Geheimnisse redigiert lassen.
