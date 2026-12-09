# Audit: supermarket-plant-protein-ratio-charityevals, round 5 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 0.01904 years of healthy life per $1,000 (3.218 ced/$; range 0.000 to 0.1566, 19% of draws at or below zero, as audit-model prints them); before the rules 0.02508 (-24%, sads-v2; broiler-breeders no move). Composition by chicken pain days: animals 23% (fish 0.185, chickens 0.368, pigs 0.191), greenhouse gases 45%, eaters' health 21%, species 11%.
Verdict: fail
Model-sha: 362c583eb737af7075bbc81938bcabc2c434c61623a0165fd72e0d5502b5cdd1
Rules: 0.11.1
Scope: Rules sads-v2 (shared suffering facts restated on Ambitious Impact's 2026 v2 days, stored on their old basis; chicken slider $chicken_vs_person 0.0023237 to 0.0051832; replaced meal rebuilt) and broiler-breeders (rules 0.11.1). Main before the rules: 6ca6ece6. `git diff 6ca6ece6..HEAD` on the model file and its write-up is empty: facts moved, not the model.
Preflight: one blocking line, pre-existing and unchanged (file unchanged since main): high routes (no routes list). Lows: distributions.json out of date. No new blocking line. audit-model's far-above peer line (12.7x the cause median) has its cause: three quarters of the result is greenhouse gases, health and species (people's and land conversions the rules did not move), the animals' branch is a quarter.
Previous round: round 4 had no open high or medium.

## Checks

- Diff against main: empty.
- Headline: inventory 0.02508 to 0.01904 (-24%); audit-model 0.01904. Matches.
- Direction: the meat-and-seafood branch is the model's meal branch: sads_per_meal 0.902 to 0.0898 (read as @sad_factors.sads_per_meal_replaced x meal_mix_vs_reference 1), egg meal and dairy serving read the restated facts (egg 0.0765, dairy 0.0109, up from 0.002); the animals' branch falls about 58% (net of the slider x2.23 and the species weights) and the people's and land's do not move, which gives -24%: the move is the rules' and goes the way they say (a meal-based branch falls).
- Model-own judgments anchored on the old meal: none typed. `meal_mix_vs_reference` is 1 (0.5 to 2), the site's default, not built against the old reference meal; `kg_per_egg_meal` and `kg_per_dairy_meal` are amounts, not SADs. The egg row's note 'egg suffering is overstated by about a third' is about caged-hen share, untouched by the restatement of the hen-year (cage-free hens barely move).
- Rows `sads_fish`, `sads_chicken`, `sads_pig` read the shared fish/chicken/mammal shares of the new meal (0.555/0.344/0.101) and the dairy and egg SADs: correct.

## Findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | summary, write-up | The shares of the result are typed from the old composition: 'about two fifths of it from the animals spared, about a third from the greenhouse gases avoided, about a sixth from eaters' health and the rest, about a twelfth, from the species'. The meal rebuild cut the animals' branch by about 58% and the slider raised the people's conversions' weight not at all, so the shares are now animals 23% (ced_fish 0.185 + ced_chicken 0.368 + ced_pig 0.191 = 0.745), greenhouse gases 45% (ced_from_tco2e 1.439), eaters' health 21% (ced_from_daly 0.674), species 11% (ced_from_existence 0.360), of 3.218. Before the rules the same rows gave 42%, 34%, 16%, 8.5%, so the old text was right and is now wrong. | audit-model rows ced_fish, ced_chicken, ced_pig, ced_from_tco2e, ced_from_daly, ced_from_existence, ced_per_donor_dollar | In `summary` replace 'about two fifths of it from the animals spared, about a third from the greenhouse gases avoided, about a sixth from eaters\' health and the rest, about a twelfth, from the species' with 'about a quarter of it from the animals spared, about 45% from the greenhouse gases avoided, about a fifth from eaters\' health and the rest, about a ninth, from the species'. In writeups/supermarket-plant-protein-ratio-charityevals.md line 37 replace 'the animals spared carry about two fifths of the result, the greenhouse gases avoided about a third, the eaters\' health about a sixth and the species ... the rest, about a twelfth' with 'the animals spared carry about a quarter of the result, the greenhouse gases avoided about 45%, the eaters\' health about a fifth and the species ... the rest, about a ninth'. | text only; the result is unchanged |
| 2 | low | presentation | meal_mix_vs_reference | The explainer says 'Australians eat more chicken and less fish per meal than the reference canteen meal, where fish carry most of the suffering'. The rebuilt reference meal has fish 55.5%, chicken 34.4%, mammals 10.1% of the suffering (facts: meal_sads_share_fish/chicken/pig), so fish still carry most but only just; the ratio of 1 (0.5 to 2) stays the site's default and no multiplier was built against the old meal. | facts/sad_factors.json meal_sads_share_* | Replace 'where fish carry most of the suffering' with 'where fish carry a little over half of the suffering (feed fish and unrecorded catch included)'. | text only |


## Sources checked

No source fetched: the model file and write-up are unchanged since main, so its sources are as the earlier rounds checked them; this round checked the shared facts the model reads (facts/sad_factors.json notes) against the rules' notes.

## Drivers

1. animal_sales_fall; 2. mobiliser_share; 3. species_existence_value; 4. win_years_counted; 5. missing_data_discount. Unchanged by the rules; the replaced-meal figure is not in the top five.
