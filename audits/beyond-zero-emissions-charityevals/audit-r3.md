# Audit: beyond-zero-emissions-charityevals, round 3 (re-verification of coverage gap)
Result: 0.001967 years of healthy life per 1,000 dollars (was 0.001475). Range as the page shows it: 1.848e-4 to 0.01204. Verdict: pass.
Model-sha: 74443753bb0db10db1399abc7eef4187de329f080a49a0c00d903dd9349c4847
Rules: 0.19.10
Scope: coverage re-audit Dec 2026 (share of spending whose work the model credits; cost cut to the modelled work). The green-industry export ('Superpower') agenda, which has no win in the period, was a left-out gap of 'result' (2%) while its cost stayed in. It is now a left-out gap of spending, 0.25 (our estimate, 0.15 to 0.4; no published split), and the cost counts only the other three quarters: a new judgment row modelled_work_share (0.6, 0.75, 0.85) multiplied into program_spend, which feeds cost_total and cost_per_period_year once. The wins are unchanged, so the result rises by 1/0.75 (0.001475 to 0.001967, reproduced by audit-model). charities/beyond-zero-emissions.json splits the line (947,862 and 315,954, sum 1,263,816 = spending.programme); the coverage engine counts the gap once (75% covered).
Previous round: round 2: pass.

| Severity | Finding | Fix |
|---|---|---|
| none | Checked: the gap is of spending and sized as the cost cut at the defaults (0.25 = 1 - 0.75); cost cut once (program_spend only); effects not cut; the route table, explainers and write-up no longer say the export work counts in the cost; the line split sums to spending. check.ts passes. | none needed |
| low | The 0.25 share is our estimate from no published split (marked judgment, low/best/high, 'our estimate' in the gap, line and row). | If the charity publishes a split of its work by agenda, replace it. |
