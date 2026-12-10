# Audit: ai-uplift-for-safety-orgs-charityevals, round 9 (scoped verification of round 8's fixes)
Result: 2.106e-4 daly/$ = 0.2106 years of healthy life per 1,000 dollars (range 0.000-3.768, 54% of draws at or below zero, as audit-model prints them); cause median 0.3010 (x0.700). Verdict: pass.
Verdict: pass
Model-sha: f028e770a723bd9b82b747c898c503413b7322be3f2d1b866a3f440fd0f16584
Rules: 0.10.1
Scope: as round 8 (idea model, automated coach, five years); only round 8's highs and mediums and what the fixes touched.
Preflight: pass (lows: fb_share_working swing past zero, stored simulation and usage out of date, all expected).
Previous round: N1 (high) resolved: fb_staff_career_years is gone; `fb_staff_work_years` = @catastrophe.field_work_years (5, 2-10) feeds fb_staff_work_dollars, fb_work_years stays the coached people's own lead (1.25); result 0.2041 to 0.2106 (+3%, as my r8 scratch said). N2 (high) resolved: INV-4 waiver for hazard_harm_share is in src/engine/normalization-waivers.json with the stated reason; preflight clean. L1 (write-up history) and L2 (stale simulation) not re-opened. The fixer's extra waiver for other_uses_side_effect against the benchmark fact is moot: facts/ai_work_benchmark.json was deleted on purpose today, no reference to it is left in this model, and preflight passes.

Checks. The explainers of the new row and of fb_staff_work_dollars use {{row:}} and {{range:}} tokens and say why fb_work_years is not reused; no typed 3 or "career years" is left in rows, routes or write-up. Staff-alumni rule intact (live values: fb_staff_people 0.196, fb_staff_share_working 0.10, 5 work-years, alumni_cap_share 0.3 not binding: uncapped 18.75 against a cap of 63; alumni_value applied once, own mix, after only missing data and mobiliser share). Typed result figures: none in summary, story, gaps or write-up (all tokens).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | routes (Staff who go on to other AI-safety jobs) | The typed `share` is 0.02, the live alumni share of the result is 0.082 (alumni_value 18.75 of outcome_total 229.0). It was about 5% before round 8's fix and is now four times the typed share. The note and write-up use {{row:alumni_share_of_result}}, so only the rough-share column of the route list is off. | scratch values: alumni_value 18.754, outcome_total 229.03 | Set the route's share to 0.07 (on the same denominator as the other shares) and add `fb_staff_work_years` to its `rows`. | none |
| L2 | low | presentation | generated/distributions.json, generated/usage.json | Stored simulation and usage out of date. | preflight | Run summaries.ts. | range only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| field_work_years | facts/catastrophe.json | verified | 5 (2-10), the fact the fix reads |

## Drivers
Unchanged: fb_share_working, ai_catastrophe_chance, the shared misuse cut, mobiliser_share, win_years_counted; all judgments or shared figures. No open cost finding.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
