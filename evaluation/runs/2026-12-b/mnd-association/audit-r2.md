# Audit: mnd-association-charityevals, round 2
Result: 4.814e-6 daly/$ = 0.004814 years of healthy life per 1,000 dollars (range 0.003094–0.008955, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3279 (×0.0147). Verdict: pass.
Model-sha: afe2bbd7987ed4e41459978cf6e09f36eea94ea84a0b4b7dddef4d9bbaa688ed
Rules: 0.5.9
Scope: unchanged from round 1: care and care centres (£11,263k with support costs) and volunteering (£1,159k), year to 31 December 2024, £12,422k of £26,348k charitable spending; research and campaigning are mnd-association-charityevals-research. 2024 is still the latest readable year (round 1, finding 12).
Preflight: pass (two low lines: generated/distributions.json and generated/usage.json out of date; run `npx tsx scripts/summaries.ts`). `scripts/check.ts mnd-association-charityevals`: all models valid.
Previous round:
- 1 (high, grants valued as cash): **resolved**. New observed rows `grants_cash_gbp` £847,700, `grants_equipment_gbp` £1.2m, `grants_wellbeing_gbp` £1.15m, `grants_report_total_gbp` £3.24m (all verified, impact report p. 6) and `grant_inkind_equivalence` reading `@aid_value.inkind_goods_vs_cash` and `@aid_value.inkind_services_vs_cash` (= 0.818); `value_per_person` reads it; grant explainers and the model summary reworded. One sentence of the write-up's Summary still says "values as money" (finding 1 below, low).
- 2 (high, write-up compares with other help): **resolved**. The Summary now gives only the model's own reasons ("the people helped already have the NHS, benefits and other charities…, and money buys less wellbeing for a household that isn't poor"); no comparison with other charities, a median or peers anywhere in the write-up or summary.
- 3 (medium, `recipients_consumption_share` anchor unsourced): **resolved**. The explainer now cites ONS, Family spending in the UK, April 2024 to March 2025, with URL: £676.60 a week average, £407.30 for the poorest fifth (both verified on the bulletin), ratio 0.60 per household as the low-end anchor; non-means-tested grants and older, smaller households near the average per person as the high end. Value kept at 0.8 (0.55–1), as round 1 allowed. The high end is argued rather than quoted from the age table (finding 4 below, low).
- 4 (medium, `nhs_mdc_cost_per_patient_year_gbp` with no reference class): **resolved**. Now anchored on NHS reference costs: consultant-led neurology outpatient attendance £178.94 in 2015/16 (as cited in NICE NG127's cost appendix; verified via the search engine's extract of that page, the page itself returns a bot check), uprated by about a third to ~£240 in 2024 prices (UK CPI 2015/16 to 2024 is about +34%: right), × 4–6 visits × 2–3 professionals, less general neurology follow-up: £2,500 (£1,000–£4,500). The arithmetic in the explainer holds (£1,900–£4,300 less £250–500). Effect of the move from £2,000: Association's clinic share 15% → 12.4%.

Lows from round 1 were the builder's; for the record, 6 (remaining life by the deaths' age mix, now 16, 13–20), 7 (life-quality wording), 8 (patients per centre 150, 100–250, cross-checked against incidence), 9 (`centre_grants_gbp` observed £1,269k) were fixed; 5 is fixed in the row explainer but not in the write-up (finding 2 below); 11 is still open (preflight lows).

Change in result since round 1: 0.005968 → 0.004814 (−19%): the in-kind step on the grants about −15%, the rest from the care branch (patients per centre 180 → 150, remaining life 13 → 16, NHS cost £2,000 → £2,500). No new high or medium was introduced by these changes.

Branch shares at the defaults (outcome_total 98.4 healthy years): grants 73.0 (74%), care centres 8.9 (9%), helpline/visitors/families 2.4 (2%), welfare benefits net 1.8 (2%), unmodelled share 12.3 (13%).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, Summary | "Most of it comes from the support grants, which the site values as money on its log-income scale" is stale after the in-kind step (round 1 finding 1 asked for this wording to change); "How the model works" and the model summary already say cash and in-kind rates. | writeups/mnd-association-charityevals.md, Summary, paragraph 2. | "…which the site values at its rates for cash and help in kind, on its log-income scale". | none (text) |
| 2 | low | presentation | write-up, "What isn't modelled" | Still lists "against them, statutory services doing less because the grants exist" inside the +12% catch-all; the row explainer of `unmodelled_benefits_adj` and gaps entry 5 now count it only in `grant_counterfactual_adj` (round 1 finding 5). The write-up contradicts the model. | write-up vs `unmodelled_benefits_adj` explainer ("Statutory services doing less because the grants exist is in grant_counterfactual_adj only"). | Replace the clause with "against them, research and services the visits and helpline crowd out at other charities (small); statutory services doing less because the grants exist is in the grants' counterfactual". | none (text) |
| 3 | low | normalization | `grant_inkind_equivalence` | The £1.2m line is "equipment, home adaptations and services such as voice banking" (impact report p. 6) but is valued wholly at the goods rate (0.7). Home adaptations are the shared housing/repairs rate (`@aid_value.inkind_housing_vs_cash` 0.8, "repairs and improvements a family would otherwise save for") and voice banking a service (`inkind_services_vs_cash` 0.8). | impact report p. 6; facts/aid_value.json. | Without a split in the report, value the £1.2m at the mean of `@aid_value.inkind_goods_vs_cash` and `@aid_value.inkind_housing_vs_cash` (half equipment, half adaptations and services), and say so in the explainer; or keep 0.7 and say the line is taken as goods. | equivalence 0.818 → 0.836; result about +2% |
| 4 | low | source | `recipients_consumption_share` | The high end (households in their late 60s and 70s near the average per person) is argued without a figure. | explainer. | Quote ONS Family spending workbook 1, table A9 (age of household reference person), FYE 2025: weekly spending and persons per household for 65–74 and 75+ against all households, and give the per-person ratio the 1.0 rests on. | none at the same value |
| 5 | low | source | `nhs_mdc_cost_per_patient_year_gbp` | The unit cost is 2015/16 and cited through an NCBI Bookshelf page that returns a bot check to readers; the NHS National Cost Collection gives current neurology outpatient costs (service code 400, consultant-led and multi-professional attendances). | NCBI page returned a reCAPTCHA page; the figure was confirmed only through a search extract. | Cite the latest National Cost Collection schedule (neurology, service code 400, multi-professional attendance) and NICE's own NG127 appendix URL (nice.org.uk/guidance/ng127/documents/guideline-appendices) instead of the Bookshelf copy. | small (the range already spans it) |
| 6 | low | presentation | generated files | Preflight: distributions.json and usage.json out of date (round 1 finding 11). | preflight output. | Run `npx tsx scripts/summaries.ts`. | none |

Notes, not findings:
- Peers: 0.0147× the global-health median (audit-model's far-below flag). Same cause as round 1: the grant branch (74% of the result) on the log-income scale at UK households' consumption (`baseline_consumption` ≈ $21,800 per person); within the domestic-services family the result is near the middle (e.g. Salvation Army 0.0046, Wounded Warrior 0.0044, Habitat 0.0043). Explained; no fix.
- `grant_missing_data_adj` 1 (measured, audited money and a count by person) with the other three branches at `$missing_data_discount` is unchanged and follows the glossary.
- Blind-run: no search result showed an evaluator's figure for this charity; no evaluator page or sheet was opened.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| grants_cash_gbp | https://mndassociation.org/sites/default/files/public/2025-04/impact-report-2024.pdf p. 6 | verified | "A total of £847,700 was awarded through this fund in 2024." |
| grants_equipment_gbp | same, p. 6 | verified | "Of this, £1.2million went towards equipment, home adaptations and services such as voice banking." |
| grants_wellbeing_gbp | same, p. 6 | verified | "more than £1.15 million in grants towards supporting wellbeing" |
| grants_report_total_gbp | same, p. 6 | verified | "7,361 support grants, totalling £3.24 million, to 3,148 people and families" |
| recipients_consumption_share (anchor) | https://www.ons.gov.uk/peoplepopulationandcommunity/personalandhouseholdfinances/expenditure/bulletins/familyspendingintheuk/april2024tomarch2025 | verified | "Average weekly household expenditure increased to £676.60"; poorest fifth "£407.30" |
| nhs_mdc_cost_per_patient_year_gbp (anchor) | https://www.ncbi.nlm.nih.gov/books/n/niceng127/appn | verified (indirectly) | page returns a reCAPTCHA; the search engine's extract of it: NHS reference costs 2015/16, consultant-led neurological outpatient attendance £178.94 (finding 5) |
| centre_grants_gbp | Charity Commission register, 2024 accounts notes 4 and 6 | verified in round 1 | £4,610k − £3,341k = £1,269k |
| remaining_life_years | ONS national life tables 2021–2023 | not fetched | outside the top 10; 18.5/21.0 at 65 as in round 1; the age-mix arithmetic (6%×~32 + 36%×~22 + 58%×~11.5 ≈ 16.7) checks |

## Drivers
1. `$uov_per_daly` (shared slider).
2. `recipients_consumption_share` (judgment, 0.8, now anchored on ONS Family spending FYE 2025).
3. `grant_counterfactual_adj` (judgment, 0.8): a source on statutory waits for people with MND (NHS wheelchair services, Disabled Facilities Grants) would anchor it.
4. `$uov_per_ln_consumption` (shared).
5. `unmodelled_benefits_adj` (judgment, +12%): mostly carers' wellbeing; a carer-burden study for MND would let it become a row.

What would most improve the model: a source for the grants' counterfactual (statutory waiting times for people with MND), and the ONS age table for the grant households' consumption (finding 4).
