# Audit: peta-charityevals, round 7
Result: 0.001206 ced/$ = 1.377e-7 years of healthy life per 1,000 dollars (range 1.302e-8 – 8.561e-7, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 2.263e-4 (×6.084e-4). Verdict: fix needed.
Model-sha: 1f27171f93c2215d656996a7aac83bf652f68d3bf40bebca1470ef9b21274428
Rules: 0.6.0
Scope: A scoped verification (round 7) of round 6's one high (G1, no `gaps` list) and the `gaps` list commit 50c5be93 added (four entries): each entry against the model, the docs and the policy model, that nothing else in the model changed, and any new high or medium.
Preflight: passes (no blocking line). The `implementation_adj` medium is the checked false positive from r3 to r6. The low is that generated/distributions.json is out of date (r6 G3, the owner's `npx tsx scripts/summaries.ts` step).
Previous round (r6): G1 (high) resolved by the list below; G2 and G3 are lows.

Checks:
1. Nothing else changed: `git diff d24bb3e3 HEAD -- models/animal-welfare/peta-charityevals.json` is the one added `gaps` line (r6 was audited at d24bb3e3). The write-up is unchanged. The result is the same as r6's.
2. Catch-all: right. `unmodelled_benefits_adj` is +22% (-10% to +50%) on the modelled result; 0.22 / 1.22 = 0.180 of `outcome_total`, `share` 0.18, `of` result. The note's items (company wins with no animal count, entertainment wins, norms) are the row's explainer's; the row also holds a -3% harm for hardened opponents, so "Raises the result" is right for the net. 
3. Policy: right. peta-charityevals-policy exists and covers the NIH and FDA moves, the zoo animals freed and the chimpanzee; this model's write-up and scope exclude them.
4. Stand-in: right. `sads_pig` (mink, foxes, raccoon dogs, monkeys, goats, rabbits) takes `@welfare_ranges.pig_vs_chicken`; `sads_other` (mice, rats, frogs, alligators, ostriches) takes `other_vs_chicken`. The note omits raccoon dogs, alligators and ostriches; "mink, foxes, rabbits, goats, monkeys, rodents, frogs" is a fair short list (low).
5. Lives never bred: the first half is right (the suffering counts; the good is none counted at the default, 2.25). The last clause is wrong.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| H1 | medium | structure | gaps (lives never bred) | The note says "the slider for lives that never start can add it". It cannot: `lab_never_started_good` and `fur_never_started_good` are rows at 0 ("none counted, for want of a sourced figure", 2.25's "Where it stops"), so `$never_started_weight` × 0 adds nothing at any setting. The gap is a left-out good that no slider reaches. | model rows `lab_never_started_good`, `fur_never_started_good` (formula 0, `never_started`); docs/normalization.md 2.25 | Replace the entry with: `{"what": "The good of the lives of animals never bred", "handling": "left-out", "note": "Fur animals, laboratory animals and others not bred count only their suffering spared. The good of their lives is none counted (rows at 0, for want of a sourced figure for their pain-free time, docs/normalization.md 2.25), so the slider for lives that never start adds nothing here at any setting."}` | None (no number changes) |
| H2 | low | presentation | gaps (stand-in) | The species list omits raccoon dogs, alligators and ostriches. | `sads_pig`, `sads_other` labels | Add them, or "such as". | None |
| H3 | low | presentation | generated | generated/distributions.json is out of date (r6 G3). | preflight | `npx tsx scripts/summaries.ts` | None |

## Sources checked
No source changed.

## Drivers
Unchanged from r6.
