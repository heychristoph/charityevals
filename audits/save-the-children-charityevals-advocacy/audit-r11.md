# Audit: save-the-children-charityevals-advocacy, round 11 (scoped verification)

Result: 0.08950 years of healthy life per $1,000 (range 0.01606 – 0.4321, 1% of draws at or below zero, as audit-model prints them); round 10 had 0.0858. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 6864798c8cfd33436cd629c2b945b2a951f3441a7a9601024cb16050408246b7
Rules: 0.8.2
Scope: rule double-counting-2026-12 (commit 6427708d, 4 Dec 2026): a discount applied once. Rows changed in the model file: `n4g_evidence_adj` (0.8 to 1), `elrha_evidence_adj` (0.7 to 1). Headline in the inventory: 0.08578 to 0.0895 (+4.3%).
Preflight: audit-model exits 0; preflight's blocking lines (the `gaps` list) are on rows and fields this change did not touch (the diff is only the rows named in Scope), so they are not this change's.
Previous round: round 10 had no open high or medium.

## Checks

- **Only the rule's rows changed.** `git diff 6427708d~1 6427708d` on the model file changes only the rows named in Scope (no rows added, removed or reordered, no top-level change); the other rows the inventory counts move only because they are derived from these.
- **Each changed row.** Compared against the rule (docs/normalization.md 2.10, 2.12, 2.24; build-cea templates Convention 5):
  - `n4g_evidence_adj`: old reason was that the value of a committed dollar is the site's government-spending average, not measured for nutrition: not measured. `elrha_evidence_adj`: old reason was that no evaluation of Elrha's portfolio's effect on practice was read: no study. Both set to 1, old text quoted.
  - Both branches keep `*_missing_data_adj` in the total, and their attribution and counterfactual rows (n4g 1% (0.3-4%), Elrha 70%) are untouched.
- **Headline.** audit-model's headline equals the inventory's after figure (0.0895).

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (18 Dec 2026): adv_displaced_share now reads the shared @aid_value.aid_budget_fixed_share (the same 0.6, 0.3-0.9; rule 2.20, 18 Dec 2026); no number changed. Mechanical: headline unchanged, against HEAD.
