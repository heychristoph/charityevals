# Audit: usa-for-unhcr-charityevals, round 9 (scoped verification)

Result: 0.02036 years of healthy life per $1,000 (range 0.007607 – 0.06969, as audit-model prints it); headline 0.01564 → 0.02036 (+30%), matching the inventory. Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 8081fbfb2a6ddd522857639f49f4df84f599245b088a44dc4682d448f4d11061
Rules: 0.8.1
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: hlt_evidence_adj (judgment 0.6 → formula 1).
Previous round: round 8 passed (no open high or medium).

## Checks

- **Only the rule's change.** One evidence row changed; downstream hlt_total_adj, hlt_uov, hlt_dalys and the headline are derived.
- **Reason was only "not measured".** The old text: the treatments' effects are well measured, but how much funding adds to survival is not measured here. No named validity doubt, so 1 is right.
- **Headline** matches the inventory (0.02036).
- **Preflight.** The only blockers are the `gaps` list and (low) the out-of-date simulation; the model has no `gaps` field at 6427708d~1 either, so it is pre-existing, not this change's. audit-model exits with no high finding from the change.
