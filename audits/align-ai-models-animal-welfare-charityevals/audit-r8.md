# Audit: align-ai-models-animal-welfare-charityevals, round 8 (scoped verification of rules sads-v2 and broiler-breeders)

Result: 0.01018 ced/$ = 0.00006025 years of healthy life per $1,000 (range 0 - 0.001034, 74% of draws at or below zero). Composition: tonnes 40%, animals 30%, health 22%, species on freed land 7%. Before the rules 0.00009431 (-36%).
Verdict: fail
Model-sha: e1b1781a34a7345c7419a065975914f86757fba3f176ad399f337d9bbc3dacd4
Rules: 0.11.1
Scope: only what rules sads-v2 and broiler-breeders changed for this model: no row, value or text changed since main; the shared meal figure, species split and slider it reads moved.
Preflight: no new blocking line (model unchanged; lows only: share_reached, three routes without a share, simulation out of date).

Checks:
- Direction: meal-based, falls (-36%): `sads_per_meal` 0.08982 (was 0.902), 41,836 credited meals x 0.08982 = 3,758 SADs. The tonnes and health ced fall with the slider, their years do not; animals' part falls from over half to 30%. As the rules say.
- `meal_mix_vs_reference` 1 (0.5-2) stands (no published China or France comparison). Its explainer's own US-against-Brazil 1.5 ratio is ACE's 2025 estimate, left to the owner's rule (normalization.md 2.4 text, not restated).
- No model-own SADs constant; no broiler row.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | presentation | summary and write-up "At the defaults the animals are over half of the result..." | Composition now false: animals 30%, tonnes 40%, health 22%, species 7%. | Summary: "the animals are over half of the result, the greenhouse gases about a quarter, the eaters' health about a seventh and those species about a twentieth" -> "the greenhouse gases are about two fifths of the result, the animals about three tenths, the eaters' health about a fifth and those species about a fourteenth". Write-up line 64 the same, and drop its closing "so the weight of an animal against a person matters most here" (the tornado's top drivers are share_reached, answer_vs_intervention, mobiliser_share; the animal weight is not in it). | Text only |
| 2 | medium | presentation | routes: "Trained assistants answer open recipe..." note | Types the old meal figure and share: "About 41,800 credited meals x 0.90 SADs x the species step: about 0.02 chicken-equivalent days per dollar, 6% of the result". Now 0.0898 SADs; the three species rows sum to 0.0031 ced per dollar, 30% of the result. | "About 41,800 credited meals x 0.090 SADs x the species step: about 0.003 chicken-equivalent days per dollar, 30% of the result at the defaults"; set the route's `share` 0.04 -> 0.30. | Text only |
| 3 | low | presentation | `sads_per_meal` and `meal_mix_vs_reference` explainers | "a Latin American canteen meal, 2024 SADs" and "ACE's Latin American reference meal": the reference is now a meal of the average diet on 2026 SADs (fish 56%, chickens 34%, mammals 10%). | `sads_per_meal`: "(a meal of the average diet on Ambitious Impact's 2026 SADs, stored on the 2024 basis)"; `meal_mix_vs_reference`: "The shared per-meal figure ... is a meal of the average diet (ACE's 105 vertebrates a person-year on 2026 SADs)". | Text only |
| 4 | low | presentation | gaps "Users switch to higher-welfare animal products..." and routes (same, and the "chicken or fish to beef or pork" harm) | Types "a hen-year out of a cage averts about as much suffering (17.5 SADs, about 38 ced) as its extra feed emissions cost (about 40 ced)": the figure is now 7.8 SADs (about 38 ced still, the slider compensates) but the emissions' ced fall about 2.2x with the slider (about 18), so the sign is no longer unclear; the 2.5 kg "about 21 ced" falls likewise (about 9). Both are under 1-3% items. | Recompute these ced figures at the current slider (17.5 SADs -> 7.8 SADs; 40 ced -> about 18; 21 ced -> about 9) and say the net is a small gain. | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared SADs facts (sad_factors, lives, aim_wp) and the chicken slider | ACE's 2026 SADs summary (https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU/edit) | not re-fetched | restated and audited with rules sads-v2 and broiler-breeders; the model reads them unchanged |
| model-own sources | as in the previous round | not re-fetched | scoped verification: no row, source or value of the model changed |

## Drivers
Top drivers: `share_reached`, `answer_vs_intervention`, `mobiliser_share`, `win_years_counted`, `species_existence_value`. Mechanical `far-below` medium (0.0303x the animal-welfare median) is pre-existing (about 0.05x with the headline before the rules) and explained by the model's judgment chain in earlier rounds.
