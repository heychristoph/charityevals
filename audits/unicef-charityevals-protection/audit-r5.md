# Audit: unicef-charityevals-protection, round 5 (scoped verification)

Result: 0.01412 years of healthy life per $1,000 (range 0.004666 – 0.04820, as audit-model prints it); headline 0.01174 → 0.01412 (+20%), matching the inventory. Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 076ea36b4247e868e875f48c6ee5af64c6499c3e4f5a2af57ff3b7a360b545b9
Rules: 0.8.1
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: cm_evidence_adj (judgment 0.4 → formula 1).
Previous round: round 4 passed (no open high or medium).

## Checks

- **Only the rule's change.** One evidence row changed; the rest are derived.
- **Reason was only "not measured".** The old text: effects of child-marriage and gender-norm programmes on wellbeing are barely measured, the effect a judgment. No named validity doubt.
- **Headline** matches the inventory (0.01412).
- **Preflight.** The only blockers are the `gaps` list and (low) the out-of-date simulation; the model has no `gaps` field at 6427708d~1 either, so it is pre-existing, not this change's. audit-model exits with no high finding from the change.
