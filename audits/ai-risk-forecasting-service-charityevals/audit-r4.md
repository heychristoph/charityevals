# Audit: ai-risk-forecasting-service-charityevals, round 4
Result: 3.337e-4 daly/$ = 0.3337 years of healthy life per 1,000 dollars (range 0.000–2.880, 22% of draws at or below zero, as audit-model prints them: the page's); cause median 0.802 (×0.416). Verdict: pass.
Model-sha: ad90c71840ae5f555e2135841a6d11ec8cff25c616fe43a24cda784aff7d9706
Rules: 0.7.1
Scope: a scoped verification of the changes since round 3 (`git diff 71b0ea1c e3aa36f2`). The changes are the round 3 fixes: M1 (`funder_grants_per_year`), L1 to L5, the write-up's funders paragraph, its round 3 entry and its sources list, and the inventory status line. The programme is unchanged from round 3: five shared years, Brussels, AI questions 85% of the budget, nuclear questions 5%, policy-facing biological questions 10% as pandemic work, plus the funders' informed-money branch.
Preflight: pass. One low line, carried over: generated/distributions.json is out of date (run `npx tsx scripts/summaries.ts`).
Previous round: M1 resolved. Round 3's lows L1 to L5 were checked as asked (below). They are the builder's and never re-open a round.

The builder's figure is reproduced: 0.334 years per $1,000, range 0–2.88.

Arithmetic, reproduced with the repo's engine (scratch overrides, model untouched):
- With both changes to the money rows reverted (grants {220M, 400M, 1B} and the old discount), the result is 0.2855, which is round 3's figure.
- M1 alone takes it from 0.2848 to 0.3337 (+17.2%). Round 3 predicted 0.2855 → 0.3356 before the L3 change.
- L3 alone takes it from 0.3356 to 0.3337 (−0.6%).
- The funders branch now carries about 25% of the result: 0.2521 without it.

Hand checks:
- `funder_years_informed` = 4 × 0.80 × 1.04^−3.5 = 2.790. This is the engine's value.
- `fb_work_dollars` = $1B × 0.10 × 0.02 × 2.790 × 0.697 = $3.89M. This is the engine's value.

The checks asked for:
- **M1, `funder_grants_per_year` = {0.4e9, 1e9, 2e9}**: resolved. Each value is in place and anchored as round 3 asked:
  - low: the largest funder's 2025 grants alone ($409M);
  - best: its stated $1B and the inflow model's ~$0.92B of deployment in 2028;
  - high: the bulletin's 2026 expectations summed.

  The bulletin's figures are verified on the Manifund copy (below). The 2025 table sums to $566M (the explainer's "about $570M"). The 2026 column sums to $1,852M ("about $1.85B"). The write-up's funders paragraph and the explainer read the new range. `funder_share_bearing` still keeps only the grants a question bears on.
- **L1 (`funder_choice_gain` wording)**: fixed. The explainer now reads "1.5% (best ten grantees) to 17% (top five)", cited as the site's value-of-information runs on animal-welfare funding. docs/animal-assumptions-voi.md is still not on this branch, so this citation is the form round 3 allowed.
- **L2 (`funder_misuse_share` anchor)**: fixed. The URL has been added, and the explainer quotes "Evaluations: 17 scholars (22%)", which is verified again this round. It now says that half of that work being on misuse is our judgment.
- **L3 (funders' discount)**: correct against the family's convention, with one omission noted as a low below.
  - The convention is build-idea-cea I1 and the template's `spending_midpoint_years`. Every wait counts from the gift, and each year's money is spent half-way through the year, so years two to five sit at 1.5 to 4.5 years.
  - The funders' years are years two to five at the same `later_years_scale_share`, so they carry equal weight. Their average wait is therefore (years_counted + 1) / 2 = 3.0 years, as the formula says.
  - Adding `briefing_to_effect_years` (0.5) matches the AI branch's `ai_years_until_effect` (= `spending_midpoint_years` + `briefing_to_effect_years`). The total is 3.5 years.
  - Discounting the average wait, rather than each year, is allowed by I1 ("or the average wait"). Doing it year by year would differ by under 0.1%.
- **L4 (`nuclear_counterfactual_adj` kept at 0.15)**: the outcome holds, but the stated reason holds only in part (low L2 below).
  - `nuclear_reach_factor` answers whether the forecasts reach and are used in closed rooms. Its anchors are closed internal forecasting markets, RAND reaching officials through its own researchers, and the Swift Centre's nuclear work going to experts, not officials.
  - Classified assessments answer a different question: how much of what arrives is new. That is the counterfactual's question (Convention 5, one question per adjustment). So lowering the counterfactual for them would not count the reach factor's halving again.
  - The better reason to keep 0.15 is already in the explainer. Classified assessments cover adversaries' capabilities and intentions and only some of the decision-makers' own options. They do not give calibrated probabilities conditional on those options, with a public track record, and those are the residual the 15% already prices. 0.15 is a defensible best guess on that reason.
  - Lowering it to 0.10 would give −4.9% (0.3175); 0.075 would give −7.3% (0.3094). Either way the effect is below the 10% bar.
- **L5 (bulletin citation)**: fixed. The row, the reference list and the write-up cite "Manifund, AI Safety Funder Bulletin (last updated 1 November 2026)" at https://manifund.org/ais-funder-bulletin. The page's "Last updated November 1, 2026" is verified, and no author is named. The EA Forum original is kept in the note as unreachable (429).
- **New highs or mediums from these changes**: none found.
  - The bigger funders branch adds no second route: the round 3 checks of credit, counterfactual and `scale_share_if_running` stand unchanged.
  - Its ranges stay sourced. The simulation's range moved from 0–2.24 to 0–2.88. The joint low–high of the model's own ranges moved from 0.0030–25.1 to 0.0030–46.3, from the funders' high end.
  - The sign is unchanged. No money row other than the funders' grants changed.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | normalization | `funder_years_informed` | The wait from a better-chosen grant to the work it funds is not discounted. A grant decided at about 3.5 years is spent over its term: the bulletin's grants run up to "over two years", for example Redwood's. So the funded work happens on average some months after the decision. The template discounts every wait (funds held, delivery). | The bulletin's Coefficient Giving profile; the template's `ai_years_until_effect`. | Add a judgment row `grant_to_work_years` (0.75; 0.25 to 1.5; anchor: one- to two-year grants spent from mid-term) to the exponent of `funder_years_informed`. | −0.9% with a full year (0.3306); about −0.7% at 0.75 |
| L2 | low | presentation | `nuclear_counterfactual_adj` | The explainer keeps 0.15 "because nuclear_reach_factor already halves the uptake … and lowering both would count that once more". Reach (does the forecast arrive and get used?) and the counterfactual (is what arrives new?) are separate questions under Convention 5, so this is not a double count. The judgment itself stands on the explainer's other reason. | Explainers of `nuclear_reach_factor` and `nuclear_counterfactual_adj`. | Replace the clause after "5% to 30%:" with: "not lowered for the in-house assessments, which cover adversaries and some of the decision-makers' options but give no calibrated probabilities conditional on those options with a public track record, the residual this share prices." | None (0.10 would give −4.9%) |
| L3 | low | source | `funder_grants_per_year` explainer, write-up | The text calls $1B "the largest funder's stated yearly spending on catastrophic risks" (the write-up says "the largest funder's stated $1B a year"). The source says "allocating $1b to catastrophic risks in 2026": one year, and all catastrophic risks, though the bulletin's table counts it among AI safety funders. | Manifund bulletin, Coefficient Giving profile. | Write "its stated $1B for catastrophic risks in 2026, which the bulletin counts as AI safety", in the explainer and the write-up. | None |
| L4 | low | presentation | generated/distributions.json | The preflight's low line, carried over: the stored simulation is out of date. | Preflight. | Run `npx tsx scripts/summaries.ts` and commit generated/. | None on the figure; the page's range |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `funder_grants_per_year` | https://manifund.org/ais-funder-bulletin | verified | "Last updated November 1, 2026". The table: Coefficient Giving "$409M" for 2025 and "$1B" expected for 2026; Longview $60M / $200M; Macroscopic $30M / $100M; Astralis — / $100M; SFF $35M / $64M; Lightcone Commons $0 / $45M; AISTOF ~$15M / $40M; Schmidt Sciences $10M / $20M; Manifund $6M / $8M; OpenAI Foundation $0 / $250M. The notes: "Navigating Transformative AI Fund ($324.3M in 2025) and the GCR Opportunities Fund ($85.0M), totalling $409.3M"; "allocating $1b to catastrophic risks in 2026" (L3); "Some of the funding may repeat between rows". |
| `funder_grants_per_year` (best guess) | https://forum.effectivealtruism.org/posts/KDEB63r4uzEGyyusi/ai-safety-philanthropic-capital-inflow-model | unreachable (EA Forum 429, ea.greaterwrong.com connection reset, forum.nunosempere.com 522); verified by search summary | The summary says "responsible deployment reaches only $0.92B, or 4.2× today's level" against a "$0.22B 2025 baseline", and that this is a scenario model, not a forecast. This matches the row's "about $0.92B … deployed in 2028". The same status as round 3. |
| `funder_misuse_share` | https://www.lesswrong.com/posts/LvswJts75fnpdjAEj/mats-mentor-selection | verified | Winter 2024-25: "Evaluations: 17 scholars (22%)". |
| `funder_choice_gain` | site value-of-information runs (docs/animal-assumptions-voi.md, PR 71 branch) | wording verified in round 3 | It now reads "best ten" for 1.5%. The doc is not on this branch. |
| `nuclear_counterfactual_adj` | — | judgment | Classified assessments named in the explainer. No number to fetch. |

## Drivers
1. `$ai_catastrophe_chance` (shared slider): 0.12–2.41.
2. `$mobiliser_share` (shared): 0.056–1.11.
3. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate, Rethink Priorities): 0.14–2.28.
4. `$win_years_counted` (shared): 0.072–1.02.
5. `$missing_data_discount` (shared): 0.067–0.67.

Then `@catastrophe.ai_catastrophe_death_share` (shared judgment) and `research_uptake_adj` (judgment, 0.16–0.49). `funder_choice_gain` (judgment, 0.27–0.66) is now the model's own largest swing after uptake, and it has no AI-specific anchor. `funder_grants_per_year` swings 0.28–0.42 on its new, sourced range.

Peers: ×0.416 the cause median (0.802). That is within a tenth to 10×, so there is no peer finding. Never to appear in site text.

What would most improve the model, unchanged from round 3: an estimate of how much forecasts change AI safety grant choices, which would replace the borrowed animal-welfare choice gain. For example, a funder's record of grants rerouted by a forecast.

Re-stamped (3 Dec 2026): Round 4 lows fixed in wording only (nuclear counterfactual reason, the $1B described as 2026 catastrophic-risk spending, the grant-to-work lag named as an omission); headline unchanged. Mechanical: headline unchanged, against e3aa36f2.

Re-stamped (3 Dec 2026): Routes list added (impact-routes.md section 5) with matching gaps entries, and the routes table, chosen version and ceiling check opening the write-up's How the impact would happen; no value or formula changed (any rows counted as changed are the site-wide value-unit rows, value_per_death and kin, rescaled since the audited commit). Mechanical: headline unchanged, against 1bc8992a.
