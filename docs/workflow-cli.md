# Reproduzierbare Workflow-Diagnose

Die bestehenden Parserbefehle (`parse`, `merge`, `verify`) bleiben unverändert.
Für lokale Prüfungen stehen zusätzlich sichere, JSON-basierte Befehle bereit:

```sh
node src/cli.mjs status --json
node src/cli.mjs doctor --json
node src/cli.mjs ci diagnose --input run-snapshot.json
node src/cli.mjs audit page --file manual-audit/acceptance-2026-11-30.md --page 19
node src/cli.mjs docs verify --file WORK_IMPORT_STATUS.md
node src/cli.mjs docs append-status --message "..." --dry-run
node src/cli.mjs docs append-status --message "..." --write
node src/cli.mjs all-check --ref codex/offer-feed-unified --target-date 2026-11-30
```

`status`, `doctor`, `ci diagnose`, `audit page` und `docs verify` lesen nur
lokale Daten. `docs append-status` schreibt ausschließlich neue, deterministisch
benannte Ereignisse unter `manual-audit/events/`; ohne `--write` bleibt es ein
Dry-run und vorhandene Ereignisse werden nie überschrieben. `all-check` bleibt
ohne `--dispatch` ein Dry-run. Ein echter Start läuft ausschließlich über den
bestehenden GitHub-App-Dispatcher und benötigt dessen Umgebungsvariablen.

Die Befehle zeigen keine Secrets an und ersetzen weder die unabhängige
Prospektabnahme noch die Veröffentlichungssperre bei unvollständigen Märkten.
