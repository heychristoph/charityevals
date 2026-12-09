# Audit: rethink-priorities-charityevals, round 11 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 8.218e-4 years of healthy life per 1,000 dollars (main 7.850e-4, +4.7%: sads-v2 +4.2%, broiler-breeders +0.43%; range 1.736e-4 – 0.003813 as the page shows it, 0% of draws at or below zero). Composition: the roughly $3.9M a year its research and forum steer is valued at the animal-welfare portfolio's live result (value_destinations 8.383e-4 a dollar), less where the shifted money would have gone, with the department's side effects; no animal-SADs row of its own, no tonnes, health or species terms.
Verdict: pass
Model-sha: dc5f197f8fe86aeb7ebc90ae94fec64712ba1e8917cfb6fcf84042c9d34973db
Rules: 0.11.1
Scope: Charity model (Rethink Priorities' animal welfare department, 2025). Rules sads-v2 (0.11.0) and broiler-breeders (0.11.1). The model file and its write-up are unchanged since round 10 (git diff 6ca6ece6..HEAD is empty); the shared facts and the charities it reads live (`#cause:animal-welfare`) moved. Scoped to the move, to judgments or text anchored on an old shared figure, and to the preflight.
Previous round (r10): pass (rule income-wellbeing-anchor).

Findings: none.

## Checks
- **The move is the rules'.** The model's rows are unchanged; `value_destinations`, `moved_dollar_value`, `prior_dollar_value` and `shifted_dollar_value` read the live animal-welfare portfolio, which rose with the charities in it. Round-by-round: 7.850e-4 → 8.183e-4 (sads-v2) → 8.218e-4 (broiler-breeders), the same +4.2% and +0.43% the rule tables give the other models that read the portfolio.
- **Direction.** A model that only reads the portfolio moves with the portfolio (new money counts in full, shifted money for the gain over `prior_dollar_value`, which is itself a multiple of the portfolio), so it moves by the portfolio's few percent, not by the 2.2x of a pure 2026-SADs branch. The academic-research and foundational-research models, which read the same portfolio, moved by the same 4.2% and 0.43%.
- **No judgment anchored on an old shared figure.** The judgments (the shares of the steered grants and budgets that changed, the $3M a project, the 26 groups' budgets) rest on grant and budget sizes, not on a SADs, meal or hen-year figure. The row explainers type no changed number ("the animal-welfare portfolio (#cause:animal-welfare)" only).
- **Text.** Summary, explainers and `writeups/rethink-priorities-charityevals.md` carry no SADs figure, meal composition or chicken count the rules changed.
- **Preflight:** one blocking line, `gaps` (no gaps list): pre-existing (the model, `scripts/preflight.ts` and `src/engine/lint.ts` are identical to main), out of scope. Low: `generated/distributions.json` out of date (run `npx tsx scripts/summaries.ts`).

## Sources checked
No source changed in the model. Round 10's checks stand.

## Drivers
Tornado at the defaults (years of healthy life per $1,000, low – high): mobiliser_share 2.3e-5 – 0.0091; missing_data_discount 3.3e-5 – 0.0033; win_years_counted 2.0e-4 – 0.0024; daly_per_sad 1.9e-4 – 0.0019; @next_dollar.rethink_priorities_aw 2.8e-4 – 0.0021; chicken_vs_person 5.1e-4 – 0.0021. Against the cause median of the ranked animal-welfare models (0.001988) the model is ×0.41; the result is mostly judgment (95% of the uncertainty).

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.0003483 → 0.0003466 (−0.47%), 11 rows changed, against the tree before the rule.
