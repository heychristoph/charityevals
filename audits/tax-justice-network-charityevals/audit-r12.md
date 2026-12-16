# Audit: tax-justice-network-charityevals, round 12 (re-verification of coverage gap)
Result: 0.1356 years of healthy life per 1,000 dollars (was 0.122). Range as the page shows it: 0.009196 to 1.056. Verdict: pass.
Model-sha: 71e84600475621ce7b22b1d3f5c6b46e276cc2c767e13ec5e8c9e0c967aba6ba
Rules: 0.19.10
Scope: coverage re-audit Dec 2026 (share of spending whose work the model credits; cost cut to the modelled work). Its human rights, gender and other work has no effect row but its cost was counted. Now a left-out gap of spending, 0.1 (our estimate, 0.05 to 0.15; the accounts have one programme line and no split), and the cost counts only the other 90%: a new judgment row modelled_work_share (0.85, 0.9, 0.95) multiplied into program_spend (feeding cost_total once). The wins are unchanged, so the result rises by 1/0.9 (0.122 to 0.1356, reproduced by audit-model). charities/tax-justice-network.json splits the line (2,409,846 and 267,761, sum 2,677,607 = spending.programme); the coverage engine counts the gap once (90% covered). The model file was also re-indented by the edit tool (no content change in beneficiaries and story).
Previous round: round 11: pass.

| Severity | Finding | Fix |
|---|---|---|
| none | Checked: gap of spending equals the cost cut at the defaults (0.1 = 1 - 0.9); the cost cut once, at the programme spend only; effects not cut; the write-up's cost bullet states the 90%; no prose gives the old figure as a hard number. check.ts passes. | none needed |
| low | The 0.1 share is our estimate from no published split (judgment row with range; 'our estimate' in the gap, line and row). | Replace if the network publishes a split of its work. |
