# Audit: align-ai-models-animal-welfare-charityevals, round 4
Result: 0.3411 ced/$ = 3.894e-5 years of healthy life per 1,000 dollars (range 0.000–8.552e-4, 77% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×0.232). Verdict: pass.
Model-sha: da0c929ca8db0371ac76c857d9d5e979929c5192c9113c5c2bae4bdbe9559a4a
Rules: 0.7.1
Scope: an audit of the parts changed after the steelman route audit, plus the route audit itself. Changed parts: the climate and eaters'-health rows on the meals replaced (`kg_per_tonne` to `ced_from_daly`, with the new shared fact `diet_effects.cn_kg_co2e_per_kg_meat`); the per-message figures moved into the new shared file facts/ai_food_answers.json (rows now read `@ai_food_answers.*`); the new catch-all `open_weight_apps_side_effect`; `credited_meals`; `routes` (new); `gaps`; the summary, story and write-up. The programme is unchanged: a new charity getting Chinese and other non-US or open-weight developers to train and test for care toward animals. Unchanged parts passed rounds 1–3 and are not re-audited. Composition at the defaults: climate 60% of the result, eaters' health 34%, animals 6%. The headline moved from 1.911e-6 (round 3, older rules) to 3.894e-5, almost all of it the two new outcomes: the animals alone are about 2.3e-6.
Preflight: pass (run for this round, no blocking line). Lows: `share_reached` ×0.1/×5 (a judged share's real spread: false positive, as in rounds 2–3); two routes without a `share` (finding 3); generated files out of date (run `npx tsx scripts/summaries.ts`).
Previous round (r3): pass, with no open high or medium; its one low (the label of `open_request_share`) is fixed.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `beneficiaries` (scripts/beneficiary-countries.ts OURS) | `{CHN: 0.9, FRA: 0.1}` predates the new outcomes. About three fifths of the result is now greenhouse gases, whose harm falls worldwide. Peers built on the same diet-change rows set climate to "world" by share of the result (ai-diet-coach, supermarket-plant-protein-ratio). | composition above; normalization.md "Where each model's beneficiaries are" | `{ world: 0.6, CHN: 0.36, FRA: 0.04 }`, note "by share of the result at the defaults: the greenhouse gases (about three fifths) worldwide; the eaters' health and the animals in China and, for Mistral, France". | none at default (home-country readers only) |
| 2 | low | presentation | write-up "What drives the result" | The first and last bullets name the shared health figure per kg and "the climate bridge's deaths per tonne" as drivers. The tornado's top five are `share_reached`, `answer_vs_intervention`, `mobiliser_share`, `win_years_counted` and the missing-data discount. The health figure is eighth, and deaths per tonne is not in the top 12. | audit-model tornado | Order the bullets by the tornado. Keep "the greenhouse gases and eaters' health are most of the result" as a sentence after the list. | none |
| 3 | low | presentation | `routes` "Farmers who ask the assistants …", "More capable AI systems later …" | No `share` (preflight). The later-AI route is said to be "possibly larger than every counted route": give its share, or the reason it can't be sized (beyond the years counted it is the shared `$win_years_counted` question). Add `pending` naming a family proposal if it is thought to be a fifth or more, as in impact-routes.md section 3. | preflight lows | As stated. | none |
| 4 | low | missing-route | `routes` | Two routes the lenses find are not listed. (a) Agents trained for care book fewer animal attractions (TAC, the shared plant-option anchor, measures exactly this): about 0.02% of the result by quick estimate. (b) Harm: developers' post-training effort on animal environments displaces their safety work, which the site values far above an animal dollar. It is smaller here than for a mandatory Code duty: the environments are an optional addition to an existing post-training mix, and Chinese and open-weight developers' safety teams are small. It is unsized. | TAC abstract (fetched) | Add (a) as `left-out` (under 1%). Add (b) as `left-out` with its direction (lowers the result) and the reason it is small. | none |

No high or medium finding. The new rows are the diet-change family's rows, formula for formula, as in ai-diet-coach-charityevals: the meals' tonnes and health share the one `credited_meals` row with the animals. The production response, adjustments and side effects multiply all three. The health lag is discounted. Fish meals take the shared omega-3 loss. The climate bridge is the standard formula with `extra_deaths_per_tco2e` 0. No double counting between the new and old routes. The `land_meat_meal_share` (0.6) and `fish_share_other_meals` (0.35) judgments are anchored on China's food supply (OWID/FAOSTAT 2024: 70.7 kg meat, 42.2 kg seafood a person). The shared `meat_per_meal_kg` (0.15, 0.1 to 0.25) fits China's 194 g of carcass meat a person a day.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@diet_effects.cn_kg_co2e_per_kg_meat` (new fact) | https://ourworldindata.org/grapher/per-capita-meat-type?country=~CHN (CSV) | verified | "China,CHN,2024,18.91,8.21,3.86,38.84,0.86,42.16": shares 55/27/12/5/1%. The weighted sum at the shared per-kg figures is 9.0, not the stated 9.1. Less 0.5 for the plant-based meal gives 8.5, inside the range (5 to 20). |
| `@diet_effects.kg_co2e_per_kg_pork_carcass`, `kg_co2e_per_kg_chicken_carcass` | facts (sources checked when added) | read | 7 and 4.5, as the fact's arithmetic uses. |
| `@ai_food_answers.*` (new shared file) | https://www.nber.org/papers/w34255; https://doi.org/10.1016/j.appet.2025.108233; https://doi.org/10.3390/nu13124555; https://doi.org/10.1080/15534510.2025.2475802 | verified in rounds 1–3 | Values, ranges and quotes match the rows verified there; only their home changed. |
| `@ai_food_answers.plant_option_share` | https://arxiv.org/abs/2606.18142 | verified (re-fetched) | "welfare rates increasing from 32 to 80 percentage points, with a mean of 53". |
| `@ai_food_answers.usage_growth` | https://technode.com/2026/07/14/questmobile-chinas-ai-native-apps-reach-499-million-monthly-active-users/ | verified (round 1) | 499 million MAU, up 85.4%. |
| `open_weight_apps_side_effect` | https://openrouter.ai/state-of-ai | not reached; a catch-all judgment | Used only as context ("about 13% of tokens"); the 20% is a stated judgment with no anchor, under a fifth. |

## Routes
My list, made from the source page ("Establish benevolence toward animals as a recognised part of alignment, featured on comparison sites and public leaderboards; Get animal welfare benchmarks into model cards; Build reinforcement learning environments …; Red-team models …; Bring more model developers along, including open-weight and non-US labs") and the lenses, before reading `routes`.

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Trained assistants change open food answers; meals replaced: animals | ~6% | yes | modelled |
| The same meals: greenhouse gases | ~55% | yes | modelled |
| The same meals: eaters' health | ~30% | yes | modelled |
| Apps and fine-tunes on the open weights | ~15% | yes | catch-all, holds (under a fifth) |
| Shopping questions and agents' food purchasing | ~8% | yes | catch-all, holds |
| Agents book fewer animal attractions (TAC's own setting) | ~0.02% | no | missed, negligible (finding 4) |
| Farm husbandry advice | unsized, sign unclear | yes | left-out, holds |
| Higher-welfare product switches | <1%, sign unclear | yes | left-out, holds |
| Leaderboards, model cards and red-teaming that help others' work with US labs | <1% | yes | left-out, holds |
| Later, more capable AI systems (the source's deeper reason) | unsized | yes | left-out (finding 3) |
| Harm: users react against moralising | ~−4% | yes | modelled |
| Harm: developer turns away from later asks | ~−1% | yes | modelled |
| Harm: switches to beef or pork | ~−3% | yes | left-out, holds |
| Harm: training effort displaces developers' safety work | unsized, small (optional addition) | no | missed (finding 4) |
| Version: US frontier labs | ~0.9 to 1.2× the chosen version | yes | ruled out, holds (no stronger) |
| Version: leaderboards and norms only | smaller | yes | ruled out, holds |
| Digital minds | not this idea's | yes | ruled out, holds |

The steelman added outcomes and catch-alls. It raised no parameter: the per-message figures moved to facts unchanged, and the new judgments sit on their anchors. The ceiling holds: about 41,800 meals and 42 t CO2e against about a trillion animal-product meals a year in China.

## Drivers
1. `share_reached` (judgment, anchored on the field's record). 2. `@ai_food_answers.answer_vs_intervention` (shared judgment, three named studies). 3. `$mobiliser_share` (shared). 4. `$win_years_counted` (shared). 5. `$missing_data_discount` (shared). Then `plant_option_share` (TAC), `intervention_weeks` and `health_dalys_per_kg_meat` (shared). The climate and health legs make the animal weights matter little; what would most improve the model is unchanged: a measured split of chat food requests and any count of meals changed by an assistant's suggestion.

Peers (audit only): ×0.232 the cause median, inside 10×, now that the diet family's climate and health are counted as in its peers.

Sanity check of the page: 77% of draws at zero (the charity closing, then no adoption) matches the summary. The summary and write-up say the greenhouse gases and health are most of the result; that is true (94%).

## Preflight output (`npx tsx scripts/preflight.ts align-ai-models-animal-welfare-charityevals`, run 2026-12-03)
```
# align-ai-models-animal-welfare-charityevals
low simulation share_reached: alone at 0.00500..0.250 it moves the result ×0.100 / ×5.00: a calendar year drawn, a remainder of large figures or a net near zero?
low routes routes "Farmers who ask the assistants for husbandry advice get welfare-improving answers (stocking density, water quality, stunning)": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "More capable AI systems later weigh animals' interests when they advise on or run farming, food supply and policy": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low generated generated/distributions.json: align-ai-models-animal-welfare-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @ai_food_answers.chatgpt_messages_per_day, @ai_food_answers.cooking_share, @ai_food_answers.health_share, …: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (beneficiaries by share of the result, drivers, route notes); headline as the round printed it. Mechanical: headline unchanged, against HEAD.

Re-stamped (3 Dec 2026): Each open share now multiplies its own messages rather than dividing one out (0/0 at a 0% open share; Codex review); headline unchanged. Mechanical: headline unchanged, 4 rows changed, against HEAD~1.
