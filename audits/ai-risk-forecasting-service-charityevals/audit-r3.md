# Audit: ai-risk-forecasting-service-charityevals, round 3
Result: 2.855e-4 daly/$ = 0.2855 years of healthy life per 1,000 dollars (range 0.000–2.242, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.802 (×0.356). Verdict: fix needed.
Model-sha: 8a73d540c6b65b6a5634f4f0211cbc20302abd23fe8c2bc79001fafb23cc1c77
Rules: 0.7.1
Scope: a scoped verification of the changes since round 2 (`git diff 13481597 HEAD`, commit f903d34d). These come from the independent route audit (section 5 of steelman/routes/pr76-pr71.md):
- a nuclear-questions branch: 5% of the budget, with its own reach, evidence and counterfactual rows;
- a funders' informed-money branch on the fb rows;
- `speedup_harm_share` set to −1%, with an INV-14 waiver.

Programme otherwise unchanged from round 2: five shared years, Brussels, policy-facing biological questions 10% as pandemic work. The AI work is now 85% of the budget and the nuclear work 5%.
Preflight: pass. One low line: generated/distributions.json is out of date (summaries.ts not run here).
Previous round: round 2 had no high or medium open (two lows, the builder's).

Arithmetic, reproduced with the repo's engine (scratch overrides, model untouched):
- With all three changes off, the result is 0.2060, which is round 2's figure.
- The nuclear branch adds +0.048 (0.2375 without it).
- The funders branch adds +0.033 (0.2521 without it).
- The race harm takes −0.003 (0.2883 without it).

The two branches are about 17% and 12% of the weighted value. Hand checks:
- `fb_work_dollars` = $400M × 0.10 × 0.02 × 2.856 discounted years × 0.697 = $1.59M. This is the engine's value.
- `fb_deaths_per_million` (53.7) solves to 90% at the misalignment preset (about 5.1 per $1M) and 10% at the misuse preset (about 491), so the branch is valued at the funders' mix. Valued at the AI branch's 35% misuse mix, it would read 177.
- The nuclear cut per $1M (about 1,360 deaths a year) is about 2.8× the misuse preset's. This is consistent with the route audit's preset ratios.

The checks asked for:
- **`scale_share_if_running` on both new branches**: applied. `nuclear_deaths_averted`, `nuclear_future_dalys` and the nuclear term of `future_animal_harm` carry it. The funders branch carries it once, in `fb_work_dollars`, which feeds `fb_deaths_averted`, `fb_future_dalys` and the fb term of `future_animal_harm`. The ramp-up is a separate factor: `later_years_scale_share` is in `funder_years_informed`, just as it is in `later_year_budget` for the AI branch. So it is not counted twice. The success step is `success_adj` once, for every branch.
- **No double counting between the funders and AI branches**: none found.
  - Funders are named outside `research_uptake_adj`'s audience (explainer), and `unmodelled_benefits_adj` does not list them.
  - `fb_cost_share` stays 0, so the same forecasts serve both audiences without a second budget.
  - Only the gain in the grants' value counts, never the funded work.
  - The branch has its own counterfactual (`funder_counterfactual_adj`), realisation (`fb_credit_share` = `funder_gain_realised`) and credit (`ai_attribution_share_shared` × `mobiliser_share`). That is one uptake step and one credit step, as in the AI branch.
  - The nuclear carve-out does not inflate the misuse share. `ai_misuse_cost_share`'s new denominator keeps the misuse dollars fixed (3.33M × 0.85 × 0.353 = 3.33M × 0.90 × 0.333), so only misalignment questions give way. AI in nuclear command sits in the nuclear branch only (`cyber_weapons_share` explainer).
- **Template trap**: avoided. Every nuclear and fb row that the route audit names reads `scale_share_if_running`, and the unused fb rows (`fb_people`, `fb_share_working`, `fb_work_years`) are marked as unused.
- **Race harm**: −1% (−3% to 0). The waiver is in src/engine/normalization-waivers.json, and the preflight passes INV-14.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| M1 | medium | source | `funder_grants_per_year` | The explainer calls $400M "our best guess for the field's choices in the years counted", but that is one funder's 2025 grants. The cited bulletin shows a larger field that is growing. Coefficient Giving gave $409M in 2025 (Navigating Transformative AI $324.3M plus GCR Opportunities $85.0M). The bulletin's other funders add about $160M for 2025 (Longview $60M, SFF $35M, Macroscopic $30M, AISTOF ~$15M, Schmidt $10M, Manifund $6M), and its 2026 expectations sum to about $1.85B (Coefficient $1B, OpenAI Foundation $250M, Longview $200M, Macroscopic and Astralis $100M each, among others). The inflow model's own projection is about $0.92B of "responsible deployment" in 2028. The years informed are years two to five, about 2028–2031. So the best guess and the high end both sit below the source for those years. | Manifund copy of the bulletin (updated 1 Nov 2026), its table and footnote 1. The inflow model's 2028 figure is from a search copy. | Set `funder_grants_per_year` to {low 0.4e9, best 1e9, high 2e9}: the low end is the largest funder's 2025 grants alone (no growth), the best is the inflow model's ~$0.92B deployable in 2028 and Coefficient Giving's stated $1B, and the high end is the bulletin's 2026 expectations summed. Cite the bulletin's table and footnotes and the inflow model, and say that `funder_share_bearing` keeps only the grants a forecast question bears on. Update the write-up's "the largest funder's 2025 grants" accordingly. | +17.5% (0.2855 → 0.3356); at $2B, 0.419 |
| L1 | low | source | `funder_choice_gain` | The explainer says "about 1.5% (best fifteen grantees) to 17% (top five)". The value-of-information doc says "a funder's best ten ranked charities would gain 1.5%, its best fifteen 0.4%". The doc (docs/animal-assumptions-voi.md) is also not on this branch, only on the PR 71 branch. | `git show a342c690:docs/animal-assumptions-voi.md`, lines 72–80. | Write "1.5% (best ten grantees) to 17% (top five)". Name the doc's path once PR 71 lands, or cite it as the site's animal-welfare value-of-information runs until then. | None. |
| L2 | low | source | `funder_misuse_share` | The MATS anchor has no URL. The 22% is right: "Evaluations: 17 scholars (22%)" in Winter 2024-25. "About half of it on misuse" is the builder's judgment. | https://www.lesswrong.com/posts/LvswJts75fnpdjAEj/mats-mentor-selection (verified). | Add the URL and mark the half-on-misuse split as our judgment. | None. |
| L3 | low | normalization | `funder_years_informed` | The funders' years are discounted at the whole budget's midpoint (2.90 years). The span is years two to five, whose midpoint is 3.0 years, and there is no wait from grant to work. The AI branch adds `briefing_to_effect_years` (0.5). | Formulas of `funder_years_informed` and `ai_years_until_effect`. | Discount to (years_counted + 1) / 2 + briefing_to_effect_years. | −0.3% |
| L4 | low | missing-adjustment | `nuclear_counterfactual_adj` | The anchors are all public forecasters (Metaculus, Good Judgment, Swift Centre, RAND, XPT). The nuclear decision-makers' main source is their governments' own classified assessments (intelligence estimates, nuclear commands' own analysis). Round 1's M2 made the same point for the developers' and institutes' private evaluations. | Explainer. | Add the in-house assessments to the anchors, and lower the best guess to about 0.10 if they are judged to cover the conditional questions. | 0.15 → 0.075 gives −8.5% (0.2613); 0.10 about −5% |
| L5 | low | source | `funder_grants_per_year` source title | "Carol N" as the bulletin's author could not be checked. The EA Forum returned 429, ea.greaterwrong.com reset the connection, and the Manifund copy names no author. The figures themselves are verified. | Fetch errors 429 and 35. | Check the byline when the forum is reachable, or cite the Manifund copy (https://manifund.org/ais-funder-bulletin) with its date. | None. |

Checked without a finding:
- **Write-up and story.** The result is live (`{{result}}`). The new paragraphs read the rows. "How this model was checked" lists round 2 and the route audit truthfully, and says round 3 is pending (update it to list this round). The story sentence now names nuclear war. The summary names both branches with live rows.
- **Ranges.** The joint low–high of the model's own ranges widened from 0.0023–2.58 to 0.0030–25.1. The upper end comes from the funders branch's six multiplied judgments at their highs together: 10.2 alone. The simulation's 5–95% range moved only from 0–1.77 to 0–2.24. Each range is anchored or stated as a judgment.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `funder_grants_per_year` | https://forum.effectivealtruism.org/posts/Rq7AuJNoMmRGRTftZ/ai-safety-funder-bulletin | unreachable (429); verified on the Manifund copy https://manifund.org/ais-funder-bulletin | Coefficient Giving: "$409M" for 2025 (the July version's $400M), with footnote 1 ("Navigating Transformative AI Fund ($324.3M in 2025) and the GCR Opportunities Fund ($85.0M)"), and "$1B" for 2026 ("allocating $1b to catastrophic risks in 2026"). The other funders' rows support M1. |
| `funder_grants_per_year` (low) | https://forum.nunosempere.com/posts/KDEB63r4uzEGyyusi/ai-safety-philanthropic-capital-inflow-model | verified (search copy) | "$0.22B 2025 baseline" of strict-safety funding; responsible deployment "about $0.92B" by 2028. The forum page returned 429. |
| `funder_counterfactual_adj` | https://forecastingresearch.org/pdf/airo-working-paper.pdf | verified | "This work was funded by a grant from Coefficient Giving." |
| `funder_misuse_share` | https://www.lesswrong.com/posts/LvswJts75fnpdjAEj/mats-mentor-selection | verified | Winter 2024-25: "Evaluations: 17 scholars (22%)" (L2). |
| `funder_choice_gain` | docs/animal-assumptions-voi.md (PR 71 branch, commit a342c690) | mismatch (wording) | 1.5% is the best ten, not the best fifteen (L1). The 1.5%–17% span is right. |
| `nuclear_cost_share`, `nuclear_reach_factor`, `nuclear_counterfactual_adj` | — | judgment | Stated as judgments with named anchors. Newport's post and the Swift Centre page were verified in rounds 1 and 2. |

## Drivers
1. `$mobiliser_share` (shared): 0.048–0.95.
2. `$ai_catastrophe_chance` (shared slider): 0.12–1.93.
3. `$win_years_counted` (shared): 0.062–0.87.
4. `@catastrophe.ai_misuse_catastrophe_cut_per_million` (shared estimate, Rethink Priorities): 0.13–1.84.
5. `$missing_data_discount` (shared): 0.057–0.57.

Then `research_uptake_adj` (judgment, 0.11–0.44). Then `@catastrophe.nuclear_catastrophe_cut_per_million` (shared estimate, 0.25–0.69), new among the top 10 through the nuclear branch. Then `conditional_counterfactual_adj` (judgment, 0.18–0.46).

Within the new branches:
- `funder_choice_gain` (0.26–0.42) moves the result most, and it has no AI-specific anchor.
- `funder_grants_per_year` (0.27–0.34 on the current range; M1).
- `nuclear_counterfactual_adj` (0.25–0.33).
- `nuclear_reach_factor` (0.26–0.33).
- `nuclear_cost_share` (0.26–0.33).

Peers: ×0.356 the cause median (0.802). That is within a tenth to 10×, so there is no peer finding. Never to appear in site text.

What would most improve the model: an estimate of how much forecasts change AI safety grant choices, for example from a funder's own record of grants rerouted by a forecast. That would replace the borrowed animal-welfare choice gain. Then the M1 fix.
