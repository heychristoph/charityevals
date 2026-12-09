# Audit: ai-research-work-benchmark-charityevals, round 2 (scoped verification of the fix after round 1; MECE against ai-adoption-benchmark-charityevals)
Result: 5.190e-6 daly/$ = 0.005190 years of healthy life per 1,000 dollars (range 0.000–0.05029, 23% of draws at or below zero, as audit-model prints them); cause median 0.3010 (×0.0172). Verdict: pass.
Model-sha: 078f09cf12147b993676c423e4959e5095c7e3d09335b790eb178837e5f2d9a4
Rules: 0.10.1
Scope: unchanged (the research-engineering-weighted alternative of the benchmark idea; no accounts; about $5.8M over five years); only round 1's highs and mediums and the changes made for them.
Preflight: pass (no blocking line); lows: stale generated/distributions.json and five typed numbers in prose.
Previous round (round 1): findings 1 (high), 2 (high), 3, 4, 5, 6 (medium) all resolved; lows 8-11 left or noted.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | consistency | lab_counterfactual_adj | Still 0.3 (0.1-0.6) here, 0.2 in the sibling, for the same labour index (about 0.03% of value). | rows | Set 0.2 in both. | ~0 |
| 2 | low | presentation | alumni rows, prose | Alumni row names still not the template's (alumni_value_uncapped, outcome_before_alumni); five typed prose numbers; stale distributions.json; the participant_hourly_pay formula's range note says "junior researchers to senior ones" for a software developer median (fine). | preflight | Align ids; use {{row:...}}; run summaries.ts. | none |
| 3 | low | model note | ai_misalignment_counterfactual_adj | The 'far-below' (0.017× median) and 'spread' (1,684× joint) lines print as medium mechanical flags: cause found in round 1 (total adjustment about 0.013 on a typical cut), not a missing row. | audit-model | none | none |

## Round 1 findings, one by one
1. High catastrophe_relevant_share (resolved): kept 0.75 (0.5-0.95) with INV-4 and shared-fact waivers (a different quantity: tasks bearing on AI-takeover risk) and a shared-fact-pair waiver against frontier-capabilities-observatory; preflight passes; the reason holds.
2. High hazard_harm_share (resolved): kept -0.04 (-0.10 to 0), no longer flagged after the central rename; explainer, gaps and routes say -4% (-10% to 0) through tokens (no "-1.5%" left in the model text).
3. Medium, 17 duplicated rows (resolved): the 21 rows moved to facts/ai_work_benchmark.json with values, ranges, domains, kinds and sources identical to the pre-move model (compared row by row against git 5b966632^); both models read them as formula rows with the same ids, the fact's range shown; no id collides with a build-cea template row or another fact file; preflight shows no shared-fact-pair line against the sibling. alumni_adj now ends in mobiliser_share (the adopted rule), no change at the best guess (cap binds).
4. Medium, counterfactual and competitors (resolved): best 0.2 (0.06-0.45); DAYJOB (arXiv 2610.01306), Frontier Work, JobBench, ALE, METR's May 2026 survey, GovAI's R&D-automation paper (2603.03992) and AutoLab named with URLs and dates in the explainer and write-up. Result 0.0065 to 0.0052, as predicted (-20%).
5. Medium, explainers carrying the sibling's text (resolved): participants 300 (100-600), tasks 600, grader $100, lab share 20%, relevance 75%, speed-up -20%, hazard -4%, each explainer states this model's own value; the write-up table row for relevance, speed-up and hazard matches the values (the sibling's numbers appear only as the labelled alternative); one sentence on lab access added to participants_per_year with a range that covers it.
6. Medium, participant_hourly_pay source (resolved): formula `@darkweb_ai_misuse.engineer_median_wage / working_hours_per_year` ($135,980 over 2,080 h = $65.4/h), range 40-120 judgment; the new row working_hours_per_year (2080, 1800-2200, domain positive) collides with no template or fact id; Markov is kept only as evidence the market exists. The explainer renders the value by token.

## Checks
- MECE with ai-adoption-benchmark-charityevals: declared alternative, differing values are the stated variant; the shared rows are one figure now. Neighbours (frontier-capabilities-observatory, ai-first-lmic-ai-early-warning, ai-uplift-for-safety-orgs) unchanged.
- Staff-alumni rule intact; success, missing-data, funging and mobiliser once each.
- Result as the page shows it: 0.0052 (0.000-0.050), 23% at or below zero: consistent with round 1's explanation of the gap to peers.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| participant_hourly_pay | bls.gov software developers (via facts/darkweb_ai_misuse.json) | shared fact, not re-fetched | $135,980 as quoted |
| sal_economist, sal_ops | bls.gov OOH | unreachable (403) in round 1; fact keeps the same figures | low |
| competitors | arXiv 2610.01306, 2603.03992, JobBench, ALE | named with ids; not re-fetched | low |

## Drivers
ai_catastrophe_chance (shared judgment), extinction cut per $1M (shared estimate), mobiliser_share, win_years_counted, research_uptake_adj (judgment), the counterfactual share.
