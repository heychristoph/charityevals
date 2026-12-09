# Audit: mercy-for-animals-charityevals-plant-based, round 10 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 2.204e-4 years of healthy life per 1,000 dollars (main 2.456e-4, -10%; range 6.513e-5 – 8.092e-4 as the page shows it, 0% of draws at or below zero; the median of the ranked animal-welfare models 0.001988, this model ×0.11). Composition at the defaults, recomputed from the rows: animals 13.5% (fish 3.1%, chickens 5.2%, pigs and dairy mammals 5.3%), tonnes 41.0%, institutions' savings 31.0%, species on freed land 8.3%, eaters' health 6.3%.
Verdict: pass
Model-sha: d9cc29c6fd165a7b8f1e5a2cac704ac192952057a5d5d12b910b3a3f30eeea5b
Rules: 0.11.1
Scope: unchanged from rounds 1-9 (2024; a fifth of the public-engagement line, four wins). Rules sads-v2 (0.11.0) and broiler-breeders (0.11.1; no broiler row here). The model file and write-up are unchanged since round 9 (git diff 6ca6ece6..HEAD is empty). Scoped to the move, to text and judgments anchored on the old meal and dairy figures, and to the preflight.
Previous round (r9): pass; its two lows (route overlap sentence, stale simulation) stay the builder's.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | text | us_meal_mix explainer | "Brazilian school meals take 1, the reference meal being a Latin American canteen meal." The reference meal is now the average-diet meal rebuilt on Ambitious Impact's 2026 days (0.0898), not Sinergia's canteen meal. | Replace with "Brazilian school meals take 1: the reference meal is the world's average-diet meal on Ambitious Impact's 2026 days (sads_per_meal_replaced 0.0898), within 12% of ACE's Brazil tab restated on the same basis (0.101)." | none |
| 2 | low | text | write-up, "what is counted" paragraph | Two shares typed from the old meal: "(about 7% of the result; 0 counts none)" for the species term, "The Brazilian school meals are about 70% of the result". Now species 8.3% and the school meals 78% (animals 7.2, tonnes 31.5, health 4.6, species 6.7, savings 27.9 points of the result). | In `writeups/mercy-for-animals-charityevals-plant-based.md` line 10 replace "about 7% of the result" with "about 8% of the result" and "are about 70% of the result" with "are about 78% of the result". "the eaters' health, about 6% of the result" stays right (6.3%). | none |

## Checks
- **The move is the rules', and goes the way they say.** The meal branches fall (sads_per_meal 0.902 x mix → 0.0898 x mix: 0.104 now for the weighted US/Brazil mix), the dairy serving rises 0.002 → 0.0109, and the other parts are in healthy years and unchanged. 0.0002456 → 0.0002204: the animals' part fell from about 5.4e-5 to 3.0e-5, the rest is as before.
- **Judgments anchored on the old meal.** `us_meal_mix` 1.5 (0.75-3) is the ratio of ACE's 2025 US and Brazil tabs, independent of our reference meal; the new reference (0.0898) is close to ACE's Brazil tab (0.101 restated), so 1 for the Brazilian meals still holds. `sch_`, `gov_` and `gs_` rows read `@sad_factors.sads_per_meal_replaced` and the dairy figure live; no model-own SADs constant. The species split (fish 0.555) applies to Brazilian school meals, where the owner already noted the reference meal's fish does not fit (write-up, "left to the site's owner"): unchanged.
- **Preflight:** passes (no blocking line). Low: `generated/distributions.json` out of date.

## Sources checked
No source changed in the model; the shared meal and dairy figures' sources were checked by the rules' own round.

## Drivers
Tornado (years of healthy life per $1,000, low – high): mobiliser_share 3.7e-5 – 7.3e-4; species_existence_value 2.0e-4 – 0.0026; missing_data_discount 4.4e-5 – 4.4e-4; win_years_counted 6.3e-5 – 6.3e-4; @next_dollar.mercy_for_animals_plant_based 1.1e-4 – 3.9e-4; sch_attribution_share_shared 1.3e-4 – 3.3e-4.
