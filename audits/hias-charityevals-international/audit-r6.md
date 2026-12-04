# Audit: hias-charityevals-international, round 6 (scoped verification)

Result: 0.006249 years of healthy life per $1,000 (range 0.003216 – 0.01456, 0% of draws at or below zero, as audit-model prints them); round 5 had 0.00624. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: a63867286b1de90361d56baee091a3475c83e371b36ee0dc2ceedb584883996a
Rules: 0.8.2
Scope: rule double-counting-2026-12 (commit 6427708d, 4 Dec 2026): a discount applied once. Rows changed in the model file: `leg_evidence_adj` (0.65 (0.4-0.9) to 1). Headline in the inventory: 0.006117 to 0.006249 (+2.2%).
Preflight: audit-model exits 0; preflight's blocking lines (the `gaps` list) are on rows and fields this change did not touch (the diff is only the rows named in Scope), so they are not this change's.
Previous round: round 5 had no open high or medium.

## Checks

- **Only the rule's rows changed.** `git diff 6427708d~1 6427708d` on the model file changes only the rows named in Scope (no rows added, removed or reordered, no top-level change); the other rows the inventory counts move only because they are derived from these.
- **Each changed row.** Compared against the rule (docs/normalization.md 2.10, 2.12, 2.24; build-cea templates Convention 5):
  - `leg_evidence_adj`: the old text says the consumption gain is from a credible natural experiment, and the doubt is that the share of clients whose status changes because of HIAS is a judgment: a not-measured parameter, not a validity doubt about a study. That share is already its own row (`leg_status_uplift` 10% (3-25%)), with `leg_counterfactual_adj`, `leg_attribution_share` and `leg_missing_data_adj` in `leg_total_adj`, so nothing is dropped. Set to 1, old text quoted.
- **Headline.** audit-model's headline equals the inventory's after figure (0.006249).
