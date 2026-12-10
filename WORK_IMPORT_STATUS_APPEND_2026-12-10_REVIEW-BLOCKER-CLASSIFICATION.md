# Reviewbericht – strukturierte Blocker-Klassifizierung – 2026-12-10

## Laufbeleg

Der manuelle, nicht veröffentlichende All-Check [GitHub Actions Run #48482719793](https://github.com/bndkxbqf2g-stack/kaufda-parser/actions/runs/48482719793) lief auf `main` / `daf7c5057d1df3b2c14b0d0a72e9738a5aff83c1` für den Prüftag `2026-12-10`. Die fünf Marktjobs, `verify-feed` und `parser-review-report` waren erfolgreich; `publish` wurde übersprungen. Das Artefakt `parser-review-48482719793` enthält fünf Marktslots und 1.514 ungekürzte Kandidaten.

## Berichtfehler

Im EDEKA-Slot enthielt die Review-Liste 90 Kandidaten. 44 Kandidatengründe beschrieben unter anderem unklare Produktbezeichnungen, fehlende Preise und unsichere Lebensmittelklassifikation; 46 als `needs-review` markierte Kandidaten hatten keinen maschinenlesbaren Grund. Trotzdem meldete der Bericht `reviewBlockerCount=0`. Der Berichtsgenerator klassifizierte nur drei Grundmuster und ließ weitere oder fehlende Gründe aus der strukturierten Blockerliste fallen.

## Korrektur

Der Reportgenerator ordnet bekannte Gründe konkreten Typen zu, bewahrt neue Gründe als `unclassified-review-reason` mit Originaldetail auf und markiert `needs-review`-Kandidaten ohne Grund als `review-candidate-without-reason`. Fingerprint und Quellen-/Seitenbeleg bleiben am Blocker erhalten. Bereite Angebote ohne Review-Grund erzeugen keinen Blocker. Die Korrektur ändert keine Parserentscheidung und stuft keine Karte als planungsbereit ein.

Gezielter Regressionstest: `node --test tests/review-report.test.mjs` – 8/8 bestanden. Ein Replay des korrigierten Berichtsgenerators mit den unveränderten fünf Marktartefakten bewahrte `reviewDataComplete=true`, `reviewItemsTruncated=false` und 1.514 Kandidaten. Der Bericht weist nun 1.917 strukturierte Review-Blocker aus; EDEKA steigt von 0 auf 90, einschließlich 46 `needs-review`-Kandidaten ohne maschinenlesbaren Grund. Die fehlenden Gründe bleiben ausdrücklich offen und werden nicht ergänzt oder erraten. Vollständige GitHub-CI auf dem Draft-PR steht aus.

Kein Feed-Publish, Merge oder Deployment.
