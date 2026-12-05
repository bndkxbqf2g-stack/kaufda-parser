# WORK_IMPORT_STATUS_APPEND — ALDI-Seitenmetriken

Commit: 09e7e4a11b18862ba17d391533ff7cff98dafafc
Branch: codex/offer-feed-unified

Der ALDI-Marktadapter liefert zusätzlich cardCountsByPdfPage. Für jede physische PDF-Seite werden Kartenanzahl, Klassifikation (food/uncertain/nonfood) sowie ready/review gezählt. Damit lassen sich die 107 unabhängig belegten Foodkarten seitenweise gegen alle Kartenkandidaten vergleichen, ohne die gekürzte Reviewliste oder Summen zu interpretieren.

Die Metrik ändert keine Klassifikation und hebt kein Angebot herauf. ALDI bleibt unvollständig, bis die unabhängige Matrix und der vollständige Kartenabgleich übereinstimmen. Kein all-check, kein Merge und kein Publish.