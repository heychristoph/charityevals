# Audit: ai-first-lead-enforcement-charityevals, round 2
Result: 0.002021 uov/$ = 0.8786 years of healthy life per 1,000 dollars (range 0.000–8.083, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 1.128 (×0.78). Verdict: pass.
Model-sha: 9b2be4ae37be36c62a4c677965b24368ce932503ab54f627e202600f723fc3d6
Rules: 0.5.11
Scope: unchanged from round 1. This is an idea model (theoretical, no `runs`): an AI-first team supporting India's State Pollution Control Boards in enforcing the 2016 90 ppm lead paint rule. It sets five years' budget (about $1.11M) against the lead paint removed in the partner states, now about three boards outside LEEP's three states. This round is a scoped verification of fix commit c944ba5c against audit-r1's high and medium findings, plus the shared files that commit touched.
Preflight: passes (no blocking line). Two low "generated" lines say generated/distributions.json and usage.json are stale. The result above comes from the model's own compute (audit-model.ts), not the stale simulation file.
Previous round: H1 resolved; M1 resolved; M2 resolved.

## Previous highs and mediums

| # | Round-1 finding | Status | Evidence |
|---|---|---|---|
| H1 | AI-first reach (about four boards, 30%) assumed | resolved | `partner_population_share` is now 0.22 (0.07–0.45). The explainer now states that every comparable organisation reached one regulator. It derives the AI uplift (about a fifth, 2.5 → 3 boards) from the productivity studies times the casework share, and adds the source Noy and Zhang 2023. The quote "The average time taken decreased by 40% and output quality rose by 18%" matches the Science abstract (checked via MIT and the publisher's summaries; science.org returns 403). The state shares check out against census shares: Maharashtra + Bihar + West Bengal ≈ 25%; Gujarat + Tamil Nadu + West Bengal ≈ 18.5%; adding Uttar Pradesh to three states gives about 40–45%. The write-up, the `fte_at_scale` explainer and "Whether AI-first delivers" all say three boards now. No text says "four boards" or "about four" any more, apart from the audit history paragraph. |
| M1 | LEEP's India work understated | resolved | `counterfactual_adj` is now 0.75 (0.5–0.95), sourced to devcons.org/leep with the three-state quote. The note names LEEP's 11 enforcement agreements. The write-up's "Who already works on it" names LEEP's India programme (Karnataka, Madhya Pradesh, Rajasthan), the 11 agreements, the ESDO/Instiglio/LEEP enforcement project in Bangladesh and LEEP's turmeric goal, and places the partner states outside LEEP's three. The model's `note` and gaps include the turmeric goal. LEEP has also been taken out of `attribution_share_shared` (L7). |
| M2 | BEmONC births waiver not a checked false positive | resolved | In models/grants/ambitious-impact/bemonc-simulation-training-aim.json, `births_in_country_india` now reads `"formula": "@india.births_2023"` with `"published": 23219488`, and the waiver is deleted from src/engine/normalization-waivers.json. BEmONC's result is unchanged at 17.64 years per $1,000 (audit-model; 17.6379 in round 1). BEmONC's preflight passes, including the expected-value check (scripts/check.ts), so the sheet still reproduces. Its only lines are the same two stale generated files. On a copy of HEAD, normalization-audit.ts finds 0 violations for every invariant, with INV-4 at 120 waivers (121 before; the Lead Research for Action waiver stays, as round 1's L8 judged it legitimate). The generated file the script rewrote was restored. |

## Shared-file changes

- **BEmONC**: unchanged (17.64), with the same value read from the shared fact. See M2.
- **LEEP's India programme in the counterfactual (0.75)**: only this model's row changed. facts/lead.json and LEEP's model were not touched by the fix commit. The LEEP spending figures cited in `fte_at_scale` ($338,336 and $830,735) are the ones in LEEP's model, which are sourced there ("In 2023, we spent a total of $830,735.").
- **partner_population_share 0.22**: this row is the model's own, not a shared fact. It is the 6th swing in the tornado (0.28–1.80).

## New findings

The fixes introduced no new high or medium finding. The result moved from 1.212 to 0.879 (−27%), which matches round 1's estimate for all fixes together (about 0.88): H1 −27%, M1 −12%, and L4's 0.28 about +12%.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | source | variable_costs_later_years (source note) | The National Test House prices (₹2,000 and ₹7,200 a sample) come from a search summary. Its page refuses fetches from this environment, so they are unverified. The row is not among the top-10 drivers, and the overhead ratio puts the budget back into the cost. | Row note says so itself. | Add an archived copy of the NTH rate list, or a second NABL laboratory's published price. | 0 |
| L2 | low | source | india_lead_paint_brand_share | The "about 25% since the goods and services tax (CareEdge)" figure has no URL. The best (0.28) rests on the cited Equitymaster and Toxics Link shares, so it does not change. | Row explainer. | Cite the CareEdge report's URL, or drop the clause. | 0 |
| L3 | low | source | fte_at_scale | The Toxics Link spending cross-check (₹26,075,439 in 2023, Give.do's summary) was not verified here. It is a cross-check in an explainer, not an input. | Row explainer. | Cite Toxics Link's own audited 2023-24 statement. | 0 |
| L4 | low | generated | generated/distributions.json, generated/usage.json | Stale (preflight; BEmONC's too). | Preflight. | Run `npx tsx scripts/summaries.ts` before merge. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| partner_population_share | https://doi.org/10.1126/science.adh2586 | verified (via MIT and publisher summaries; science.org 403) | "The average time taken decreased by 40% and output quality rose by 18%." |
| variable_costs_later_years | https://arxiv.org/html/2511.09110v1 | verified | "portable XRF devices are expensive (typically >$10,000)". |
| variable_costs_later_years | https://misdev.nth.gov.in/home_lab_scope/588/?page=2 | unreachable (as the row says) | L1. |
| counterfactual_adj | https://www.devcons.org/leep | verified in round 1 | Quote unchanged from round 1's check. |
| fte_at_scale | LEEP's model, rows 168 and 184 | verified (sourced there) | $338,336; $830,735. |
| births_in_country_india (BEmONC) | @india.births_2023 | verified in round 1 (OWID CSV 23,219,488) | Same value; expected values reproduce. |

## Drivers
1. The shared sliders: discount rate, mobiliser's share, win years counted and the missing-data discount. Then @lead.paint_share_of_child_bll_lmic (shared judgment, 4–40%).
2. partner_population_share (judgment, 7–45%), now anchored on the one-regulator reference class and the AI productivity evidence.
3. lead_paint_removed_share (judgment, 20–80%), with a sound reference class.
4. p_success and @lead.paint_cohorts_per_year_off_market (judgments).
5. india_lead_paint_brand_share (judgment on sourced shares, 15–40%).

What would most improve the model: LEEP's own plans for state-board enforcement support in India, and any measurement of paint's share of Indian children's blood lead.
