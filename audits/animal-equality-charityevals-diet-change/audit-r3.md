# Audit: animal-equality-charityevals-diet-change, round 3
Result: 0.1113 ced/$ = 6.588e-4 years of healthy life per 1,000 dollars (range 5.951e-5–0.004524, 0% of draws at or below zero); cause median 0.001231 (×0.54). Verdict: pass.
Model-sha: 58d27676d7b191fa2105d8e5d595a3c58f8cf5a8b2e2e107b1dba304a6c075b5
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
