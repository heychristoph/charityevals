# Audit: island-conservation-charityevals, round 5
Result: 5.250e-6 daly/$ = 0.005250 years of healthy life per 1,000 dollars (range 9.97e-5–0.0513, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00181 (×2.9). Verdict: pass.
Model-sha: ee7fe18020bf83712ed963c6f9fc47181814b169e5a445715ba216c17f1d55ca
Rules: 0.19.13
Scope: a scoped verification of rule freed-public-money (docs/normalization.md 2.20, 18 December 2026). Rows added: `freed_public_share` (judgment 0.5, 0.3–0.9), `public_dollar_next_use_value` (US federal payers' cost), `public_drawn_in_value` = `program_spend × (leverage_funging_adj − 1) × freed_public_share × value`, the bridge `dalys_from_public_drawn_in`; `outcome_total` takes it away. Headline 0.005246 (HEAD) → 0.005250 (+0.09%), as the re-stamp line of round 4 says. Programmes, period and the past-average basis unchanged.
Preflight: pass. Two low "generated" lines (simulation and usage not regenerated). audit-model raises no lint or invariant finding.
Previous round (r4): pass; its one low (write-up's pending round) is the builder's.

Checks of the change:
- Classification: right, mixed. `leverage_funging_adj` (0.9, 0.8–1.05) names US federal grants and fees for service as money that "would have reached eradications through others". **Verified** in the 2025 audited statements (statement of activities, PDF p. 7): federal government grants $2,585,780 and fee for service $2,980,890 of $12,126,066 total support and revenue (21% and 25%), with foundation and community grants $4,575,273. Who pays the fees is not in the statements, so "mostly government agencies" stays a judgment, which `freed_public_share`'s range (0.3–0.9) carries.
- Sign, basis and units: `program_spend` is the 2021–2025 average the past average sets against the eradications, the same spending the step scales. −16.7 uov = −0.33 healthy years of 365.9, subtracted, so it adds. Correct. Federal payer multiple: right for the federal grants.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | structure | `dalys_per_donor_dollar` | `marginal_vs_past_average` (0.16) multiplies the whole result after `outcome_total`, the freed public money included. The next-dollar figure is about fewer threatened species per dollar on the next islets; the public money a dollar frees does not shrink with them. | row formulas; `@next_dollar.island_conservation` | `dalys_per_donor_dollar` = `((outcome_total + dalys_from_public_drawn_in) * marginal_vs_past_average - dalys_from_public_drawn_in) / cost_total * donor_cost_share` (the funging step itself stays inside, as now), and say so in `outcome_total`'s explainer. | +0.47% (0.005250 → 0.005275) |
| 2 | low | normalization | `public_dollar_next_use_value` | An agency's freed conservation grant money is mostly respent on other conservation grants (fixed appropriations), not returned to taxpayers; valued at payers' cost a freed dollar counts at about a ninth of what a next dollar of Island Conservation's work does (7.3e-7 against about 6.6e-6 healthy years). 2.20 values displaced aid this way (`aid_budget_fixed_share` respent at the aid's figure) but values freed rich-country public money at payers' cost throughout. A rule question for the owner (finding against docs/normalization.md, not this model). | 2.20 text | Owner to decide; the model follows the rule as written. | about +0.8% at the next dollar's own value |
| 3 | low | presentation | writeups/island-conservation-charityevals.md line 56; `public_drawn_in_value` explainer | The write-up's leverage bullet doesn't say the public part of the money others would have paid is freed and counted at its next use; the explainer's GiveWell wording ("as GiveWell counts other philanthropic money as cost") overstates GiveWell, which has no scenario for a private funder's money freed. | write-up; GiveWell CEA release notes 2017 V5, change 16 | Add to the bullet: "the public part of that money ({{row:freed_public_share}}) is freed for its next use and counted at its payers' cost". Reword the explainer: "GiveWell's funging step covers only governments' and multilaterals' money and counts other philanthropic money as cost; the site does the same." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `freed_public_share` anchor (federal grants, fees) | islandconservation.org/wp-content/uploads/2026/06/Island-Conservation-12.31.2025-Financial-Statements-Final.pdf | verified | statement of activities: federal grants 2,585,780; fee for service 2,980,890; total 12,126,066 |
| GiveWell's funging practice | files.givewell.org CEA_release_notes_2017_V5.pdf | verified | scenarios only government / Global Fund replacing the charity |

## Drivers
Unchanged by this change: `species_existence_value`, `@next_dollar.island_conservation`, `$missing_data_discount`, `@nature.extinction_change_lasting_vs_100y`, `flo_invert_risk_removed`. The new rows move the result under 0.1%.

Findings by severity: high 0, medium 0, low 3.

Re-stamped (18 Dec 2026), rule freed-public-money: GiveWell sentence reworded in the freed-public-money rows (audit round 5's low). Mechanical: headline 0.005246 → 0.00525 (+0.089%), 7 rows changed, against HEAD.

Re-stamped (18 Dec 2026), rule freed-public-money: Audit round text lows applied (explainer wording on funging's sign and GiveWell's scope). Mechanical: headline 0.005246 → 0.00525 (+0.089%), 7 rows changed, against HEAD.
