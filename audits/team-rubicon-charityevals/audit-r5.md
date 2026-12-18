# Audit: team-rubicon-charityevals, round 5
Result: 8.820e-08 daly/$ = 8.820e-05 years of healthy life per 1,000 dollars (range 3.97e-05 – 2.44e-04, 0% of draws at or below zero, as audit-model prints them: the page's); global-health median 0.355 (×0.00025). Verdict: pass.
Model-sha: 35e2f0e37ee4ba825edff1bc5b6240de4cdbb3b65e7d11c3b662a8ec2b84efaa
Rules: 0.19.13
Scope: a scoped verification of rule freed-public-money (docs/normalization.md 2.20, 18 December 2026). Rows added for the SBP grant only: `sbp_freed_public_share` (judgment 0.5, 0.2–0.8), `sbp_public_dollar_next_use_value` (US federal payers' cost), `sbp_public_drawn_in_value` = `sbp_grant × (sbp_leverage_funging_adj − 1) × sbp_freed_public_share × value`, the bridge `dalys_from_sbp_public_drawn_in`; `outcome_total` takes it away. Headline 0.00008632 (HEAD) → 0.0000882 (+2.2%), as the re-stamp line of round 4 says. Programmes and year (2024) unchanged.
Preflight: blocking only "no gaps list" (high, pre-existing: no `gaps` before this change; out of scope). Two low "generated" lines. audit-model's far-below line is pre-existing.
Previous round (r4): pass.

Checks of the change:
- Classification: right, mixed. `sbp_funging_adj` (0.8, 0.5–1): "SBP raises money from many funders and FEMA-funded state programmes; without Team Rubicon's grant part of the same homes would have been paid for by others". The public part is federal disaster money run by states; the federal payer multiple fits. Team Rubicon's own branches keep `leverage_funging_adj` 1, so nothing else is freed.
- Sign, basis and units: the $1m grant × −0.2 × 0.5 × 3.72e-5 uov/$ = −3.72 uov = −0.073 healthy years of 3.42 (2.1%), subtracted, so it adds. The grant is the spending the SBP step scales (`sbp_homes` = grant / cost per home). Correct.
- Text: the summary's shares ("about three-quarters", "about a quarter", 3%) still hold within rounding (the freed money is 2% of the outcome).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `sbp_freed_public_share` | A judgment with no reference class ("SBP names both; no split is published"). SBP's own Form 990 splits its contributions: Part VIII line 1e (government grants) against line 1h (total). | model row | Anchor the best guess on SBP's latest Form 990 government-grants share of contributions (Part VIII 1e / 1h), keeping a range for the homes' funders differing from SBP's revenue mix. | the range 0.2–0.8 moves the result ±1.3% |
| 2 | low | normalization | `sbp_public_dollar_next_use_value` | State disaster-rebuilding programmes have fixed allocations, so a home Team Rubicon's grant pays for frees money for another family's rebuild rather than returning it to taxpayers; 2.20 values all freed rich-country public money at payers' cost. Here the two are close (SBP's homes before adjustments 4.9e-5 uov/$, payers' cost 3.7e-5), so the result barely moves. A rule question for the owner. | 2.20 text | Owner to decide; the model follows the rule as written. | under 1% |
| 3 | low | presentation | summary | Pre-existing, not this change's: the typed range "(0.0003 to 0.006)" matches neither the page's range (3.97e-5 – 2.44e-4) nor the headline (8.82e-5). | audit-model | Replace "(0.0003 to 0.006)" with "({{range}})". | none |
| 4 | low | presentation | `sbp_public_drawn_in_value` explainer | The GiveWell wording ("private funders' money counts as cost, as GiveWell counts other philanthropic money") overstates GiveWell, which has no scenario for a private funder's money freed; it also says it twice. | GiveWell CEA release notes 2017 V5, change 16 | Keep one sentence: "GiveWell's funging step covers only governments' and multilaterals' money and counts other philanthropic money as cost; the site does the same." | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@public_funds.*`, `@united_states.ce_expenditure_per_person_2024` | facts (shared) | read | the site's payers' cost of public money (2.14, 2.23) |
| GiveWell's funging practice | files.givewell.org CEA_release_notes_2017_V5.pdf | verified | scenarios only government / Global Fund replacing the charity |

## Drivers
Unchanged by this change: `$missing_data_discount`, `@volunteering.disaster_volunteer_ls_gain_year`, `$daly_per_wellby`, `$side_effect_weight`, `vol_evidence_adj`. The new rows are not among the top 12.

Findings by severity: high 0, medium 0, low 4.

Re-stamped (18 Dec 2026), rule freed-public-money: GiveWell sentence reworded in the freed-public-money rows (audit round 5's low). Mechanical: headline 0.00008632 → 0.0000882 (+2.2%), 7 rows changed, against HEAD.

Re-stamped (18 Dec 2026), rule freed-public-money: Audit round text lows applied (explainer wording on funging's sign and GiveWell's scope). Mechanical: headline 0.00008632 → 0.0000882 (+2.2%), 7 rows changed, against HEAD.
