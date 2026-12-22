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

| Zustand | Run-ID / Commit | Parserzeit (Definition oben) | Cachezustand je Markt | Fünf Märkte verifiziert | Gesamtfeed verifiziert |
| --- | --- | ---: | --- | --- | --- |
| kalt | noch nicht gemessen | offen | offen | offen | offen |
| warm | noch nicht gemessen | offen | offen | offen | offen |

Ein lokaler Fixture- oder Unit-Test kann diese Live-End-to-End-Aussage nicht ersetzen. Der 30-Sekunden-Zielwert ist erst nach zwei tatsächlichen `all-check`-Läufen auf der geänderten Workflowversion belegt. Externe Quellen, GitHub-Runnerzuteilung und Netzwerkantwortzeiten bleiben variable Voraussetzungen; ein harter Echtzeitvertrag ist mit GitHub-hosted Actions nicht zugesichert.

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
