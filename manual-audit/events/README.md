# Append-only Prüfevents

Kleine, unveränderliche JSON-Ereignisse ergänzen die große Übergabedatei,
ohne deren frühere Belege umzuschreiben. Der CLI-Befehl

```sh
node src/cli.mjs docs append-status --message "..." --dry-run
node src/cli.mjs docs append-status --message "..." --write
```

erzeugt bei `--write` eine Datei mit deterministischer SHA-256-ID. Existierende
Ereignisse werden nicht überschrieben; ein identischer Aufruf ist idempotent.
Keine privaten Chat-, Sitzungs- oder Nutzerdaten in diese öffentlichen Dateien
schreiben.
