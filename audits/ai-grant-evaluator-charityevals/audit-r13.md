# Audit: ai-grant-evaluator-charityevals, round 13 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 0.007929 years of healthy life per $1,000 (receipt basis 0.008345; lr.ts prints 0.007929, long-run 0.05596).
Verdict: pass (0 high, 0 medium)
Model-sha: e6a701887515ccd0bbe7d53c6b9ac3c459e496724141e83ef460a8d77a87a1de
Rules: 0.17.0
Scope: the text of the merged model (summary, story, gaps, routes, explainers) and writeups/ai-grant-evaluator-charityevals.md against the merged values; the builder's only edit is the staff_hired_work_years explainer.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | - | - | - | No open high or medium | - | - |

Checks:
- The -5% comes from the shared value of the cause portfolios rescaling the verticals; the typed text holds ratios and inputs, which did not move: decisions route 47% of route sizes = 0.662 of the modelled good (decisions_route_share), harms -9, -7, -4, -1% sum to about a seventh of the total (6.4 + 5 + 2.8 + 0.7 = 14.9%), validation chance 0.5, decision gain 0.08, cost 716,581, years_of_impact 5 (reads @reform_speedup.other), side effects +12%.
- Results typed in the write-up are placeholders ({{result}}); the dated 0.0100 and 0.0035 are history lines.
- No staff-alumni route described as counted (gap and route say left out for every charity; the route has no share) and no win-years slider wording (grep); the unused staff_hired_work_years explainer now says it is context only.
- Preflight: passes, no blocking line.
