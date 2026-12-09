# Audit: animal-movement-growth-charityevals, round 8 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 7 on main, renumbered.)
Result: 6.348e-5 uov/$ = 0.001243 years of healthy life per $1,000 (range 3.533e-4 – 0.004204, 0% of draws at or below zero, as audit-model prints them: about twelvefold, "about tenfold" in the summary); main was 6.061e-5 uov/$ = 0.001187 (+4.7%). Composition at the defaults: the apprentices' work in the funded roles 91%, career changes 9%.
Verdict: pass
Model-sha: ea4f89429f8e4e453935e1f8fd24a61257632517219e11dc880258fffe0e7ac3
Rules: 0.11.1
Scope: what the two rules changed in this model. `git diff 6ca6ece6..HEAD` on the model file and write-up is empty. It reads no SADs fact; it values the work at the animal-welfare portfolio live (`value_destinations` = `#cause:animal-welfare`, 0.0008005 -> 0.0008383) and the prior dollar (`prior_dollar_value` 2.348e-5 -> 2.482e-5), which moved with the portfolio's models (the chicken slider and the restated facts). Every row the inventory lists (`value_destinations`, `moved_dollar_value`, `prior_dollar_value`, `moved_dollar_net_value`, `career_employer_value`, `career_change_value`, `placement_work_value`, `careers_value`, `outcome_total` and the rows after) is a function of those.
Preflight: two blocking lines, both pre-existing and not touched by the rules (the file did not change since main): "no gaps list" and "no routes list" (highs; the builder's: the model has neither). No new blocking line. audit-model: no finding (0 high, medium or low).

## Checks
- **The move is the rules' and goes the way they say**: +4.7% in step with the portfolio (+4.7% on `value_destinations`); nothing else moved.
- **Judgments anchored on an old shared figure**: none; the model types no SADs constant, meal or hen figure.
- **Text**: summary and write-up type no number the rules changed ("about tenfold" is the range, 12x).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No finding from the rules. Pre-existing and not caused by them: no `gaps` and no `routes` list (preflight highs). | List the gaps and routes (templates.md Convention 14; impact-routes.md). | none |

## Sources checked
No sourced number changed; none re-fetched.

## Drivers
missing_data_discount, mobiliser_share, win_years_counted, daly_per_sad, placement_productivity: unchanged.
