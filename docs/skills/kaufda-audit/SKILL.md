# kaufda-audit

## Zweck

Unabhängige Prüfung eines Händlerprospekts gegen die Parserausgabe. Diese
Spezifikation ist repository-lokal; sie ersetzt keine Codex-Runtime-Skill.

## Ablauf

1. Quelle, Filiale, Ausgabezeitraum und unveränderte Quelldatei mit Hash sichern.
2. Seitenweise eine Soll-Liste sichtbarer Angebotskarten mit Produkt, Packung,
   Normal-/Aktionspreis, Bedingungen und Seiten-/Kartenbeleg erstellen.
3. Parserkarten erst danach vergleichen; fehlende, zusätzliche und falsch
   gebundene Karten einzeln erfassen.
4. Nonfood ausschließen und mehrdeutige Karten als `needs-review` belassen.
5. Ereignisse append-only unter `manual-audit/events/` dokumentieren.

## Abnahme

Eine technische Schema- oder Verify-Prüfung ersetzt keine unabhängige
Seiten-/Kartenabdeckung. Keine Veröffentlichung bei unvollständigem Markt.
