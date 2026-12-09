# Audit: foundational-animal-welfare-research-charityevals, round 9 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 7 on main, renumbered.)
Result: 2.060e-4 years of healthy life per 1,000 dollars (main 1.968e-4, +4.7%: sads-v2 +4.2%, broiler-breeders +0.43%; range 8.444e-6 – 0.001918 as the page shows it, 0% of draws at or below zero). Composition: all the money its studies change is valued at the animal-welfare portfolio's live result (value_destinations 8.383e-4 a dollar), less where shifted money would have gone; no animal-SADs row of its own, no tonnes, health or species terms.
Verdict: pass
Model-sha: ca1a103d2785e77111ef5163a2f2688f5552d456ae7073c662328fe81e8309a3
Rules: 0.11.1
Scope: Idea model (a new charity funding academic studies of farmed fish and shrimp welfare). Rules sads-v2 (0.11.0) and broiler-breeders (0.11.1). The model file and its write-up are unchanged since round 6 (git diff 6ca6ece6..HEAD is empty); the shared facts and the charities it reads live (`#cause:animal-welfare`) moved. Scoped to the move, to judgments or text anchored on an old shared figure, and to the preflight.
Previous round (r6): pass.

Findings: none.

## Checks
- **The move is the rules'.** The model's rows are unchanged; `value_destinations`, `moved_dollar_value`, `prior_dollar_value` and `shifted_dollar_value` read the live animal-welfare portfolio, which rose with the charities in it. Round-by-round: 1.968e-4 → 2.052e-4 (sads-v2) → 2.060e-4 (broiler-breeders), the same +4.2% and +0.43% the rule tables give the other models that read the portfolio.
- **Direction.** A model that only reads the portfolio moves with the portfolio (new money counts in full, shifted money for the gain over `prior_dollar_value`, which is itself a multiple of the portfolio), so it moves by the portfolio's few percent, not by the 2.2x of a pure 2026-SADs branch. Rethink Priorities and the academic-research model, which read the same portfolio, moved by the same 4.2% and 0.43%.
- **No judgment anchored on an old shared figure.** Money informed per study, share changed, study use and the other judgments rest on research budgets and grant sizes, not on a SADs, meal or hen-year figure. The row explainers type no changed number ("the animal-welfare portfolio (#cause:animal-welfare)" only).
- **Text.** Summary, explainers and `writeups/foundational-animal-welfare-research-charityevals.md` carry no SADs figure, meal composition or chicken count the rules changed. The story sentence reads rows only.
- **Preflight:** two blocking lines, `gaps` and `routes` (no gaps list, no routes list): pre-existing (round 6 recorded them; the model, `scripts/preflight.ts` and `src/engine/lint.ts` are identical to main), out of scope. Low: `generated/distributions.json` out of date (run `npx tsx scripts/summaries.ts`).

## Sources checked
No source changed in the model. Round 6's checks stand.

## Drivers
Tornado at the defaults (years of healthy life per $1,000, low – high): mobiliser_share 5.7e-6 – 0.00229; win_years_counted 1.1e-5 – 0.00184; missing_data_discount 8.2e-6 – 8.2e-4; money_informed_per_study_year 4.4e-5 – 0.00118; share_changed 4.1e-5 – 6.2e-4; daly_per_sad 4.9e-5 – 4.9e-4. Against the cause median of the ranked animal-welfare models (0.001988) the model is ×0.10; the result is entirely judgment (100% of the uncertainty).
