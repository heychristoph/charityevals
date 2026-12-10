# Audit: disabled-american-veterans-charityevals, round 5 (scoped verification)

Result: 3.162e-4 years of healthy life per $1,000 (range -0.001492 – 0.004035, 21% of draws at or below zero, as audit-model prints them); round 4 had 3.424e-4. Verdict: **pass** (0 high, 0 medium, 0 low).
Model-sha: 62749905aba5ae32abb54bcdf856d88dbc3d5946fb52ec5fda145c78b83c5f07
Rules: 0.8.2
Scope: rule double-counting-2026-12 (commit 6427708d, 4 Dec 2026): a discount applied once. Rows changed in the model file: `emp_evidence_adj` (0.8 (0.5-1) to 1). Headline in the inventory: 0.0003125 to 0.0003162 (+1.2%).
Preflight: audit-model exits 0; preflight's blocking lines (the `gaps` list) are on rows and fields this change did not touch (the diff is only the rows named in Scope), so they are not this change's.
Previous round: round 4 had no open high or medium.

## Checks

- **Only the rule's rows changed.** `git diff 6427708d~1 6427708d` on the model file changes only the rows named in Scope (no rows added, removed or reordered, no top-level change); the other rows the inventory counts move only because they are derived from these.
- **Each changed row.** Compared against the rule (docs/normalization.md 2.10, 2.12, 2.24; build-cea templates Convention 5):
  - `emp_evidence_adj`: old reason "the hire share is a judgment; job fairs have little rigorous evaluation": not measured. The hire share is its own judged row (`emp_hire_share`), the first-year gain is already under `emp_counterfactual_adj` (0.25), and `emp_missing_data_adj` stays in `emp_total_adj`. Set to 1, old text quoted. The 21% of draws at or below zero comes from the shared benefits factors and is the same before the change.
- **Headline.** audit-model's headline equals the inventory's after figure (0.0003162).

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
