# Laufzeit und Betriebsgrenzen

Stand: 22.12.2026. Ziel ist, die fünf konfigurierten Märkte nach Beginn der Verarbeitung innerhalb von 30 Sekunden zu erfassen und vollständig zu validieren. Die Messung trennt diese Verarbeitungszeit von Scheduler- und Runner-Anlaufzeit.

## Architekturänderung

Der Workflow startet die fünf Marktprozesse parallel auf einem GitHub-hosted Runner. Zuvor lagen die Märkte auf fünf Matrix-Jobs; dadurch kamen Runner-Zuteilung und unterschiedliche Setup-Zeiten zur kritischen Pfadzeit hinzu. Jetzt teilen die Prozesse npm-/Chromium-Setup und laufen gleichzeitig. Tests, Konfigurationsprüfung und `npm audit` laufen parallel zur Marktphase. Ein gemeinsamer PDF-Cache kann bei einem warmen Lauf bereits geladene Quelldateien wiederverwenden; Cacheinhalt ersetzt keine Prüfung von Quelle, Standort, Ausgabe und Gültigkeit.

Für Netto bestimmt der Parser den Pfad je Planungstag. Er berechnet die passende HZ-Woche, fragt den offiziellen Publitas-Routingindex und die konfigurierte Filialseite parallel ab und akzeptiert bei fehlendem Indexeintrag nur einen eindeutigen aktuellen Wochenlink mit `storeid=4371`. Bei HTTP-Fehler wird die offizielle Filialseite zusätzlich mit Playwright versucht. Viewer, PDF-Metadaten, Seitenzahl und Gültigkeit müssen zum Planungstag passen. Alte oder mehrdeutige Pfade werden nicht geraten.

## End-to-End-Messung

Die folgenden echten `all-check`-Läufe verwenden denselben PR-Commit `11c7e6a2929a795bda4fa4323a4543742d11f277`. Verarbeitungszeit ist `MARKET_BATCH_START` bis `MARKET_BATCH_END` im Batch-Prozess, also einschließlich aller fünf parallelen Parser und ihrer Verifikation. Workflow-Schedulerlatenz und Runner-Provisionierung sind davon getrennt.

| Cachemodus | Lauf | Start Batch | Ende Batch | Marktphase | Cachebeleg | Resultat |
| --- | --- | --- | --- | ---: | --- | --- |
| kalt | [#50977383205](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/50977383205) | 05:04:00.829Z | 05:04:14.289Z | **13,460 s** | npm-/Playwright-/PDF-Cache-Wiederherstellung übersprungen; `npm ci` und Chromium-Installationsschritt liefen | 4/5 parse- und verifiziert; Netto fehlgeschlagen |
| warm | [#50977020055](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/50977020055) | 04:55:16.395Z | 04:55:30.310Z | **13,915 s** | npm, Browser und gemeinsamer PDF-Cache getroffen; PDF-Cache ca. 167 MB | 4/5 parse- und verifiziert; Netto fehlgeschlagen |

Die kalte Verarbeitung dauerte 13,46 Sekunden und die warme 13,915 Sekunden. Beide lagen unter 30 Sekunden für die **Verarbeitungsphase**. Diese Messungen sind einzelne Läufe auf GitHub-hosted Ubuntu; sie beweisen keine harte tägliche Frist bei jeder Netz- und Runner-Situation. Die Cachemodi sind reproduzierbar, doch die Quellen können sich zwischen Tagen ändern.

Im kalten Lauf startete der Batch etwa 14 Sekunden nach Jobbeginn. Der Ablauf im Workflow insgesamt dauerte deutlich länger als 30 Sekunden, weil Checkout, Node-Setup, `npm ci`, Chromium-Installationsschritt, Artefakttransport, Feedprüfung und Review-Bericht außerhalb des Batch-Zeitfensters liegen. Der tägliche `schedule`-Start ist nochmals getrennt: ein Lauf vom 21.12.2026 sollte um 08:15 Europe/Berlin laufen, startete laut Actions-Zeitstempel aber erst um 16:49:08 UTC, rund 9 Stunden 34 Minuten später. GitHub dokumentiert, dass Schedule-Läufe verzögert oder bei hoher Last ausgelassen werden können. Parserparallelität kann das nicht begrenzen.

## Korrektheit und Netto

Der kalte Lauf #50977383205 führte `test-and-validate`, `verify-feed` und `parser-review-report` erfolgreich aus. Der Feed-Vertrag meldete jedoch `marketCount=4`, `expectedMarketCount=5`, fehlend `Netto-Thuengersheim`, `incompleteMarketCount=5` und `completenessStatus=incomplete`. Er enthielt 546 Lebensmittelangebote (305 planungsbereit, 241 in Prüfung). `publish` wurde übersprungen. Ein erfolgreiches Vertragsprüfprogramm bedeutet hier, dass der unvollständige Zustand korrekt erkannt wurde; es ist kein Nachweis vollständiger Prospekterfassung.

Der offizielle HZ52-Routingindex lieferte HTTP 200, enthielt aber keinen Schlüssel `4371`. GitHub Actions erhielt beim Abruf der offiziellen [Netto-Filialseite Thüngersheim](https://www.netto-online.de/filialen/thuengersheim/am-strassacker-1/4371) HTTP 403, auch mit Playwright. Eine verfügbare Webkopie war mehrere Monate alt und zeigte einen historischen Prospektpfad; der Parser verwendet ihn nicht. Der KaufDA-Fallback war nicht sichtbar. Ein anderer offizieller, aktueller Prospektbeleg für genau diese Filiale wurde nicht gefunden.

Damit entscheidet der Parser selbst, welcher Pfad aktuell ist, wenn die offizielle Seite oder der Routingindex lesbar ist. Mit der derzeitigen 403-Antwort aus dem Actions-Netz kann er keine aktuelle Netto-Quelle belegen und bleibt fail-closed. Die 30-Sekunden-Zeit ist erreicht, das Gesamtziel „fünf Prospekte fehlerfrei“ aber nicht.

## Geprüfte Alternativen

| Ansatz | Befund |
| --- | --- |
| Fünf Matrix-Jobs | Frühere Messungen zeigten rund 30,6 s kalt und 14,7 s warm, mit Runner-Zuteilung als zusätzlichem kritischen Pfad. Durch den gemeinsamen Batchrunner ersetzt. |
| Gemeinsamer Runner mit fünf Kindprozessen | Umgesetzt und in den kalten/warmen Läufen gemessen. Keine Runner-Zuteilung je Markt; alle Ergebnisse werden einzeln verifiziert. |
| Cache/Vorababruf | npm, Playwright und PDFs werden wiederverwendet. Er spart Setup/Transfer, kann aber keine Aktualität belegen oder fehlende Netto-Routen ergänzen. Cold-Modus überspringt Cache-Wiederherstellung. |
| Offizielle Händlerdatenquellen | Bestehende marktbezogene Quellen bleiben maßgeblich. Für Netto fehlt der Branch-Routing-Eintrag, die Filialseite ist für Actions gesperrt. Kein anderer belegter öffentlicher Endpunkt liefert dieselbe standortgebundene aktuelle Evidenz. |
| KaufDA-Fallback | Im beobachteten Lauf keine sichtbare passende Angebotsansicht; daher nicht als Ersatzquelle verwendbar. |
| Bezahlte Drittanbieter-API | Recherche ergab eine unabhängige API, die einen bezahlten Schlüssel und Guthaben voraussetzt. Sie ist keine offizielle Quelle und wurde nicht eingebaut. |
| Warm gehaltener Browser/Prozess auf VPS | Im Projekt ist kein verwalteter Actions-Runner oder freigegebener Parserdienst belegt. Ein dauerhafter Dienst würde Betrieb, Überwachung und Zugangsdaten erfordern und löst den belegten Quellen-403 nicht automatisch. Nicht eingerichtet. |
| Größerer/weiterer Hosted Runner | Kann Setupzeiten verändern, garantiert weder Schedulerstart noch Händlerantworten und behebt den Netto-403 nicht. Keine zusätzliche Runner-Infrastruktur aktiviert. |

GitHub-hosted Actions kann den Schedulerstart nicht auf 30 Sekunden garantieren. Ein selbst gehosteter Runner müsste dauerhaft laufen, GitHub erreichen und gewartet werden; ein vorhandener VPS-Desktop allein ist kein Nachweis eines eingerichteten, abgesicherten Runners. Es wurde kein Dienst, Timer oder Parserworkflow aktiviert.

## Reproduzierbare Prüfung

- Kaltlauf: `workflow_dispatch`, `scope=all-check`, `cache_mode=cold`.
- Warmlauf: danach derselbe Commit mit `scope=all-check`, `cache_mode=warm`; Cachetreffer in den Joblogs prüfen.
- E2E-Marktzeit: Batch-Startmarker bis Batch-Endmarker, nicht Schedulerlatenz, nicht Runner-Provisionierung und nicht vollständige Workflowdauer.
- Korrektheit: alle fünf Marktartefakte und Einzelverifikationen müssen erfolgreich sein; anschließend muss die Gesamtfeedprüfung `complete` melden. `incomplete`, fehlende Märkte oder Prüfangebote dürfen nicht als vollständiger Erfolg gelten.
- Die zwei Läufe oben sind ein aktueller Benchmarkbeleg, keine Garantie über zukünftige Netz-, Quellen- oder Runnerbedingungen.
