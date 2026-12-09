# Audit: california-yimby-education-fund-charityevals, round 8 (scoped verification)

Result: 0.003060 years of healthy life per $1,000 (range 6.754e-4 – 0.01239, 1% of draws at or below zero, as audit-model prints them); round 7 had 0.003238. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: e6addb32571cc7a1e8efa9184df31ae3d7951957a7c639b2cf27122e65fbcf3a
Rules: 0.8.2
Scope: rule double-counting-2026-12 (commit 6427708d, 4 Dec 2026): a discount applied once. Rows changed in the model file: `oth_evidence_adj` (0.7 to 1). Headline in the inventory: 0.002949 to 0.00306 (+3.8%).
Preflight: audit-model exits 0; preflight's blocking lines (the `gaps` list) are on rows and fields this change did not touch (the diff is only the rows named in Scope), so they are not this change's.
Previous round: round 7 had no open high or medium.

## Checks

- **Only the rule's rows changed.** `git diff 6427708d~1 6427708d` on the model file changes only the rows named in Scope (no rows added, removed or reordered, no top-level change); the other rows the inventory counts move only because they are derived from these.
- **Each changed row.** Compared against the rule (docs/normalization.md 2.10, 2.12, 2.24; build-cea templates Convention 5):
  - `oth_evidence_adj`: the old reason was that the homes the laws added are our judgment from counts of applications and uses, with no study of what would have been built without them: not measured. The what-would-have-been-built doubt is not lost: `oth_counterfactual_adj` is 1 only because the homes count is already net of homes built anyway (its explainer says so), and `oth_missing_data_adj = $missing_data_discount` stays in `oth_total_adj`. Set to 1, old text quoted.
- **Headline.** audit-model's headline equals the inventory's after figure (0.00306).

Re-stamped (8 Dec 2026), rule ecosystem-earth-systems: ecosystem breakdown per intact hectare, Earth-systems tipping and species for their own sake (normalization 2.28, issue 37); the model reads the shared rows. Mechanical: headline 0.00306 → 0.003072 (+0.39%), 4 rows changed, against 844622f8.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
