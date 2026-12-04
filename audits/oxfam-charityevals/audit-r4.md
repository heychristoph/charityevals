# Audit: oxfam-charityevals, round 4 (scoped verification)

Result: 0.1134 years of healthy life per $1,000 (range 0.03904 – 0.4236, 0% of draws at or below zero, as audit-model prints them); round 3 had 0.1086, the inventory's before was 0.1082. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 87f846991b50298e7b8b5adcf90f32e1f8388b97404cd8022b18de0bb9807cbe
Rules: 0.8.2
Scope: rule double-counting-2026-12 (commit 6427708d, 4 Dec 2026): a discount applied once. Rows changed in the model file: `fod_evidence_adj` (0.75 (0.5 to 1) to 1); the other rows the inventory lists are derived. Headline in the inventory: 0.1082 to 0.1134 (+4.8%).
Preflight: audit-model exits 0; preflight's blocking lines (the `gaps` list) are on rows and fields this change did not touch (the diff is only the rows named in Scope), so they are not this change's.
Previous round: round 3 had no open high or medium.

## Checks

- **Only the rule's rows changed.** `git diff 6427708d~1 6427708d` on the model file changes only the rows named in Scope (no rows added, removed or reordered, no top-level change); the other rows the inventory counts move only because they are derived from these.
- **Each changed row.** Compared against the rule (docs/normalization.md 2.10, 2.12, 2.24; build-cea templates Convention 5):
  - `fod_evidence_adj`: the old reason was that the share of excess deaths averted rests on no trial of general food distribution and on a judged crisis death rate: not measured, judgment, no named validity doubt. Set to `"formula": "1"` with the old text quoted after "Was". Thinness is still discounted: `fod_missing_data_adj = $missing_data_discount` is in `fod_total_adj`, and the real counterfactual doubt stays in `fod_counterfactual_adj` (0.55).
- **Headline.** audit-model's headline equals the inventory's after figure (0.1134).
