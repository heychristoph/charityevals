# Audit: ai-consultation-engagement-charityevals, round 2
Result: -2352 ced/$ = -0.2685 years of healthy life per 1,000 dollars (range -0.3773–0.000, 100% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00022 (×-1221). Verdict: pass.
Model-sha: e302c341f7d9d36bd90f8c1855aa6a706c52b2280fcc27fffd8046faf06cc57d
Rules: 0.5.11
Scope: a scoped verification (round 2). It covers round 1's high and four mediums, the changes in commit cf9bf367 made for them, and any new high or medium those changes introduced. The idea's scope is unchanged: an AI-first consultation-response charity for the EU institutions, the UK's four governments and the ten member states with the most farmed animals, about $1.68M over its first five years. The AI-first budget rows and `ai_quality_adj` are still the model's own typed inputs. The fixes touched the cost per SAD (a top-6 driver) and a money row, so this round ran on the strongest model.
Preflight: pass (no blocking line). The preflight output dates from the audited commit and still has four lows: two simulation notes (`animals_under_rule`, `share_of_animals_touched`) and two generated-file notes. The simulation notes are the false positives explained in round 1. For the generated files, run `npx tsx scripts/summaries.ts` before merging (round 1's finding 13, the builder's). audit-model lowers the spread finding to low because the summary now says the result is mostly uncertainty. Invariants: none.
Previous round:
- 1, high, `compliance_cost_per_sad` typed for all species: **resolved**.
- 2, medium, `costly_change_share` with no reference class: **resolved**.
- 3, medium, `caused_share` overlapping `counterfactual_adj`: **resolved**.
- 4, medium, breadth and depth of a won ask overlapping and unanchored, and one ask credited per submission: **resolved**.
- 5, medium, the summary didn't say the result is mostly uncertainty: **resolved**.

**Finding 1, recomputed.** `compliance_cost_per_sad` is now a formula of live rows, and the engine gives the figures below.
- `cost_per_sad_hen` is $0.513. It reads `@compliance_costs.eu_cage_free_egg_imports_cost_per_year_eur × @fx.usd_per_eur_2025 × @cpi.usa_2024/@cpi.usa_2025 × 1.4 / (9.3M × 1.15)` over `@sad_factors.sads_per_hen_year_cage_to_aviary`.
- `cost_per_sad_sow` is $23.31, Proposition 12's pork part over its sows in 2024 dollars, over `sads_per_sow_year_group_housing`. This matches round 1's recomputation.
- `compliance_cost_per_sad` is 0.6 × 0.513 + 0.4 × 0.6 × 23.31 + 0.4 × 0.4 × 0.513 = **$5.99**, against the $6.2 round 1 estimated.
- The three API-sourced rows (`eu_import_caged_hens`, `eu_import_hen_years_per_hen`, `eu_battery_cost_ratio`) carry the same values, ranges and quotes as animal-policy-international-charityevals's `eu_caged_hens`, `eu_hen_years_per_hen` and `eu_battery_cost_ratio`. The site reads the egg-import fact the same way in both models.
- Fish and broilers take the hen's figure, and cattle, sheep and rabbits the sow's. All are declared in `gaps`.

**The builder's departures, ruled on.**
- **Hen cost at the battery-cage reading, not the enriched-cage one: accepted.**
  - The block is real. INV-3 (normalization.md, section 3) says "No other row reads `@welfare_ranges.*` or `@aim_sads.*`" outside the `ced_*` rows. The enriched figure (`sads_per_hen_year_enriched_to_aviary`, 3.05) is in 2025 SADs, and restating it in the model's 2024 SADs would need `@aim_sads` in a cost row. The fix round 1 named can't be built inside the rules.
  - The shared fact anticipates this reading. Its explainer says "Models scale it for battery cages (21% against 15%)", and API's model reads it the same way. The result is a whole reform's cost and SADs in one consistent SAD version.
  - The choice moves the result about 13%. With the enriched figure ($1.57 a SAD) the cost per SAD would be about $6.79, not $5.99. The hen term is only about 7% of the cost per SAD; the sows' is 93%.
  - The battery figure isn't clearly worse as a best guess. The hen figure stands in for every chicken and fish step, most of them broilers', and the site prices no broiler reform. It sits between the setting's two hen anchors: the UK colony-cage ban at $0.24, a de minimis lower bound, and the EU enriched-cage figure at $1.57. Their geometric middle is about $0.61. `step_vs_reform_cost_ratio` (0.3–3) carries far more of the uncertainty.
  - A fix outside this model is in finding 1 below.
- **Lows 7 and 8 not applied: accepted.**
  - Low 7 is an owner note about API's payers, outside this model. This model already uses the better EU figure.
  - Low 8: the step-versus-reform ratio and a won ask's SADs describe this programme's mix of asks, not one physical change other models would read. The write-up says this. Round 1 rated both low, and lows don't reopen a round.

**The other mediums.**
- **Finding 2.** `costly_change_share` is now 0.75 (0.5–0.95), weighted by the suffering spared. It is anchored on Defra's four farmed-animal consultations in 2025, the Commission's 2023 transport proposal and Animal Ask's cases. Changes paid from public money count as costly, at the same cost per SAD, under 2.20 and 2.23. The `gaps` entry on public money was removed, which is consistent with that.
- **Finding 3.** `caused_share` (0.4, 0.15–0.7) now asks only whether officials would have made the change anyway. Its explainer says other animal groups belong to `counterfactual_adj` and partners to `attribution_share_shared`. "Pressed by others in meetings" is gone.
- **Finding 4.** Breadth (`share_of_animals_touched`) and depth (`sads_per_animal_year_changed`) are now distinct, and no example appears in both.
  - Breadth is anchored on the UK colony-cage ban's share of hens (about 4M of 45M, 9%) and the EU's share in enriched cages (34.5%).
  - Depth is anchored on the shared whole-change figures: a broiler's space-only change, about 0.6–0.9 SADs a bird-year, and a quarter of the hen's enriched-cage move.
  - `asks_won_per_successful_submission` (1.3, 1–2) enters `p_success`, so it reaches both `downstream_value` and `compliance_uov`. `p_success` is now an expected count and stays below 1 even at every input's high end (0.4 × 2 × 0.7 = 0.56).
- **Finding 5.** The summary and the write-up now say "the result is mostly uncertainty". audit-model lowers its spread finding to low because of it.

**The result's change, accounted for.** The result went from -0.0318 to -0.2685, ×8.4. That is the product of the changes: cost per SAD ×4.0, costly share ×1.25, caused share ×1.33, asks won ×1.3, and the side effect now on costs too, ×0.97. The new `sign_turn_weight_multiple` gives 534. It is off the result's path, and its formula is right: the people side scales with one over `$chicken_vs_person` and the animals' side does not. It matches round 1's ratio of about 110 × 4.0 × 1.25. The write-up's "about eightfold", "about fourfold", "60% to 75%" and "30% to 40%" match the engine. The sign still holds in every draw.

No new high or medium was introduced.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | comparability | `cost_per_sad_hen` | The battery-cage reading is accepted (see above), but the setting's own hen reform is enriched cage to aviary. The rules stop any model from restating the enriched figure in 2024 SADs: INV-3 keeps `@aim_sads` in the `ced_*` rows. | facts/sad_factors.json holds `sads_per_hen_year_enriched_to_aviary` in 2025 SADs only. That fact file already restates figures between versions in its notes (cage-to-aviary low end: 7.93 × 0.463966 / 0.347334). | For the owner, outside this model: add a 2024-basis enriched-to-aviary figure to facts/sad_factors.json (3.05 × 0.463966 / 0.347334 ≈ 4.07, range half to double). Then this model could read the enriched cost per SAD, or average the two readings. | +13% harm at the enriched figure (-0.2685 → about -0.304) |
| 2 | low | presentation | write-up, "What drives the result" | "a sow's housing costs about forty-five times a hen's per day spared" is typed into the prose. It is right today (23.31 / 0.513 = 45.4), but it goes stale if a fact moves. | Write-up text. | Write it as a ratio placeholder if story/prose supports one. Otherwise say "tens of times". | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `ask_in_final_text_share`, `asks_won_per_successful_submission` | https://mercatus.org/media/53696/download | verified | scripts/fetch.sh got a 403 bot check, but the PDF loads in a reader. Abstract: "on 42 percent of the issues raised by commenters. However, there are some revealing patterns in the type of comments that agencies respond to. Comments merely requesting clarifications in language, without requesting policy changes, lead to agency changes more than half the time, whereas substantive comments lead to changes at a significantly lower rate." Round 1's finding 10 is resolved. |
| `eu_import_caged_hens` | https://www.animalpolicyinternational.org/_files/ugd/71ce25_77d2ab3f8d734be7a3b2cb6771532e82.pdf | matches peer | Same quote and values as animal-policy-international-charityevals's `eu_caged_hens`. |
| `eu_battery_cost_ratio` | https://www.animalpolicyinternational.org/_files/ugd/71ce25_663c9ebe1509429e8cfc42b91d2a5b24.pdf | matches peer and fact | Van Horne and Bondt's 15% and 21%, as quoted in API's model. The fact's explainer names the scaling. |
| `cost_per_sad_hen`, `cost_per_sad_sow`, `compliance_cost_per_sad` | facts/compliance_costs.json, facts/sad_factors.json, facts/farm_animal_laws.json | recomputed | $0.513, $23.31, $5.99 (engine) |
| `animals_under_rule` | https://agriculture.ec.europa.eu/document/download/9bdf9842-1eb6-41a2-8845-49738b812b2b_en | quote as verified in round 1 | p. 9, 391,580,323 hens, 34.5% enriched. Round 1's finding 9 is resolved. |
| `costly_change_share` | GOV.UK Defra consultations 2025 search | verified in round 1 | The four farmed-animal consultations named in the note match round 1's reading. |
| `ai_compute_per_year` | https://platform.claude.com/docs/en/about-claude/pricing | quote reordered | "$4 / MTok … $20 / MTok" in the page's order. Round 1's finding 11 is resolved. |

## Drivers
1. `animals_under_rule` (judgment, anchored on EU and UK flock sizes): ×0.07 to ×10.
2. `share_of_animals_touched` (judgment, breadth, anchored on the UK cage ban's and the EU's enriched-cage shares): ×0.1 to ×6.
3. `sads_per_animal_year_changed` (judgment, depth, anchored on the shared whole-change SADs): ×0.2 to ×5.
4. `$mobiliser_share` and `$win_years_counted` (shared).
5. `step_vs_reform_cost_ratio` (judgment, no study): ×0.3 to ×3.

The sign comes from the site's weight of a chicken against a person. It turns at about 534 times the default. The model's own inputs only scale how large the harm is.

The most useful improvements:
- a recorded sample of won consultation asks, to price a step against a whole reform and to anchor breadth times depth;
- a shared cost of a broiler welfare reform, so poultry no longer take the hen's figure;
- the 2024-basis enriched-cage SAD fact (finding 1).
