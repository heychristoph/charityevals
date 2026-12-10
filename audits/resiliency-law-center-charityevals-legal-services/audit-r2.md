# Audit: resiliency-law-center-charityevals-legal-services, round 2 (verification of round 1)
Result: 5.109e-7 daly/$ = 5.109e-4 years of healthy life per 1,000 dollars (range 1.256e-4–0.002114, 0% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Model-sha: 2a475fabd3f79a88099af9b7bc149d34778f2672b70bb3c5d70b87d97ab93671
Rules: 0.16.2
Scope: unchanged from round 1 (legal services and training in 2025, unit cost), now at 85% of the $325,000 budget. charities/resiliency-law-center.json `lines` 276,250 match.
Preflight: pass (two low lines: generated distributions and usage out of date; run `npx tsx scripts/summaries.ts`).
Previous round: audit-r1.md (two high, two medium, two low). This round checks only those findings and the fixes in 2fdfa4e10.

| # | R1 finding | Status | Check |
|---|---|---|---|
| 1 (high) | the wait until a matter succeeds is not discounted | resolved | New `legal_years_until_success`: a judgment of 2 years (0.5–4), with anchors: usucapión through the courts and the registry; FEMA appeals decided within 90 days (44 CFR 206.115); HUD recovery programmes take longer; registrations take months. `legal_ln_gain` × `(1 + $discount_rate) ^ -legal_years_until_success`. Effect −6% (scratch run at 0 years: 5.438e-4). |
| 2 (high) | public money counted as a gain with no payer cost | resolved | New `legal_public_money_share` (judgment, 0.4, 0.2–0.6). `public_payer_uov_per_dollar` uses the formula the climate model uses and normalization.md 2.23 gives. `legal_public_cost_uov` = clients × succeeded share × value × public share × the same wait discount × payer cost, subtracted inside `uov_bridged`. So it takes the same counterfactual, credit and missing-data steps as the gain (2.21/2.23 chain). The units check: the household gain is ln-points per person × people reached, and the payer cost is dollars × UoV per dollar. Insurance and a title's own value are kept out of the public share. Effect −9% (scratch run at share 0: 5.616e-4). |
| 3 (medium) | climate_energy_share (shared fact) | resolved | 15% (8–30%), rebuilt from staff time (see the climate model's round 2), so `legal_share` is 0.85. The cost rises and the reach does not, so the result falls (−12%, as round 1 computed). |
| 4 (medium) | clients and trainees overlap | resolved | `legal_clients` 170 (145–255). The explainer says entrepreneurs and nonprofits reached only through workshops count as trainees. The source pages are corrected to pp. 7, 9 and 13. Effect −12% (scratch run at 200: 5.820e-4). |
| 5 (low) | order of drivers in the write-up | fixed | It now says the missing-data step and the matter's value are about equal. This matches the tornado (10× and 7.9×). |
| 6 (low) | generated files | open | Still a preflight low. |

The result moves from 7.764e-4 to 5.109e-4, about the product of these four changes. The write-up records the round and uses `{{result}}`.

New findings from the fixes: none high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | normalization | legal_public_money_share, public_payer_uov_per_dollar | The label says "federal or territorial public money", but every dollar is valued at US federal taxpayers' consumption. Territorial money is paid by Puerto Rico's poorer taxpayers, at a higher cost per dollar. | Row label and explainer; payer formula. | Either say in the explainer that the share is almost all federal (FEMA, HUD CDBG-DR, federal grants), so the federal payers stand for all of it, or relabel it "federal public money". | under 1% (most of the money named is federal) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| legal_years_until_success | 44 CFR 206.115 | consistent | FEMA appeal decisions due within 90 days of receipt. The row is a judgment with a low swing. |
| legal_public_money_share | https://www.rlcpr.org/servicios-legales | quote as in round 1 | the claims-and-appeals passage; the share is a judgment |
| legal_clients | RLC Informe Anual 2025 pp. 7, 9, 13 | verified in round 1 | 145 / 22 / 88 / +500 |

## Drivers
These are as in round 1: `$missing_data_discount` (shared), `legal_value_per_household`, `counterfactual_adj`, `recipients_consumption_share` and `implementation_adj`, all judgments. The new rows are not in the top 12 of the tornado. The center's own case mix and outcomes (titles registered, claims won and their amounts, the public share of them) would most improve the model.
