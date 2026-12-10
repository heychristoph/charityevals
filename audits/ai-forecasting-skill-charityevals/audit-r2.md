# Audit: ai-forecasting-skill-charityevals, round 2
Result: 2.952e-5 daly/$ = 0.02952 years of healthy life per 1,000 dollars (range 0.000–0.3603, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3017 (×0.098). Verdict: pass.
Model-sha: bf967cf08025a65314bbb43deaf888407e17c81fe24c6410650074b32ef5ddc9
Rules: 0.14.3
Scope: scoped verification (round 2) of round 1's highs and mediums and the changes made for them. The scope is unchanged: an idea model (theoretical) of a new nonprofit with one product, a free open-source forecasting skill. The five-year budget is now $2.053M, up from $1.998M with the question designer's travel added (`skill_travel_cost` $15k a year in `direct_os`; `os_cost_share` stays 1 and `ai_cost_share` stays 0). Routes, recomputed by zeroing each branch in a scratch copy: funders' grant choices 50.1%, users outside funders' grants 26.8%, staff alumni (capped) 23.1%. These match the model's `routes` and the write-up (50% / 27% / 23%).
Preflight: pass (run 10:50, after the model's last change at 10:42; no blocking line). Lows: generated/distributions.json out of date; four rows typed in prose (conditional_share, conditional_counterfactual_adj, unconditional_counterfactual_adj, crowding_out_harm_share).
Previous round:
- 1 (high, misuse mix): **resolved**. New `os_misuse_share` 0.2 (0.08–0.4) is a ranged judgment anchored on `@catastrophe.ai_safety_grants_misuse_share` and the institutes' evaluation focus. `ai_misuse_cost_share` = `os_misuse_share`, read by `ai_deaths_per_million`, `ai_future_per_million` and, through them, the alumni rows. `cyber_weapons_share` and `bio_question_share` no longer reach a live branch. Both explainers and the alumni note were rewritten. At its ends the result is 0.0237 (0.08) to 0.0393 (0.4).
- 2 (high, comparison with the retired hosted model): **resolved**. Both sentences are deleted. Neither the write-up nor the model contains "0.13" or any other result of another model.
- 3 (medium, question and timing lifts double counted): **resolved**. `lift_timing` is speed alone, 1.1 (1–1.5). The write-up now says correctly that the cap binds only at the top of the ranges (`os_uptake_adj` 0.387 against 1.1; `funder_act_rate` 0.155 against 0.5).
- 4 (medium, funders' own questions counted twice): **resolved**. `funder_share_bearing` is now 0.10 (0.05–0.25), which matches ai-risk-forecasting-service-charityevals, with the label and explainer fixed.
- 5 (medium, one-sided lifts): **resolved**. `lift_trust` is 1.1 (0.8–1.5) and `lift_question`'s low is 0.8. Each explainer says why.
- 6 (medium, FutureSearch MCP as the funders' counterfactual): **resolved**. `fb_counterfactual_adj` is its own judgment, 0.06 (0.02–0.15), against futuresearch-mcp (verified below). `os_gap_adj` names the MCP and the free skills, and the licence wording is corrected.
- 7 (medium, reach and act record without a reference class): **resolved**. `funder_reach_share` is anchored by dollars on Coefficient Giving's $409M of about $570M in 2025 (the same figures as `@catastrophe.ai_safety_grants_per_year`'s source), with free EA decision tools as the reference class (no adoption rate exists; it says so). `funder_act_record` names its nearest reference. See low 8.
- 8 (medium, `os_catastrophe_share` without an anchor): **resolved**. It is now 0.15 (0.05–0.4), anchored on general forecasting tools' stated use cases. See lows 1 and 7.
- Lows 9, 10 (a–e), 11, 13 and 14: done. 12: partly (low 6). 15: open (preflight lows above).

New in this round: no high or medium. The new shared-fact waiver for `misleading_forecast_harm_share` is a checked false positive. The row is this idea's own judgment, −8% (−25% to 0), with a different value and a different reason (no human panel; decision forecasts misread as causal, quoted from FutureSearch). The shared −5% is the merged service's, which has a panel. audit-model's far-below flag (×0.098 the cause median) is traced to its rows below and is a note.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | normalization-waivers.json, INV-4 and shared-fact entries for `os_catastrophe_share` | Both waiver texts still say "its own (30%)". The row is now 15%. | Waiver file; row value 0.15. | Change "(30%)" to "(15%)" in both entries. | none |
| 2 | low | structure | `cyber_weapons_share` | No row reads it any more (it fed only `ai_misuse_cost_share`). Its explainer says it is "kept only for the weight-zero service branches", which is not true: only `bio_question_share` still feeds `bio_cost_share`. | Formula scan of the model. | Say "read by no row in this idea", or delete the row if the template does not require it. | none |
| 3 | low | presentation | `os_deaths_averted` explainer | The explainer still says "as the service's AI questions (same questions, same mix of misuse and misalignment work)". The mix is now the skill's users' own. | Explainer text against `ai_misuse_cost_share` = `os_misuse_share`. | "…valued at the skill's users' mix of misuse and misalignment work (os_misuse_share), before the adjustments." | none |
| 4 | low | presentation | summary | "only {{row:os_counterfactual_adj}} is counted as new" leaves out the funders' route (half the result), which counts {{row:fb_counterfactual_adj}}. The overall counterfactual is 0.071, not 0.107. | Summary text; `counterfactual_adj` 0.0709. | Append "for users, and {{row:fb_counterfactual_adj}} for funders, who can pay for FutureSearch's MCP server". | none |
| 5 | low | presentation | write-up, "Owner's planning assumptions" | The section still says the lifts are "taken as lifts with ranges starting at no lift". Two ranges now start at 0.8. | Write-up line on owner's assumptions against the rows. | "…taken as judged lifts, from 0.8 (question, trust) or 1 (speed), not as given." | none |
| 6 | low | source | `lift_timing`, `lift_trust` | Both sources have empty quotes. The FutureSearch SDK page (0.28.0) gives no turnaround and no price ("See pricing for current costs"). The leaderboard gives no trust figure. | Fetched via PyPI's JSON API; evals.futuresearch.ai 200. | Quote what each page supports, such as the SDK's decision example and the leaderboard's public scoring. Or cite futuresearch.ai/pricing for "cents to a few dollars". | none |
| 7 | low | missing-adjustment | `unmodelled_benefits_adj` | `os_catastrophe_share` was halved (30% to 15%), so 85% of the skill's use now goes to the catch-all, which is a share of a smaller modelled value. The 15% was not revisited, and its explainer does not say whether it was. | Row unchanged; 0.0338 at 30% (+15%). | Say in the explainer that 15% holds because a business or markets forecast is worth little in healthy years, or raise it to about 20% with that reason. | 0 to +15% |
| 8 | low | source | `funder_act_record` | The "nearest reference" (Coefficient Giving records its grantmakers' forecasts) is a secondary summary with no URL. | Explainer text. | Add the secondary summary's URL and retrieval date. | none |
| 9 | low | presentation | preflight | The simulation is stale, and four values are typed in prose (round 1's 15, still open). | Preflight output. | Run `npx tsx scripts/summaries.ts`; replace the typed values with `{{row:…}}`. | none |

Note (peers): 0.0295 is 0.098× the ranked catastrophic-risk median (0.302). The rows behind the gap are `counterfactual_adj` 0.071 (the family usually sits at 0.5–0.7) and `evidence_adj` 0.18. The first is set by `os_gap_adj` / `fb_counterfactual_adj`. The second is set by `os_catastrophe_share` × `os_uptake_adj` × `os_unbriefed_share` = 0.049 on the users' branch. Both rest on cited evidence: frontier models forecast nearly as well as the best systems (0.120 against 0.116), FutureSearch already ships decision forecasts in Claude, and forecasting's record in decisions is weak. A different kind of work, then, not an error. No site text compares the result with peers.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| fb_counterfactual_adj, os_gap_adj (resource) | https://pypi.org/project/futuresearch-mcp/ | verified (via https://pypi.org/pypi/futuresearch-mcp/json; the HTML page serves a bot-check) | 0.28.0, uploaded 2026-11-13; "forecast questions about the future, including the outcome under each option of a choice"; Claude Desktop `.mcpb` bundle; public track record; "$20 free credit"; hosted server "authenticates via OAuth"; `futuresearch_decision` example: "We are a family foundation deciding this quarter how much to give ControlAI" |
| lift_timing | https://pypi.org/project/futuresearch/ | reachable, unsupported for speed or price | 0.28.0; decision forecasts described; "See [pricing](https://futuresearch.ai/pricing) for current costs"; no turnaround time (low 6) |
| lift_trust | https://evals.futuresearch.ai/ | reachable | leaderboard (round 1: best 0.116, Claude Opus 5 0.120); empty quote in the model (low 6) |
| funder_reach_share | https://manifund.org/ais-funder-bulletin (via `@catastrophe.ai_safety_grants_per_year`) | consistent with the shared fact | the shared fact's quote and note: Coefficient Giving "$409M" in 2025, about $570M in total; not re-fetched (shared) |
| funder_share_bearing | models/…/ai-risk-forecasting-service-charityevals.json | verified | best 0.10, 0.05–0.25 |
| misleading_forecast_harm_share | https://futuresearch.ai/blog/decision-forecasts | verified in round 1 | "Conditional forecasting questions assess correlations, not causality" |

## Drivers
1. `ai_catastrophe_chance` (slider): 0.0022–0.295.
2. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate). It is now weighted by the users' own `os_misuse_share` (judgment, anchored).
3. `mobiliser_share`, `$win_years_counted`, `$missing_data_discount` (sliders).
4. `@catastrophe.forecast_grant_choice_gain` (shared judgment, no AI-specific anchor) and `funder_act_record` (judgment, nearest reference only): 0.015–0.070.
5. `lift_question` (judgment, Friedman et al. 2017) and `fb_counterfactual_adj` (judgment, anchored on the FutureSearch MCP): 0.017–0.058.

What would most improve the model is unchanged: the pilot the write-up names (three to five grantmakers or institute analysts on live decisions for a grant cycle). It would replace `funder_reach_share`, `funder_act_record` and the lifts with measured rates.

Re-stamped (10 Dec 2026): Text-only fixes of round 2's lows (explainers, summary sentence, a source URL); values unchanged. Mechanical: headline unchanged, against d5e3bcea.

Re-stamped (10 Dec 2026), rule ai-harms-healthy-years: Merged main: rule ai-harms-healthy-years ported (the race harm is now capabilities_dollars_per_dollar, the shared policy-and-forecasting figure, counted in healthy years in speedup_dalys, replacing speedup_harm_share; the shared cut without its backfire step); the idea's display name shortened for the Ideas page. Mechanical: headline 0.02952 → 0.02745 (−7.0%), 45 rows changed, against b3c00a85.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline unchanged, 1 row changed, against 06e4fd3b.
