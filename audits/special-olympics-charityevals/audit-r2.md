# Audit: special-olympics-charityevals, round 2
Result: 1.032e-5 daly/$ = 0.01032 years of healthy life per 1,000 dollars (range 0.002175–0.04346, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.9356 (×0.011). Verdict: pass.
Model-sha: c282aecfcfe96b13dcc1a981ef5b55ea6a13656c011b1ee507451c5e7e9db528
Rules: 0.5.1
Scope: unchanged from round 1 (SOI and its four affiliates, 2025 audited accounts), plus the fitness branch moved in from the health model. This model's cost is programme spending net of donated goods and joint costs ($133,636,163) less the health model's screening and training shares ($21,872,288), which is $111,763,875. That matches the charity record's `sport-and-schools` line, and the two lines sum to `spending`. Fitness is `fit_spend` = 30% of the health cash ($9.37m), by the shared judgments `@special_olympics.health_screening_share_2025` (0.5) and `health_training_share_2025` (0.2). Both models read those facts, so no dollar is counted twice.
Preflight: pass (no blocking lines; two lows: generated/ summaries not rerun).
Previous round: #1 (medium, transfer to life satisfaction discounted twice) is resolved. `sport_evidence_adj` is 0.75 (0.45–1), internal validity only, and its explainer and `sport_effect_sd`'s both say the transfer is taken only in the 0.15 SD. The fitness branch reads the same `sport_evidence_adj`, so it doesn't add the transfer back. The lows were applied as proposed: cost per participant $85 (48–170), schools 8,300–11,000, classmates' families dropped from `ucs_wellbys_per_student`, the shared `gift_to_grant_years_2025` discounted in all three branch totals, story and write-up wording, and the Hassett and Lloyd anchors.

Where the change in result comes from (0.0089 → 0.0103): mainly evidence 0.6 → 0.75 (+25% on sport and schools). Smaller moves: the fitness branch (9% of the result now, run with `fit_participants` 0 on a scratch copy: 0.00938), the higher cost per participant (−5%) and the wait (−1%).

Changes checked for new highs or mediums: the fitness branch (its cost, reach, adjustments and the shared split), the wait row, the UCS formula, the cost-per-participant arithmetic, and the charity lines. I found none. One low is below.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `fit_participants` | The fitness branch counts the annual report's headline "over 300,000 participants" (2024). SOI's own health reports count far fewer athletes in fitness programmes: 127,314 in 2024 and 105,110 in 2025. The 2025 count is the modelled year's (Convention 9). With it, SOI's fitness money is about $89 a participant, not the "about $30" in `fit_attribution_share_shared`'s explainer. | Special Olympics Annual Health Report 2025, Addendum B metrics table, "Athletes in Fitness": USA 65,377, total 105,110 (2024 report: USA 92,215, total 127,314). https://media.specialolympics.org/resources/research/health/Special-Olympics-Annual-Health-Report-2025.pdf | Set `fit_participants` to 105,110 (observed, 2025 Health Report, Addendum B). Label the row 2025 and keep the annual report's 300,000 in the explainer as the broader headline. In `fit_attribution_share_shared`'s explainer, change "about $30 a participant" to "about $90". Change the write-up's "300,000 participants in 2024" to the 2025 count. | −6% (0.01032 → 0.00971) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `fit_participants` | 2024-Special-Olympics-Annual-Report.pdf p. 14 | verified as quoted, but see #1 | "Special Olympics Fitness … reached over 300,000 participants." |
| `fit_participants` (cross-check) | Special-Olympics-Annual-Health-Report-2025.pdf, Addendum B; 2024 edition | mismatch with the row (see #1) | Athletes in Fitness: 105,110 (2025), 127,314 (2024). |
| `@special_olympics.health_screening_share_2025`, `health_training_share_2025` | judgments | n/a | Anchors match AR 2024 p. 44 (the five CDC components) and the 2024 Health Report (Golisano School: 13,320 courses). |
| `sport_effect_sd` anchors (Hassett, Lloyd) | doi 10.1136/bjsports-2023-107123; doi 10.1007/s00127-022-02406-8 | verified in round 1 | The values in the explainer match round 1's check. |

## Drivers
The top five by the tornado are:
- `sport_effect_sd`: a judgment, with the reference class now complete: Kapsal, Hassett, Buecker, Özer and Lloyd.
- `$missing_data_discount` and `$daly_per_wellby`: shared sliders.
- `soi_vs_programme_value`: a judgment with no study.
- `sport_implementation_adj`: a judgment.

What would most improve the model is still a controlled measure of Special Olympics' effect on wellbeing, and movement-wide accounts.
