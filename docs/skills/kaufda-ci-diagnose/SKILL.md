# kaufda-ci-diagnose

## Zweck

Fehlgeschlagene GitHub-Actions anhand von Run-ID, Head-SHA, Jobs, Logs und
Artefakten diagnostizieren, ohne vorschnelle Codeänderung oder Neustart.

## Regeln

- Run, Branch und geprüften Code-Commit exakt trennen.
- Technische Verifikation nicht als Prospektvollständigkeit ausgeben.
- Artefakte und fehlende Diagnosedaten ausdrücklich benennen.
- Erst nach belegter Ursache eine kleine Folgeänderung vorschlagen.

Der lokale CLI-Befehl `ci diagnose` liest ausschließlich einen bereitgestellten
JSON-Snapshot; er ruft GitHub nicht selbst auf und startet keinen Lauf.
