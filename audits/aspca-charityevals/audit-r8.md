# Audit: aspca-charityevals, round 8 (scoped verification)

Result: 0.05491 ced/$ = 1.457e-4 years of healthy life per $1,000 (range 3.617e-5 – 5.688e-4, 0% of draws at or below zero, as audit-model prints them); round 7 had 1.336e-4. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 974258a38fa05f3d0c991c105d9f08ad58a38a525272b292d4b34aac3efbd2ab
Rules: 0.8.1
Scope: rule double-counting-2026-12 (commit 6427708d, 4 Dec 2026): a discount applied once. Rows changed in the model file: `reh_`, `vet_`, `neu_`, `dis_`, `crl_`, `grt_`, `pol_`, `edu_evidence_adj` (each 0.3-0.7 to 1). Headline in the inventory: 0.0001416 to 0.0001457 (+2.8%).
Preflight: audit-model exits 0; preflight's blocking lines (the `gaps` list, and `shared-fact crl_suffering_share_avoided` (not changed here: the row is untouched by the commit)) are on rows and fields this change did not touch (the diff is only the rows named in Scope), so they are not this change's.
Previous round: round 7 had no open high or medium.

## Checks

- **Only the rule's rows changed.** `git diff 6427708d~1 6427708d` on the model file changes only the rows named in Scope (no rows added, removed or reordered, no top-level change); the other rows the inventory counts move only because they are derived from these.
- **Each changed row.** Compared against the rule (docs/normalization.md 2.10, 2.12, 2.24; build-cea templates Convention 5):
  - All eight old explainers say only "our judgment", "no reference class", "reasoned guess", "not measured" or "no evaluation exists"; none names a study-validity doubt. (`grt_` mentions grantees reporting outputs, not counterfactual changes, but its counterfactual row `grt_counterfactual_adj` reads `reh_counterfactual_adj` and still carries that.) All set to 1, old text quoted.
  - Every branch keeps `*_missing_data_adj = $missing_data_discount` in its `*_total_adj`; every counterfactual row is untouched, and `pol_counterfactual_adj` is already 1 (years counted).
- **Headline.** audit-model's headline equals the inventory's after figure (0.0001457).
