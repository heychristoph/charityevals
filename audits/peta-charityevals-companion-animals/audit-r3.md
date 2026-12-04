# Audit: peta-charityevals-companion-animals, round 3 (scoped verification)

Result: 0.02913 ced/$ = 7.727e-5 years of healthy life per $1,000 (range 2.309e-5 – 2.622e-4, 0% of draws at or below zero, as audit-model prints them); round 2 had 5.449e-5. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 31f2014f84ffbd1697525b44b8d170522ccdcd5ba850da2eb6f3029b7495ac45
Rules: 0.8.2
Scope: rule double-counting-2026-12 (commit 6427708d, 4 Dec 2026): a discount applied once. Rows changed in the model file: `neu_evidence_adj` (0.6 to 1), `reh_evidence_adj` (0.7 to 1). Headline in the inventory: 0.00007544 to 0.00007727 (+2.4%).
Preflight: audit-model exits 0; preflight's blocking lines (the `gaps` list, and `shared-fact crl_suffering_share_avoided` (row untouched by this change)) are on rows and fields this change did not touch (the diff is only the rows named in Scope), so they are not this change's.
Previous round: round 2 had no open high or medium.

## Checks

- **Only the rule's rows changed.** `git diff 6427708d~1 6427708d` on the model file changes only the rows named in Scope (no rows added, removed or reordered, no top-level change); the other rows the inventory counts move only because they are derived from these.
- **Each changed row.** Compared against the rule (docs/normalization.md 2.10, 2.12, 2.24; build-cea templates Convention 5):
  - `neu_evidence_adj`: old reason "no reference class: births averted come from population models, not a count"; `reh_evidence_adj`: "no study measures the suffering a placement spares": not-measured only. Set to 1, old text quoted; missing-data step and counterfactual rows intact.
  - Earlier commit aa6cfc6b (enforcement out of `pol_evidence_adj`, 0.6 (0.3-0.85) to 0.85 (0.6-1), explainer pointing to `pol_implementation_adj`): looks right, the dropped doubt was uneven enforcement only, now in the share delivered.
- **Headline.** audit-model's headline equals the inventory's after figure (0.00007727).
