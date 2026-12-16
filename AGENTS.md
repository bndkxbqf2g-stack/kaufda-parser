# Repository instructions

- Read `README.md` for the parser contract and `HANDOFF.md` for implementation history before changing behavior.
- Parse only visibly supported KaufDA offer evidence. Keep uncertain values explicit; do not infer missing prices, packs, discounts, or conditions without evidence.
- Add a focused regression test for each parser behavior change. Prefer targeted changes; do not refactor files only because they are large.
- Keep prospect comparison evidence separate from parser code. Never add private chat, session, account, or user data to this public repository.
- A passing test suite does not prove prospect coverage. Verify affected cards against the source prospect and record unresolved cases as open.

Workflow and safety rules:

- Prefer an official, publicly reachable retailer prospect or offer source. Use KaufDA only as an explicitly labelled fallback and keep the source in every evidence record.
- `planningStatus=ready` requires a high-confidence `food` classification and a product, pack, price, conditions, validity, store, and source-page evidence that belong to the same card. Nonfood and uncertain cards remain excluded or `needs-review`.
- The Kaufland target is exclusively DE5103, Nürnberger Straße 12, 97076 Würzburg-Grombühl. Do not treat Lengfeld or an unverified DE4873 product link as that store.
- Publish a partial feed when at least one market artifact and one or more individually valid food offers pass schema and cross-field validation. Mark missing, failed, incomplete, unverified, or location-unknown markets explicitly; their absence never means that no offers exist.
- Never promote an offer to `verified`/`planningStatus=ready` without its own supported product, food classification, price, pack, validity/conditions, source-card, and matched-store evidence. A partial-feed policy does not relax per-offer validation; mismatched stores, malformed data, nonfood, conflicting prices, and expired offers remain rejected or review-only.
- Do not replace the last published feed when every market fails, the merged feed is invalid, or no validated food offer remains. Deterministic parser fixes require an explicit rule, source evidence, a focused regression test, and the normal validation workflow. Ambiguous source/layout/card/price findings are reported as review work; daily output must never invent a correction.
- The daily all-market review/publication starts at 08:15 Europe/Berlin. GitHub Actions uses both 06:15 and 07:15 UTC triggers and a timezone-aware selector; exactly one trigger must run for the local 08:15 window.
- Read `AGENTS.md`, `README.md`, `HANDOFF.md`, `WORK_IMPORT_STATUS.md`, and the relevant acceptance evidence before changing behavior. If a document may be truncated, read its complete Git blob/tree content first; never overwrite it from a shortened view.
- Historical feeds and foreign/local changes are preserved. Do not rewrite old evidence to make a current run appear complete.
- Every behavior change needs a focused regression test and a concise evidence/documentation update. A green test suite is not a coverage claim.

Useful checks:

```sh
npm test
node src/cli.mjs validate --config kaufda-parser.config.json
git diff --check
```
