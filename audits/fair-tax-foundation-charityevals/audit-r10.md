# Audit: fair-tax-foundation-charityevals, round 10 (scoped verification)

Result: 0.001387 years of healthy life per $1,000 (range 5.885e-5 – 0.01125, as audit-model prints it); headline 0.001 → 0.001387 (+39%), matching the inventory. Verdict: **pass** (0 high, 0 medium, 1 low).
Model-sha: 6241f6074bad1f066a66361f89f5c43aa9c56a402be2a4293b36d41418d86fb0
Rules: 0.8.2
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: a_evidence_adj (judgment 0.65 → formula 1).
Previous round: round 9 passed (no open high or medium).

## Checks

- **Only the rule's change.** One evidence row changed, with the old text quoted after "Was"; the other changed rows are derived.
- **Reason was "no evaluation exists".** The old text (no before-and-after evaluation of certified firms' tax, no tax authority count) is a not-measured reason; the society's own count of the tax figure is a source-quality note, borne by the missing-data step and the row's range (low).
- **Headline** matches the inventory (0.001387).
- **Preflight.** The only blockers are the `gaps` list and (low) the out-of-date simulation; the model has no `gaps` field at 6427708d~1 either, so it is pre-existing, not this change's. audit-model exits with no high finding from the change.
