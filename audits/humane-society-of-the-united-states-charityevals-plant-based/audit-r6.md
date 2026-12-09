# Audit: humane-society-of-the-united-states-charityevals-plant-based, round 6 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.002425 years of healthy life per 1,000 dollars (main 0.00367, -34%; range 3.659e-4 – 0.01360 as the page shows it, 0% of draws at or below zero). Composition at the defaults, recomputed from the rows: animals 27.8% (fish 8.6%, chickens 14.4%, pigs 4.8%), eaters' health 32.2%, tonnes 30.0%, species on freed land 10.0%.
Verdict: fail
Model-sha: 643a86a9dcf16dfd6e962ca8784017a109c25ffcc123ef412c12ad8f929c94fe
Rules: 0.11.1
Scope: Country: the United States (US institutional meals; 2.3M of 162.9M meals are abroad). Rules sads-v2 (0.11.0) and broiler-breeders (0.11.1; no broiler row here). The model file and write-up are unchanged since round 5 (git diff 6ca6ece6..HEAD is empty): the shared meal figure, its species split and `$chicken_vs_person` moved. Scoped to the move, to text and judgments anchored on the old meal, and to the preflight.
Previous round (r5): pass.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | text | summary | The summary types the result's composition from the old meal: "about half of it from the animals, about a fifth each from the eaters' health and the tonnes avoided, and about a fifteenth from the species on the freed land". The rules cut the replaced meal (sads_per_meal_replaced 0.902 → 0.0898, fish share 0.922 → 0.555) so the animals are now 27.8% of the result, the eaters' health 32.2%, the tonnes 30.0%, the species 10.0%. | In `summary`, replace "about half of it from the animals, about a fifth each from the eaters' health and the tonnes avoided, and about a fifteenth from the species on the freed land" with "about three tenths each from the animals, the eaters' health and the tonnes avoided, and about a tenth from the species on the freed land". | none |
| 2 | low | text | write-up | The write-up (`writeups/humane-society-of-the-united-states-charityevals-plant-based.md`) types no composition or meal figure: nothing to change. Row explainers for `us_meal_mix` and `meal_mix_vs_reference` say "the shared reference meal" only: still true. | none | none |

## Checks
- **The move is the rules', and goes the way they say.** A meal-based branch falls. The animals' part of the headline fell from 0.00192 (52% at 0.00367, round 5) to 0.00067 (0.00367 → 0.002425); the eaters', tonnes and species parts are in healthy years and unchanged (0.00175 both times: 0.002425 - 0.00067 = 0.00175 = 0.00367 - 0.00192). `sads_per_meal` = 0.0898 x meal_mix_vs_reference 1.489 = 0.1337, against 1.343 before. The fish, chicken and pig split reads the shared 0.555 / 0.344 / 0.101. broiler-breeders: no change (the model has no broiler row).
- **Judgments anchored on the old meal.** `us_meal_mix` (1.5, 0.75-3) is the ratio of ACE's 2025 US and Brazil meal tabs; it is a ratio between two ACE meals, independent of our reference meal, and the new reference meal (0.0898) is within 12% of ACE's Brazil tab restated on the same basis (0.101), so the ratio still applies (the intl meals take 1 on the same ground). No model-own SADs constant, no "28.94" or old-meal anchor.
- **Preflight** (`npx tsx scripts/preflight.ts humane-society-of-the-united-states-charityevals-plant-based`): 5 blocking lines, none new: four `shared-fact` lines (meat_per_meal_kg typed 0.12 against @diet_effects 0.15, net_kg_co2e_per_kg_meat 10 against @alt_protein 15, health_dalys_per_kg_meat 0.000015 against 0.00001, methane_share 0.5 against 0.45) and `gaps`. The model, those facts and `scripts/preflight.ts` / `src/engine/lint.ts` are identical to main, so main prints the same five. Out of scope (the model builder's: read the shared facts, or waive with a reason). Low: `generated/distributions.json` out of date.

## Sources checked
No source changed in the model. The shared meal figure's source (ACE's 2026 SADs summary, Mood & Brooke 2024) was checked by the rules' own round.

## Drivers
Tornado (years of healthy life per $1,000, low – high): mobiliser_share 4.0e-4 – 0.0081; species_existence_value 0.0022 – 0.033; win_years_counted 5.2e-4 – 0.0074; missing_data_discount 4.9e-4 – 0.0049; @next_dollar.humane_society_of_the_united_states 9.6e-4 – 0.0046; us_new_share 8.4e-4 – 0.0040. Against the median of the ranked animal-welfare models (0.001494) the model is ×1.62.
