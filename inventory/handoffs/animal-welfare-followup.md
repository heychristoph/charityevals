# Handoff: animal welfare follow-up (2026-12-10)

Branch: `claude/cattle-transport` (local, not pushed), on top of PR 134's branch. Christoph's standing rule: fix audit findings yourself, open the PR, merge when CI is green.

## Done
- PR 118 (sads-v2: one SAD method, AIM v2), PR 124 (coalition credit, pledge compliance costs) and PR 127 (years a won reform comes earlier: one evidence-based figure per kind of reform, off the value sliders): merged.
- PR 134 (Animal Equality, 4 models, and Fish Welfare Initiative, 2 models: own CEAs, independently audited): open.
- This branch, rule `cattle-transport` (rules 0.16.1 → 0.17.0, record inventory/rule-changes/cattle-transport.md):
  - Facts (scripts/_cattle-transport-facts.py, committed first): dairy cow-year and life, dairy calf, veal calf, beef animal (feedlot, pasture), built item by item in hours of pain by intensity at AIM v2 weights, geometric middle with AIM's own where it has one; live transport per animal per journey (broilers, pigs short/long, cattle short/long/sea export, sheep short/sea export); `aim_sads.cattle_2024`; duplicate `aim_sads.cattle_2026` dropped.
  - Rule (scripts/_cattle-transport.py): replaced meal, its shares (new `meal_sads_share_cattle`), alt-protein meal (new `alt_protein_meal_sads_share_cattle`), dairy serving, person-year rebuilt on them; `welfare_ranges.cattle_vs_chicken` = pig × AIM cattle/pig sentience ratio (1.48); 28 models get `sads_cattle`/`ced_cattle`; CIWF other campaigns get a live-export branch (Stena Line's exit from Ireland–France calf shipments) and a smaller catch-all; `meal_ced_per_sad` adds cattle; INV-26 coincidence waivers for 5 GiveWell constants; tests and docs/normalization.md 2.4 updated.
  - 18 receipts re-stamped (within 1%); 3 to verify (list in the rule record): ai-consultation-engagement (sign flip, near-zero net moved by the lives-added channel), animal-law-enforcement (−7.3%), PETA vegan outreach (−5.3%, milk branch).

## Pending
1. The 3 scoped verifications in inventory/rule-changes/cattle-transport.md; then push and open the PR (template .github/pull_request_template.md), merge when green (after PR 134).
2. Open lows (optional): see latest audit rounds (e.g. CIWF "three eighths" -> "about a third", Asia "falls below zero" wording, OWA gaps share 0.08).

## Left for later
- Fish transport (live fish haulage, well-boats): no prevalence or duration data found; Welfare Footprint's salmon figure covers transfers.
- Heifer International counts no suffering for the goats, cattle and sheep it adds (`ced_mammals` = 0): could read the beef/dairy facts now.
- `good_days_per_animal_spared` (lives-added) still counts every farmed mammal as a pig.
- AIM imports keep AIM's own per-animal cattle figures (21.9 per beef cow, 102.1 per dairy cow), reproduced as published.
- AIM v2 publishes no per-condition breakdown for cattle; if it does, replace the geometric middle with a reconciled build.

## Gotchas
- Machine memory-starved: run tsx/vitest one at a time (`flock /tmp/tsx.lock ...`).
- Edit model JSON by raw string replacement only (re-serialising reformats the file).
- rule-change.ts needs a clean tracked tree; after value edits run scripts/summaries.ts and scripts/headlines.ts --snapshot.
- vitest: bust the import.meta.glob cache first (append a comment to src/lib/data.ts, run, `git checkout src/lib/data.ts`).
