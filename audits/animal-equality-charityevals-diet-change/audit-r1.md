# Audit: animal-equality-charityevals-diet-change, round 1
Result: 0.05497 ced/$ = 3.253e-4 years of healthy life per 1,000 dollars (range 2.742e-5–0.001942, 0% of draws at or below zero); cause median 0.001145 (×0.28). Verdict: fix needed.
Model-sha: 7489d58dcbed38824edd04adffc0dfab2eff2a02d0591ee5667ff495196702d2
Rules: 0.15.3
Scope: Love Veg across the network, 2025. The cost is the shared diet share 14% of the network's programme spending × overhead, about $1.33M. It matches the `diet-change` line ($1,091,951). Two branches: cookbook downloads (238,000) and website visits beyond the downloads (about 0.76M; under 1% of the gain). Newsletter, workshops and food policy are in a +15% catch-all. Of the result, about 27% is animals spared and 73% is side effects (emissions 43%, eaters' health 21%, land for species 9%), all through shared figures. The other-programmes line (education, iAnimal) has no model; the corporate model's audit, finding 1, puts the fix in this model's family.
Preflight: passes (no blocking line). Low: the simulation is out of date. The two INV-4 waivers were checked and are right: `kit_counterfactual_adj` 0.65 against a climate counterfactual, and `fish_share_other_meals` 0.25 against `meat_per_meal_kg`. Neither is the same quantity.
Previous round: none (round 1).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | estimate_basis; marginal_vs_past_average | The model is declared `past_average` and reads `@next_dollar.animal_equality` (0.49). But it counts a year's downloads and visits against that year's cost: items more money buys again at about the same price (ads, copies). That is `unit_cost` (normalization.md 2.10; Convention 11; templates.md diet-change: "a year's trainings, events or pledges against that year's spending are unit_cost"), which is the template's basis, and `unit_cost` models don't read the slider (INV-18). The shared fact's own explainer says "the plant-based model is a year's outreach against that year's cost and reads none". A wrong basis is high. | facts/next_dollar.json `animal_equality` explainer; template diet-change.json `estimate_basis: unit_cost`, donor rows without the slider. | Set `estimate_basis: "unit_cost"`. Delete `marginal_vs_past_average` and its factor in `sads_per_donor_dollar`, `tco2e_bridged`, `dalys_bridged` and `existence_dalys_bridged`. Remove "and the year counts at the charity's next-dollar figure" from the summary and write-up. | 3.253e-4 → 6.638e-4 (×2.04) |
| 2 | low | double-counting | kit_evidence_adj | The explainer ends "No trial of Love Veg exists". That reason belongs to the missing-data step (common-misses 11, lint `evidence-twice`). The 0.55 itself is about the trials' quality and fit (short follow-ups, self-report, intentions), which is fine. | Row explainer. | Drop the sentence, or replace it with "that no trial tests Love Veg itself is the missing-data step". Keep 0.55. | none |
| 3 | low | normalization | meal_mix_vs_reference | The blend types the site's US ratio (1.5) inside a judgment. India's readers replace mostly egg and dairy meals, which templates.md says read `sads_per_egg_meal_replaced` / `sads_per_dairy_meal_replaced`, not the mixed meal. | templates.md diet-change; Humane World plant-based `us_meal_mix` row. | Add `us_meal_mix` reading the site's US meal ratio (as Humane World plant-based and PETA do) and a ranged `us_reader_share` (about a third). Compute `meal_mix_vs_reference = us_reader_share * us_meal_mix + (1 - us_reader_share)`. Either name India's egg/dairy share as small (under 5% of readers) or give it its own term at the egg and dairy figures. | under 3% |
| 4 | low | source | web_visits_total | The quote "1M+ LOVE VEG WEBSITE VISITS" is not the page's wording. | The page: "1+ MILLION VISITS TO THE LOVE VEG WEBSITE". | Copy the page's wording. | none |
| 5 | low | presentation | writeup | "How this model was checked" says no audit has run. "The year counts at the charity's next-dollar figure" goes with finding 1. | — | Update after the fixes. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| kit_downloads | https://animalequality.org/2025-annual-impact-report/ | verified | "238,000+ LOVE VEG COOKBOOK DOWNLOADS" (global, Jan–Dec 2025). |
| web_visits_total | same | verified (quote wording, finding 4) | "1+ MILLION VISITS TO THE LOVE VEG WEBSITE"; also "307,000+ LOVE VEG SUBSCRIBERS" (catch-all). |
| @ai_food_answers.smd_map_reduction | https://doi.org/10.1016/j.appet.2025.108233 (PMC11957195) | verified | Pooled SMD 0.07 (95% CI 0.02–0.12) over 112 interventions. |
| kit_years_lasting (anchor) | https://faunalytics.org/a-summary-of-faunalytics-study-of-current-and-former-vegetarians-and-vegans/ | not refetched; quoted figures match the study as widely reported (34% ≤3 months, 53% <1 year) | Judgment with a named reference class. |
| Love Veg context | Form 990 2025 Part III 4b (IRS XML) | verified | "Love Veg ... reaching 85,000 users, 2x the 2024 audience" (US site). |
| cost rows | as in the corporate model's audit | verified | Same facts. |

## Drivers
1. `species_existence_value` (shared slider, through the land spared).
2. `kit_years_lasting` (0.75, 0.25–3): judgment anchored on Faunalytics' lapse data.
3. `missing_data_discount`: shared.
4. `@ai_food_answers.smd_map_reduction`: sourced, verified.
5. `@diet_effects.health_dalys_per_kg_meat`: shared.
6. `@next_dollar.animal_equality`: should not be on the path (finding 1).

What would most improve the model is a follow-up survey of cookbook downloaders against a comparison group, which would replace the judged years and implementation.
Spread: the model's own ranges give 5.8e-6–0.0129. That is wide but honest for a thin persuasion branch.
Sanity check: 0.28× the cause median; after finding 1, about 0.58×. Side effects are three quarters of the result. The write-up says "more than half", which is true, and a donor could find that odd, but it comes from the shared emissions, health and land figures, not from this model.
