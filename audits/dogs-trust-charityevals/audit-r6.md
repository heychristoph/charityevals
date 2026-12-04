# Audit: dogs-trust-charityevals, round 6 (scoped verification)

Result: 0.02588 ced/$ = 6.864e-5 years of healthy life per $1,000 (range 2.526e-5 – 2.328e-4, 0% of draws at or below zero, as audit-model prints them). Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 74429dd8b87ec459d3715708e52bdfca38ed751dea584f26d833edd2b5cc477a
Rules: 0.8.2
Scope: rule double-counting-2026-12 (commit 6427708d, 4 Dec 2026): a discount applied once. Rows changed in the model file: `reh_`, `sup_`, `trt_`, `pol_evidence_adj` (each 0.7 to 1). Headline in the inventory: 0.00006696 to 0.00006864 (+2.5%).
Preflight: audit-model exits 0; preflight's blocking lines (the `gaps` list) are on rows and fields this change did not touch (the diff is only the rows named in Scope), so they are not this change's.
Previous round: round 5 had no open high or medium.

## Checks

- **Only the rule's rows changed.** `git diff 6427708d~1 6427708d` on the model file changes only the rows named in Scope (no rows added, removed or reordered, no top-level change); the other rows the inventory counts move only because they are derived from these.
- **Each changed row.** Compared against the rule (docs/normalization.md 2.10, 2.12, 2.24; build-cea templates Convention 5):
  - All four old explainers give only the template anchor 0.7 for a judged welfare effect with no trial (our reading of the welfare literature; pain per treatment or per import our judgment, not measured): not-measured only. Set to 1, old text quoted.
  - Each branch keeps `*_missing_data_adj` in its total; counterfactual rows untouched (`pol_counterfactual_adj` already 1).
- **Headline.** audit-model's headline equals the inventory's after figure (0.00006864).
