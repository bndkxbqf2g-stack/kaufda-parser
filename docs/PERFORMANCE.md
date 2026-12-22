# Laufzeit und Betriebsgrenzen

Stand: 22.12.2026. Diese Messung trennt GitHub-Schedule-Verzug vom eigentlichen Parserlauf.

## Belegte Ausgangsmessung

Der zuletzt vollständig untersuchte Zeitplanlauf vor der Workflow-Optimierung war Actions-Lauf [#50850407825](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/50850407825), gestartet am 21.12.2026 um 16:49:08 UTC auf Commit `30d4840`. Der vorgesehene lokale Start war 08:15 Europe/Berlin; der Schedule-Start lag damit rund 9 Stunden 34 Minuten später. Das ist GitHub-Triggerlatenz und keine Parserverarbeitungszeit.

| Messabschnitt | Dauer | Beleg / Aussage |
| --- | ---: | --- |
| Workflow-Start bis Ende des letzten Marktjobs | ca. 87 s | Actions-Job-Zeitstempel; fünf Marktjobs liefen parallel |
| Workflow-Start bis Workflow-Ende | 118 s | Actions-Lauf #50850407825 |
| Quellenabruf Lidl | 9.717 ms | `timings.totalSourceMs` im verifizierten Feed-Artefakt |
| Quellenabruf ALDI | 5.122 ms | gleiches Artefakt |
| Quellenabruf EDEKA | 975 ms | gleiches Artefakt |
| Quellenabruf Kaufland | 5.054 ms | gleiches Artefakt |
| Netto | kein Ergebnis | offizieller Routingindex hatte für die Filial-ID keinen eindeutigen Prospekt; Fallback-Ansicht nicht sichtbar |

Der Lauf erreichte vier von fünf Marktresultaten, alle verfügbaren Märkte waren unvollständig, und der Feed wurde nicht veröffentlicht. Die Quellzeiten sind deshalb kein Beleg für Vollständigkeit oder Fehlerfreiheit. Vor den Quellaufrufen entfielen mehrere Sekunden auf Workflow-Gate, Setup und wiederholte Chromium-Installation. `test-and-validate` lief seriell vor den Marktjobs und dauerte rund 14 Sekunden. Die fünf Marktjobs starteten erst nach diesem Gate und installierten den Browser je Runner erneut.

## Umgesetzte Laufzeitänderung

- Alle fünf Marktjobs starten direkt nach der Scope-Auswahl. Tests, Konfigurationsprüfung und `npm audit` laufen daneben; die Veröffentlichung benötigt weiterhin einen erfolgreichen Prüfjob.
- npm-Pakete und Playwright-Chromium werden über `actions/cache` mit Betriebssystem- und Lockfile-Schlüssel wiederverwendet. Der PDF-Cache bleibt unverändert und ist nur eine Quellbeschleunigung, kein Ersatz für aktuelle Metadaten oder Gültigkeitsprüfung.
- Die Marktjobs bleiben getrennte parallele GitHub-Runner. Das vermeidet einen seriellen Fünf-Markt-Lauf; es bedeutet aber, dass jeder Markt einen eigenen Runner-Anlauf hat.

## Reproduzierbares End-to-End-Benchmarkverfahren

Für jeden Lauf müssen Commit, Workflow-Run-ID, Event, Planungstag, alle fünf Cache-Treffer/Fehltreffer, Status jedes Marktjobs und die tatsächlichen Step-Zeitstempel festgehalten werden.

1. Einen nicht veröffentlichenden `all-check`-Lauf auf einem sauberen Code-Commit ausführen. Für einen **kalten** Lauf den Zustand der Actions-Caches dokumentieren; falls der Cache bereits getroffen wurde, darf der Lauf nicht als kalt bezeichnet werden.
2. Einen zweiten identischen Lauf für den **warmen** Cache ausführen und die fünf `actions/cache`-Ergebnisse pro Job prüfen.
3. Als Parser-End-to-End-Zeit die Zeit vom frühesten Start der fünf Schritte **Markt erfassen** bis zum spätesten Ende von **Marktergebnis prüfen** verwenden. Das schließt die fünf parallelen Quellläufe und ihre Marktvalidierung ein, aber nicht die vorgelagerte GitHub-Schedule-Wartezeit.
4. Zusätzlich Workflow-Start bis zum letzten Marktjob und Schedule-Zeit bis Workflow-Start angeben. Diese Werte beantworten andere Fragen und dürfen nicht mit der Parserzeit vermischt werden.
5. Für Korrektheit müssen alle fünf Marktartefakte vorhanden und ihre `verify`-Schritte erfolgreich sein. Danach muss `verify-feed` den Gesamtvertrag erfolgreich prüfen. `incomplete` darf nicht zu `complete` umetikettiert werden; ein fehlender Markt ist ein offener Fehler, kein Null-Angebot.

## Ergebnis nach Workflowänderung

Zwei echte nicht veröffentlichende `all-check`-Läufe auf Commit `30597c1d796c957a83069aa0609dacb1159a8fdf` liefen am 22.12.2026. Als Markt-E2E-Zeit gilt der früheste Start von **Markt erfassen** bis zum spätesten Ende von **Marktergebnis prüfen** bzw. der abschließenden Marktfehlerdiagnose für Netto.

| Cachezustand | Run-ID | Start Verarbeitung | Ende letzter Marktprüfung/-diagnose | Markt-E2E | Workflow-Start bis Ende Marktphase | Gesamtlauf | Ergebnis |
| --- | --- | --- | --- | ---: | ---: | ---: | --- |
| Chromium kalt | [#50964114989](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/50964114989) | 03:34:04Z | 03:34:20Z | **16 s** | 58 s | 88 s | 4/5 Marktprüfungen erfolgreich; Netto fehlgeschlagen |
| Chromium warm | [#50964542117](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/50964542117) | 03:36:45Z | 03:37:00Z | **15 s** | 51 s | 80 s | 4/5 Marktprüfungen erfolgreich; Netto fehlgeschlagen |

Der erste Lauf hatte für alle fünf Jobs einen Playwright-Cache-Fehltreffer. Chromium-Download und Entpacken dauerten je Job 7–10 Sekunden; genau ein paralleler Job konnte den gemeinsamen Cache erstmals speichern. Im zweiten Lauf stellten alle fünf Jobs den Playwright-Cache wieder her; `playwright install chromium` dauerte je Job ungefähr eine Sekunde. Die PDF-Caches waren in beiden Durchläufen gemischt: vier Treffer und ein Fehltreffer (EDEKA). Die Messung ist daher ausdrücklich ein kalter/warm **Browsercache**-Vergleich, kein vollständig kalter beziehungsweise warmer Datenquellenzustand.

Der Gesamtfeed wurde in beiden Läufen gegen den Vertrag geprüft und als `incomplete` ausgewiesen. Im warmen Lauf meldete er 546 Lebensmittelangebote, 305 planungsbereite Angebote und fünf unvollständige Märkte; als fehlender Markt war `Netto-Thuengersheim` ausgewiesen. `publish` wurde übersprungen. Die beiden Läufe belegen die 30-Sekunden-Laufzeit für den Marktverarbeitungsabschnitt, aber **nicht** das Ziel „fünf Märkte fehlerfrei“: Netto lieferte keinen Datensatz, weil der offizielle HZ52-Routingindex für Filial-ID 4371 keinen Eintrag enthält und die KaufDA-Fallback-Angebotsansicht nicht sichtbar war. Der Lauf darf deshalb nicht als vollständiger Fünf-Markt-Erfolg gewertet werden.

Eine unabhängige öffentliche Leseprüfung des [Netto-HZ52-Routingindex](https://scripts.publitas.com/netto-online/custom-routing/hz52.json) am 22.12.2026 um 03:41 UTC bestätigte HTTP 200 und 2.461 Filialschlüssel; `4371` war nicht enthalten. Damit ist der aktuelle Netto-Blocker eine fehlende Filialroute in der Quelle, nicht ein Parserfehler bei der JSON-Auswertung. Es gibt keinen Beleg, dass eine andere Filiale oder ein allgemeiner Prospekt für Thüngersheim gilt.

Der offizielle Filiallink des Nutzers wurde erneut geprüft. Die verfügbare Webkopie der [Filialseite Thüngersheim](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371) ist laut Webwerkzeug vier Monate alt und daher kein aktueller Laufzeitbeleg. In dieser Kopie zeigt „Digitaler Wochenprospekt“ auf einen Filialpfad auf `wochenprospekt.netto-online.de` mit `storeid=4371`; der alte Pfad gehört nicht zur Zielwoche und darf nicht übernommen werden. Der direkte VPS-Abruf der Seite erhielt zuvor HTTP 403, was nur eine Zugriffssperre dieser Abrufumgebung belegt.

Der Resolver prüft nun neben dem wochengenauen Publitas-Routingindex parallel auch die konfigurierte offizielle Netto-Filialseite. Nur ein dort verlinkter Prospektpfad mit exakt passender `storeid`, aktuellem `HZ`-Wochenpräfix und einem Viewer, dessen PDF-Seitenzahl sowie Gültigkeitsbereich den Planungstag bestätigen, kann den fehlenden Indexeintrag ersetzen. Alte, fremde oder mehrdeutige Pfade bleiben ausgeschlossen. Die Regressionstests decken diesen Pfad und die Fail-closed Regeln ab. Diese Änderung macht die Ermittlung dynamisch; sie beweist noch nicht, dass die Live-Seite aus GitHub Actions abrufbar ist oder heute einen aktuellen Link für 4371 liefert. Diese Laufzeitmessung folgt nach dem Branch-Update.

Externe Quellen, Runnerzuteilung und Netzwerkantwortzeiten bleiben variable Voraussetzungen; ein harter Echtzeitvertrag ist mit GitHub-hosted Actions nicht zugesichert. Die Schedule-Wartezeit ist nicht in der 15-/16-Sekunden-Marktzeit enthalten.

## Architekturvergleich

| Option | Möglicher Vorteil | Grenze / Entscheidung |
| --- | --- | --- |
| Bestehende fünf GitHub-hosted Marktjobs | echte Parallelität, kein zusätzlicher Infrastrukturbedarf | Jobzuteilung, Netzwerk und Actions-Schedule sind nicht hart zeitgebunden; Caches verbessern nur Setup und wiederverwendbare Quelldateien |
| Tests parallel zu Quellenläufen | entfernt das bisherige serielle Test-Gate aus dem kritischen Parserpfad | Veröffentlichung bleibt hinter Tests, Angebotsprüfung und Review geschützt |
| Vorabruf / HTTP- oder PDF-Cache | vermeidet wiederholte Transfers, wenn exakt dieselbe aktuelle Quelle erneut verwendet wird | tägliche neue Ausgabe, Hash-/Datum-/Standortprüfung und Quellenfehler verlangen frische Abrufe; alte Daten dürfen keinen fehlenden Prospekt kaschieren |
| Direkte Händler-APIs | kann HTML-/Browserarbeit sparen, falls ein dokumentierter öffentlicher Endpunkt dieselben sichtbaren Prospektkarten und Standortbelege liefert | vorhandene offizielle Quellen werden bereits je Markt genutzt; undokumentierte/private APIs oder nicht sichtbare Produktkataloge sind kein zulässiger Ersatzbeleg |
| Always-on VPS mit warmem Prozess/Chromium | könnte Runner-Anlauf und Browserinstallation verringern | im Repository ist kein verwalteter Actions-Runner oder freigegebener Parserdienst nachgewiesen. Ein neuer Dienst, Geheimnisse, Wartung und Rückfallpfad wären zusätzliche Betriebsänderungen; hier nicht aktiviert |
| Weiterer GitHub-Hosted Runner / Containerimage | vorinstallierter Browser kann cold setup reduzieren | zusätzliche Runner sind kostenpflichtig oder benötigen eine eigene Runner-Infrastruktur; ein Container zieht bei jedem Lauf weiterhin Netzwerk/Runner-Anlauf nach sich |

Die Schedule-Verzögerung ist eine separate GitHub-Plattformgrenze. GitHub dokumentiert, dass `schedule` bei hoher Last verzögert werden kann und einzelne Warteschlangenläufe entfallen können ([Scheduled workflow events](https://docs.github.com/en/actions/reference/workflows-and-actions/events-that-trigger-workflows), [Workflow troubleshooting](https://docs.github.com/en/actions/how-tos/troubleshoot-workflows)). Eine Anpassung der Parserparallelität kann diesen Abstand nicht begrenzen. Ein externer präziser Scheduler wäre ein eigener Betriebsweg und wurde nicht eingerichtet.

Ein selbst gehosteter Runner müsste dauerhaft laufen, GitHub erreichen und vom Projekt gewartet werden ([Self-hosted runners](https://docs.github.com/en/actions/reference/runners/self-hosted-runners)). Im Repository ist kein solcher Runner belegt; ein vorhandener VPS-Desktop allein ist kein Nachweis eines eingerichteten, abgesicherten Actions-Runners. Deshalb ist die VPS-Option untersucht, aber nicht aktiviert.
