# Audit: world-food-programme-charityevals-nutrition, round 3
Result: 0.001891 uov/$ = 0.822 years of healthy life per 1,000 dollars (range 0.327–2.38, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.936 (×0.88). Verdict: pass (no high or medium open; two lows).
Model-sha: 1cb305b0928f3ab8f0361d752cb396dbfc823f2cb0ccf76fae4ece003ebc14cb
Rules: 0.5.1
Scope: unchanged from round 2 (the `nutrition` line, malnutrition treatment and prevention 2025, $831.3M of $8,126.1M programme expenses). `git diff b83f3013 e3de4fe2` touches no cost or reach row.
Preflight: pass (no blocking line). One low: generated/distributions.json out of date. audit-model: 0 findings, invariants clean. `scripts/story.ts --check`: the story holds.
Previous round: #1 (medium) **resolved**. Lows #2–#5 addressed (below); #6 still open.

Scoped verification (round 3: round 2's medium and the changes made for it, plus any new high or medium they introduced):

- **r2 #1 resolved.** `crisis_area_excess` is now 1.5 (1.0–2.5). It is anchored on Heudtlass, Speybroeck and Guha-Sapir 2016, re-fetched and verified below: 1,759 CE-DAT crude death rates against the WDI baseline, with median ratios of 1.51 for residents, 2.5 for IDPs and 0.94 for refugees. The explainer names all three medians. It ties the best guess to the caseload's mix, mostly residents with some displaced, and puts refugees near the host rate, as the source says. The low end (1.0) sits at the refugee median and the high end (2.5) at the IDP median, so the range is the reference class's own spread. Zamzam is dropped as the source but no longer carries the best guess, so nothing is lost. The row is still `judgment`, which is right, because the caseload's resident/IDP mix is judged. The tornado swing is 0.595–1.277 (#5).
- **Changes for the lows.** (#2) The equal weights are kept, and the explainer now says why: the page's `beneficiaries` split is itself our judgment (its `beneficiaries_note` says "a judgment as WFP publishes no nutrition split by country"). That is an acceptable answer. (#3) `trt_evidence_adj` drops the recovery-rate clause and is re-judged on confounding and arm-circumference admission, at 0.75 (0.45–0.9). (#4) `prev_missing_data_adj` now cites Stewart et al. 2020. (#5) The summary names the untreated episode length, wasting's mortality ratio and the crisis excess, which match the tornado's top own drivers.
- **New high or medium from the changes:** none. The result goes 0.698 → 0.822 (+18%). Of that, +12% is the crisis excess, which round 2 forecast at 0.784, and the rest is `trt_evidence_adj` 0.7 → 0.75 on the treatment branch. Both are judgments re-stated on their own question (Convention 5), not tuning. The page's range is 0.327–2.38, no wider in relative terms than round 2's 0.287–1.98.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `crisis_area_excess` | "All ages, applied to young children, whose deaths rise at least as much in crises" is unsourced. Heudtlass et al. report crude (all-age) ratios only. | Heudtlass 2016 abstract (verified below). | Cite an under-five death rate ratio from crisis surveys, for example CE-DAT's U5MR, beside the crude one. Otherwise reword to "the all-age ratio, applied to young children for want of an under-five one". | None at the point |
| 2 | low | presentation | generated/distributions.json | Preflight: the simulation is out of date (round 2 #6, still open). | Preflight r3. | Run `npx tsx scripts/summaries.ts`. | None |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| crisis_area_excess | https://europepmc.org/article/MED/27441038 (abstract via the Europe PMC REST API, EXT_ID 27441038) | verified | "We obtained 1759 Crude Death Rate (CDR) estimates from emergency assessments conducted between 1998 and 2012"; "significant excess mortality in IDPs (median DRR: 2.5; 95 % CI: [2.2, 2.93]) and residents (median DDR: 1.51; 95 % CI: [1.47, 1.58]). Mortality in refugees however is not significantly different from baseline mortality in the host countries (median DRR: 0.94 …)". The title, journal (Conflict and Health 10, 2016) and quote match the row. |
| other rows | — | verified in rounds 1–2 | Unchanged by the diff. |

## Drivers
1. `$missing_data_discount` (shared slider): 0.164–1.64. Both branches are correctly thin.
2. `trt_episode_years` (judgment, upper end anchored on Garenne 2009): 0.538–1.53.
3. `daly_per_child_death` (shared).
4. `trt_mam_mortality_hr` (estimate, Olofin 2013): 0.547–1.25.
5. `crisis_area_excess` (judgment anchored on Heudtlass 2016): 0.595–1.28.

What would most improve the model is still a measured duration for untreated moderate wasting, such as episode lengths for WHZ < −2 from the ki longitudinal cohorts. It sets both the risk carried and the share averted.
