# Audit: sms-immunisation-reminders-charityevals, round 1

**SELF-AUDIT, NOT INDEPENDENT.** The builder ran this pass because no subagent tool was available in this run (the
coordinator said to self-audit). It follows audit-cea (with references/idea-models.md) but the builder wrote the model.

Result: 0.001827 uov/$ = 0.583 years of healthy life per 1,000 dollars (range 0.000–3.216, 24% of draws at or below zero, as audit-model prints them); cause median 0.323 (×1.8). Verdict: fix needed.
Model-sha: 49eddbb1f5da0227d68fb14b6be8e12ab9b8e6ca4862a48daa1f4f53ff70dd1b
Rules: 0.5.8
Scope: an idea; the programme chosen is text reminders before each routine dose, with one state's (Madhya Pradesh's) health department, from the state's births register; five years' budget against five years' enrolments.
Preflight: pass (two lows: generated summaries not refreshed, not run in this sandbox by instruction)
Previous round: none

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | source | share_births_enrolled_full_scale | The anchor note says Kilkari's six first-phase states have "roughly 8 to 9 million births a year (about a quarter of births)". They have about 11 million (SRS 2018 birth rates × populations: UP ~5.8M, MP ~2.0M, Rajasthan ~1.8M, Jharkhand ~0.9M, Odisha ~0.7M, Uttarakhand ~0.2M), so Kilkari's ~2M first-year subscribers were about a fifth. With the anchors at about a fifth (a government service subscribing automatically) and 14% (mMitra's 291,620 against MP's ~2M births, five years in), a best guess of 30% sits above both. | GSMA 2016 (2M subscribers, first 12 months); SRS Bulletin May 2020 | Correct the note (about 11 million births, about a fifth) and set the best guess to 25% (range 10%–60% unchanged). | 0.583 → 0.511 (−12%) |
| 2 | medium | presentation | write-up | "How this model was checked" says the model "was audited independently"; it was self-audited. | this file | Say the audit was a self-audit by the builder (no subagent available), list rounds and changes. | none |
| 3 | low | source | state_vs_national_mortality | The note cites NFHS-4's national under-five mortality (50) from the national report, which was not fetched. | — | Use Liu et al. 2019's national 2015 rate (47.8 per 1,000, fetched) against NFHS-4 MP 65: 1.36. | none (range unchanged) |
| 4 | low | source | facts/immunisation.json pcv_effect_pneumococcal_deaths; write-up | The Cochrane URL was typed, not fetched. | — | Use the DOI link https://doi.org/10.1002/14651858.CD004977.pub2. | none |
| 5 | low | structure | theoretical.url | Points at the idea's own page on this site, not the incubator's idea page (the blind rules forbid reading it, so its URL is unknown). | prompt rules | Leave; fill the incubator's URL when the run is unblinded. | none |
| 6 | low | plausibility | share_births_enrolled_full_scale | Full-size enrolment (a running charity at hoped-for scale) is ~2× mMitra's yearly enrolment at year six; within the 3× rule because enrolment from a government register is far cheaper than by hand in hospitals. | ARMMAN 2018-19 | None needed; the explainer says why. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @immunisation.sms_reminder_coverage_rr_lmic | link.springer.com/article/10.1186/s13643-019-1054-0 | verified | LMIC RR 1.13 (1.06–1.21); pooled 1.11; predictive interval 0.95–1.29 |
| measles_deaths_2015 | doi:10.1016/S2214-109X(19)30080-4; Fadel 2017 | verified | 22,703 (14,319–34,250); MDS 0.3/1,000 LB |
| pneumococcal_deaths_2015, hib_deaths_2015, hib_coverage_2015 | doi:10.1016/S2214-109X(18)30247-X | verified | 68,700 (44,600–86,100); 15,600 (9,800–21,500); "<50%" coverage |
| diarrhoea_deaths_2015, u5_births_india_2015 | Liu 2019 | verified | 107,415 (96,216–117,286); 25.121M births |
| rotavirus_share_of_diarrhoea_deaths | doi:10.1093/cid/civ1013 | verified | 37.3% (2013), India 47,100 |
| child_mortality_decline_per_year | doi:10.1016/S0140-6736(17)32162-1 | verified | 5.9% a year 2005–15 at 1–59 months |
| baseline_coverage_later_doses, measles_coverage_2015 | dhsprogram.com OF31.MP.pdf | verified | DPT3 73.4%, measles 79.6% |
| crude_birth_rate, state_vs_national_mortality | SRS Bulletin May 2020 | verified | CBR 24.6; IMR MP 48, India 32 |
| state_population | census2011.co.in | verified | 72,626,809; 20.35% decadal growth |
| cost_per_child_enrolled | doi:10.7448/IAS.17.1.19036 | verified | INR 79–110 per patient-year |
| government_cost_per_dose | doi:10.1136/bmjgh-2018-000794 | verified | $2.29 per dose; 57% personnel |
| programme_share | Sentience Institute 990 2018 | verified | $143,083 of $188,418 |
| external_validity_adj | doi:10.1542/peds.2017-3455 | verified | 41.7% / 40.1% / 50.0% |
| implementation_adj | link.springer.com/article/10.1186/s12913-015-0920-2 | verified | UP: FHW number entered when the beneficiary's was missing |
| share_births_enrolled_full_scale | GSMA Kilkari 2016; ARMMAN 2018-19; YourStory 2019 | verified (see finding 1 on the arithmetic) | 2M subscribers year 1; 291,620; ~40,000 |

## Drivers
1. `$missing_data_discount` (shared slider).
2. share_births_enrolled_full_scale (judgment; anchors Kilkari, mMitra, Khushi Baby).
3. @immunisation.sms_reminder_coverage_rr_lmic (sourced: meta-analysis CI).
4. external_validity_adj (judgment on the one Indian null trial against the pooled trials).
5. lasting_gain_share and implementation_adj (judgments).
What would most improve the model: a trial of register-based SMS reminders in north India measuring coverage at 24 months; the share of register records with a working mother's number.

Checklist: success counted once (scale share on reach, survival as the single event; no other "may not get going" cut); years match (five years' budget, five years' enrolments); counterfactual only for named work (Kilkari, the register's own due-date texts) beyond the trial's control arm; no founders' or funders' alternatives subtracted; no incubator CEA or other charity's result used; deaths by age band (all under five) × $life_value_multiplier; every wait discounted; supplementary shares are the site's shared vaccine figures, one each; government doses as co-deliverer resources in attribution (as the site's measles visit model does), not also in leverage.
