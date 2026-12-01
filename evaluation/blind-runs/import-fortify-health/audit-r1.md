# Audit: fortify-health-hli-blind, round 1

**Not independent.** No Agent tool was available in this run, so no fresh subagent could be spawned. The coordinator told the builder to run this round itself from the sandbox's `.claude/skills/audit-cea/SKILL.md` and its checklist. The builder wrote it, so it is a self-review.

Result: 0.01722 wellby/$ = 0.511 years of healthy life per 1,000 dollars (range 0.334–0.942, 0% of draws at or below zero, as audit-model prints them); cause median 0.322 (×1.59). Evaluator view 12.4 (HLI's 21.65 WELLBYs per $1,000 at 0.575). Verdict: pass (no open high; two mediums that can't be fixed with the sources reachable in this run, recorded below).

Model-sha: 1abfc9de00de62c31882f5906d8cc4a365a914f9816c35a741532343e126b0d1

Rules: audits/versions.json (sandbox copy)

Scope: HLI's estimate of Fortify Health's open-market programme for July 2024 to June 2027. The government and institutional programmes are left out by HLI, costs and effects both. charities/fortify-health.json has no `spending` or `lines`: no accounts could be found. The charity's site links none, and its 2023 annual report PDF could not be fetched.

Preflight: pass. Only low lines remain, for generated files from scripts/summaries.ts, which this run must not execute.

Previous round: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | scope | charities/fortify-health.json | No `spending` or `lines`, so the coverage of HLI's open-market-only estimate against programme spending can't be shown or caveated (normalization.md 2.17). | The charity's site and governance page link no accounts. The annual report 2023 PDF returned client_error. Its Indian entity, Development Consortium (FCRA), and US fiscal sponsor, Players Philanthropy Fund, are named. | Add `spending.programme` and `lines` (open market; government and institutional) from Fortify Health's audited accounts or FCRA return, with the open-market line's `models` pattern `^fortify-health-hli`. Not doable in this run: the accounts are unreachable. | None on the model. The charity figure would carry a coverage caveat. |
| 2 | medium | source | wellbys_per_child_60mg | The top driver of the in-utero pathway (55% of HLI's WELLBYs) is HLI's 2.99 WELLBYs per child. The report calls it "implied by Zhu et al." and doesn't show how −0.11 SD at age 12 becomes 2.99 (duration, decay). | Report Table 9 and Section 4.2.2 (verified as printed). The calculations sheet linked from the report is unreachable (docs.google.com 403 / client_error). | Read the derivation from HLI's sheet (gid 395717922) when it can be opened. Then split the row into effect (SD) × years × `@wellby_factors.wellbys_per_sd_year`, so the shared conversion applies to it as it does to the anaemia pathway. | Unknown until the sheet is read. At the shared factor's ends (1.5–2.5) the in-utero part would move ±25%, about ±11% on the result. |
| 3 | low | normalization | wellbys_per_1000 | HLI averages the three years' cost-effectiveness rather than dividing total WELLBYs by total cost (22.79 vs 23.38). It is HLI's method, kept in layer E and explained on the row. | Table 10 reproduces only with the average of the yearly ratios. | None; noted in the write-up. | ±2.6% if changed. |
| 4 | low | source | anaemia_prevalence, share_pregnant | Both carry the values the tables' own totals imply (40.114524%, 1.7129462%), because the printed 40.1% and 1.71% don't reproduce Tables 7 and 10. Both rows say so. | Table 7: 2,508,649 / 6,253,717.54. At 1.71%, Table 10's in-utero total is 0.17% lower. | Replace with the sheet's cells when it can be opened. | <0.2% |
| 5 | low | structure | other_effects_adj | The ×1 row for effects HLI leaves out (deaths, lasting gains for children, earnings) has our range of 1 to 1.5. It is now the third-largest swing, and its anchor is the absence of evidence (Das et al. 2013; the Cochrane review reports no mortality outcome). | audit-model tornado: 0.511 to 0.767. | Keep at 1. Revisit the high end if a fortification trial reports mortality or earnings. | 0 at the best guess. |
| 6 | low | normalization | (field) mobilised | `mobilised: false`: Fortify Health pays for premix, microdosers and training, so the mills' fortification is treated as its own delivery. The mills' own costs count under credit by share of resources (`mill_cost_share`, 0.1, 0.02 to 0.3). The sibling import of Nutrition International's rice fortification is `true`, but that is technical assistance to a government. | HLI Section 3: Fortify Health covers "the full costs of the micronutrient premix and microdoser". | None. At `mobilised: true` the result would be ×0.3. | — |
| 7 | low | presentation | anaemia_depression_d | Filed `estimate`. HLI's d includes a subjective 75% discount on the correlational odds ratios and an equal weighting of two bodies of evidence. | Report Section 2, Table 2. | Could be `judgment`. It would not move the best guess and only slightly changes the default spread (×1.3 → ×1.5). | none |

## Sources checked

| Row | URL | Status | Note |
|---|---|---|---|
| people_fed_2024–2026 | HLI PDF, Table 4 / Table 6 | verified | 3,965,764; 5,992,349; 8,803,040 |
| cost_2024–2026 | HLI PDF, Table 5 / Table 6 | verified | $2,558,512; $3,211,238; $3,785,980 (with the 30% discount) |
| anaemia_depression_d | HLI report Section 2, Table 2 / Table 7 | verified | 0.049 (Table 7 shows 0.05) |
| anaemia_reduction_trials | HLI PDF Table 8; Cochrane (Field et al. 2021) via Consensus | verified | 27%, RR 0.73 (0.55–0.97) |
| replicability_adj | HLI PDF Table 9 | verified | 0.51 (the text also says 49% / 50% in places) |
| anaemia_prevalence | HLI PDF Table 7 | verified as implied | printed 0.40 / 40.1% |
| iron_mg_per_day_fortified | HLI PDF Table 9 | verified | 3.71 |
| share_pregnant | HLI PDF Table 9 | verified as implied | printed 1.71% |
| wellbys_per_child_60mg | HLI PDF Table 9 | verified, derivation unsupported | finding 2 |
| harm_adj_healthy | HLI PDF Table 10 | verified | 0.95 |
| inutero_benefit_delay_years | Zhu et al. 2022, Clinical Nutrition | verified (anchor) | mean age 11.8 at follow-up |
| (sheet) | docs.google.com/spreadsheets/d/16WypWBx… | unreachable | proxy 403 / client_error |

## Drivers

1. `$missing_data_discount` (shared; the whole result is thin).
2. `$daly_per_wellby` (shared exchange rate).
3. `wellbys_per_child_60mg` × `dose_generalisability`: HLI's in-utero chain, the larger pathway. One trial with p = 0.054, scaled by an assumed square-root dose curve.
4. `anaemia_depression_d`: correlational and Mendelian randomisation evidence with a judged 75% cut.
5. `$discount_rate` and `inutero_benefit_delay_years` (our timing judgment).

What would most improve the model: HLI's sheet (for the 2.99 derivation and the unrounded cells) and Fortify Health's accounts (for scope).
