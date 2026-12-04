# Audit: humane-society-of-the-united-states-charityevals, round 4 (scoped verification)

Result: 0.1032 ced/$ = 2.738e-4 years of healthy life per $1,000 (range 1.048e-4 – 8.153e-4, 0% of draws at or below zero, as audit-model prints them); round 3 had 2.326e-4. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 298134bd36ce6cc29107817e94806ec8000f1b74a991301440584815f315b201
Rules: 0.8.2
Scope: rule double-counting-2026-12 (commit 6427708d, 4 Dec 2026): a discount applied once. Rows changed in the model file: `rsc_`, `snc_`, `food_`, `trn_`, `grt_`, `dm_`, `wl_`, `tst_`, `dc_evidence_adj` (to 1); `dm_`, `fur_`, `dc_counterfactual_adj` (restated); wording of `dm_`, `fur_`, `dc_` labels. Headline in the inventory: 0.0002681 to 0.0002738 (+2.1%).
Preflight: audit-model exits 0; preflight's blocking lines (the `gaps` list, and `shared-fact` lines for `neu_young_per_litter` and `rsc_suffering_share_avoided` (rows untouched by this change)) are on rows and fields this change did not touch (the diff is only the rows named in Scope), so they are not this change's.
Previous round: round 3 had no open high or medium.

## Checks

- **Only the rule's rows changed.** `git diff 6427708d~1 6427708d` on the model file changes only the rows named in Scope (no rows added, removed or reordered, no top-level change); the other rows the inventory counts move only because they are derived from these.
- **Each changed row.** Compared against the rule (docs/normalization.md 2.10, 2.12, 2.24; build-cea templates Convention 5):
  - Nine evidence rows set to 1: every old reason is judgment or not measured (rescue conditions judged from case descriptions, sanctuary suffering judged, pet food hunger judged, "no study links these courses to animals treated", grantees reported not measured, dog count a judgment, season size a judgment, scale of US animal use, cats judged from state shares). The "some trainees would have applied the skills anyway" in `trn_` and "how long those would have lasted" in `rsc_` are counterfactual doubts, and both branches have their own counterfactual rows (0.7 and 0.5) which are untouched. Missing-data step stays in every total.
  - `fur_evidence_adj` (count of animals only, from export values) is correctly kept, a named data-validity doubt.
  - Counterfactuals restated to the years counted (Convention 5): `dm_` 0.5 (0.3-0.8) kept, text and label only; `dc_` from half to 0.75 (0.5-0.95), declawing already falling so fewer cats declawed in the 5 years counted either way; `fur_` from 0.4 to 0.45 (0.25-0.7), from Polish farms falling 810 to 209 in 2015-2024 (about 14% a year, 0.86^5 = 0.47 of today's farms five years on, about 0.41 averaged over the years 4 to 8 after a 4-year wait). All three are reasonable best guesses.
  - Earlier commit aa6cfc6b (enforcement out of `dm_evidence_adj`; its explainer now sends it to `dm_implementation_adj`): looks right.
- **Headline.** audit-model's headline equals the inventory's after figure (0.0002738).
