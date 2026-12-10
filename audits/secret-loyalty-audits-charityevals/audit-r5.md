# Audit: secret-loyalty-audits-charityevals, round 5 (scoped verification)
Result: 7.842e-6 daly/$ = 0.007842 years of healthy life per 1,000 dollars (range 0.000–0.08092, 21% of draws at or below zero, as audit-model prints them). Verdict: pass.
Verdict: pass
Model-sha: 1ca34f86923dd2fb71059ec52a5ec29f51cf7e34542537f170145acd215131a5
Rules: 0.10.1
Scope: unchanged (idea).
Preflight: pass (lows: stale generated files, the `ai_misuse_cost_share` swing).
Previous round: r4 medium 1 (stale typed alumni numbers): resolved. The route note, gap note and write-up (lines 57, 98, 120) read {{row:fb_staff_people}}, {{row:staff_work_year_cost}}, the new row fb_uncapped_over_without (= fb_staff_value_uncapped / outcome_without_alumni, live 79.0 / 26.05 = 303%) and {{row:alumni_adj}}; no typed 5.1, $201k, +204% or x0.14 remains. Result unchanged; cap still binds (7.81 / 33.86 = 23%).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | gap note "Staff alumni's later work beyond the job's uplift" | The note calls fb_uncapped_over_without (303%) "the part of the uncapped value above the cap"; it is the whole uncapped value over the result without the route, the part above the cap being 303% less 30%. Same wording in write-up line 120. | row value | Write "the uncapped value (303% of the result without the route) less the cap". | none |
| 2 | low | presentation | route note, write-up line 81 | "÷ 2.5 years each" and "70%" typed (live 2.5, 0.697). | prose | Use {{row:fb_staff_years_per_person}} and {{row:scale_share_if_running}}. | none |

## Checks of the fixes
- The new row is a ratio of existing outcome rows, feeds no output; the rule (cap, own mix, uplift) is intact.
- Waivers added in src/engine/normalization-waivers.json for eval_effect_lag (INV-4 and shared-fact) are for other quantities with a coincidental value; preflight passes with them, reasons plausible. (A shared fact @ai_work_benchmark was removed on purpose today; its lines are resolved.)

## Sources checked
None touched.

## Drivers
As r4.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
