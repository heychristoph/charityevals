# Audit: open-source-pluralism-research-charityevals, round 6 (scoped verification of round 5's fixes)
Result: 3.608e-5 daly/$ = 0.03608 years of healthy life per 1,000 dollars (range -0.006845 to 0.5784, 30% of draws at or below zero, as audit-model prints them); cause median 0.3097 (x0.1165). Verdict: fix needed.
Model-sha: 4f91b037cc1cffff414c16661e1b79f69970c3b06f6b0f69cd2ae2ce580ce3c0
Rules: 0.10.1
Scope: as round 5 (neutral oversight study, idea model); only round 5's mediums and what the fixes touched.
Preflight: 1 blocking line (INV-4, catastrophe_relevant_share, below); lows (swings past zero, stored simulation out of date).
Previous round: finding 1 resolved in the row (push 1.0%, anchor 1.4% x 0.7 in explainer), but its size is stale in the route and write-up (N2); finding 2 resolved (research_uptake_adj best 0.5, range 0.1-2, explainer says the against list is longer). Lows 3 (competitors named in two explainers), 4 (alumni_adj = missing_data_adj * mobiliser_share, explainer updated), 5 (source title neutral; url slug kept as the fixer says the id cannot change) fixed; 6 kept.

Checks. Result 0.0567 to 0.0361, as the fixer states. Staff-alumni rule intact (only missing data and mobiliser_share; cap binds). drawn_with on proliferation_uptake_adj still joins the harm's uptake to research_uptake_adj. By scratch run: push 0% gives 0.0553, 1% 0.0361, 1.5% 0.0265, so at 1% the harm takes back 35% of the good.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| N1 | high | normalization | catastrophe_relevant_share | Preflight INV-4 blocks: best 0.55 equals the low end of @forecasting_org.forecast_catastrophe_share (0.55; best 0.75). Checked: a different quantity (the share of this study's measured work that bears on catastrophic risk, anchored on Kim et al.'s everyday-reliability results, range 35%-80%), not the forecasting service's share of its forecasts' value; the match is the fact's low end. A false positive, but it blocks until waived. | preflight line; facts/forecasting_org.json | Add the waiver `open-source-pluralism-research-charityevals catastrophe_relevant_share = @forecasting_org.forecast_catastrophe_share` under INV-4 in src/engine/normalization-waivers.json, reason: another quantity (this study's share of work bearing on catastrophic risk), equal to the forecasting fact's low end by coincidence. | none |
| N2 | medium | presentation | routes (open-weights route), writeups/open-source-pluralism-research-charityevals.md | Prose not updated for push 1.0%: the route note says "at 0.5% ... it takes back about a seventh of the good" with share 0.101; the write-up says "about a seventh" at lines 3 and 78 and in the route table (9%, line 35), and "scores 0.020 against 0.044, about half" (line 48), while the model gives 0.036 and the harm takes back about a third. The donor-facing size of the main harm is understated by about half. Also write-up line 63 still lists the cuts applied to alumni as "evidence, mobiliser's credit, leverage, missing data, success" (now missing data and mobiliser only), and line 78 says "one draw in four" at or below zero (now 30%). | scratch runs above; route and write-up text | Set the route note to "at 1.0% of that influence (the advocacy version: 1.5%) it takes back about a third of the good" and its share to 0.35; in the write-up replace "a seventh" by "a third" (lines 3, 35 with 35%, 78), "0.044" by the live value (token {{result}} or 0.036), "one draw in four" by "three draws in ten", and the alumni sentence by "only the missing-data step and the mobiliser's share apply". Re-run the advocacy-version figure (push 1.5%, uptake 0.5, racing -3%, multi-agent -2.5%, dominance +10%) and quote it. | none |
| L1 | low | presentation | generated/distributions.json | Out of date. | preflight | Run summaries.ts. | range only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| proliferation_push_share | ntia.gov NTIA open-weights report | not re-fetched | unchanged from round 4 (about 4 of 286 footnotes); arithmetic 1.4% x 0.7 = 1.0% checked |
| academic_papers_per_year competitors | arxiv.org 2611.38906, 2608.16190 | verified in round 5 | now named in two explainers |

## Drivers
research_uptake_adj (judgment, no anchor for the number, stated), proliferation_push_share (anchored), ai_catastrophe_chance (shared), the shared misuse cut, mobiliser_share, win_years_counted.
