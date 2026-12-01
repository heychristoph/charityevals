# Backtest 2026-12-b: IRD Global (ird-global), blind run report

Model `ird-global-charityevals` (models/global-health/ird-global-charityevals.json), template direct-health, write-up writeups/ird-global-charityevals.md, run 2026-12-01.

## Bottom line

- **Native unit:** 0.003716 units of value per dollar.
- **Years of healthy life per $1,000:** 1.616.
- **Page range** (5–95% of the simulation): 0.894–3.45, with 0% of draws at or below zero.
- **Joint low–high** (every input at its end at once): 0.027–1,166 years per $1,000.
  - With shared assumptions at their defaults: 0.061–55.1.
  - With only the model's own ranges: 0.064–43.6.
  - Judgment calls are 90% of the uncertainty.
- **Year modelled:** 2024. **`estimate_basis`:** unit_cost.
- **Before the audits:** 1.762 (round 0). The round-1 fixes took it to 1.616.

## Canonical rows (at the defaults)

The canonical adjustment rows are outcome-weighted averages over the branches, for reading only. Each branch carries its own prefixed rows.

| Row | Value |
|---|---|
| total_expenses | $14.05M (worked out as the sum of the lines ÷ programme share) |
| program_expenses = program_spend | $11.95M |
| overhead_ratio | 1.176 (1 / programme_share 0.85) |
| cost_total | $14.05M |
| people_reached | 9.45M (mostly 8M children dewormed) |
| cost_per_person | $1.49 |
| years_of_coverage | 1 |
| baseline_mortality_rate | 0.0478 |
| mortality_reduction | 0.785 |
| indirect_deaths_ratio | 0.75 |
| deaths_averted_per_person | 0.000309 |
| share_under5 | 0.366 |
| share_5_14_of_over5 | 0.040 |
| share_15_49_of_over15 | 0.437 |
| morbidity_value_ratio | 0.023 |
| stillbirths_averted_per_person | 0 |
| ln_income_gain_per_year | 0.01365 (deworming) |
| years_until_income_gain | 8 |
| years_income_gain_lasts | 40 |
| ln_income_gain_per_person | 0.205 |
| resource_sharing_multiplier | 2 |
| evidence_adj = internal_validity_adj | 0.276 (external_validity_adj 1, folded into each branch) |
| counterfactual_adj | 0.079 |
| attribution_share_shared | 0.509 |
| attribution_share | 0.177 |
| implementation_adj | 1.00 |
| leverage_funging_adj | 0.93 |
| gift_to_grant_years | 0.25 |
| delay_years | 0.1 |
| benefit_midpoint_years | 0.125 |
| wait_discount | 0.984 |
| missing_data_adj | 0.502 |
| total_adj | 0.0068 |
| treatment_costs_share | 0.075 |
| rebound_share | 0 |
| investment_of_income_share | 0.021 |
| other_unmodelled_share | 0.02 |
| unmodelled_benefits_adj | 0.272 |
| deaths_averted | 300 |
| value_per_death | 88.9 |
| uov_deaths | 26,642 |
| uov_stillbirths | 0 |
| uov_income | 10,544 |
| uov_morbidity | 842 |
| dalys_illness_averted_per_person | 0.00023 |
| dalys_bridged | 292 |
| uov_from_daly | 671 |
| outcome_total | 52,217 (includes uov_cash 3,395 for the airtime) |
| uov_per_dollar | 0.003716 |
| staff_cost_share | 0.5 |
| salary_gap | 0.15 |
| salary_sacrifice | $1.24M |
| donor_cost_share | 1 |
| uov_per_donor_dollar | 0.003716 |

The canonical counterfactual_adj (0.079) and total_adj (0.0068) are dominated by the deworming branch's weight. Deworming has a very large raw value but a 6% counterfactual and a mobilised credit, so these averages understate the adjustments on the branches that carry the value.

## Programmes modelled and their funding weights

IRD publishes no accounts. Every weight is our estimate: the immunization grant comes from GIF and J-PAL, and the rest are judgments.

| Branch | Spending | Share of spending | Share of value | Evidence |
|---|---|---|---|---|
| Vaccination incentives, Choti Khushi (inc) | $3.39M (grant × 0.85 programme share × 0.7) | 28% | 40% (including airtime as cash) | measured (IRD's own RCT of the same delivery) |
| Immunization registry support (reg) | $1.45M | 12% | about 3% | thin |
| TB case finding and linkage (tb) | $3.0M | 25% | 37% | thin |
| Deworming technical assistance (dw) | $0.8M | 7% | 12% | thin, mobilised credit |
| Mental-health counselling (mh) | $1.0M | 8% | under 1% | thin, DALY bridge |
| Newborn (retinopathy-of-prematurity), women's health and surgery (nb) | $1.3M | 11% | about 1% | thin, partly a stand-in |
| Early childhood playhouses, South Africa (ecd) | $1.0M | 8% | about 6% | thin |

**Left out:** no programme of a tenth or more of spending is left out. After round 1, every line IRD reports is a branch.

## Audit rounds

| Round | High | Medium | Low | Result before → after fixes |
|---|---|---|---|---|
| 1 (full, opus) | 3 | 5 | 8 | 1.762 → 1.616 |
| 2 (scoped verification, opus) | 0 | 0 | 10 | 1.616 (stop) |

The loop stopped after round 2, which had no high and no medium finding. That meets both stop rules: the routine's "no high" and SKILL.md's "no high or medium". The findings are in audits/ird-global-charityevals/audit-r1.md and audit-r2.md, with copies in audits/.

### Round-1 changes

- **High, scope:** the newborn, women's health and surgery line and the early-childhood line were left out "with their cost". Both are now branches.
  - **nb:** retinopathy treated from IRD's count, times blindness risk, times treatment efficacy, times a discounted blindness disability weight (a new shared fact, `gbd_disability_weights.blindness`). The line's other projects use a stand-in cost per DALY of $500 ($150–2,000).
  - **ecd:** Jamaica's earnings gain (Gertler 2014) times a dose ratio of 0.08.
  - Each has its own evidence, counterfactual and attribution rows and the missing-data discount.
  - total_expenses is now the sum of the lines ÷ programme share ($14.05M), inside the Lever for Change band of $10.1–25M. The charity record now has a single line, pointing to the model.
- **High, unlisted gaps:**
  - TB preventive treatment is now `tb_prevention_share`, 4% (1–10%) of TB's value.
  - Diabetes and hypertension screening and South Africa's community mental-health work are now listed in `gaps` as partial, with their cost in the TB and mental-health lines and their benefit in the catch-all.
- **High, `inc_fic_gain`:** changed from the pooled 0.068 to 0.087 (0.05–0.11), the fixed-payment arms' +10.0 points less half the low-vs-high amount gap.
- **Medium, `imm_spend`:**
  - Now sourced to the GIF page ("grant of up to $25m", 2022–25 per J-PAL), with the range high end at $6.5M.
  - The grant is treated as including indirect costs, so only `programme_share` of it enters programme spending. That also fixed the low finding on overhead counted twice.
- **Medium, TB reach:** `tb_patients = tb_spend / tb_cost_per_patient`, where the cost per patient is $342 (2017 USD, Gomes et al. 2022, TB REACH wave 5) times US CPI, $438.
- **Medium, `tb_risk_reduction`:** changed from 0.75 to a judgment of 0.85 (0.75–0.92). Dorman's 14.6% is now cited only as an upper bound on deaths.
- **Medium, `reg_children`:** changed from 1.4M to 0.9M (0.7–1.4M), quoting Mehmood's 1,467,975 children over two cohorts.
- **Medium, text and beneficiaries:** "TB small share" is fixed. The beneficiary split is now PAK 0.84, ZAF 0.13, BGD 0.03 (via scripts/beneficiary-countries.ts).
- **Lows fixed:**
  - `inc_paid_visits` changed from 1.85 to 3 (2–4.5).
  - `inc_cost_per_extra_fic` is now divided by `inc_implementation_adj`.
  - The other three shared vaccine supplements (outbreaks, serotype replacement, vaccine-derived polio) were added to `imm_herd_share`.
  - The story sentence now counts reach at cost, not the adjusted outcomes as "paid for".
  - Several write-up passages were reworded.
- **Lows not fixed:** TB illness DALYs are still in the catch-all. The TB age stand-in is kept.

### Round-2 lows (not acted on; they don't reopen the round)

- TB spending excludes overhead, but the cost per case includes it, so patients are undercounted (+6.4% if fixed).
- A single cost per case is applied everywhere, though South Africa's is higher (−6.8%). These two roughly cancel.
- `reg_children`'s explainer cites a figure that points to about 1.4M a year.
- `imm_spend`'s high end ($6.5M) is above the $6.25M ceiling its explainer states.
- The newborn stand-in's partner share is counted twice (under 1%).
- `ecd_dose_ratio` has no reference class.
- The TB age stand-in (about ±5%).
- The text says "two fifths" where TB is 37%.
- The deaths-on-treatment anchor for `tb_risk_reduction` is not cited.
- The charity line has no `dollars`.

## Sources that couldn't be accessed

- **IRD's accounts:** the "Annual Reports" and "Governance Policies" links on ird.global/about-us are `javascript:` placeholders. No audited statements were found for any IRD entity.
- **US foundation:** the Ird Global Foundation, EIN 33-5044463, has been exempt since August 2025 and has filed no 990.
- **Singapore filings:** the ACRA and Charity Portal filings for IRD Global Limited (201706563H) aren't reachable online. Only a third-party aggregator snippet was seen.
- **IRD's programme pages:** several returned 404 or 429 when fetched, among them the immunization-incentive project page, which was seen as a search snippet only.
- **ProPakistani:** the article returned 403.
- **LinkedIn:** the profile behind the "~USD 17M 3-year extension" figure was seen only as a search-result snippet. The page returns HTTP 999 to automated fetches; it is now a cross-check only.
- **Gates and Global Fund:** searches of their committed-grants data and data explorer found nothing usable for IRD.
- **GBD 2019 disability weights:** the IHME table (GHDx) shows a bot check. The blindness weight was verified via open copies instead.
- **Partial reads:** Dorman 2021 and Hamory 2021 were read through Europe PMC abstracts only. The confidence interval used for the deworming range wasn't checked.

## Blind-rule incidents

- **Fetch helper wrote outside the sandbox.** `scripts/fetch.sh` writes to `/tmp/charityevals-fetch` by default, outside the sandbox and scratch. Its first use wrote there. I deleted that new subfolder and fetched into scratch from then on (with a curl helper). Nothing else under that folder was read.
- **GiveWell named as funder.** GiveWell appears as the funder of Choti Khushi or the scale-up in pages I was allowed to read: J-PAL, a CLH page, and the GIF investment page, whose quote is used verbatim as `imm_spend`'s source. No givewell.org page was opened by me or by either auditor, and no evaluator cost-effectiveness figure for IRD was seen. The GIF page also shows GIF's own "$23 cost per additional child fully immunised", the trial's figure; it was not used.
- **A shared fact names IRD.** The fact `household_size.sindh_high_coverage_districts` names IRD and GiveWell in its text. It was read as a shared fact only, and its source link was not opened.
- **Clean-up and history.** The scratch helper (`.scratchvals/vals.ts`) was inside the sandbox and has been deleted. No git history was read.

## Problems in the skill and templates

1. **No recipe for a charity without accounts.** The charity record's `spending` and the lines' `dollars` are "from the accounts, never a guess", and normalization 2.17 says every line gets a full model "from the accounts". The skill doesn't say what to do when none exist: leave `dollars` out, put judged dollars in the model only, or use one line. I used one line with no `dollars` and judged spending rows. The round-2 auditor still flagged the missing `dollars` as low.
2. **The "left out with cost" rule was easy to miss.** The skill lets a gap be `left-out` with `of: spending`, yet the audit rates any left-out line as high (owner decision 2026-11-10: "no short stand-ins"). The `gaps` schema should say that `left-out` is not allowed for a programme line, or the build-cea step 0 should repeat it next to the gaps section.
3. **`scripts/fetch.sh` defaults to `/tmp/charityevals-fetch`.** That is outside a blind run's allowed paths. It should take the scratch directory from an environment variable, or the blind prompt should say to pass an output directory.
4. **`scripts/summaries.ts` fails in the sandbox** ("fatal: not a git repository"). So preflight's "simulation out of date" low line can't be cleared and `{{range}}` rendering depends on a partial run. The sandbox should be a git repo, or summaries.ts shouldn't need git.
5. **No family recipe** for early-childhood stimulation, retinopathy screening or other surgery and screening programmes. The ECD dose ratio and the cost-per-DALY stand-in are improvised.
6. **The direct-health template assumes one `outcome_total` structure.** Its `(uov_deaths + uov_stillbirths + uov_income) × (1 + unmodelled)` shape doesn't show where a DALY-bridged branch with its own side-effect-tagged household multiplier goes. Preflight rejects a side effect computed from another side effect, so `uov_from_daly` had to sit outside the unmodelled factor. A sentence in templates.md would save a round trip.
7. **Canonical averages read as misleading.** Outcome-weighted averages are dominated by a branch with a huge raw value and tiny adjustments (deworming here: canonical counterfactual 0.079, total_adj 0.0068). Weighting by adjusted value, or showing a "dominant branch" note, would read better.
8. **Facts gaps.** There is no TB death-age split for Pakistan or South Asia (`death_ages` has only SSA), no blindness disability weight (I added one), and no US-dollar exchange rate for PKR in 2024 (I added `fx.usd_per_pkr_2024`).
9. **Stop rules disagree.** The routine says to stop at the first round with no high; SKILL.md says no high or medium. Here round 2 met both, so it didn't matter.
10. **Pattern rows.** `scripts/prose-numbers.ts` flags every ranged judgment's own explainer ("Judgment 65% …") as a candidate placeholder (34 lines). That is noise for builders who follow the "Judgment X (lo–hi)" pattern the skill asks for.

## Not modelled or improvised

| Item | Handling | Rough share |
|---|---|---|
| All spending figures (no accounts) | stand-in: one grant (GIF/J-PAL) plus judgment, checked against the Lever for Change band | 100% of spending |
| Newborn line's non-retinopathy projects (anomaly screening, cancer screening, maternal mental health, circumcision, surgical systems) | stand-in: $500 per DALY (150–2,000), at the missing-data discount | about 7% of spending; under 1% of value |
| Retinopathy-of-prematurity yearly count | improvised: IRD's cumulative "970 blindness prevented" ÷ about 5 years, read as infants treated | under 1% of value |
| Early childhood in South Africa | improvised: Jamaica's earnings gain × a judged dose ratio of 0.08 | 8% of spending; about 6% of value |
| TB patients | improvised: spending ÷ TB REACH cost per case (not IRD's count); the cumulative count is a cross-check | TB is 37% of value |
| TB transmission averted | partial: 15% (0–40%) of TB's value | about 6% of base value (deaths and income) |
| TB preventive treatment of contacts | partial: 4% (1–10%) of TB's value | about 2% of base value |
| Diabetes and hypertension screening (SA, BGD); SA community mental-health services | partial: cost inside the TB and mental-health lines; benefit in the catch-all | a few % of spending; benefit in the 2% catch-all |
| Suicides averted, TB illness, deworming's health effects, the registry's use in campaigns | catch-all: `other_unmodelled_share` +2% (−5 to +10%) | 2% |
| Vaccine supplements (herd immunity, transmission, timeliness, outbreaks, serotype replacement, polio) | site's shared shares on vaccination's value | about 7% of base value |
| Treatment costs averted; investment of income | site's shared shares | about 9.6% of base value |
| Unmodelled shares in total (`unmodelled_benefits_adj`) | — | 27% on deaths and income, so a catch-all gap is listed |
| TB death ages | stand-in: GBD sub-Saharan Africa split for Pakistan | ±5% |
| Vaccine deaths averted per extra fully immunized child | built from judged VPD share, coverage protection, efficacy and marginal share (no Pakistan-specific shared figure) | drives the 40% from immunization |
| Registry effect (+3 points full immunization) | judgment from SMS-reminder meta-analyses; the registry's own evaluation is pre-post | about 3% of value |
| Deworming in Pakistan | Kenyan effect × judged burden ratio 0.25, counterfactual 6%, mobilised credit | 12% of value |
| Global Fund 2021 finding (anonymised supplier, settled 2026) | in the catch-all as a possible harm | in the 2% |
