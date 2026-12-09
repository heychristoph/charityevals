# Audit: safeguard-drift-monitor-charityevals, round 2
Result: 2.091e-4 daly/$ = 0.2091 years of healthy life per 1,000 dollars (range 0.000–3.193, 19% of draws at or below zero, as audit-model prints them). Verdict: pass.
Verdict: pass
Model-sha: 51f31c85efbdb154d030ef4ab9be7cfdd75612bafbfaee8b1347b8c6bc81c7af
Rules: 0.10.1
Scope: scoped verification of round 1's fixes (idea model; scope unchanged).
Preflight: pass (no blocking line); low: stale generated/distributions.json.
Previous round: r1 high 1 (INV-14 hazard_harm_share): preflight now passes, as the fixer says (waivers at HEAD); not a false positive of mine to re-open. r1 medium 2 (competitors): resolved: eval_uptake_adj 0.9 to 0.6 (0.15–2.5) and ai_misuse_counterfactual_adj 0.25 to 0.2 (0.1–0.4), as asked; the explainers name Anvil (Anthropic, 12 Nov 2026, fetched in r1), the AI Evaluator Forum letter and AISI's jailbreaks as secondary reports and say so; the unverified items of r1 (RSP update, CNBC, DriftWatch, arXiv number) are correctly left out. Result 0.392 to 0.2091 (-47%, the -45% predicted). r1 medium 3 (everyday misuse harms): resolved: route and gap "left-out", about +5% (1% to 20%), raises the result, in the write-up table.
New problems from the fixes: none. Prose and notes are consistent with 0.6 and 0.2 (write-up uses tokens; the route note says counterfactual 0.2; no stale typed results); the sibling reads the same two judgments, so "about 7 times" holds (0.2091 / 0.02949 = 7.1); staff-alumni rule intact (23%, cap binds, own mix); the new route is not counted in unmodelled_benefits_adj (stated as outside the template).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | eval_uptake_adj | Carries unfinished drafting text ("to check against the pages the two companies' posts") and no URL for the AISI comparable. | explainer | Delete the clause and add the AISI URL. | none |
| 2 | low | presentation | generated | Stale simulation; r1's other lows (salary_fair archive, misuse_learning_deployed_share anchor, second budget comparable) still open. | preflight | Run npx tsx scripts/summaries.ts; the rest as r1. | none |

## Sources checked
Anvil post: verified in r1 (12 Nov 2026). IBTimes and aiweekly items: secondary, not fetched, labelled so in the text. Nothing else new.

## Drivers
Unchanged: ai_catastrophe_chance, the shared misuse cut, mobiliser_share, win_years_counted, then eval_uptake_adj (judgment, no anchor) and the counterfactual (now updated for 2026).
