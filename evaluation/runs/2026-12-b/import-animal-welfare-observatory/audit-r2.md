# Audit: animal-welfare-observatory-ace-blind, round 2
Result: 7.261 ced/$ = 3.948e-4 years of healthy life per 1,000 dollars (range 1.369e-4–1.178e-3, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 5.397e-5 (×7.3). Verdict: pass.
Model-sha: 72f4bee2b258b1e20c793f8bb692fdc738a89aec854d5981adeee4ba42875ec2
Rules: 0.5.9
Scope: unchanged from round 1. ACE's 2025 CEA of two programmes, the European Chicken Commitment and Cage-Free Eggs, at 2024 full cost (EUR 600,778 + 418,399 = $1.10M of $1.61M total expenditure, ACE's "69%"). Farmed aquatic animal welfare (31%) is in `gaps`, as in ACE's CEA.
Preflight: pass. One low line, "simulation out of date". This is expected in the sandbox, which is not a git repo.
Previous round: #1 (high, broiler-side leakage): resolved. #2 (medium, partly-compliant ranges): resolved. #3 (medium, others' credit range): resolved. #4 (medium, next-dollar fact): resolved.

This is a scoped round-2 verification. It checks round 1's high and mediums, the changes made for them, and any new high or medium those changes introduced. The fixes touched a top-6 driver (`@next_dollar.animal_welfare_observatory`) and the SAD chain, so the strongest model ran this round. The result moved from 4.983e-4 to 3.948e-4 (−20.8%). Of that, about −19% comes from the next-dollar factor (0.53 → 0.43) and −2.4% from the new broiler leakage row. The new ranges move the page's range, not its best guess. The evaluator view still reproduces every `expected` (preflight). `story.ts --check` holds.

## Round 1 highs and mediums

| R1 # | Severity | Status | What changed | Check |
|---|---|---|---|---|
| 1 | high | resolved | New row `ecc_leakage`: signed judgment, −0.10 (−0.25 to 0), `side_effect: "added"`, `published: 0`. Its source is AWO's displacement risk as quoted in ACE's supplement, and its anchor is the shared egg figure (Norwood and Lusk). New row `cf_sads_share` = `cf_sads_per_dollar × cf_cost / sads_total`. `sads_per_donor_dollar` now multiplies by `(1 + cage_free_leakage × cf_sads_share + ecc_leakage × (1 − cf_sads_share))`. New `gaps` entry for slower-growing breeds (more birds and bird-days per kg, price effect on demand), `left-out`, either direction. | The formula is correct: `cf_sads_share` is the cage-free SADs over both programmes' SADs, in whichever view is live. The evaluator view is unaffected (`published` 0). The scratch run with `ecc_leakage` at 0 gives 4.043e-4, so the row's effect is −2.4%. |
| 2 | medium | resolved | Ranges added. ECC branches 0.3–0.9, with an explainer: partial ECC compliance is mostly on criteria other than breed, and ACE reports 2% of commitments fulfilled. Cage-free branches 0.25–0.75. Best guesses stay at ACE's 0.5. | `cf_strong_partly_compliant` is now in the tornado (2.89e-4 to 5.01e-4). The correlated halving is no longer shown as certain. Two residual points are lows L1 and L2. |
| 3 | medium | resolved | High end of `ecc_acc_others`, `cf_new_others`, `cf_strong_others` and `cf_light_others` widened to 0.4 ("range is ours"). The explainers name Igualdad Animal's Aldi Spain campaign and Equalia's work on Spanish retailers. Best guesses stay at ACE's 0.1. | The rows are shares of the work and the explainer says they serve with `$resource_shares` both off and on. No separate `*_resource_share` is needed. |
| 4 | medium | resolved | `facts/next_dollar.json` `animal_welfare_observatory` re-derived: room 0.65 × use 0.7 × run 0.95 = 0.43 (0.2–0.85). The note now quotes the ED's March 2025 departure, the interim leadership, the new General Director, the 2025 surplus, reserves above target, and capacity "$2.86M in Future Plans!B7". | Checked against ACE's financials sheet: E6 $2,167,365, E7 $1,606,446, E19 44.9%, E20 target $669,936, Future Plans B6 $691,388, B7 $2,858,753, B10 $283,088 for the first priority. 0.65 × 0.7 × 0.95 = 0.432. Effect −19%. One residual point is low L3. |

No new high or medium. The changes introduce no double count. They add no sign error: the leakage rows are negative and harms. They add no shared figure retyped and no unsourced driver.

## New findings

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | source | `cf_new_partly_compliant`, `cf_strong_partly_compliant`, `cf_light_partly_compliant` | The 0.25–0.75 range has no reference class. The explainer says only "the cage-free share of these companies' supply is not published". Round 1's fix asked for an anchor on Spain's laying-hen census by housing system. The rows rank 9th in the tornado, so this is not a top-5 driver. | Model explainer. | Name the anchor in the explainer: the share of Spain's laying hens still in cages in MAPA's census of laying hens by housing system (latest year). That share is a national proxy for the share of these companies' supply left to change. Centre the range on it if it differs from 0.5 by more than 0.1. | Best guess 0 unless the census moves it. Range ±27% on the leading branch. |
| L2 | low | presentation | `ecc_acc_partly_compliant`, `ecc_lidl_partly_compliant` | The explainer argues the share left to change "may be well above half", while the best guess stays at ACE's 0.5. The text and the best guess point different ways. Round 1 asked to keep ACE's 0.5. The ECC branches carry little of our view's SADs, so the effect is small. | Scratch run with both rows at 0.7: 4.289e-4 (+8.6%). | Either reword to "may be above half (the range runs to 90%)", or set the best guess to 0.6 with the stated reasoning. "Range is ours" and "best guess ours" would then both be said. | +4% at 0.6. +8.6% at 0.7. |
| L3 | low | source | `@next_dollar.animal_welfare_observatory` note | The room reasoning cites the 2025 surplus (E6 $2.17M against E7 $1.61M). It does not mention that 2024 revenue was $461k (D6) against $1.61M spending (D7), a deficit. The 2025 surplus may be partly grant timing under accrual. Over 2022–2025, revenue of $6.03M against spending of $5.38M still leaves a surplus, consistent with reserves of $722k. Room 0.65 stands. | ACE financials, Financials!B6:E7, E13. | Add to the note: "2024 revenue was $461k against $1.61M spending; over 2022–25 revenue ($6.03M) exceeded spending ($5.38M), consistent with reserves of $722k". | 0 |

Earlier lows are not reopened. Several are already fixed: #6 (`cf_new_expected_date` low 3, with the inconsistency noted), #9 (beneficiaries 97.5/2.5), #10 (`spending` and `lines` at full cost), #11 (direction in the cage-free ban gap), and #13 (story wording). #5 (the discount form) and #12 (`source.published` 2025-11-04) remain the builder's.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@next_dollar.animal_welfare_observatory` (note figures) | ACE financials sheet https://docs.google.com/spreadsheets/d/1HbriwgdhTDeoEkMeNwqA6rCcHCx9A4SJygn5CMT9Sds/edit (scratch/fin/fin.xlsx) | verified | E6, E7, E13, E19, E20; Future Plans B6, B7, B10 as quoted. The review figures (ED departure, 95% staff confidence, 2.8% recurring) were verified in round 1. |
| `ecc_leakage` source | ACE supplement https://animalcharityevaluators.org/charity-reviews/evaluating-charities/process-archive/2026-evaluation-process/animal-welfare-observatory/ | verified (round 1) | The quote on AWO's displacement risk matches. The −10% is a judgment by analogy with `@sad_factors.cage_crate_market_leakage_share`, labelled as ours. |
| `*_others`, `*_partly_compliant` | ACE CEA sheet (scratch/sheet/cea.xlsx) | verified (round 1) | The best guesses are still ACE's cells. Only the ranges are ours, and they say so. |

I made no web search this round and saw no other evaluator's figure for this charity.

## Drivers
1. `$chicken_vs_person` (shared slider, judgment).
2. `$mobiliser_share` (shared slider, judgment).
3. `$win_years_counted` (shared slider, judgment). It doubles the cage-free accountability branches (round-1 owner note #7).
4. `$daly_per_sad` and `$missing_data_discount` (shared).
5. `@next_dollar.animal_welfare_observatory` (estimate, 0.43, 0.2–0.85): now sourced on the review's room, use and run evidence.

After these come `@sad_factors.sads_per_hen_year_enriched_to_aviary`, the shared cage-free fulfilment rate and `cf_strong_partly_compliant`. What would most improve the model is the same as in round 1. A count of hens actually moved to cage-free in 2024 under the overdue pledges AWO presses would anchor the cage-free accountability branch, which carries most of our view's SADs. A census anchor for the partly-compliant share (L1) would also help.

Count: high 0, medium 0, low 3.
