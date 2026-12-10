# EDEKA-App-Höchstmenge von Packungsgröße trennen – 2026-12-10

## Belege

- Nicht veröffentlichender Fünf-Märkte-Lauf: [GitHub Actions Run #48482719793](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/48482719793), Zieltag `2026-12-10`, Parser-Head `daf7c5057d1df3b2c14b0d0a72e9738a5aff83c1`.
- Der EDEKA-Review-Kandidat `Kaki „Rojo Brillante“` enthielt `packSize="3 Stück"`, während das sichtbare Textfeld „Höchstabgabemenge zum App Preis: 3 Stück, Stück“ lautete. `purchaseLimitText` war nicht gesetzt.
- Derselbe Kandidat wurde mit `Kein ausreichendes Lebensmittelmerkmal sichtbar` als unsicher klassifiziert. Auf der offiziellen EDEKA-Seite steht er im Abschnitt „Obst & Gemüse“; ein fokussierter Regressionstest reproduziert die Einstufung `uncertain`.
- Die offizielle EDEKA-Angebotsseite für Zellingen weist den Zeitraum 07.12.2026–12.12.2026 aus und zeigt dieselbe Karte mit der App-Obergrenze „3 Stück“ und der separaten Verkaufseinheit „Stück“: https://www.edeka.de/maerkte/023738/angebote/#angebot-6c38efbb-adce-4456-8e9d-d4e4e12fd0e4

## Änderung

Der EDEKA-Extractor hängt den sichtbaren Höchstabgabemengen-Text an die App-Preisbedingungen. Die Angebotsnormalisierung lässt diese Mengenbegrenzung bei der Packmaßsuche aus, sodass sie nicht als drei Stück Packungsgröße interpretiert wird. Preis-/App-Limit-Beleg bleibt separat erhalten. Ergänzend wird `Kaki` als eindeutiges Obstmerkmal erkannt, sodass der offizielle Review-Kandidat nicht wegen des fehlenden Lebensmittelbegriffs unsicher bleibt.

Regressionstest in `tests/edeka-official.test.mjs`: sichtbare Stückware ergibt `packSize="1 Stück"`, `packSizeValue=1` und `purchaseLimitText="3 Stück zum App-Preis"`; der Kaki-Kandidat wird als `food` mit hoher Sicherheit erkannt.

Gezielter Test: `node --test --test-name-pattern='trennt eine App-Höchstabgabemenge' tests/edeka-official.test.mjs` – 1 bestanden, 14 übersprungen.

Kein Parserlauf, Feed-Publish, Merge oder Deployment im Rahmen dieses Fixes.
