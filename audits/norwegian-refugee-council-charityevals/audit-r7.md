# Audit: norwegian-refugee-council-charityevals, round 7 (scoped verification)

Result: 0.02169 years of healthy life per $1,000 (range 0.01050 – 0.06013, as audit-model prints it); headline 0.02044 → 0.02169 (+6.1%), matching the inventory. Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 5168e2d3e5f6036b86e25cb360f9229b022fcbdebcdbd93fe96a5780db043dc1
Rules: 0.8.1
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: lfs kept and raised 0.75 → 0.85 (0.5-1 → 0.65-1); shl, legal and secondment evidence rows set to 1.
Previous round: round 6 passed (no open high or medium).

## Checks

- **Only the rule's change.** Evidence rows only; the old text is quoted after "Was".
- **Set to 1** (shelter health effects without trials; legal assistance with no study; secondees' value reported by hosts): each had only a not-measured or judgment reason. The livelihoods row keeps its named harvests-and-markets doubt at 0.85 (0.65-1), the same as the DRC row. (Its new text lists livestock and business grants where the old listed seeds, training and bakeries: low wording drift.)
- **Headline** matches the inventory (0.02169).
- **Preflight.** The only blockers are the `gaps` list and (low) the out-of-date simulation; the model has no `gaps` field at 6427708d~1 either, so it is pre-existing, not this change's. audit-model exits with no high finding from the change.
