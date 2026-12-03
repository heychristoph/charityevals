# Audit: ai-first-regulatory-horizon-scanning-charityevals, round 5
Result: 1.953e-4 uov/$ = 0.003825 years of healthy life per 1,000 dollars (range 0.000–0.03333, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3340 (×0.0115). Verdict: pass.
Model-sha: 7f81f149f920a1cd94dcb0427799ae2be88c7ee359ac1ca01b5d8a435153b357
Rules: 0.7.1
Scope: an idea with no accounts: our AI-first version of the Coefficient Giving incubation RFP line "Research that looks ahead at emerging technologies and how US regulation could adapt to them" (under "Science, health R&D, and regulation"). The RFP page returns HTTP 403 to scripts; the idea's text was taken from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote of the owner's copy. This round fully audits what changed after the steelman route audit (diffed against the round-4 model, sha 4038680b…, kept in /home/user/wt-pr76): a driverless-vehicle branch (`av_framework_share`, `av_frameworks_pressed`, `av_road_deaths_per_year`, `av_share_growth_per_year`, `av_years_forward`, `av_deaths_averted_per_year`, `av_harm_reduction`, `av_value_per_death`, `av_p_success`, `av_driver_loss_share`, `av_illness_dalys_per_death`, `av_downstream_value`, `av_counterfactual_adj`, `av_attribution_share_shared`, `av_attribution_share`, `av_total_adj`); `share_of_approvals_covered` now reads the therapy share of the proposals; `dalys_bridged` and `outcome_total` add the new branch; the new shared fact `death_ages.road_injury_yld_per_death_usa`; a `routes` list (11); summary, story, sections and write-up updated. The budget, `frameworks_pressed` (4.35) and every therapy row are as round 4 passed them.
Preflight: pass (no blocking line). Output:
```
# ai-first-regulatory-horizon-scanning-charityevals
low generated generated/distributions.json: ai-first-regulatory-horizon-scanning-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @death_ages.road_injury_share_under5_usa, @death_ages.road_injury_share_5_14_usa, @death_ages.road_injury_share_15_49_usa, …: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 4 (rule income-wellbeing-anchor) passed with no high or medium; round 3's were resolved. Result moves 0.003657 → 0.003825 (+5%): the therapy branch loses a third of its proposals and the driverless-vehicle branch (a third of the gross at the defaults: 207 uov of deaths and 74 of injuries after adjustments, against 582 for the therapies before the payers' −69) more than makes it up.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | missing-route | `av_driver_loss_share` / `routes` | Harms of the new branch got less search than its gains: only drivers' lost earnings are listed. Driverless rides that are new trips rather than replaced ones (empty repositioning miles, trips people wouldn't have driven, riders drawn from transit and walking) replace fewer human miles than the share of miles implies, carry their own crash risk and add congestion and emissions. | Route list below; no row or route names induced travel. Scratch run with a further −10% on the branch (`av_driver_loss_share` −0.15): 0.003825 → 0.003683 (−3.7%). | Add a route "Driverless rides add new miles (induced travel, empty miles, riders drawn from transit)" as a harm, sized −10% (−25% to 0) of the branch, and fold it into the branch's signed share (rename it to cover drivers and induced travel), with a gaps entry. | about −4% |
| 2 | low | missing-route | `routes` | Two versions the source allows are not listed: cultivated meat and precision fermentation (FDA/USDA rules, state bans; an animal-welfare stake) and rules for AI systems themselves (a catastrophic-risk stake). Like the biosecurity version, they belong to other causes, so ruling them out is right, but the route list should say so. | RFP line names no technology. | Add two `ruled-out` routes, "Version: cultivated meat and fermentation rules (animal welfare, another cause)" and "Version: rules for AI systems (catastrophic risk, another cause)", with the biosecurity route's reason. | none |
| 3 | low | structure | `outcome_total`, `other_effects_side_effect` | The side-effects share (developers' savings, open scans, patients abroad, FDA and Hill staff time: all therapy effects) now multiplies the driverless-vehicle branch too. Other countries' regulators following NHTSA's rules would justify it, but the explainer doesn't say so. | Formula `(downstream_value * total_adj + av_downstream_value * av_total_adj + uov_from_daly) * (1 + other_effects_side_effect)`; the AV part of the +5% is about 14 uov, 1.7% of the result. | Add to the explainer: "and for the driverless-vehicle branch, other countries' regulators following NHTSA's rules, sized the same". | none (+1.7% if removed instead) |
| 4 | low | presentation | write-up, "The ceiling" | "the expected adopted rules (about one in seven proposals pressed)" is the therapies' chance; a driverless-vehicle proposal is adopted with `av_p_success` 10%, one in ten. | Row `av_p_success` 0.1. | Write "(about one in ten proposals pressed, {{row:av_p_success}})". | none |
| 5 | low | sensitivity | `death_ages.road_injury_yld_per_death_usa` | The range pairs WHO's low YLD with its high deaths and the reverse (7.83–17.99), both ends of two uncertainties at once, so it is wider than WHO's own uncertainty on the ratio. Small swing; not on the tornado. | Fact note. | Keep, or narrow to the YLD bounds over the central deaths (8.65–16.04) and say so. | none |
| 6 | low | presentation | generated data | Stale simulation and usage (preflight lows). | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `av_road_deaths_per_year` | https://crashstats.nhtsa.dot.gov/Api/Public/ViewPublication/813705 | verified | "There were 1,820 fewer people killed … from 42,721 in 2022 to 40,901 in 2023"; "VMT … 3,196 billion in 2022 to 3,247 billion in 2023". |
| `av_harm_reduction`, `av_share_growth_per_year` | https://waymo.com/safety/impact/ | verified | "Through June 2026, Waymo has driven 271.3M rider-only miles without a human driver"; "95% Fewer serious injury or worse crashes (55 fewer)"; "82% Fewer injury-causing crashes (841 fewer)". 271.3M of 3,247bn = 0.008%, as the explainer says. The 80% best guess sits below Waymo's 95% for other makers and non-urban miles: a best guess, not shaded to steelman. |
| `death_ages.road_injury_yld_per_death_usa` (new fact) | https://xmart-api-public.who.int/DEX_CMS/GHE_FULL?$filter=DIM_GHECAUSE_CODE eq 1530 and … 'USA' … 'TOTAL' | verified | API returns VAL_YLD_COUNT_NUMERIC 757453.92 (low 546248.84, high 1012444.82), VAL_DTHS_COUNT_NUMERIC 63132.08 (low 56274.42, high 69726.21), VAL_DALY_COUNT_NUMERIC 3688916.47: 757,454 / 63,132 = 12.00; 546,249 / 69,726 = 7.83; 1,012,445 / 56,274 = 17.99. All match the fact. |
| `av_value_per_death` | facts death_ages.road_injury_share_*_usa | shared facts (existing; read, not retyped) | 0.7% under 5, 1.6% 5-14, 53.8% 15-49, 43.9% 50+, valued at the shared age weights × `$life_value_multiplier`. |
| `av_p_success`, `av_years_forward`, `av_counterfactual_adj`, `av_attribution_share_shared`, `av_driver_loss_share` | NHTSA 813705 (context only) | judgments | Each names its reasoning; the NHTSA note anchors only the death count. The 2,500-vehicle exemption cap (49 U.S.C. 30113) is correct. |
| Idea | https://coefficientgiving.org/funds/effective-giving-and-careers/request-for-proposals-incubation/#program-team-ideas | unreachable (403) | Text from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote; the line names no technology, so a second technology is a version the source allows. |

## Routes
My list, made from the RFP line and impact-routes.md's lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| FDA adopts frameworks for new therapies; patients treated sooner | ~2.9 proposals × a tenth of approvals × 15% × 0.4 years: ~60% of the gross | branch | modelled |
| Version: NHTSA rules for driverless vehicles; road deaths and injuries averted | 40,901 × 0.2 pts/yr × 0.4 yr × 80% ≈ 26 deaths/yr per adopted rule × 10% × 8% credit: ~30% | branch | modelled |
| Harm: payers' spending on the therapies | ~10% of the therapies' gross | `payer_cost_uov` | modelled |
| Harm: products reach patients before harms are known | −5% | `safety_harm_share` | modelled |
| Harm: drivers lose work sooner | −5% of AV | `av_driver_loss_share` | modelled |
| Harm: induced travel, empty miles, transit displaced by driverless rides | −10% of AV, ~−4% of the total | no | missed (#1, low) |
| Harm: a looser standard lets a less safe system deploy | inside `av_harm_reduction`'s low end (40%) | yes, in the range | modelled |
| Other countries' regulators follow FDA (and NHTSA) | ~0 net for therapies at HTA prices; small for AV | catch-all | catch-all (#3 for AV) |
| Developers' savings, open scans reused by FDA, payers and patient groups | a few % | catch-all | catch-all |
| Products that exist only because a pathway does | ~+5% | left out | left-out |
| Innovation from cheaper development | +1-3% | left out | left-out |
| Versions: AI medical devices, xenotransplantation, drones, advanced nuclear | each takes proposals from the two counted | left out | left-out; reason holds |
| Version: biosecurity rules | another cause | ruled out | ruled out; reason holds |
| Version: cultivated meat rules; rules for AI systems | other causes | not listed | missing from the list (#2, low; ruling out would hold) |
| FDA and Hill staff time on proposals that go nowhere | <1% | catch-all | catch-all |

Counted once: the branches count different people (patients against road users), and each proposal is on one technology (`av_framework_share` splits a fixed `frameworks_pressed`), as both `overlap` notes say. The road injuries enter only through `dalys_bridged` with the branch's own chance, years, credit and drivers' share, and the deaths only through `av_downstream_value`. Ceiling: about 26 deaths a year per adopted rule, under 0.1% of US road deaths, stated in the write-up.

No steelman inflation: `frameworks_pressed`, the budget and every therapy row are unchanged; the route takes a third of the existing proposals. The new branch's figures sit at or below their anchors (harm reduction 80% against Waymo's 95%; growth 0.2 points a year, below the steelman audit's 0.5, with the reasoning from Waymo's miles; adoption 10% below the therapies' 15%; credit 8% against the therapies' 22%, for the industry's lobbying). The new fact is verified exactly.

Write-up and summary against the model: live tokens throughout; "about a third" of the gross holds (281 of about 860 uov before the payers' cost); "per proposal pressed, the two do about as much good" holds (about 196 uov a proposal for vehicles against about 176 for therapies net of payers); the routes table's shares match `routes`. One wording slip (#4). No comparison with other charities.

Peers: ×0.0115 of the cause median, traced as in earlier rounds to the small credit shares (`attribution_share` 0.066, `av_attribution_share` 0.024) and the missing-data discount on a few proposals' chance of adoption. Not a finding.

## Drivers
1. `mobiliser_share` (shared slider).
2. `win_years_counted` (shared slider).
3. `missing_data_discount` (shared slider).
4. `patients_per_product_year` 170 (5–460), estimate from company reports (verified in round 1).
5. `share_covered_per_framework` 10% (3–30%), judgment with its reference class (round 1).
The new branch's largest swing is `av_share_growth_per_year` (0.0028–0.0092), a judgment with no anchor for the 2030s; an industry or state-permit projection of driverless miles for 2030-2035 would improve the model most.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (wording, citations, route notes); headline as the round printed it. Mechanical: headline unchanged, against HEAD.
