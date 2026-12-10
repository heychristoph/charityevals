# Audit: animal-equality-charityevals-diet-change, round 2
Result: 0.1113 ced/$ = 6.588e-4 years of healthy life per 1,000 dollars (range 5.951e-5–0.004524, 0% of draws at or below zero); cause median 0.001231 (×0.54). Verdict: fix needed.
Model-sha: 51c674e2e5cab174bec74c3a9742752305efe3d1546a1e521c45aef2a945f940
Rules: 0.15.3
Scope: unchanged from round 1. The cost is the diet share, 14% of $7,906,943, × overhead 1.216 = $1.35M. It matches the `diet-change` line ($1,106,972). Education and iAnimal now have their own model (animal-equality-charityevals-other-programmes).
Preflight: passes (no blocking line). Medium `shared-fact us_meal_mix`: judged below. Medium `peer-mention` in the write-up: new, finding 1. Low: simulation out of date. The INV-4 waivers were checked (below).
Previous round:
- #1 high (`unit_cost`, next-dollar factor dropped): **resolved**. `estimate_basis` is now "unit_cost" and `marginal_vs_past_average` is deleted. `sads_per_donor_dollar`, `tco2e_bridged`, `dalys_bridged` and `existence_dalys_bridged` no longer read it. Neither the model nor the write-up mentions the next dollar except to say it isn't taken. The result went 3.253e-4 → 6.588e-4 (×2.03; predicted ×2.04, less the cost +1.4%).

`us_meal_mix` (preflight medium `shared-fact`, asked): **acceptable for now, a low for the owner**. The typed 1.5 (0.75–3) is the site's written rule: docs/normalization.md, "Diet change", "US meals 1.5 (0.75–3) … a labelled judgment". The row quotes the rule and gives the same value and range as every other diet model that has US eaters. No result differs because of it, so it breaks no "one consistent way". A shared fact is the better form. But adding it makes INV-4 flag all nine readers at once, imports among them, so it has to land in one site-wide change that the owner decides on, not in this charity's PR. The builder's proposal is the right route. It does need one fix of its own (finding 2).

INV-4 waivers added (each checked, and each is a real coincidence):
- `animal-equality-charityevals-diet-change us_meal_mix = @meals_on_wheels.fall_fatality_vs_national`: a meal's suffering ratio against fall deaths per faller among meal clients (1.0/1.5/3.0). Unrelated; equal at 1.5.
- `animal-equality-charityevals-other-programmes us_meal_mix = @meals_on_wheels.fall_fatality_vs_national`: the same.
- `animal-equality-charityevals-other-programmes counterfactual_adj = @climate.eu_methane_regulation_counterfactual`: iAnimal viewers' change that other outreach wouldn't have brought (0.85) against a regulation's import-standard tonnes (0.2/0.5/0.85). Unrelated; equal only at the fact's top end.
- `animal-equality-charityevals-other-programmes fish_share_other_meals = @diet_effects.meat_per_meal_kg`: a share against kilograms (0.1/0.15/0.25). Unrelated. The waiver text says "(0.25 kg)", which is the fact's top, not its best (0.15): wording only.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | writeup "How this model was checked" | New, from the round-1 fixes. "the site's US meal ratio is typed into this model, as into the site's other diet models" trips preflight's `peer-mention` (site text never mentions other charities' models). | preflight: `medium peer-mention write-up: compares with others ("the site's other diet models")`. | Write "Preflight leaves one medium open: the site's US meal ratio (docs/normalization.md, diet change) is typed into this model as a labelled judgment; a proposal to make it one shared fact is filed." Re-run preflight until the line is gone. | none |
| 2 | medium | structure | .claude/skills/build-cea/templates/proposals/2026-12-10-us-meal-ratio-fact.md | New, from round-1 finding 3's fix. The proposal names its nine readers by model id, and some are evaluation-set charities. `evaluation/skills-hygiene.test.ts` ("… names no evaluation charity") fails: skill files must not leak the blind set. | vitest: `build-cea/templates/proposals/2026-12-10-us-meal-ratio-fact.md names no evaluation charity` fails. | Replace the list of model ids with the way to find them: "every diet row that types the US ratio 1.5 (0.75–3): the `*meal_mix*` rows of models/ whose value is that, and the readers named by preflight's `shared-fact us_meal_mix` lines". Keep the rest. Re-run `npx vitest run evaluation/skills-hygiene.test.ts`. | none |
| 3 | low | presentation | `source.url` | The URL is https://charityevals.org/animal-equality, but this model's page is /animal-equality/animal-equality-charityevals-diet-change. `src/lib/own-source-url.test.ts` fails. This predates round 1. | vitest "a model's own source is its page". | Set `source.url` to "https://charityevals.org/animal-equality/animal-equality-charityevals-diet-change". | none |

Lows of round 1, as seen: #2 the evidence explainer's reason is moved to the missing-data step (done). #3 the meal mix is now `us_reader_share * us_meal_mix + (1 − us_reader_share)`, 1.165 (done). #4 the quote is copied from the page (done; "1+ MILLION VISITS TO THE LOVE VEG WEBSITE" is on the page). #5 the write-up is updated.

audit-model also prints a medium `spread` (own ranges 1,876× joint). Round 1 judged it (5.8e-6–0.0129) and it predates these changes. The ranges have anchors (years 0.25–3 on Faunalytics' lapse data). The 5–95% range shown on the page is 76×. It is not reopened.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| web_visits_total (quote) | https://animalequality.org/2025-annual-impact-report/ | verified | "1+ MILLION VISITS TO THE LOVE VEG WEBSITE". |
| us_reader_share (anchor) | Form 990 2025 Part III 4b | verified in round 1 | "85,000 users". |
| us_meal_mix | docs/normalization.md "Diet change" | checked | "US meals 1.5 (0.75–3) … a labelled judgment". |

## Drivers
1. `species_existence_value` (shared slider, through the land spared).
2. `kit_years_lasting` (0.75, 0.25–3): judgment anchored on Faunalytics' lapse data.
3. `missing_data_discount`: shared.
4. `@ai_food_answers.smd_map_reduction`: sourced.
5. `@diet_effects.health_dalys_per_kg_meat`: shared.

Sanity check: 0.54× the cause median, as round 1 predicted after its high. Side effects are about three quarters of the result. They come from shared figures, and the write-up says so.
