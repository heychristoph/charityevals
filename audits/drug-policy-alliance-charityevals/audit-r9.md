# Audit: drug-policy-alliance-charityevals, round 9 (scoped verification of commit 6045de01)
Result: −1.296e-6 daly/$ = −0.001296 years of healthy life per $1,000 (range −0.00398 – 0.00056, 79% of draws at or below zero, as audit-model prints them); cause median 0.5396. Verdict: pass.
Model-sha: cd12e5deb22662827ee40a35fe5e26b007d8017dbe9a614425bff6b8ede7e1ba
Rules: 0.5.8
Scope: only ue_m110_backlash (tag, label, source, explainer), its use in m110_uov and wellbys_bridged, unmodelled_benefits_adj's explainer, the summary and the write-up. Programmes and years unchanged (FY2021–FY2025).
Preflight: pass (lows only).
Previous round: r8 #1 (backlash tagged side_effect against 2.16): resolved; r8 #2 (quote about Washington's own backlash): resolved.

ue_m110_backlash carries no `side_effect` tag, is labelled "Backfire: …", and still multiplies only Measure 110's arrest terms after the branch's adjustments. The side-effect tags left are ue_arrest_family, ue_od_other, ue_can_health, ue_can_traffic and unmodelled_benefits_adj (0), the write-up's four side effects. At the defaults the result is unchanged (−0.001296); at side-effect weight 0 it is 0.000747 (the tornado's low end), so the slider no longer turns the backfire off. Write-up moves the setback into the Measure 110 branch with the new anchor; Washington's donors, its 2023 law and Maine's 2021 bill are gone from the row and the write-up. The summary already listed the setback inside the Measure 110 branch.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|

No high or medium open. Low (the builder's): the write-up's method-fix paragraph still ends "The change needs a verification round"; drop it now that this round has run.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ue_m110_backlash | corvallisadvocate.com (Stateline, 12 Sept 2023) | verified | "Now, the Oregon law faces significant overhaul or repeal, a prospect likely to slow movements in other states…"; Rep. Rob Nosse: "If we don't figure out how to get this right, efforts to try this approach in other states probably don't launch" (fetched 2026-12-01) |

## Drivers
Unchanged: side_effect_weight, can_traffic_deaths_per_million, mobiliser_share, missing_data_discount, win_years_counted. The backfire row is −0.4% of the result.
