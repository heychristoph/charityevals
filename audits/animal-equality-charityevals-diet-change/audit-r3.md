# Audit: animal-equality-charityevals-diet-change, round 3
Result: 0.1113 ced/$ = 6.588e-4 years of healthy life per 1,000 dollars (range 5.951e-5–0.004524, 0% of draws at or below zero); cause median 0.001231 (×0.54). Verdict: pass.
Model-sha: fe05f358ab51395d8051a2bbb4884ed685c0d597dd4cc6a3a444b057d0c06306
Rules: 0.15.3
Scope: unchanged from round 2 (Love Veg, the diet share 14% of $7,906,943 × 1.216). This round checks `git diff d4d0e604..994adece`. The only change to the model is `source.url`. The other changes are to the write-up, the proposal file and a waiver's wording. The result is the same as in round 2.
Preflight: passes (no blocking line). The medium `shared-fact us_meal_mix` is still the one round 2 judged acceptable, a low for the owner while the proposal waits. The `peer-mention` line is gone. Low: simulation out of date. audit-model's medium `spread` (1,876×) predates this round and was judged in round 2.
Previous round:
- #1 medium (write-up peer-mention): **resolved**. The text now reads "the site's US meal ratio (docs/normalization.md, diet change) is typed into this model as a labelled judgment; a proposal to make it one shared fact is filed". Preflight prints no `peer-mention`.
- #2 medium (the proposal named evaluation-set models): **resolved**. .claude/skills/build-cea/templates/proposals/2026-12-10-us-meal-ratio-fact.md no longer lists model ids. It says how to find the readers (the `*meal_mix*` rows typing 1.5 (0.75–3), and preflight's `shared-fact us_meal_mix` lines). `npx vitest run evaluation/skills-hygiene.test.ts` passes (74/74).
- #3 low (`source.url`): done. `src/lib/own-source-url.test.ts` passes.

The waiver text for `fish_share_other_meals` now gives the fact's best (0.15 kg, 0.1–0.25) and says the two are equal only at the top end. That is wording only, and correct.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| — | — | — | — | No new high or medium. The changes are text and a URL. | preflight; audit-model 6.588e-4 as in round 2 | — | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| source.url | https://charityevals.org/animal-equality/animal-equality-charityevals-diet-change | checked | Matches the model's page (test passes). |

## Drivers
Unchanged from round 2: `species_existence_value`, `kit_years_lasting`, `missing_data_discount`, `@ai_food_answers.smd_map_reduction`, `@diet_effects.health_dalys_per_kg_meat`.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.003557 → 0.003547 (−0.29%), 19 rows changed, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
