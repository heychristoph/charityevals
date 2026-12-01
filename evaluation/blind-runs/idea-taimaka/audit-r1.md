# Audit: community-malnutrition-treatment-charityevals, round 1

**SELF-AUDIT, NOT INDEPENDENT.** No Agent tool was available in this run, so the builder ran the audit-cea
skill (idea models) on its own model; the coordinator confirmed a self-audit, clearly labelled. Blind
rules applied: today = 2018-12-31, no hindsight, `--exclude taimaka-malnutrition-treatment-2024,taimaka-hli`.

Result (as audited, before fixes): 0.002174 uov/$ = 0.6449 years of healthy life per 1,000 dollars (range 0.000–2.000, 21% of draws at or below zero). Verdict: fix needed.
Model-sha: 2fb3f49a6ff975e675804aca89cfa78100f331b00a7c1de6a9231959f957c6b7
Rules: 0.5.8
Scope: an idea; the programme chosen: outpatient treatment of severe and moderate acute malnutrition (screening, RUTF/RUSF, follow-up) in Jigawa, north-western Nigeria, over the new charity's first five years.
Preflight: pass (scratch/preflight-r1.txt: the only blocking line was the missing write-up, written before this round).
Previous round: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | units | child_mortality_rate | Under-five less neonatal deaths per birth (a cumulative probability, 0.141) divided by 4.917 years is not a yearly rate, and the probability is per live birth, not per baby alive at one month. | templates checklist "Units: U5MR is a cumulative probability per 1,000 live births, not an annual rate". | `-ln(1 - deaths_1_59m_per_birth / (1 - neonatal_deaths_per_birth)) / u5_years_at_risk * mortality_trend_adj`, with a new observed row neonatal_deaths_per_birth = 0.044 (2013 DHS NW fact sheet). | +13% (0.645 → 0.730) |
| 2 | medium | source | @nigeria.deaths_1_59m_per_birth_north_west_2013 | Top-15 driver read only through a summarising fetch whose layout was scrambled (labels matched by arithmetic). | Fact note. | Corroborate with a second source; Alabi et al. 2014 (IJE, doi:10.1093/ije/dyu197) quotes the 2013 NDHS NW under-five rate of 185 per 1,000: add to the fact's note. | none |
| 3 | medium | sensitivity | sam_prevalence, gam_prevalence, severe_wasting_prevalence_whz, moderate_wasting_prevalence_whz | Survey estimates on the result's path left as point values; the zone sample (N 4,628) has sampling error. | audit-model "Point inputs on the result's path". | Give each an approximate 95% interval (design effect 1.5): SAM MUAC 1.1–1.7%, GAM MUAC 5.1–6.3%, SAM WHZ 1.6–2.4%, MAM WHZ 5.6–7.2%, stated as ours in the notes. | best unchanged; range widens slightly |
| 4 | low | presentation | theoretical.url | Points at the idea's own charityevals page, not the idea's source page. | build-idea-cea step 3. | The source (an incubator's 2018 proposal) may not be opened under the blind rules: keep, say so in the report; the orchestrator can set the real URL. | none |
| 5 | low | source | share_aged_6_59_months | Source (2013 NDHS main report) could not be opened. | Note "to check against the page". | Keep as a judgment; check against the report's household age table when reachable. | <5% |
| 6 | low | presentation | source.published | The estimate dated 2018-12-31 takes the site's estimate-age discount (about 1/1.45 at the default) against the site's 2026 as-of date. | tornado: estimate_age_discount 0 → 1.07. | None in the model: the date is right for a blind 2018 build; say so in the report. | n/a |
| 7 | low | source | @givewell_common malnutrition downside facts | Not used; the side-effect share is our own judgment (0, -10% to +10%). | Their sources are redacted for this blind run, marking them as an evaluator's malnutrition CEA. | Keep; note in the write-up (done). | n/a |

Checked and found right: one success step, the split form for a direct idea (I4; lint passes; 21% of draws at zero, the closing); costs undiscounted, waits from the gift discounted (average about 3 years); budget and reach over the same five years with the same growth share; variable costs per child pay for the reach assumed (about 10,600 children a year at full size at about $50 a child, beside the shared fixed team); reach share 6% of the state's new cases against the state programme's 16 Jigawa sites admitting about 20,000 a year; counterfactual only the named state programme (I8); founders' alternatives not subtracted (I5); every branch thin ($missing_data_discount); evidence_adj names a validity question of the study used (Olofin et al.'s unadjusted illness confounding); deaths valued at the under-five band × $life_value_multiplier; no double counting of defaulting (the shared 60% is programme-level; implementation_adj only for children counted but not treated); illness once (morbidity_value_ratio only).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| hr_severe_wasting, hr_moderate_wasting, hr_mild_wasting | https://doi.org/10.1371/journal.pone.0064636 | verified | Table 3 read in full text (Consensus get_full_text): 11.63 (9.84, 13.76); 3.38 (2.86, 3.98); 1.62 (1.41, 1.87). |
| sam_episode_years | https://doi.org/10.1017/s1368980009004972 | verified | 7.5 months (abstract); Isanaka 2011 45 days (abstract). |
| mam_episode_years | https://doi.org/10.1093/aje/kwq436 | verified | 75-81 days WHZ, 101-116 days MUAC (abstract). |
| sam_variable_cost_per_child | https://doi.org/10.1111/mcn.12398 | verified | EUR 75.50 outpatient, food 32.98, personnel 26.70 (abstract). |
| mam_variable_cost_per_child, mam_recovery_share | https://doi.org/10.1179/146532810x12703901870651 | verified | $5.39; 80% recovered (abstract). |
| mam_treatment_days | https://doi.org/10.1017/s1368980015001238 | verified | 44 days (abstract). |
| state_population | https://nigerianstat.gov.ng/download/775 | verified (summarising fetch) | 5,828,163 for 2016. |
| sam_prevalence, gam_prevalence, *_whz | https://nigerianstat.gov.ng/download/839 | verified via summarising fetch only | direct download refused by the proxy; to check against the page. |
| @nigeria.deaths_1_59m_per_birth_north_west_2013 | https://www.dhsprogram.com/pubs/pdf/OF23/OF23NW.pdf | partly verified | under-five 185 confirmed by Alabi et al. 2014; neonatal 44 by arithmetic only. |
| counterfactual_adj, share_reached_at_scale | https://doi.org/10.1186/s13690-018-0266-4, https://doi.org/10.4103/2394-2010.177492 | verified | coverage 38%/37%; 24,419 admissions, 12% of target (abstracts/excerpts). |

## Drivers
1. share_reached_at_scale (judgment): fixed costs spread over the children treated.
2. internal_validity_adj (judgment): how much of the cohorts' excess mortality treatment can remove.
3. mam_episode_years and sam_episode_years (estimates from natural-history studies that disagree).
4. @new_charity.fixed_costs_at_scale and @relief_development.sam_treatment_deaths_averted_share (shared).
5. counterfactual_adj and mortality_trend_adj (judgments).
What would most improve it: a state-level MUAC prevalence and the 2016-17 MICS zone mortality read from the pages; the reach of a new NGO running outpatient treatment in northern Nigeria.
