# Audit: refugee-council-charityevals, round 6 (scoped verification)

Result: 0.0004835 years of healthy life per $1,000 (range 2.385e-4 – 0.001405, 0% of draws at or below zero, as audit-model prints it); headline 0.0004259 (HEAD) → 0.0004835 (+13.5%), as audits/versions.json says (0.19.14, +13.5%); global-health median 0.355 (×0.0014). Verdict: **pass** (0 high, 0 medium, 3 low).
Model-sha: 13dc28db21c3cd06219db44af15e753b3722e88464e41e352264217bba6fc54a
Rules: 0.19.15
Scope: round 5's medium and lows 2-3 and the changes made for them: the new `summary` breakdown, `leverage_funging_adj`'s added sentence, `freed_public_share`'s anchor; and whether the freed-public-money rows (`freed_public_share`, `public_dollar_next_use_value`, `public_drawn_in_value`, `dalys_from_public_drawn_in`, `outcome_total`) leave any other text wrong.
Preflight: blocking "no gaps list" (pre-existing: no `gaps` key at HEAD either; outside this round's scope, see Pre-existing); two low "generated" lines (simulation and usage out of date: `npx tsx scripts/summaries.ts`).
Previous round: round 5 medium #1 (summary's breakdown) **resolved**; low #2 (leverage explainer) applied; low #3 (freed_public_share anchor) applied, with the wording slip in finding 1 below.

## Checks

- **Summary shares.** Rows now: `chd_dalys` 4.469, `int_dalys` 2.322 (`int_dalys_from_uov` 1.686 + `dalys_direct` 0.636), `res_dalys` 0.935, `dalys_from_public_drawn_in` −1.044 (subtracted, so +1.044), `outcome_total` 8.770. Shares: children's services 51% ("about half"), integration and destitution 26% ("a quarter"), resettlement 10.7% ("a tenth"), freed public money 11.9% ("a tenth"). All four right; they sum to 100%.
- **76% restricted.** Verified (accounts 2024/25, SOFA p. 34): restricted Resettlement 5,317 (the restricted column total 10,821 less the other lines' 5,504 confirms the column), Children's Services 2,569, Integration 1,336, Destitution 86 = £9.308m of £12.251m (the four `*_spend_gbp` rows) = 76.0%.
- **£7.85m and 64%.** Note 5a, p. 40: Leeds City Council 4,233, Home Office 2,220, Herts Councils 796, Lewisham 604 = £7.853m = 64.1% of £12.25m (84% of the restricted £9.31m; the explainer means the former, finding 1). Solving note 5a's columns against their totals (Adv 592, Children's 2,835, Integration 1,246, Resettlement 5,573, Therapeutic 1,152) places Leeds 4,096 / Herts 796 / Lewisham 431 in Resettlement, Home Office 2,220 in Children's Services, NHS London 340 in Integration, and Leeds 137 / Lewisham 173 in Therapeutic Services (outside these lines). Public grants in the four lines: £7.883m, 64.3%; the 64% holds.
- **About 36%.** Children's services, integration and destitution spend £6.934m; their public grants are Home Office 2,220 + NHS London 340 = £2.56m = 36.9%. "About 36%" holds (round 5's "about £0.3m of council money" was NHS London's £0.34m).
- **Leverage sentence.** True at the defaults: `leverage_funging_adj` 0.75 → 0.0004989 (+3.2%), 0.8 → 0.0004938, 1 → 0.0004733, 1.05 → 0.0004681 (−3.2%) (scratch runs).
- **Rule.** The four rows match docs/normalization.md 2.20 as of 0.19.15 (rich-country domestic public money at its payers' cost, 2.14, 2.23; `public_drawn_in_value` = spending × (step − 1) × public share × value; bridged, 2.6). `public_dollar_next_use_value` 5.68e-5 uov/$; `public_drawn_in_value` −53.33 uov.
- **Other text.** The summary's other sentences (councils and the Home Office would commission much of it; biggest uncertainties) stay right; `res_spend_gbp`, `chd_spend_gbp`, the counterfactual explainers and `public_drawn_in_value`'s ("whose contracts pay for most of these lines": 64%) are consistent with note 5a. The write-up uses `{{result}}` (live) and no share of the result; it isn't made wrong, only silent on the new step (finding 3).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `freed_public_share` explainer | "76% of these lines' spending is restricted ..., and public grants and contracts (Leeds, the Home Office, Hertfordshire, Lewisham: £7.85m, note 5a) are 64% of it": "it" reads as the restricted money, of which they are 84%; 64% is of the lines' spending. Note 5a's Leeds £0.14m and Lewisham £0.17m are Therapeutic Services, and NHS London's £0.34m (Integration) is left out: the lines' public grants are £7.88m. | note 5a p. 40 (columns solved against their totals); SOFA p. 34 | "... and public grants (Leeds, Hertfordshire and Lewisham councils for resettlement, the Home Office for Dover, NHS London for integration: £7.88m, note 5a) are 64% of these lines' spending (84% of the restricted money); in children's services, integration and destitution, where the leverage explainer says a donor's pound mostly goes, they are about 37% (Home Office and NHS London)." Keep 0.6 (0.3-0.76). | none |
| 2 | low | presentation | `leverage_funging_adj` explainer | "Below 1 now raises the result slightly": "now" reads as a changelog in site text, and "slightly" has no size. | scratch runs at 0.75 and 1.05 | "Below 1 raises the result slightly (0.75: +3%; 1.05: −3%): the public money freed is valued at its next use (public_drawn_in_value, docs/normalization.md 2.20)." | none |
| 3 | low | presentation | write-up "How the models work" | The Services paragraph describes the three branches but not the freed public money, now about a tenth of the result (the summary says so). | rows `dalys_from_public_drawn_in`, `outcome_total` | Append to the Services paragraph: "Where councils and the Home Office would have paid for part of the work, the public money a gift frees is valued at what it costs UK taxpayers (about a tenth of the result)." | none |

## Pre-existing (not re-opened)

- Round 5 low #4: write-up "What drives the result" names the integration clients' support first; the tornado's top services inputs are the children's life-satisfaction gain and its duration (`daly_per_wellby`, `ls_gain_per_person_year`, `ls_effect_years`). Not applied.
- Newer accounts: the register lists the accounts and TAR for the year to 31 March 2026 (received 16 December 2026); build-cea step 0 asks for the latest year. A rebuild is a separate change.
- Preflight's blocking "no gaps list" (Convention 14): the model has no `gaps` key, at HEAD as now. In a full round it is high; the fix is a `gaps` list (family members' gains, volunteers' wellbeing and informal support as side effects, as the write-up's "What isn't modelled" says, with shares and direction).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `freed_public_share`, `leverage_funging_adj`, `*_spend_gbp` | register-of-charities.charitycommission.gov.uk, charity 1014576, accounts 2024/25 | verified | SOFA p. 34 restricted column; note 5a p. 40 funders by line (see finding 1) |
| `@public_funds.*`, `@united_kingdom.consumption_per_person_2024`, `@survey_consumption.survey_to_na_gbr` | facts (shared) | read | 2.14, 2.23 |

## Drivers
Unchanged from round 5: `$missing_data_discount`, `daly_per_wellby`, `ls_gain_per_person_year`, `ls_effect_years`, `chd_counterfactual_adj` (all judgments). `freed_public_share` and `leverage_funging_adj` are outside the top 12.

Findings by severity: high 0, medium 0, low 3.

Re-stamped (18 Dec 2026), rule freed-public-money: Round 6 lows applied (freed_public_share's figures, leverage_funging_adj's wording). Mechanical: headline 0.0004259 → 0.0004835 (+14%), 7 rows changed, against HEAD.
