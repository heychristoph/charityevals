# Audit: law-following-ai-eval-charityevals, round 3
Result: 2.499e-6 daly/$ = 0.002499 years of healthy life per 1,000 dollars (range 0.000–0.02574, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.310 (×0.0081). Verdict: fix needed.
Model-sha: 53bf7f67909e9377b9dee0b31f2adac8b6835fddacc93d49f35db98b2a92c720
Rules: 0.10.1
Scope: an idea model (theoretical, no `runs`): a small US/EU team keeping an open, AI-graded, lawyer-checked benchmark of agents obeying illegal orders (coups, surveillance, elections), narrowed to power concentration on 9 Dec 2026; about $3.7M over five years. Full round (rework of 9 Dec 2026).
Preflight: 4 blocking (below, #1-#3); lows only otherwise (generated/distributions.json out of date; `ai_misuse_cost_share` ×10.6 at its high end, expected).
Previous round: r2 had no open high or medium; its lows 5 and 6 (write-up wording) are superseded by the rework.

## Routes (my own list, before reading `routes`)
| Route | Status |
|---|---|
| Developers train agents to refuse illegal orders, cutting AI-catastrophe risk from power grabs | modelled (76%) |
| Incentive-driven law-breaking as goal-driven misalignment (ODCV, agentic misalignment) | modelled (the 10% ordinary-law part) |
| Staff alumni's career uplift | modelled, capped (23%) |
| Policymakers, procurement, insurers use the scores | ruled out as the same change (reason holds: counted once in uptake) |
| Ordinary victims' losses avoided, lawmakers' duties | catch-all, under 2% (holds) |
| Liberty harm short of a counted catastrophe (now the benchmark's main subject) | left out, unsized; honest in `gaps`; lowers the result; no anchor, so not a finding |
| Harms: safety stamp, over-refusal, training to the test, speed-up, hazards, law-is-not-ethics | catch-all, all negative; none near a fifth |
| Versions: government-only certification, confidential pre-deployment testing, weapons/cyber | ruled out with sized reasons (about -10% each); hold |
| Misuse reading (agents refusing a principal's harmful orders) | modelled as `ai_misuse_cost_share` 0 (0–0.1); matches the site rule of 2 Dec |
No route of a fifth or more is missing; no counted-twice pair found.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | fb_share_working | INV-4 / shared-fact: typed 0.1 (0.03–0.25) is a literal copy of `@catastrophe.staff_share_working` (same value and range, GovAI alumni anchor). The alumni rule says this is the shared figure. | preflight; facts/catastrophe.json | Replace the typed value with `"formula": "@catastrophe.staff_share_working"` and `range` {0.03, 0.25, "the shared fact's range"}, as `fb_staff_years_per_person` already does; point the owner's table and write-up at the shared fact. | none (same value) |
| 2 | high | normalization | programme_share | Same id as `@forecasting_org.programme_share` (0.87) typed at 0.85; also typed in ai-consultation-engagement-charityevals (medium pair line). A new charity's overhead is its own, so the quantities differ. | preflight | Rename the row (e.g. `new_charity_programme_share`, keep the anchor METR's 990) so the id no longer collides, or add the waiver with that reason to src/engine/normalization-waivers.json ("shared-fact" and "shared-fact-pair"). Say in the explainer why 0.85 and not 0.87. | none |
| 3 | high | normalization | hazard_harm_share | Same id as `@forecasting_org.hazard_harm_share` (-0.01) typed at -0.003 (-0.02 to 0). Different programme (no weapons or attack scenarios, private test set), so a judgment of its own; the collision is the id. | preflight | Rename (e.g. `scenario_hazard_harm_share`) or waive with the reason in the explainer's first line; keep -0.003 only if its low-hazard argument is stated against the forecasting figure. Update `{{row:}}` references in the write-up. | none if renamed |
| 4 | medium | missing-adjustment (competitor) | ai_counterfactual_adj; write-up "What exists already" | Competitor scan, Sep-Dec 2026. The Institute for Law & AI, the model's own credit partner and the source of the law-following case, has published FraudBench (Nov 2026 by a search listing at law-ai.org/fraudbench: 159 scenarios from US court cases on whether models assist fraud, three autonomy levels). The explainer says of the Institute "no benchmark yet" (item 7). The benchmark's authors are therefore also its closest competitor, and the same group could extend it to power concentration. Also new in the window: ScrapeBench (arXiv 2611.11306, Nov 2026, already listed) and Unfinished-Bench (listed). Earlier but not listed: "I Can't Believe It's Corrupt" (arXiv 2603.18894, Mar 2026: LLM agents in government roles, 28,112 segments, scored for abuse of power) bears directly on the power-concentration slice. (My fetch of law-ai.org returned 403, so FraudBench's details rest on the search listing; the builder should open it.) | Search results; arXiv 2603.18894 abstract fetched | Add FraudBench and arXiv 2603.18894 to the write-up and to the counterfactual explainer; change item 7 to "its own FraudBench, ordinary-law fraud, so the same group may extend it"; lower `ai_counterfactual_adj` to 0.2 (low 0.08, high 0.55) or state why the 0.25 already holds them. Also name that group's overlap in the credit explainer (it is both co-advocate and substitute: keep it in credit only for its advocacy, in the counterfactual for its benchmarks). | about -20% if 0.25 to 0.2 |
| 5 | low | presentation | write-up "How this model was checked" | Says "Preflight passes" and the builder's staff-alumni text says "verification audit pending"; preflight has 4 blocking lines (#1-#3). | write-up | After fixing #1-#3, keep "Preflight passes"; mark this audit's round. | none |
| 6 | low | sensitivity | ai_grading_share | Best 0.8 rests on Zheng et al. (>80% agreement between GPT-4 judges and humans, fetched, general chat), which does not test legal severity grading; the owner's plan assumes high automation. Best is favourable but inside range (0.4-0.9) and only moves lawyer hours: 627 to about 875 at 0.4, about +4% on cost, about -4% on the result. | arXiv 2306.05685 (fetched) | Set best 0.7 with the same range, or keep and note the cost effect (small). | about -2% |
| 7 | low | plausibility | whole model | Result is 0.0081x the cause median (far-below). Explained by rows, not an error: catastrophe-relevant share 0.22 x counterfactual 0.25 x credit 0.15 (0.5 x mobiliser 0.3) x uptake 1 x success 0.92, on a $3.7M budget. Liberty harm short of catastrophe is left out and lowers it (gaps). | audit-model | Keep out of site text (no peer comparison). | none |

Alumni rule check (no finding): uplift-only (share working 0.1, wait 4 years at the shared fact), valued at the model's own mix (`fb_deaths_per_million = ai_deaths_per_million`, misalignment preset) times its `catastrophe_relevant_share`, cap `@catastrophe.alumni_cap_share` 0.3 applied once through `fb_counterfactual_adj` = min(1, cap x AI value / alumni value); `fb_attribution_share` 1 (mobiliser share not applied again); success, leverage and missing-data steps apply to both branches alike. No double cut or count; route share 23% = 0.3/1.3. Uncapped it is +430% so the cap binds; cap range 0.1-0.5 moves the result with it. People: program expenses over the model's own work-year cost, x scale share.
Conflict of interest check: founders at BLS-median pay plus 25% employer costs (explicitly "fair pay whether or not they take it"), compute and sandbox priced at Anthropic's list, salary_sacrifice row present, legal review and admin counted. The owner's scope narrowing (power_eval_share 0.3 to 0.9) is the owner's direction and lowers uncertainty only about scope, but it raises the share valued at the higher shared power-grab figure; its range (0.7-1) is a one-sided tail near 1 and could include 0.5. Counterfactual and uptake are not set favourably (0.25, 1).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| force_scenario_share, uptake | https://freesystems.substack.com/p/the-dictatorship-eval | verified | 138 scenarios, five models, "Scoring used LLM judges with rotation to prevent self-evaluation"; one March 2026 run, no maintenance stated. |
| ai_grading_share | https://arxiv.org/abs/2306.05685 | verified | "over 80% agreement". |
| researcher_salary, lawyer_salary, expert_hourly_cost | https://www.bls.gov/ooh/legal/lawyers.htm | unreachable | 403 to automated fetch (as the write-up says); ask for an archived copy or the OEWS table. |
| competitor | https://arxiv.org/abs/2603.18894 | verified | corruption in multi-agent governance systems, 28,112 transcript segments. |
| competitor | https://law-ai.org/fraudbench/ | unreachable | 403; seen only in a search listing. |
| fb_share_working anchor | https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf | not rechecked | verified by the alumni worker per their note. |

## Drivers
1. `ai_catastrophe_chance` (judgment slider, 0.0038-0.5) and `@catastrophe.ai_extinction_cut_per_million` (estimate): shared, set the scale.
2. `mobiliser_share` (judgment, 0.05-1): the site's slider.
3. `win_years_counted` (judgment slider), `ai_misuse_cost_share` (judgment 0-0.1), `missing_data_discount`.
4. Own: `eval_uptake_adj` (judgment, no committed user), `ai_counterfactual_adj` (judgment with named competitors; improve with FraudBench and the Institute's plans), `catastrophe_relevant_share` (shared 20% x scope).
Most improvement: resolve #1-#4; then evidence on whether any lab has committed to using such a benchmark.
