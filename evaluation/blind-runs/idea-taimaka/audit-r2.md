# Audit: community-malnutrition-treatment-charityevals, round 2

**SELF-AUDIT, NOT INDEPENDENT** (scoped verification of round 1's mediums, by the builder; see audit-r1.md).

Result: 0.002461 uov/$ = 0.7298 years of healthy life per 1,000 dollars (range 0.000–2.340, 19% of draws at or below zero). Verdict: pass.
Model-sha: fd9f1331d7a645e23a721de13e33d04045e9fc1b2beb539062f210b60688b7cc
Rules: 0.5.8
Scope: unchanged.
Preflight: pass (scratch/preflight-r2.txt; only low "generated" lines, summaries.ts not run on this shared machine).
Previous round:
- #1 (medium, units, child_mortality_rate): resolved. Formula now `-ln(1 - deaths_1_59m_per_birth / (1 - neonatal_deaths_per_birth)) / u5_years_at_risk * mortality_trend_adj`; neonatal_deaths_per_birth 0.044 observed (DHS 2013 NW). Rate 0.0287 → 0.0325 per child-year before the trend; result +13%. No new finding: the conversion is the standard constant-hazard one; the reference-group correction and the trend apply after it as before.
- #2 (medium, source, NW mortality fact): resolved. Alabi et al. (2014) quote added to the fact's note; the 185 per 1,000 matches.
- #3 (medium, sensitivity, survey prevalences): resolved. Ranged, the range stated as ours; best values unchanged; the page's range 0–2.00 → 0–2.34, draws at zero 21% → 19% (the closing event; simulation noise).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| — | — | — | — | No open high or medium. Lows of round 1 (#4–#7) stand as listed; none is value-changing in the model. | | | |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| neonatal_deaths_per_birth | https://www.dhsprogram.com/pubs/pdf/OF23/OF23NW.pdf | partly verified | 44 per 1,000 matched by arithmetic (44 + 46 ≈ 89 infant). |
| @nigeria.deaths_1_59m_per_birth_north_west_2013 | https://doi.org/10.1093/ije/dyu197 | verified | under-five 185 per 1,000, NW, NDHS 2013. |

## Drivers
Unchanged from round 1: share_reached_at_scale, internal_validity_adj, mam_episode_years, the shared fixed costs and SAM deaths-averted share, sam_episode_years, counterfactual_adj, mortality_trend_adj.
