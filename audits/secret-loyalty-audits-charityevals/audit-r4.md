# Audit: secret-loyalty-audits-charityevals, round 4 (scoped verification)
Result: 7.842e-6 daly/$ = 0.007842 years of healthy life per 1,000 dollars (range 0.000–0.08092, 21% of draws at or below zero, as audit-model prints them: the page's); cause median not re-read this round. Verdict: fix needed.
Verdict: fix needed (1 medium, 0 high)
Model-sha: e6ea0fcd1e0fdee372661f3db23f88cd4b7dd5ded4295e302353641a9e1b3fd7
Rules: 0.10.1
Scope: unchanged from round 3 (idea, five-year budget about $4.3M).
Preflight: pass (lows only: stale generated/distributions.json and usage.json, the `ai_misuse_cost_share` swing).
Previous round: highs 1-3 (typed pay, load, tooling FTE): resolved (rows now read `@forecasting_org.pay_ml_fair` and `oncost_factor`; BLS quote and range kept in the explainer; `tooling_build_fte` kept with two checked INV-4 waivers whose reason holds, the anchor is AuditBench/Lamerton and Roger; the catastrophe_relevant_share/hazard_harm_share waivers are gone and preflight passes). Medium 4 (competitors): resolved (Microsoft 10 Nov, Lamerton/Duddu/Rudner, Ciesielski-Listwan/Jovellanos named in the counterfactual explainer, summary and write-up items 6-8; best guess 0.25 to 0.20, range 0.08-0.40; effect as predicted, 0.0098 to 0.0078; eval_uptake_adj explainer carries the general-loyalty case).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation (stale typed numbers) | alumni route note, gaps note (model lines ~167, ~382), write-up lines 57, 98, 120 | The fix to `staff_work_year_cost` (whole budget over staff, now pay-based, $169k not $201k) changed the alumni numbers, but the prose still types the old ones: "about 5.1 people" (live `fb_staff_people` 6.05) and "uncapped +204% of the result without the route" (live: `fb_staff_value_uncapped` 79.0 over `outcome_without_alumni` 26.05 = +303%). The route share 23% and the cap binding are still right (7.81 / 33.86). | `npx tsx` evaluation of the rows; grep | Replace the typed 5.1 and +204% in the route note, the gap note and the write-up (table row, "Counting each change once" bullet, "Not modelled" bullet) with live tokens ({{row:fb_staff_people}}) or the current values (6.1 people; +303%); the cap still binds, so the result is unchanged. | none (words only) |
| 2 | low | presentation | `staff_work_year_cost` | Checked: formula is now founders, ops and staff pay over their FTE; $169k, consistent with pay x load. Fine. | | | none |
| 3 | low | source | access_contract | Source URL now https://www.nist.gov/caisi with note; 17% reworded. Fine; the specific announcement URL is not cited. | | | none |

## Checks of the fixes
- MECE and alumni rule: alumni still capped at `@catastrophe.alumni_cap_share` of the result without the route; adjustments exclude the counterfactual and the charity's own uptake rows; no double cut. Route share 0.231 matches the live value.
- Sibling consistency: counterfactual explainer and write-up list the same new work; "nobody audits" list items 6-8 present.
- Summary mentions alumni; checked line updated (write-up line 132).
- `salary_sacrifice` explainer states it is the shared gap, off by default: fine.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| research_salary | bls.gov OOH computer and information research scientists | verified in round 3 | $140,300 now carried by the shared fact; value unchanged |
| new competitor items | Microsoft blog, NeurIPS workshop pages | verified in round 3 | unchanged |

## Drivers
As round 3: `ai_catastrophe_chance`, the shared extinction cut, `mobiliser_share`, `win_years_counted`, `eval_uptake_adj` (judgment).
