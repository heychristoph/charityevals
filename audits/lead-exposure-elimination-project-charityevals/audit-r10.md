# Audit: lead-exposure-elimination-project-charityevals, round 10 (scoped verification)

Result: 0.6382 years of healthy life per $1,000 (range 0.09547 – 3.400, as audit-model prints it); headline 0.6047 → 0.6382 (+5.6%), matching the inventory. Verdict: **pass** (0 high, 0 medium, 1 low).
Model-sha: 9cbfaba60438ed4c37a737f009dcc76e360007996a9285b85cc317e09359bad8
Rules: 0.8.1
Scope: rule double-counting-2026-12 (6427708d, docs/normalization.md 4 December 2026: 2.10, 2.12, 2.24; build-cea templates Convention 5). Rows changed: counterfactual_adj (judgment 90%, 70-100% → 95%, 80-100%).
Previous round: round 9 passed (no open high or medium).

## Checks

- **Only the rule's change.** One input row changed (the row's indentation also changed: low, cosmetic).
- **Rule (c) applied.** The UN Environment Programme's and WHO's alliance and partner NGOs are removed from counterfactual_adj and are in attribution_share_shared's explainer ("UN Environment Programme's and WHO's alliance"), which feeds the credit share (attribution_share_shared * mobiliser_share), so the campaign is counted once. What stays (multinationals' own lead-free policies) is a years-within-counted question; 95% (80-100%) is reasonable.
- **Headline** matches the inventory (0.6382).
- **Preflight.** The only blockers are the `gaps` list and (low) the out-of-date simulation; the model has no `gaps` field at 6427708d~1 either, so it is pre-existing, not this change's. audit-model exits with no high finding from the change.
