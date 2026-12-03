# Audit: ai-first-transport-cost-reduction-charityevals, round 4
Result: 2.029e-4 uov/$ = 0.003973 years of healthy life per 1,000 dollars (range 0.000–0.03269, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3340 (×0.0119). Verdict: pass.
Model-sha: e4bcdd3d0e71da9741d6a226373a6dd0eab79bf285805bb3954951205e1dd0ba
Rules: 0.7.1
Scope: an idea with no accounts: our AI-first version of the Coefficient Giving incubation RFP bullet "An organization that drives down the cost of building major U.S. transportation infrastructure toward international benchmarks" (under "Abundance and growth (US / Europe)"). The RFP page returns HTTP 403 to scripts, so the idea's text was taken from inventory/ideas-2026-11.md lines 113-131 (the owner's pasted copy) and the write-up's quote of it; it is the same bullet the model's `theoretical` cites. This round is a full audit of what changed after the steelman route audit (diffed against the round-3 model, sha 9c4bbc3f…, kept in /home/user/wt-pr76): a new state-highway branch (`hwy_package_share`, `hwy_capital_2022_usd`, `hwy_capital_usd`, `hwy_spend_share_per_package`, `hwy_covered_share`, `hwy_units_affected_per_year`, `hwy_federal_share`, `hwy_toll_share`, `hwy_payer_uov_per_dollar`, `hwy_quality_loss_share`, `hwy_value_per_unit_year`, `hwy_downstream_value`, `hwy_counterfactual_adj`, `hwy_total_adj`); `covered_share` now reads the transit share of packages; `unmodelled_benefits_adj` 0.10 → 0.18 (a federal-rule route added); `outcome_total` sums both branches; a new `routes` list (12); summary, story, sections, gaps and write-up updated. Total packages (14.4), the budget ($4.23M) and every other row are unchanged from round 3, which passed.
Preflight: pass (no blocking line). Output:
```
# ai-first-transport-cost-reduction-charityevals
medium shared-fact staff_fte_at_scale: "Staff once at full size (full-time equivalents)" = 5 is typed into frontier-lab-accountability-charityevals too (team_size_at_scale): one figure belongs in a shared fact (facts/*.json, with its source and range) that both read; if they are different quantities, a waiver in src/engine/normalization-waivers.json, "shared-fact-pair": { "ai-first-transport-cost-reduction-charityevals staff_fte_at_scale = frontier-lab-accountability-charityevals team_size_at_scale": "<why they differ>" }
low generated generated/distributions.json: ai-first-transport-cost-reduction-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @cpi.usa_2025, @cpi.usa_2022: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 3 (rule income-wellbeing-anchor) had no high or medium; rounds 1-2 highs and mediums were resolved in round 2. Result moves 0.00136 → 0.003973 (×2.9), all from the new highway branch (82% of the modelled value after adjustments: transit 133.5, highway 593.7 uov before the catch-all) and the larger catch-all.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `hwy_spend_share_per_package` | The fifth-largest swing (0.0016–0.0097) rests on "the largest state agencies each let several billion dollars a year", which the explainer leaves "to check against the agencies' own budgets". FHWA's state table confirms it. | FHWA Highway Statistics 2022, Table SF-4 (capital outlay on state-administered highways, thousands of dollars): Texas 9,857,146; Florida 6,504,653; California 5,487,338; New York 3,596,634; Pennsylvania 3,108,224; total 82,694,707. A quarter of a $6bn programme is 1.6–1.8% of the total, as the model says. | Add SF-4 (https://www.fhwa.dot.gov/policyinformation/statistics/2022/pdf/sf4.pdf) as the source, quoting the five states' capital outlay, and drop "to check" from the explainer and write-up. | none |
| 2 | low | presentation | `routes` (federal rule) note, gaps note | "+22% of the transit branch" is stale: 4.2 − 1 = 3.2 package-equivalents was 22% of the 14.4 packages when every package was transit; now 7.2 go to transit, so it is +44% of the transit branch. The "+8% of the whole" and the 0.08 in `unmodelled_benefits_adj` are right (0.44 × 18.4% transit share of the modelled value = 0.081). | Scratch evaluation: transit branch 133.5, highway 593.7 uov after adjustments. | Change "+22% of the transit branch" to "+44% of the transit branch" in the route note, the gap note and `unmodelled_benefits_adj`'s explainer. | none |
| 3 | low | missing-route | `unmodelled_benefits_adj` (more roads built) | Harms got a little less search than gains for the new branch: savings re-spent on more roads can induce traffic and emissions. The "a fifth above cost" net benefit comes from USDOT benefit-cost ratings that already price emissions and crashes, so the size holds; the note doesn't say so. | Route list below. | Add to the catch-all's explainer: "USDOT's benefit-cost guidance prices emissions and crashes, so induced traffic is inside the fifth." | none |
| 4 | low | presentation | `hwy_package_share` explainer vs write-up | The explainer says state highway capital was "nine times" transit's rail guideway and station spending in 2022; the summary and write-up say "about six times" (2025 prices: $91.0bn against $13.8bn = 6.6). Both may be right for their years, but a reader sees two ratios. | Rows `hwy_capital_usd` 9.10e10, `us_transit_construction_usd` 1.38e10. | Use the 2025 ratio ("between six and seven times, in 2025 prices") in the explainer too. | none |
| 5 | low | normalization | `staff_fte_at_scale` (preflight medium) | The shared-fact pair is with frontier-lab-accountability-charityevals's `team_size_at_scale`, another organisation's team that happens to be 5 too; this round didn't change the row. | Preflight line above. | Add the waiver in src/engine/normalization-waivers.json: "different organisations' team sizes, each from its own plan". | none |
| 6 | low | presentation | generated data | The page's simulation and usage are stale (preflight lows). | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `hwy_capital_2022_usd` | https://www.fhwa.dot.gov/policyinformation/statistics/2022/pdf/hf10.pdf | verified | "Capital Outlay: On State-Administered Highways - - - 82,695 - 82,695 31.17%"; subtotal 89,532 / 37,929 / 127,841 (millions, 2022). |
| `hwy_federal_share` | same | verified | Highway Trust Fund (43,096) to states; All Other Funds (10,828) split 6,792 state / 4,036 local; states' capital outlay 89,532: 49,888 / 89,532 = 56% (high end); 53,924 / 127,841 = 42% (low end). Best 50% a fair middle since some federal money goes to non-capital work. |
| `hwy_toll_share` | same | verified | "Tolls - - - 14,104 2,132 16,236"; "Total Funds Available … 160,327 102,070 265,263": 14,104 / 160,327 = 8.8%. |
| `hwy_spend_share_per_package` | https://www.fhwa.dot.gov/policyinformation/statistics/2022/pdf/sf4.pdf (not the row's own source) | verified by second source | See finding 1. |
| `hwy_counterfactual_adj` | https://doi.org/10.2139/ssrn.3725713 | unchanged source (verified in round 1) | Judgment; quote reused. |
| `hwy_quality_loss_share` | https://www.fhwa.dot.gov/ve/2022/ | unchanged source (verified in round 1) | Judgment with no anchor, said so; 3% (0–15%), small swing. |
| Idea | https://coefficientgiving.org/funds/effective-giving-and-careers/request-for-proposals-incubation/#program-team-ideas | unreachable (403 to scripts) | Text from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote; the bullet names all "major U.S. transportation infrastructure", which supports the highway branch. |

## Routes
My list, made from the RFP bullet and impact-routes.md's lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| State highway agencies adopt cheaper practices (the source says all major transport; highways are about six times transit's spending) | 7.2 packages × ~$1.6bn × 5% × 20% adopted: the larger branch, ~70% of the total | yes, branch | modelled |
| Transit agencies adopt cheaper practices on rail | 7.2 × $0.41bn × 5% × 20%: ~15% | yes, branch | modelled |
| Federal rule (FTA Capital Investment Grants conditioned on benchmarks) | one package as a federal ask, half of transit spending at a quarter of the chance: +8% | catch-all 0.08 | modelled as catch-all; arithmetic right, wording stale (#2) |
| Savings re-spent on more projects | half × a fifth net: +10% | catch-all | catch-all |
| Open cost database used by journalists, legislators, other agencies | a few % | catch-all +3% | catch-all |
| Faster delivery | a few % | left out, +3% | left-out (no anchor) |
| Staff move into agencies | ~1% | left out | left-out |
| Version: intercity and high-speed rail (Gateway, California HSR) | a few $bn a year, contracts largely fixed: below a highway package's reach | ruled out | ruled out; reason holds |
| Version: locally administered roads (cities, counties, $44.8bn) | many small agencies, per package well under a state's | gap | left-out (understates); reason holds |
| Version: permitting and environmental review | another RFP bullet (permitting) | not listed | not this idea's (the RFP lists permitting separately) |
| Harm: contractors lose margins (transfer) | 30% of a cut at the business-tax payers' multiple: −15% of gross | netted in both branches | modelled |
| Harm: plainer designs, safety margins | 10% transit, 3% highway | netted | modelled |
| Harm: late redesigns delay projects, AI misreadings | −3% | catch-all | catch-all |
| Harm: labour and contractor backlash | −2% | left out | left-out |
| Harm: more roads induce traffic and emissions | inside the USDOT benefit-cost ratio | not named | low (#3) |

Counted once: the two branches end in the same change (public money saved) on different agencies (`hwy_package_share` splits the packages; `covered_share` and `hwy_covered_share` read disjoint spending), and the overlap note says so. The federal rule covers agencies the local packages don't reach. More projects built adds only the net benefit above cost; the saving stays at its payers' value. Ceiling: about $72M a year saved at the defaults against about $35bn a year of gap to other countries' costs (0.2%); the write-up states it.

No steelman inflation: total packages (14.4), the cut (5%), adoption (20%), the transfer share, the credit shares and the budget are as round 3 passed them; the highway branch takes half the existing packages rather than adding any. The new highway judgments sit at their anchors' middles (`hwy_federal_share` 50% between HF-10's 42% and 56%; `hwy_counterfactual_adj` 0.75 just above transit's 0.70 for a field with fewer groups; `hwy_quality_loss_share` 3% below transit's 10% for roads without stations). A highway package touches about four times a transit package's dollars, but that is the size of state programmes (SF-4), not a raised parameter.

Write-up and summary against the model: the summary, story and write-up use live tokens; "most of it from the highway packages" holds (82% of the modelled value); the routes table's shares match `routes`; the ceiling and the $70M a year match the story's arithmetic ((2.08bn + 8.21bn) × 5% × 20% × 70% = $72M). No comparison with other charities.

Peers: ×0.0119 of the cause median, traced as in round 2 to `payer_uov_per_dollar` and `hwy_payer_uov_per_dollar`: dollars saved for US taxpayers on the log-income scale (about 4.3e-5 uov per dollar). Not a finding.

## Drivers
1. `mobiliser_share` (shared slider).
2. `win_years_counted` (shared slider).
3. `missing_data_discount` (shared slider).
4. `cost_cut_share` 5% (2–15%), judgment on FHWA value engineering, Green Line, Liscow et al., Currier: verified in round 1.
5. `hwy_spend_share_per_package` 1.8% (0.5–5%), judgment, now anchorable on SF-4 (#1).
Most would improve the model: a state agency's capital programme split by practice (how much one practice touches), and any record of state agencies adopting an outside group's cost recommendations, which would anchor `p_success` for the highway branch directly.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (wording, citations, route notes); headline as the round printed it. Mechanical: headline unchanged, against HEAD.
