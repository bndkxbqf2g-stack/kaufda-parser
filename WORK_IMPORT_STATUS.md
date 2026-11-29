# Work-Import-Status

Stand: 2026-11-29  
Repository: `bndkxbqf2g-stack/kaufda-parser`  
Pull Request: #12 (Draft)  
Branch: `codex/offer-feed-integration`  
PR-Code zuletzt geprüft in Commit `eec3e4c48585b953783d6aa897919dab954f0287`; nachfolgender Commit `98479d5ae59f13af40c2a5ce0b30a675e6e87643` enthält nur dieses Protokoll.

## Erledigt

- Die Freigabegrenze bleibt streng: `planningStatus=ready` verlangt `classification=food` und `confidence=high`; `nonfood` wird aus dem Lebensmittelfeed abgewiesen.
- Die Testfälle belegen nun explizit die Klassifikation für Hirschbraten, Smoothie und Bio-Gurken. Die sichtbaren Lebensmittelbezeichnungen werden durch die gemeinsamen Food-Terme erkannt.
- PR-CI-Läufe [46203688560](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46203688560) und [46203822173](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/46203822173) sind erfolgreich; `npm test` bestanden (72 Tests).
- PR #12 blieb Draft; die vollständige Fünf-Markt-Abnahme ist weiterhin separat erforderlich.

## Prüfstand und offene Punkte

- Der lokale Arbeitsordner `/workspace/kaufda-offer-evidence` ist ein abweichender, nicht sauberer Checkout (HEAD `6d4671f1672b946b1f1f4f75d9c6dbb187464a79`) mit zusätzlichen lokalen Änderungen. Sein Testlauf ist daher kein PR-Test: 78 bestanden, 2 fehlgeschlagen (Lidl-Alternativgrößen und Gesamtprüfung). Nicht in PR #12 übernommen.
- Die PR-Branch-Konfiguration wurde mit dem verfügbaren Projekt-CLI validiert: gültig, 5 Märkte. Das CLI stammt aus dem abweichenden lokalen Checkout; PR #12 ändert keine CLI- oder Konfigurationsdateien.
- Der vorhandene historische Feed `generated/offers.json` scheitert bei `verify`: 271 `ready`-Klassifikationsverstöße (darunter 18 Nonfood-Karten) sowie 448 abgelaufene Angebote. Das ist der erwartete alte Feedzustand; es wurde kein Ersatzfeed erzeugt oder veröffentlicht.
- Es gibt in dieser eng begrenzten PR-Aufgabe keine offene fachliche Entscheidung, die Nutzerintervention erfordert. Offene Abnahme: vollständiger Fünf-Markt-Vergleich.

## Änderungen in PR #12

- `src/index.mjs`: Food-Klassifikation ergänzt um sichtbare Produktbegriffe `hirschbraten`, `smoothie` und `gurken`.
- `tests/parser.test.mjs`: ready-Fälle prüfen jetzt ausdrücklich `food/high`; CI bestätigt Erzeugungs- und Verify-Sicherheitsregression.


## Konfliktregister: erster 10er-Bündelstand

Stand der Prüfung: main `e1640209d68023debd37823e1564784b2b641b62`; Draft-PR #12 `f39fda3a21c9e988a6d1b45adf66ded6a55710cc`. Die Punkte sind Abweichungen zwischen festgelegtem Ziel und aktuellem Repo- oder Feedstand; sie sind keine zehn offenen Produktentscheidungen. Bereits erteilte Vorgaben werden als solche übernommen. Private Chat- oder Sitzungsinhalte sind hier nicht abgelegt.

1. **Food-Sicherheitsgrenze noch nicht in main** — main enthält die PR-Änderung nicht, PR #12 bleibt Draft bis zur separaten Fünf-Markt-Abnahme. **Nächster Schritt:** Sicherheitsfix nach dieser Abnahme integrieren; bis dahin main nicht als sicherheitsgeprüft ausgeben. Beleg: [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12), [Freigabelogik](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/src/index.mjs).

2. **Lokaler Checkout weicht vom GitHub-PR ab** — `/workspace/kaufda-offer-evidence` steht auf einem anderen Commit mit nicht eingecheckten Dateien; dortige Tests hatten zwei zusätzliche Fehlschläge, während PR-CI erfolgreich ist. **Nächster Schritt:** Änderungen einzeln inventarisieren und nur ausdrücklich passende Commits übernehmen. **Klärungsbedarf:** falls die lokale Kopie erhalten oder verworfen werden soll, vor einer Zusammenführung entscheiden. Beleg: oben protokollierter lokaler HEAD und PR-CI.

3. **Gespeicherter Feed ist nicht mehr verifizierbar** — der historische `generated/offers.json` enthält 271 ready-Klassifikationsverstöße, darunter 18 Nonfood-Angebote, und 448 abgelaufene Angebote. **Nächster Schritt:** nächsten regulären, validierten Lauf abwarten; keine Datei als aktuell bewerben, bevor verify erfolgreich ist. Beleg: Verify-Prüfung dieses Arbeitsstands und [HANDOFF.md](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/HANDOFF.md).

4. **Offizielle Prospektquellen fehlen im Hauptpfad** — main verwendet in der Konfiguration KaufDA-Such-URLs; der Kollektor fällt standardmäßig auf `tiles` zurück. Die gewünschte offizielle Händlerquelle mit KaufDA als markiertem Ersatz ist damit noch nicht umgesetzt. **Nächster Schritt:** ALDI als erste offizielle Quelle integrieren und belegen, danach marktweise fortsetzen. Beleg: [Konfiguration](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/kaufda-parser.config.json), [Kollektor](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/src/index.mjs).

5. **Fünf-Markt-Vollständigkeit bleibt unbelegt** — PR-CI prüft Parserregressionen, nicht die vollständige Referenzabdeckung aller fünf Prospekte. Es fehlen marktweise gezählte, von Hand geprüfte Seiten mit erkannten und übersehenen Angebotskarten. **Nächster Schritt:** die separate Abnahme je Markt mit mindestens einer vollständigen Referenzseite und gezielten App-/Mehrpreisfällen dokumentieren. Beleg: Draft-Abnahmegrenze in [PR #12](https://github.com/bndkxbqf2g-stack/kaufda-parser/pull/12).

6. **Nicht verfügbares Prospekt wird als Marktfehler behandelt** — fehlendes Suchergebnis oder Prospekt-Tab wirft derzeit einen Fehler; das kann den Gesamtjob rot machen, obwohl kein Prospekt veröffentlicht wurde. Ziel ist ein sichtbarer Status „nicht verfügbar“, ohne den Workflow technisch scheitern zu lassen oder einen unvollständigen Feed zu veröffentlichen. **Nächster Schritt:** den fachlichen Verfügbarkeitsstatus getrennt von Netzwerk-/Navigationsfehlern abbilden und die Veröffentlichungsbedingung weiter an Vollständigkeit binden. Beleg: `runParser()` in [src/index.mjs](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/src/index.mjs).

7. **Zieldatum für nächste Einkaufswoche fehlt im main-CLI** — Gültigkeit wird relativ zum Laufzeitpunkt ausgewertet; ein expliziter Wochenstichtag in Europe/Berlin ist im Haupt-CLI nicht verfügbar. Das passt nicht zur Vorgabe, am Wochenende bereits ab Montag gültige lokale Prospekte zu wählen. **Nächster Schritt:** `--date` durch Auswahl, Extraktion und Verify durchreichen und Wochenend-/Zeitzonenregressionen ergänzen. Beleg: [CLI](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/src/cli.mjs), Datumsbehandlung in [src/index.mjs](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/src/index.mjs).

8. **Kaufland-Filiale ist nicht exakt abgesichert** — Konfiguration und Such-URL sind auf Zellingen zentriert; die erwartete Filiale Langfeld ist nur als Würzburg eingetragen. Eine andere Würzburger Filiale kann daher die reine Ortsprüfung passieren. Zieladresse ist Industriestraße 3–5; Nürnberger Straße ist eine andere Filiale. **Nächster Schritt:** Adresse/Filialkennung sichtbar prüfen und Fehlzuordnung als mismatch behandeln. Beleg: [Kaufland-Konfiguration](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/kaufda-parser.config.json), [Standortprüfung](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/src/index.mjs).

9. **Payback-Punkte je Produkt haben keinen Geldwert im Feed** — Schema und Ausgabe enthalten Programm-/Aktivierungsfelder, aber keine eindeutig berechneten erhaltenen Punkte oder deren Euro-Gegenwert. Die gewünschte Kaufentscheidung nach geldwertem Vorteil ist so nicht nachvollziehbar. **Nächster Schritt:** Punktebasis, Multiplikator und Umrechnung transparent modellieren; Aktivierungs- und Einkaufsbedingungen am selben Angebot halten. Beleg: [Feed-Schema](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/schemas/vorratskompass-offers-v1.schema.json).

10. **Einkaufsweite Punkteaktionen fehlen als Planungswert** — der Vertrag bildet einzelne Angebote ab und enthält keine Warenkorb-Aktion wie 5x/10x Punkte auf den ganzen Einkauf. Deshalb kann ein Prozent-/Punktebonus für einen geplanten Gesamtbetrag nicht mitgerechnet werden. **Nächster Schritt:** als separate, bedingte Korbaktion modellieren und erst nach Eingabe von Warenkorbwert und Teilnahmebedingungen bewerten. Beleg: [Feed-Schema](https://github.com/bndkxbqf2g-stack/kaufda-parser/blob/main/schemas/vorratskompass-offers-v1.schema.json).

