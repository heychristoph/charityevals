# Audit: refugee-council-charityevals, round 4 (scoped verification)

Result: 0.0004184 years of healthy life per $1,000 (range 1.773e-4 – 0.001207, as audit-model prints it); headline 0.0002682 → 0.0004184 (+56%), matching inventory/rule-changes/double-counting-2026-12.md. Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 23963086db5bd3e9c54d1b67b6e317c756458225c609d78ab6395a548a5cd9b6
Rules: 0.8.1
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: res_evidence_adj, int_evidence_adj, chd_evidence_adj (judgment 0.7, 0.7, 0.6 → formula 1).
Previous round: round 3 passed (no open high or medium).

## Checks

- **Only the rule's change.** The diff touches three evidence rows only; each is now `"formula": "1"` with the old value and text quoted after "Was"; downstream rows are derived.
- **Reasons were only "not measured".** Each old explainer says the gains are judged with no evaluation (res, int) or no outcome data (chd); no study-validity doubt was named. The int row mentions a survey with no comparison group, a check on the same unmeasured gains, not a study effect discounted: acceptable (low).
- **Headline** matches the inventory (0.0004184).
- **Preflight.** The only blockers are the `gaps` list and (low) the out-of-date simulation; the model has no `gaps` field at 6427708d~1 either, so it is pre-existing, not this change's. audit-model exits with no high finding from the change.
