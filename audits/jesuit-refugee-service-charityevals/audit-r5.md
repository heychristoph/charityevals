# Audit: jesuit-refugee-service-charityevals, round 5 (scoped verification)

Result: 0.01872 years of healthy life per $1,000 (range 0.008809 – 0.05130, 0% of draws at or below zero, as audit-model prints them); round 4 had 0.01884. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 79a4e703cb47a7920345fb0c4b9db04dda718b079c5e2f6686ce47da46477309
Rules: 0.8.2
Scope: rule double-counting-2026-12 (commit 6427708d, 4 Dec 2026): a discount applied once. Rows changed in the model file: `emr_evidence_adj` (0.75 to 1), `rec_evidence_adj` (0.4 to 1), `pro_evidence_adj` (split, 0.55 to 0.8). Headline in the inventory: 0.01787 to 0.01872 (+4.7%).
Preflight: audit-model exits 0; preflight's blocking lines (the `gaps` list) are on rows and fields this change did not touch (the diff is only the rows named in Scope), so they are not this change's.
Previous round: round 4 had no open high or medium.

## Checks

- **Only the rule's rows changed.** `git diff 6427708d~1 6427708d` on the model file changes only the rows named in Scope (no rows added, removed or reordered, no top-level change); the other rows the inventory counts move only because they are derived from these.
- **Each changed row.** Compared against the rule (docs/normalization.md 2.10, 2.12, 2.24; build-cea templates Convention 5):
  - `emr_evidence_adj` and `rec_evidence_adj`: old reasons (death share a judgment without a trial; no trial measures reconciliation wellbeing) were only not-measured. Set to 1, old text quoted.
  - `pro_evidence_adj` (split): legal aid's income effect is unmeasured (part 1), protection keeps 0.6 (0.3 to 0.9) from other programmes' psychosocial trials (a named validity doubt). `pro_legal_share` is 0.5, so 0.5 x 1 + 0.5 x 0.6 = 0.8, low 0.5 + 0.5 x 0.3 = 0.65, high 0.5 + 0.5 x 0.9 = 0.95: the new range is exactly that.
  - All three branches keep `*_missing_data_adj = $missing_data_discount` in their `*_total_adj`; counterfactual rows untouched.
- **Headline.** audit-model's headline equals the inventory's after figure (0.01872).

Re-stamped (4 Dec 2026): protection's evidence doubt split into its own row on the wellbeing part, so the legal-aid part isn't cut for it (review of the double-counting rule). Mechanical: headline 0.01872 → 0.01867 (−0.25%), 19 rows changed, against HEAD.
