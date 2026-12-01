# Audit: wheat-flour-iron-fortification-charityevals, round 1

**Not independent.** This agent had no tool to start a subagent, and the coordinator said to run the audit-cea skill as a fresh pass itself and log it as not independent. The pass followed audit-cea SKILL.md, references/checklist.md, references/idea-models.md and build-cea's common-misses.md against the model, write-up and preflight output. The author and the auditor are the same agent.

Result: 0.002542 uov/$ = 0.6674 years of healthy life per 1,000 dollars (range 0.000–3.217, 22% of draws at or below zero, as audit-model prints them); cause median 0.3218 (×2.1). The headline includes the site's estimate-age discount: `source.published` is 2016-06-30, the blind run's date, so it counts as about ten years old (estimate_age_discount 0 gives 1.105). Verdict: fix needed.
Model-sha: 33897f9323233f8ef70662b1ddef405ab0ca934126f1b3dc539c46431a663e6f
Rules: 0.5.8
Scope: an idea with no accounts: the programme chosen is the incubator's description (a charity supplying premix, equipment and technical help to Indian wheat flour mills), placed at roller mills in the north and paying for the premix itself, over the shared five years.
Preflight: pass (audits/preflight-r1.txt; only low lines: stale-fact warnings from the blind date, and generated summaries not rebuilt).
Previous round: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | value_per_death, share_under5 | The infant deaths from neural tube defects are valued at the under-five weight (116.3 uov), but almost all of them are neonatal or post-neonatal, bands the site values separately (`@moral_weights.givewell_neonatal` 84, `givewell_age_post_neonatal` 100.7). Deaths must be valued at their own age band (normalization.md 2.7). | Blencowe 2010, Table 1: anencephaly ends in "a stillbirth, a neonatal death or occasionally a post-neonatal death"; the model's own explainer says the deaths are "babies in their first year". | Add a ranged judgment `ntd_death_share_neonatal` (0.8, 0.6 to 0.95, anchored on Blencowe's Table 1 and Table 3, neonatal deaths of the order of all live-born cases) and set `value_per_death = (ntd_death_share_neonatal * @moral_weights.givewell_neonatal + (1 - ntd_death_share_neonatal) * @moral_weights.givewell_age_post_neonatal) * $life_value_multiplier`; keep share_under5 = 1 with its explainer pointing to the finer bands. | about −3% (deaths are about an eighth of the modelled value; their value falls by about 26%) |
| 2 | medium | presentation | write-up | "What drives the result" says births with neural tube defects prevented are "about a fifth" of the value; at the defaults deaths and stillbirths are about 14% (deaths 493 + stillbirths 158 of 4,517 uov before the supplementary shares), anaemia 56%, earnings 29%. The write-up also types row values ("The model keeps 60%, from 30% to 90%") instead of placeholders, and "flour that would have been fortified anyway ({{row:counterfactual_adj}})" now renders 100%, which reads as if everything would have been fortified. | audit-model's outcome rows; docs/prose-numbers.md | Say "anaemia averted is over half, later earnings more than a quarter, neural tube defects prevented about a seventh"; replace the typed 60% and range with `{{row:iron_flour_vs_trials}}` and `{{range:iron_flour_vs_trials}}`; reword the counterfactual clause as "no other organisation's work on these mills is subtracted ({{row:counterfactual_adj}} counted)". | none (text) |
| 3 | low | presentation | story.questions | The story's questions include anaemia_prevalence_buyers and organisation_success, which are not among the tornado's top inputs, and leave out flour_tonnes_per_mill and flour_kg_per_person_year, the largest model inputs after the shared sliders (docs/story.md: the 3–7 inputs that move the result most). | tornado above | Questions for flour_tonnes_per_mill, share_of_mills_partnered, flour_kg_per_person_year, implementation_adj, iron_flour_vs_trials, iq_gain_lasting_share. | none |
| 4 | low | source | mill_support_cost_per_mill | The source title cites "Table 7" for the micro-feeder and laboratory lines; the passage found is the Zambia costing table, and Table 7 is the paper's cost summary by country. | Consensus full-text excerpt of Fiedler et al. 2013 | Cite "the Zambia costing table" rather than Table 7. | none |
| 5 | low | source | delay_years, theoretical.url | delay_years cites the site's own skill convention as its source, and theoretical.url points at charityevals' own page because the incubator's idea page may not be read in this blind run. | model | delay_years: cite the shared new-charity figures (facts/new_charity.json, first year a pilot) as the anchor in the explainer, keeping the judgment; theoretical.url: replace by the incubator's page when the idea list is filled in outside the blind run. | none |
| 6 | low | sensitivity | flour_mills_india | A point value for "about 1,000" mills; the state counts (Haryana 65, UP over 140, MP about 50) suggest the number of working mills could be lower. It only sets the base for share_of_mills_partnered, whose range carries the uncertainty in mills reached. | World-Grain; Business Standard 2012 | Leave the point value (the reach uncertainty is in the share), or give it 800–1,200; no effect on the default. | none at the default |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @fortification.ntd_reduction_folic_acid_flour | https://doi.org/10.1093/ije/dyq028 | verified | full text: 46% (37–54), eight before-and-after studies |
| @fortification.anaemia_reduction_iron_fortified_food | https://doi.org/10.3945/ajcn.111.031500 | verified | abstract: RR 0.59 (0.48–0.71) |
| @fortification.iq_points_iron_anaemic | https://doi.org/10.1186/1475-2891-9-4 | verified | abstract: 2.5 (1.24–3.76) |
| @india.ntd_per_birth | https://doi.org/10.1371/journal.pone.0118961 | verified | 4.5 (4.2–4.9); judgment 3.5 explained |
| @india.ntd_liveborn_share | https://doi.org/10.1002/bdra.23153 | verified | 1.3 and 1.7 per 1,000 |
| @india.crude_birth_rate_2013 | SlideShare copy of SRS Bulletin Sept 2014 | verified (copy) | 21.4 / 22.9 / 17.3; to check against the Registrar General's PDF |
| flour_mills_india, flour_tonnes_per_mill | https://World-Grain.com/articles/9836-focus-on-india | verified (summary) | "about 1,000 medium to large flour mills", 10–12 Mt wheat; undated (c. 2013) |
| flour_kg_per_person_year | https://scroll.in/article/670473/scroll_in | verified (summary) | rural 4.3, urban 4, UP about 7 kg/month |
| share_of_mills_partnered | https://doi.org/10.1177/15648265120334s302 | verified | 143 mills, 6.5 Mt in 2011 |
| premix_cost_per_tonne | https://doi.org/10.1177/15648265120334s310 | verified | $0.54–2.17/MT; +155–343% for NaFeEDTA |
| mill_support_cost_per_mill | https://doi.org/10.1111/nyas.12266 | verified | $2,562 and $1,200 per plant a year (finding 4 on the table cited) |
| implementation_adj | https://doi.org/10.9745/ghsp-d-15-00171 | verified | 45% adequately fortified; Egypt 95% |
| anaemia_prevalence_buyers, anaemia_moderate_share, anaemia_severe_share | https://www.dhsprogram.com/pubs/pdf/OD56/OD56.pdf | verified (summary) | 70/55/24%; severity splits; direct download refused (proxy 403), read through WebFetch |
| share_aged_5_14 | https://ceicdata.com/en/india/census-population-by-age-group | verified (copy) | 21.4% |
| fixed_costs_at_scale explainer, programme_share | https://projects.propublica.org/nonprofits/organizations/830396815 | verified | $576,059 (FY2012) to $931,703 (FY2014) |

## Drivers
1. missing_data_discount (shared slider): the idea is thin throughout, as it must be.
2. flour_tonnes_per_mill (judgment, anchored on the sector's tonnes per mill).
3. share_of_mills_partnered (judgment, anchored on Egypt's 143 mills and Zambia's 33).
4. flour_kg_per_person_year (estimate, NSS 68th round).
5. implementation_adj (judgment, Luthringer 2015).

The judgments are anchored and ranged as wide as their reference classes. What would most improve the model: a count of northern roller mills with their atta output, and an Indian survey of anaemia and neural tube defects in households buying packaged flour.

Checklist notes (no finding): success counted once (the shared split; no second "may not get going" cut); five years' budget against years two to five of reach; reach scales with the variable costs (premix and mill support are formulas of the mills reached); no founders' or funders' alternatives subtracted; no incubator CEA or other model's result used; counterfactual_adj 1 with no named work on these mills (I8); illness counted once (anaemia in DALYs, morbidity_value_ratio 0, NTD survivors' disability only in other_unmodelled_share); the reversible part of anaemia's cognitive deficit is in the disability weight and only a lasting share of the IQ gain is valued (Vos 2012).
