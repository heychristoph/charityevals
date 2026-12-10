# Audit: social-manipulation-evals-charityevals, round 5 (scoped verification)
Result: 4.096e-6 daly/$ = 0.004096 years of healthy life per 1,000 dollars (range 0.000–0.03312, 22% of draws at or below zero, as audit-model prints them). Verdict: pass.
Verdict: pass
Model-sha: 15b07eb5ede780df41ca66222551097d5c8e07039d901563ae44ec233d23f1d6
Rules: 0.10.1
Scope: unchanged (idea).
Preflight: pass (lows: stale generated/distributions.json and usage.json).
Previous round: r4 medium 1 (stale typed numbers): resolved. The wellbeing route note now reads {{row:wb_counterfactual_adj}} x {{row:wb_attribution_share_shared}} (live 30% and 3.9%); the alumni route note, gap note and write-up use {{row:fb_staff_people}} (3.42), {{row:staff_work_year_cost}} ($173,938) and {{row:fb_uncapped_over_without}} (44.79 / 7.91 = 566% of the result without the route); share 23% and the cap binding stand. Result unchanged.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | gap note "Staff alumni's later work beyond the job's uplift"; write-up line 108 | The token (566%) is the whole uncapped value over the result without the route, but the note calls it "the part above the cap". | row value | Write "the uncapped value (566% of the result without the route) less the cap". | none |
| 2 | low | presentation | route note, write-up line 86 | "2.5 years each" and "70%" typed (live 2.5, 0.697). | prose | Use {{row:fb_staff_years_per_person}} and {{row:scale_share_if_running}}. | none |

## Checks of the fixes
- employer_cost_uplift replaced by employer_load = @forecasting_org.oncost_factor, formulas read it; value equal to the shared figure, a live read, not a copy; result unchanged (0.004096). The write-up wording on employer costs is consistent.
- Waiver for legal_ethics_security_per_year (INV-4) has a coincidence reason; preflight passes.
- Staff-alumni rule intact (own mix, uplift 10%, cap 30%).

## Sources checked
None touched.

## Drivers
As r4.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
