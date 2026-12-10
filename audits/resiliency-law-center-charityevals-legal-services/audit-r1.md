# Audit: resiliency-law-center-charityevals-legal-services, round 1
Result: 7.764e-7 daly/$ = 7.764e-4 years of healthy life per 1,000 dollars (range 1.829e-4–0.003524, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3552 (×0.0022). Verdict: fix needed.
Model-sha: d6e38778fe992cdfa0660db4a560db59dc5ec41e1e1e86828f69fdad9ef9fffd
Rules: 0.16.2
Scope: legal services and training in 2025 (unit cost), at 75% (1 − `@resiliency_law_center.climate_energy_share`) of the $325,000 budget (Giving Green 2026, verified). The climate and energy advocacy is resiliency-law-center-charityevals, so between them the two models cover the whole budget. charities/resiliency-law-center.json `lines` (243,750) match. The reach is from the 2025 annual report (verified). There are no programme accounts (finding 3).
Preflight: pass (two low lines: generated distributions and usage out of date; run `npx tsx scripts/summaries.ts`). audit-model: one medium lint (far-below the cause median), traced below.
Previous round: none (round 1).

Where the result comes from: legal clients give about 84% of the ln-consumption gain (200 × 0.5 success × ln(1 + $2,500 / (2.55 × $10,181)) = 9.2), trainees 16% (300 × 0.0058 = 1.7). Cost per person reached is $191. Far below the global-health median: this is traced, not a finding. A dollar of value to a household consuming about $10,000 per person is worth 1.44/10,181/51 ≈ 2.8e-6 healthy years. The model delivers about $0.29 of adjusted value per dollar ($1.21 gross × 0.5 counterfactual × 0.85 credit × 0.5 missing data × 1.15), so 0.0008 per $1,000, in line with the other domestic-services models of high-income places (1e-4 to 1e-2). The gap to the median is the consumption level, a site rule, not a wrong row.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | legal_ln_gain | The legal value is counted as money in the year of service, but the model's own explainer says titles by usucapión and appeals "take years". The wait until a matter succeeds isn't discounted ("every future benefit and every wait … discounted at `$discount_rate`", audit-cea section 2; normalization.md 2.9 for waits). | implementation_adj explainer: "titles by usucapión and appeals take years and many fail or stall". | Add `legal_years_until_success` (judgment, about 2 years, 0.5–4, anchored on usucapión and FEMA/HUD appeal timelines) and multiply `legal_ln_gain` by `(1 + $discount_rate) ^ -legal_years_until_success`. | −6% at 2 years (→ 7.27e-4) |
| 2 | high | missing-adjustment | legal_value_per_household | Part of the value is public money: FEMA, HUD and recovery-programme claims and appeals won, and the federal grants a SAM.gov registration opens. It is counted as the household's gain with no cost to the federal taxpayers who pay it (normalization.md 2.20 and 2.23; common-misses 2: a transfer counts only the gap). The climate model of the same charity already has the template's payer row. | legal_value_per_household explainer ("a FEMA, HUD or insurance claim or appeal won … registration can open grants of tens of thousands"); RLC Servicios legales page (verified: "reclamaciones y apelaciones para obtener ayudas y compensaciones tras huracanes"). | Add `legal_public_money_share` (judgment: the share of a succeeded matter's value that is federal or territorial aid, about 0.4, 0.2–0.6). Subtract in `uov_bridged` legal_clients × implementation_adj × legal_value_per_household × legal_public_money_share × `@public_funds.mcpf * $uov_per_ln_consumption / (@public_funds.us_federal_payer_multiple * @united_states.ce_expenditure_per_person_2024)`, the climate model's `public_payer_uov_per_dollar`. Insurance payouts are not public money and stay as they are. | −7% at 0.3, −12% at 0.5 (→ 7.22e-4 / 6.85e-4) |
| 3 | medium | source | @resiliency_law_center.climate_energy_share (fact, shared with the climate model) | The 25% climate share (75% here) rests on staff titles, while the same report counts only "+650 horas dedicadas a abogacía comunitaria" for all advocacy. See the climate model's audit, finding 5. | RLC Informe Anual 2025 p. 11, p. 5. | Rebuild the share from hours (about 15%, 8%–30%, on present evidence). legal_share follows. | −12% at a legal share of 0.85 (→ 6.85e-4) |
| 4 | medium | double-counting | legal_clients, train_participants | The best guess of 200 adds about half of the 22 nonprofits and 88 micro-entrepreneurs to the 145 people served. But the report ties that support to workshops ("integrando talleres comunitarios como herramienta educativa"; its success story is a bootcamp participant who then got SAM.gov help), and those workshop attendances (+500) are already the 300 trainees. So many of the 110 are likely counted as both a client and a trainee, or are among the 145. | RLC Informe Anual 2025 pp. 7, 9, 13 (fetched). | Put most of the overlap in the best guess: legal_clients about 170 (145–255), saying in the explainer that entrepreneurs and nonprofits reached only through workshops are trainees, not clients. Or ask the center for unique clients. | −14% at 170; −23% at 145 |
| 5 | low | presentation | write-up "What drives the result" | It says the value of a matter "drives most of the range, then the shared missing-data step". In the tornado the missing-data step swings most (10×), then the value (9.4×). | audit-model tornado. | Put the missing-data step first, or say the two are about equal. | 0 |
| 6 | low | presentation | (generated) | Simulation and usage not generated (preflight low). | Preflight. | Run `npx tsx scripts/summaries.ts`. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| operating_budget (fact) | Giving Green 2026 Nonprofit Evaluation | verified | $300,000–$350,000, "roughly $325,000" |
| legal_clients | RLC Informe Anual 2025 pp. 7, 9 | verified | "145 participantes impactados directamente", "22 OSFL", "88 micro empresarios", "+500 asistencia en talleres"; the overlap is finding 4 |
| train_participants | same, p. 10 | verified | 40 participants, 18 workshops, pre and post tests |
| attribution_share_shared | same, p. 12 | verified | law-student practice centre; a volunteer programme in 2025 |
| legal_value_per_household | rlcpr.org/servicios-legales | quote as given in the model; page not re-fetched | judgment; public-money part is finding 2 |
| train_value_per_household | 2024 annual report (Google Drive) | not fetched | a judgment with a low swing (1.7×) |
| @household_size.puerto_rico | censusreporter.org Puerto Rico profile | verified | 3,164,676 ÷ 1,242,609 = 2.55 |
| recipients_consumption_share | same | verified | 37.3% below the poverty line |
| @puerto_rico.consumption_per_person_2024 | World Bank API (NE.CON.PRVT.CD, SP.POP.TOTL, PRI 2024) | verified | 97,177,600,000 ÷ 3,202,521 = $30,344 |

## Drivers
1. `$missing_data_discount` (shared, 10×): thin branch, rightly applied.
2. `legal_value_per_household`, a judgment, $2,500 ($500–$10,000), anchored on the mix of matters with no data. The center's own case mix (titles registered, claims won, the amounts) would most improve the model.
3. `counterfactual_adj`, a judgment (0.5), anchored on Puerto Rico's other legal aid. Reasonable.
4. `recipients_consumption_share`, a judgment (0.6), anchored on the bottom quintile and the poverty rate. Reasonable.
5. `implementation_adj`, a judgment (0.5) of matters that succeed. A count of the center's outcomes would replace it.
