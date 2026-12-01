# Audit: unicef-charityevals-wash, round 2
Result: 2.874e-4 daly/$ = 0.287 years of healthy life per 1,000 dollars (range 0.110–0.933, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.911 (×0.32). Verdict: pass.
Model-sha: 771d16a9bcc26e7764b9032b487153e9faafd6f02ee5681166772c9b7457520d
Rules: 0.5.1
Scope: unchanged from round 1 (all of Goal Area 4, 2025: $705M + $249M + $289M, GARR GA4 figure A11; line `wash-climate`).
Preflight: pass (one low: generated/distributions.json out of date).
Previous round (scoped verification of `git diff b7ef6a26 2ba901f0`):
- H1 (one question per adjustment): resolved. dvw_years is now the service life only (10, 5–20) with a cited reference class (RWSN, "Myths of the Rural Water Supply Sector" 2010, figure 3, handpumps not working in 20 African countries; fetched). dvw_counterfactual_adj (0.8, 0.6–0.95) is the only place for access others would have brought, anchored on JMP coverage gains. implementation_adj (0.85) covers hand-over failures, substandard trucking and double counts only. The dvw_evidence_adj explainer now points to those rows.
- M2 (reach split): resolved. dvw_people = 19.3M development + 15.2M durable humanitarian (GARR GA4 p. 14), and emw_people = 36.2M − 15.2M = 21.0M. The summary matches.
- M3 (regional death rate): resolved. A reach-weighted mix: Africa's 6.4M of 34.7M at @sub_saharan_africa (0.0005), the rest at a judged 0.00012 (0.00005–0.0003) anchored on GBD. That gives 0.00019, in line with round 1's 0.0002–0.0003 estimate. My own check of the regional mix (MENA split between Sudan and Yemen and the low-rate Levant, ECAR near zero, SAR high) gives about 0.00012 for the non-African part.
- M4 (Wolf et al.): resolved. dvw_reduction is 0.2 (0.1–0.3), quoting table 1's RR 0.81 for an improved source not on premises. Low certainty sits only in dvw_evidence_adj.
- M5 (climate double count): resolved. clm_wash_share 0.3 (0.15–0.5) takes the 1,767 solar water systems out of the climate branch's value, and the cost stays whole. The climate branch is now 17% of the result, down from 42%.
- M6 (time saved): resolved. `side_effect` is removed from ln_gain_per_person and dvw_ln_gain_per_person, so time saved is in the main chain, the way of the six peer water models.
- M7 (summary): resolved in substance. Reach wording matches the model, the claim that every branch rests on trials is gone, and the climate work is said to be valued at the development-aid figure. A small residue is low #1.
- M8 (evidence): resolved. 0.75 (0.5–0.95), anchored on GiveWell's 0.9 for water-treatment trials and lowered for Wolf's very-low-certainty grade. The baseline reason is dropped.
- Shared change: the route cost is now per dollar raised. national_committee_cost_ratio = 835,217,861 / (835,217,861 − (594,076,448 − 451,240,361)) = 1.206. Revenue is verified in the Form 990 XML (CYTotalRevenueAmt 835217861), and the later grants' wait sits in @unicef.gift_to_spend_years. It adds about +9% to the result.

No new high or medium: the changes are consistent. The result has doubled (0.136 → 0.287), and that matches the round 1 effects compounded: years 6→10 +25%, counterfactual 0.6→0.8, M2 +20%, M4 +17%, M8 +5%, M3 −8% at 0.00019, M5 −10%, route +9%.

Branch shares now (units of value): lasting supply 80% (about 70% of it time saved, 30% deaths), climate 17%, emergency water 4%. Time saved, at the shared @water.time_saved_consumption_share (0.0075), is therefore about 55% of the result.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | summary | The summary's third "biggest uncertainty" (what the climate and disaster-risk work is worth per dollar) no longer is one. @aid_value.development_vs_cash is not among the top 12 swings, and the climate branch is 17% of the result. dvw_evidence_adj and attribution_share_shared move it more. The summary also says the deaths and illness "the water and sanitation avert", though sanitation is valued only inside unmodelled_benefits_adj. | story.ts drivers: time saved 34%, dvw_years 6%, dvw_evidence_adj 2%, attribution 2%; development_vs_cash not listed. | Name the third as "how much the water itself cuts diarrhoea" (dvw_evidence_adj, dvw_reduction) or UNICEF's share of the cost. Say "the water averts (with sanitation in the effects not modelled)". | none |
| 2 | low | presentation | story.questions | Two of the four questions ask about inputs that move almost none of the spread: years_exposed and emw_counterfactual_adj. The time-saved figure (34% of the spread) has no question. | story.ts drivers list | Replace them with "How much time does a new water supply save a family?" (@water.time_saved_consumption_share) and dvw_evidence_adj. | none |
| 3 | low | source | dvw_other_diarrhoea_mortality | A judgment anchored on "GBD 2021" with no URL or figures. Round 1's fix asked for regional GBD facts. | Row explainer | Add GBD 2021 all-age diarrhoeal death-rate facts for UNICEF's MENA, ECA and South Asia regions (vizhub.healthdata.org/gbd-results) and weight them by figure 2's counts. | about ±10% across its range |
| 4 | low | source | clm_wash_share | The unit cost behind the anchor ($30,000–80,000 a solar water system) is judged with no source. The "9.1 million users" are GARR's whole climate-resilient category, not only the solar systems. | Row explainer; GARR GA4 p. 16 | Cite a published unit cost (e.g. UNICEF Supply Division or a solar water pumping cost study) and say the 9.1M is the climate-resilient category. | ±5% |
| 5 | low | source | dvw_africa_people | 6.4 is ESAR 3.8 + WCAR 2.6, but the quoted sentence names only ESAR. | Figure 2 quote (in dvw_all_regions_people) | Quote figure 2's values ("ESAR 3.8, WCAR 2.6") and say the row is their sum. | none |
| 6 | low | presentation | (simulation) | The preflight's low: the stored simulation is out of date. | preflight | `npx tsx scripts/summaries.ts` | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| dvw_years (anchor) | https://www.rural-water-supply.net/en/resources/details/226 (PDF _ressources/documents/default/226.pdf) | verified | "Data from a number of stakeholders in Africa show that many handpumps ... are actually out of operation (see Figure 3)", figure 3 "Proportion of handpumps that are non-functional, for 20 selected countries"; supports "about a third", and the text says supplies "often fail before [their] planned design lifetime" |
| emw_durable_people, dvw_dev_people | GARR GA4 p. 14 | verified (round 1) | "19.3 million ... development-focused ... 15.2 million ... durable water solutions in humanitarian settings" |
| dvw_africa_people, dvw_all_regions_people | GARR GA4 figure 2 | verified (round 1) | "MENAR 16.5, ECAR 7.6, ESAR 3.8, WCAR 2.6, SAR 2.4, LACR 1.3, EAPR 0.5" |
| dvw_reduction | https://doi.org/10.1016/S0140-6736(22)00937-0 | verified (round 1) | table 1 RR 0.81 (0.70–0.94) |
| @unicef.uusa_revenue_fy2025 (new) | https://gt990datalake-rawdata.s3.amazonaws.com/EfileData/XmlFiles/202630309349300223_public.xml | verified | CYTotalRevenueAmt 835217861; contributions 830604668; net assets 191,995,177 → 441,767,149 |

## Drivers
(1) $missing_data_discount (shared slider); (2) @water.time_saved_consumption_share, a shared judgment and now about 55% of the result; (3) $uov_per_daly (shared); (4) dvw_years, a judgment with an RWSN reference class; (5) dvw_evidence_adj, a judgment anchored on GiveWell's 0.9. The model's own ranges give 0.052–1.63 jointly. At 0.32× the cause median the result needs no explanation. The single figure that would most improve the model is a sourced time saving per person for UNICEF's kind of supply (shared fact).

Re-stamped (28 Nov 2026): round-2 lows fixed without moving values: wording, sources, story questions, a reading row. Mechanical: headline unchanged, against 2ba901f0.
