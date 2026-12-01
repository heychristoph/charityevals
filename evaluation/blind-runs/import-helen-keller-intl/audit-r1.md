# Audit: helen-keller-intl-the-life-you-can-save-blind, round 1 (SELF-AUDIT, NOT INDEPENDENT)

**Not an independent audit.** The builder had no tool to spawn a subagent; the coordinator approved a self-audit
by the builder with the audit-cea checklist. Every finding below was checked by the person who built the model.

Result: 0.1104 daly/$ = 105.7 years of healthy life per 1,000 dollars (range 57.7–199.3, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.326 (×324). Verdict: pass (no open high or medium; see the note on independence).
Model-sha: 1b572570aae2500e725b7a588bda4263680c8a823ec0735ca2f0e51c0e888c5f
Rules: tracked set in audits/versions.json (first entry)
Scope: The Life You Can Save's sheet covers vitamin A supplementation in 13 countries, fiscal year 2024 (July 2023 to June 2024), $34.2M of Helen Keller Intl's costs (Senegal's $0.53M has no children counted). Accounts FY2024: programme services $104.6M; "Nutrition, including Vitamin A" $57.8M. charities/helen-keller-intl.json lines: VAS $34.77M (this model), other nutrition $23.0M, NTDs $22.0M, in-kind Mectizan $20.5M, US vision $3.5M, eye health $0.8M; sum = programme spending. Coverage of this evaluator 33%: the rankings' coverage caveat applies. The other lines have no model from this evaluator (an evaluator import covers what the evaluator modelled).
Preflight: pass (lows only: generated files need scripts/summaries.ts, not run per the run's rules)
Previous round: none

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium → resolved | plausibility | cost_per_daly, second_round_credit, death_value_under5 | 324× the cause's median. Traced by hand: the sheet's own $29.96 per DALY over 13 countries (33.4 DALYs per $1,000 in the evaluator view); × 1.90 for the year's other round (76.6k deaths counted against 40.3k); × 1.78 for a death valued at 50.5 healthy years against the sheet's ~28.4 discounted years; × 0.95 for the estimate's age. Implied cost per child per round $0.40 ($34.2M / 85.6M child-rounds), per death averted about $450. Every factor is sourced or a stated rule; the gap is the programme's (very low unit cost, high child mortality), not a row error. | audit-model tornado and hand recomputation | None to the model; keep this trace in the audit, not in site text. | none |
| 2 | medium → resolved | missing-adjustment | (new) effect_today_adj | The sheet applies the trials' 12% to today's mortality and deficiency; The Life You Can Save's evaluation says it scaled deaths by the share due to vitamin A deficiency, which the sheet doesn't. A step the evaluator leaves out needs a row in our section. | Evaluation (Method); sheet row 76 unused; Imdad 2017 (fixed 12%, random 24%); DEVTA 2013 (4%, ns) | Added `effect_today_adj` ×1 (judgment) in the deaths_ours section with its reason; the effect's uncertainty sits on `vas_mortality_reduction`'s range (Cochrane 95% CI 7–17%, interval 0.95). | none at the best guess; 61.6–149.7 over the effect's range |
| 3 | low | structure | second_round_credit | Our correction (both of the year's rounds counted) moves the result ×1.90; it rests on the sheet's own data (row 31, the fiscal-year cost in row 51) and the sheet's own six-month rule, so it is a correction, not a new judgment; the 50% low end covers a smaller added effect of a second dose. | Sheet rows 31, 33, 51, 74 label "(six months protection)" | Keep; the write-up says so in "Where we differ". | at low end −23% |
| 4 | low | sensitivity | government_cost_per_dollar | Judgment (0.5, 0.2–1.5) with no reference class; matters only with credit by share of resources on (106 → 63 with all of it). | No source here splits the campaigns' full cost | When a costing study of national VAS campaigns is found, replace with its ministry share. | none at defaults |
| 5 | low | scope | total_cost | Senegal's $532,259 (cell M51) is left out with its children (no count, strike), as the sheet's summary does; including the cost with no deaths would lower the result 1.5%. | Sheet M30–M34, M51 | Keep (the children were very likely reached; only the count is missing). | −1.5% if included |
| 6 | low | presentation | source.published | The Evaluation Hub page has no date; 2025-12-08 is its last update (the evaluation is dated 2025 and cites a September 2025 source). | Page metadata | Replace with the sheet file's own date if The Life You Can Save publishes it. | <1% via the age discount |
| 7 | low | sensitivity | (engine) | check.ts and audit-model print a "joint low–high" of 132–219 that lies wholly above the central 106 (the sibling Malaria Consortium TLYCS VAS model shows the same: 89.9–168 around 56.5); with shared assumptions at their defaults the joint range is 23.7–149.7. Likely an interaction among shared sliders (never-started weight with the value of a child's life) in sensitivity.ts's joint picks, not this model. | scripts/check.ts output | Report to the owner; not a model fix. | n/a |
| 8 | low | source | monitoring data | Coverage above 100% (Tanzania 131%, Burkina Faso 104%) and Niger's identical counts in both semesters (5,438,281) suggest count or denominator errors; The Life You Can Save notes the data were not validated. | Sheet rows 31, 33, 45–47 | Kept as given (evaluator's data); named in the write-up's uncertainties. | n/a |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| reached_*, cost_*, u5_deaths_*, u5_population_*, le_* | sheet 1pmA742dA-ohl7Hu6xO8bnZIhktLEprRc (gviz JSON raw values, CSV export) | verified | every value read from the sheet's raw cached values; 91 formula rows reproduce to 1e-6 |
| vas_mortality_reduction | sheet O61; Imdad et al. 2017 Cochrane (via Consensus) | verified | RR 0.88 (0.83–0.93) fixed effect |
| reached_s2_* | sheet row 31 | verified | Madagascar "no support", omitted |
| capsule_price | https://supply.unicef.org/s1583010.html | verified | $3.31 per 100 |
| charity spending and lines | HKI FY24 financial statements p. 4, 6 | verified | lines sum to $104,606,829 |

## Drivers
1. Vitamin A's effect on deaths (estimate, Cochrane; 61.6–149.7).
2. Value of a young child's life (shared slider; 63.4–147.9).
3. Share of children reached because of Helen Keller Intl (judgment ×1, 0.5–1; 52.8–105.7): the most useful improvement would be a source on coverage without its support.
4. Credit by share of resources (shared toggle; 63.3 on).
5. The year's other round counted (judgment, 0.5–1; 81.3–105.7).
