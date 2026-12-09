# Audit: threat-modeling-institute-charityevals, round 6
Result: 4.107e-4 DALY/$ = 0.4107 years of healthy life per 1,000 dollars (range 0.000–3.254, 23% of draws at or below zero, as audit-model prints them); cause median 0.2875 (×1.43). Verdict: fix needed.
Model-sha: 4460e188609397d34577e9266fbcd0ceb346b4c3e70b439a401d411fba4a9a3b
Rules: 0.10.1
Scope: the source's own two activities (in-house threat models of seven threats, a clearing house), placed in London and sized by us (no accounts exist); five-year budget 2.65M USD. Full round.
Preflight: pass (two lows: stored simulation out of date; prose types alumni_cap_share as "30%").
Previous round: round 5 passed (no open high or medium); the rework since then (budget, AI-drafted delivery, retargeting flags, alumni rule) is audited here in full.

## Routes (my own list, before reading `routes`)
| Route | Status |
|---|---|
| Labs and AI security institutes use reviewed cyber/bio misuse threat models (about 40% of value) | modelled |
| Policy-facing bio synthesis to pandemic policy (7%) | modelled |
| In-house threat models of the seven threats (2%) | modelled |
| Staff alumni, counterfactual uplift only, capped (23%) | modelled; rule applied correctly (below) |
| Funders and researchers retarget AI-safety money (about 12-14%) | catch-all, flagged; see finding 2 |
| EU AI Office guidance adopts canonical models (5%) | left out with size and reason; holds |
| Better threat-modelling practice, sub-catastrophe harms (5%) | catch-all |
| Harms: speed-up, information hazard of a canonical attack-pathway synthesis | catch-all, ranged |
| Overlap with the sibling "state of AI risk" idea (up to -50% if both exist) | left out by convention (ideas are not netted); noted |
| Version: clearing house only, or in-house only | considered; in-house-only ruled out with reason |
No missed route of a tenth or more. No route counted twice: the clearing house's misuse share and the in-house share are disjoint shares of spending, and the alumni route is a separate stream of added work.

## Staff alumni (family rule of 2026-12-09)
Applied correctly. Own full cost of a work-year ($182k, not the shared $250k) for people; uplift share 10% (3-25%) only; wait discounted; valued at the model's own mix (ai_deaths_per_million); capped at 30% of outcome_before_alumni; the cap binds (uncapped 890 against cap 251; alumni are 23% of the result). Evidence/counterfactual cuts are 1 (uplift is the counterfactual), credit is fb_attribution_share x mobiliser_share, success and missing-data applied once, as for the main branch (scale_share_if_running in people and success_adj mirror ai_work_dollars). No second counterfactual cut and no double count with the main branch. One cosmetic gap (finding 5).

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | sensitivity | ai_draft_share, ai_draft_quality (-> delivery_output_adj 1.17) | The owner's plan of AI-drafted threat models is the favourable assumption of the rework, with a 60% best guess and 80% quality that the row itself says have no anchor (METR's task-length trend only, not threat modelling). It raises work per dollar by 17%, and counts the savings but still counts no cost of failed drafts or review beyond 35% of the time. Best guesses should be evidence-based, not the owner's plan (conflict of interest: the owner builds AI-agent tools). | Scratch runs: ai_draft_share 0 -> 0.3385 (-18%); 30% with quality 65% -> 0.3667 (-11%); quality 50% alone -> 0.3882 (-5%). | Anchor with a reference class (for example measured speed-ups or slow-downs of experienced researchers using AI, such as METR's 2025 RCT of developers, plus any survey of AI-safety orgs' use of agents) and set ai_draft_share best 0.3 (0.1-0.8) and ai_draft_quality best 0.65 unless the anchor supports more; say in the summary and write-up that the AI-drafted delivery is ours, not the source's (they now say "follows the source's version"). | -11% (to about 0.367) |
| 2 | low | double-counting / presentation | unmodelled_benefits_adj, gaps, routes | Retargeting is computed in the explainer as +14% (+3% to +60%), but the gap, route table and rework say +20% (+0.1% to +160%); the row's +30% is 10% + 14% rounded up to 30%, so about 6 points are unexplained, in the favourable direction. Both retargeting inputs are unanchored judgments. | Explainer arithmetic: about 160 of 1,144 healthy years. 0.5% x 20% at the high ends gives about 8x best, so +112%, not +160%. | Set the row to 0.24 (best), and make the gap, route table and write-up quote the same +14% (+0.1% to +110%) | -5% |
| 3 | low | source | director_salary_gbp, researcher_salary_gbp, ops_salary_gbp | The CLTR advert URL now returns 404 (live fetch 9 Dec). The Wayback availability API lists a 2024-06-23 snapshot, but I could not read it through the proxy. Salaries are about 70% of the budget. Epoch (21 staff, $5M) and Forethought (12.93 and 16.02 FTE, quoted in the image alt text) were fetched and match; CLTR's 19 staff and 2.2M GBP are built, not read. | fetch.sh 404 | Point the URL at the archived copy (web.archive.org/web/20240623013109/...) and quote it; open the Companies House accounts PDF for CLTR's actual staff cost. | none |
| 4 | low | missing-route / comparability | cf_clearing_misuse explainer, gaps | Competitor scan, Sep-Dec 2026: the Frontier Model Forum's Jailbreak Rating Framework for cyber threats (5 Nov 2026, comments to 21 Dec), its issue brief "Agents for Cyber Defense" (21 Sep 2026), the arXiv workshop paper "Open Problems in AI Risk Modeling" (2 Sep 2026; calls for institutions that maintain and update risk models), METR's stated plan for a second risk report later in 2026, and the UK AISI's Agentic AI Risk Modelling and Mitigations team (advert, early 2026). No new organisation doing both halves of the idea found. The FMF, AISI and METR are already netted in cf_clearing_misuse (35%) and cf_clearing_other (60%); the paper supports the idea rather than competing with it. | Searches of 9 Dec 2026; arxiv.org/abs/2609.03178; frontiermodelforum.org | Name the FMF's Nov 2026 framework and the AISI risk-modelling team in the cf_clearing_misuse and cf_clearing_other explainers; no value change. | none |
| 5 | low | structure | fb_staff_future_per_million | The alumni's future-years term is not marked `never_started` and does not enter future_animal_harm, unlike the main branches' future terms, so at a nonzero weight on lives that never start the alumni's future is counted at full weight. Today 12 of 890 uncapped years, and the cap binds. | nofuture scratch run: uncapped 878.2 vs 889.9 | Mark the row never_started (and read it in future_animal_harm) or split it into a marked row. | <1% |
| 6 | low | presentation | prose | Prose types alumni_cap_share as "30%" (preflight). Stored simulation out of date. The write-up's "The version modelled. The source's own" omits that AI-drafted delivery and the London team are ours. delivery_output_adj falls to 0.965 when ai_draft_share is 0 because compute is spent regardless. | preflight | Use {{row:alumni_cap_share}}; run summaries.ts; say the delivery is ours; scale agent_compute_per_year with ai_draft_share. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| fixed/variable cost comparables | epoch.ai/blog/epoch-impact-report-2025 | verified | $5 million spent, 21 full-time staff, +70% |
| researchers_fte_unautomated | forethought.org/2025-fundraiser | verified | 12.93 and 16.02 FTE (budget table image alt text) |
| salaries | longtermresilience.org advert | unreachable (404) | finding 3 |
| programme_share | IRS 990 CAIS 2024 | not re-fetched; a ratio of 6,288,786 to 7,163,607 is 87.8%, consistent with the row's 84-88% | |
| Coefficient Giving page | coefficientgiving.org | blocks fetch (stated in the model); owner's copy | not checked |
| shared cuts, forecasts, alumni facts | facts/catastrophe.json | shared, not model-specific; alumni facts read as the proposal adopted | |

## Drivers
ai_catastrophe_chance (shared judgment), misuse catastrophe cut per $1M (shared estimate, Rethink Priorities), mobiliser_share (shared judgment), win_years_counted, missing_data_discount; own: research_uptake_adj, cf_clearing_misuse, attr_clearing, inhouse_share, and now ai_draft_share. Most improvement: an anchor for how far agents can draft threat models, and a reference for what a threat model does to risk (none exists).
