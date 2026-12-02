# Audit: british-heart-foundation-charityevals-health, round 5 (scoped verification of commits 4c053eb5, c861d269)
Result: 7.686e-6 uov/$ = 0.003342 years of healthy life per $1,000 (range 7.6e-4 – 0.0159, 0% of draws at or below zero, as audit-model prints them); cause median 0.5896 (×0.0057). Verdict: fix needed.
Model-sha: a802059c209515e4638da4d33a745e66f65f084e8d295cfde5787d34633aebd1
Rules: 0.5.8
Scope: only the NHS money rows (ohca_hospital_cost_gbp_2012, survivor_nhs_cost_gbp_per_year, ohca_peer_life_years, chd_peer_life_years, info_admission_rate, info_admission_rrr, info_admission_cost_gbp, nhs_extra_cost_gbp, public_payer_uov_per_dollar, nhs_net_cost_uov, the two reading rows), treatment_costs_share's explainer, outcome_total, summary, story, write-up; the new shared fact @public_funds.uk_tax_payer_multiple and Macmillan's re-stamp. Programmes and year unchanged since round 3.
Preflight: pass (one low: generated/distributions.json out of date).
Previous round: r4 had no open high or medium (far-below stands as explained in r3).

Arithmetic, recomputed by hand: CPR survivors after adjustments 2.909 × 0.1283 + 61.92 × 0.03089 = 2.286; hospital stay £50,000 × CPI 153.135/106.529 = £71,875 each (£164,000); later care £5,000 × annuity(16 years) / 1.04 = £58,300 each (£133,000); heart patients' deaths 187.6 × 0.1442 = 27.05, later care £5,000 × annuity(9.35 years) = £1.08m; admissions averted 20,843 × 0.08 × 0.10 × 1.5 × £4,000 × 0.1442 = £144,000. Net £1.23m (model £1,231,845), × 1.3175 × 143.857/147.642 × 5.77e-5 (1.2 × 1.4427 / (1.1 × 32,412 × 0.842)) = −91.2 uov, 11.9% of the value, £42,000 per death averted. Matches. In the main chain, not tagged side_effect (2.16, correct); payers' cost on the log scale with the shared MCPF and survey-scale UK consumption (2.20, 2.23, correct). No double count: the patients' health is only in the deaths averted; the admissions averted take info_total_adj once.

Macmillan re-stamp: valid. uk_payer_multiple now reads @public_funds.uk_tax_payer_multiple with the same 0.85 / 1.1 / 1.5 judgment; headline 0.0014973 before (4c053eb5^) and after, identical; audit-r4's Model-sha 6e536897… is what audit-receipt prints now.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | comparability | survivor_nhs_cost_gbp_per_year, ohca_peer_life_years, chd_peer_life_years (in nhs_extra_cost_gbp) | Survivors' ordinary later NHS care is netted from a death averted here, and nowhere else on the site. Every other life-saving model values a death averted at the shared value of a death and nets nothing for the survivor's later health spending: American Red Cross biomedical (CPR and blood branches), American Heart Association community and professional (CPR, Get With The Guidelines), St. Jude, BHF's own research model, Cancer Research UK, every GiveWell import (treatment_costs_share counts only treatment averted). The site's rule is the one value of a death (2.7), which values the whole remaining life, its consumption included (St. Jude: "a survivor's later earnings are part of the value of the life saved"), so neither sign counts: a death caused is never credited with the care it saves. That is sign-neutral. Later care is 98% of the £1.23m (£1.21m). | Rows above; grep of models for treatment_costs_share and survivor rows; scratch run | Drop the later-care terms from nhs_extra_cost_gbp, keeping the hospital stay to discharge and the admissions averted (event costs the work changes, counted both ways by 2.20). Remove survivor_nhs_cost_gbp_per_year, ohca_peer_life_years, chd_peer_life_years and the ONS, Full Fact and ICAEW sources; reword the summary, story step and write-up paragraph. A change to that rule would be the owner's, applied to every life-saving model at once. | 0.003342 → 0.003787 (+13%) |

Low (the builder's): info_admission_rrr is `estimate` at 0.10 where the cited review gives RR 0.93 (7%); the 10% blends in Ellis et al. 2025, so call it a judgment or take 0.07 (negligible). The CPR branch's later care starts a year out (÷ 1.04) and the heart patients' doesn't (moot after fix 1). Note for the owner: the NHS has a fixed budget, so extra spending displaces other NHS care rather than raising taxes; 2.23 values it at the payers' cost, which this model follows. Note for other models: the Red Cross and American Heart Association CPR branches don't count survivors' hospital stays, which 2.20 would count (US insurers and households pay).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ohca_hospital_cost_gbp_2012 | europepmc (Petrie 2015, BMJ Open) | verified | "Cost per survivor to hospital discharge (including total cost of survivors and non-survivors) was £50,000"; Jan 2011 to mid-2012, one London centre |
| info_admission_rrr | europepmc (Anderson 2017, Cochrane) | verified | hospitalisations 6.5% vs 7.9%, RR 0.93 (0.71 to 1.21) |
| ohca_peer_life_years, chd_peer_life_years | ons.gov.uk national life tables 2021-2023 | verified | 18.6 (men), 21.1 (women) at 65; 3.9 and 4.6 at 90, England and Wales |
| survivor_nhs_cost_gbp_per_year | fullfact.org; icaew.com | verified | 5.6× a 30-year-old's at 85, twice at 65 (IFS); £7,000 a year at 85+ (Nuffield Trust) |

## Drivers
Unchanged: missing_data_discount, info_reading_dose, info_mortality_rrr, info_views_per_reader, info_patient_share. The NHS rows are under the top 10.
