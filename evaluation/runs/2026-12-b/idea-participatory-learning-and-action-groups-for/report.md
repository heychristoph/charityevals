# Backtest report: idea-participatory-learning-and-action-groups-for (batch 2026-12-b)

Skill: build-idea-cea (blind; today taken as 2024-06-30). Model `participatory-learning-and-action-groups-for-idea-charityevals`.

## Programme chosen and setting

The idea is women's groups practising participatory learning and action for maternal and newborn health. The idea's source was not read (blind rule) and the prompt names no setting, so both the setting and one adaptation are our choices.

- **Who and what:** a new charity's local facilitators run monthly women's groups through the meeting cycle: identify problems, plan and act with the community, then evaluate. Each group serves about 600 people, the design (450 to 750 people per group, at least 30% of pregnant women taking part) that the trials' effect rests on.
- **Where:** rural communities of one state in North West Nigeria. The zone has Nigeria's highest neonatal mortality (46 per 1,000, DHS 2018) and 16% facility births. Those are the conditions where community approaches cut deaths most (Hanson 2017: control NMR of 44 or more, RR 0.75; 10% or fewer facility births, RR 0.77).
- **Why not India:** a high-NMR Indian state such as Uttar Pradesh or Bihar has 76% to 83% facility births, where the effect was smaller. Indian governments, with Ekjut, already scale these groups.
- **The adaptation:** a men's group runs beside each women's group, as the only programme found in the zone did (the INSPIRING trial in Jigawa, 2021 to 2022). This was added after audit round 1 and doubles field costs.
- **Family and dollar:** direct-health with the idea rows. The dollar is a dollar of the new charity's five-year budget, $2.37M at the defaults. It goes through the direct-idea success split, with survival drawn as one event and the shared chance on reach.

## Result

| What | Value |
|---|---|
| Native unit | 0.004613 units of value per dollar |
| **Years of healthy life per $1,000** | **1.79** |
| Page range (5% to 95%) | 0.00 to 6.99 |
| Share of draws at zero | 20% (the charity closing) |
| Model's own joint range (shared figures at best) | 0.09 to 13.4 |
| Before the audits | 1.99 |

The audits moved the result in two places:

- **Counterfactual set to 1:** +5%.
- **Men's groups added and implementation re-anchored:** −20% and +8%.

How the default case breaks down:

- **Births reached:** 28,090 in the areas covered, over the four years after set-up, after the scale share. That is about $84 per birth.
- **Deaths averted after all adjustments:** 94, of which 91% are newborns and 9% mothers.
- **Shares of the result:**
  - Newborn deaths: about 66%.
  - Maternal deaths: about 9%.
  - Supplementary shares: about 17%, almost all the shared treatment-costs-averted figure.
  - Illness: about 7%.
  - Stillbirths: about 3%.

## Top swings

These come from the tornado. The shared missing-data slider (0.36 to 3.58) comes first, ahead of all three:

1. **`external_validity_adj`** (judgment, 0.4 to 1): 0.95 to 2.39. Most trials were in South Asia, the Africa trials were weaker (Hanson: sub-Saharan Africa RR 0.95), and there is no West African neonatal result.
2. **`cost_per_group_year`** (judgment, $150 to $1,000, best $300): 2.24 to 0.92.
3. **`population_covered_full_size`** (judgment, 150k to 600k, best 300k): 1.12 to 2.55. It sets how far the shared fixed costs are spread. `implementation_adj` (0.5 to 1) is close behind at 1.12 to 2.24.

## Newest source used

- **Ekjut, Annual report 2021-2023:** posted 2024-05-28 (the PDF sits in a 2024/06 upload folder; the page post is dated 28 May 2024). It is cited for who runs PLA groups at scale (Indian states).
- **Newest peer-reviewed sources:**
  - Haghparast-Bidgoli et al. 2023 (FLAG costs, 2023-06-29): in the research notes, not a model input.
  - Pulkki-Brännström et al. 2021: a model input.
  - Nair et al. 2021: a model input.
  - King et al. 2022 (INSPIRING protocol): a model input.

## Audit rounds

| Round | Auditor | Verdict | High | Medium | Low |
|---|---|---|---|---|---|
| 1 | opus, full | fix needed | 1 | 1 | 6 |
| 2 | opus, scoped | fix needed | 0 | 1 | 3 |
| 3 | sonnet, scoped (text only) | **pass** | 0 | 0 | 0 |

**Round 1 high:** `counterfactual_adj` was 0.95 as a general allowance naming no programme, against I8 and normalization 2.9. It is now 1.

**Round 1 medium:** the model and write-up claimed no PLA programme or trial in Nigeria, which was wrong. The INSPIRING cluster RCT ran in Kiyawa LGA, Jigawa, in 2021 to 2022 (protocol: Trials, January 2022). The text was corrected, and the programme adopted INSPIRING's men's groups.

**Round 1 lows:** all fixed. Implementation was re-anchored on the internally valid effect (0.8). The cost high end was widened to $1,000 and the Sinha figure corrected to about $340 a year. The population-per-group high end was narrowed to 800. Several citations and quotes were corrected.

**Round 2 medium:** the summary, story and charity record did not name the men's groups as our adaptation. Fixed.

**Round 2 lows:** fixed. Stale write-up text, the variable-costs explainer, and the missing sources.

**Environmental low:** the preflight's "simulation out of date" line can't be cleared, because `scripts/summaries.ts` needs a git repository and the sandbox is not one.

Stop rule met at round 3 (no high or medium open). Model-sha of the passing round: a5a43779ea61c0cf8a57f83ba4cd2b60481d3576e87e3e447fc5a627bf4f3ee9.

## Facts added

**facts/newborn_care.json** (Convention I7):

| Fact | Value | Source |
|---|---|---|
| `pla_womens_groups_neonatal_or_high_coverage` | 0.67 (0.59 to 0.74) | Prost 2013 |
| `pla_womens_groups_maternal_or_high_coverage` | 0.45 (0.17 to 0.73) | Prost 2013 |
| `pla_womens_groups_stillbirth_or` | 0.91 (0.79 to 1.03) | Prost 2013 |
| `pla_womens_groups_morbidity_share` | 10% (3% to 20%), a judgment | WHO GHE YLD shares |

**facts/nigeria.json** (all from the Nigeria DHS 2018 unless noted):

| Fact | Value | Note |
|---|---|---|
| `neonatal_mortality_north_west_dhs_2018` | 0.0455 (0.0403 to 0.0508) | Table B.7 |
| `neonatal_mortality_dhs_2018_0_4` | 0.039 | |
| `neonatal_mortality_dhs_2018_5_9` | 0.034 | |
| `neonatal_mortality_igme_2021` | 0.035 (0.025 to 0.049) | UN IGME 2022 report |
| `stillbirths_per_pregnancy_north_west_dhs_2018` | 0.0213 | |
| `crude_birth_rate_rural_dhs_2018` | 0.042 | |
| `maternal_mortality_ratio_dhs_2018` | 0.00512 (0.00447 to 0.00578) | |
| `north_west_population_share_dhs_2018` | 0.312 | Context only, not on the result's path |

**Other files:**
- `scripts/beneficiary-countries.ts`: OURS entry `{ NGA: 1 }`.
- `charities/participatory-learning-and-action-groups-for-idea.json`: the charity record.
- `writeups/participatory-learning-and-action-groups-for-idea-charityevals.md`: the write-up.
- No inventory/ideas list exists in the sandbox, so no list row was updated.

## Sources I could not access

- **WHO 2014 recommendation on community mobilisation through facilitated PLA groups:** the iris.who.int page is JS-rendered and the PDF link returned a stub. Its conditions were taken from Prost 2013 and from secondhand quotes (Nair 2021, Seward 2017).
- **Prost 2013 tables and appendix** (per-trial coverage, early versus late neonatal split): the PMC copy showed a bot check, which was not bypassed. The text came from Consensus full text, and per-trial coverage from Pulkki-Brännström 2021.
- **UN IGME 2023 report** (2022 estimates, March 2024): not retrieved. The 2022 report (2021 estimates, January 2023) was used.
- **WHO/UN MMEIG maternal mortality estimates 2000-2020** (February 2023): the UNICEF xlsx returned HTTP 403. The model uses the DHS 2018 national MMR plus a judged North West multiplier (1.2, range 1 to 1.8).
- **UN WPP 2022 population file:** HTTP 404, so no population count of the North West enters the model.
- **Organisations' budgets:** Charity Commission register pages and the budgets of MIRA, Women and Children First, the Bangladesh Perinatal Care Project and MaiMwana were JS-rendered or not found. Ekjut's accounts were the only comparable organisation's budget found.
- **World Bank API:** serves a post-cutoff revised series, so it was not used.

## Blind-rule incidents

- **Round 1 auditor:** a Consensus result listed the INSPIRING trial's results paper (Lancet Global Health, October 2024). The auditor did not open it, and only the January 2022 protocol was read. Nothing from the results entered the model; it states the trial's results were unpublished at the cutoff.
- **Research subagent:** an Ekjut homepage snapshot with post-cutoff content ("100,000 women") was seen and not used. The Ekjut annual report PDF's exact upload date is unclear (folder 2024/06, page post dated 2024-05-28); it was treated as within the cutoff.
- **Builder:** no incubator, funder or evaluator page on the idea, no charityevals.org page, and no git history was read.
- **Dates:** sources' `retrieved` dates are the real retrieval date (2026-12-01), while `source.published` is 2024-06-30. As a result, the site's estimate-age step treats the model as 2.5 years old, and `estimate_age_discount` lowers the default result. See the skill issues below.

## Not modelled or improvised

| Item | Handling | Rough share | Direction |
|---|---|---|---|
| Deaths averted after the five years counted (groups that keep meeting: 80% of Makwanpur's groups met a year after support ended; or government take-up) | left out (I1) | not counted; perhaps +20% to +50% if half the groups ran two more years | up |
| Men's groups' own effect | stand-in | they double field costs (−20% of result) but add no effect of their own: the effect is the women's-group trials'; how far the adapted design carries is inside `external_validity_adj` | either |
| West African effect | stand-in | `external_validity_adj` 0.75 (0.4 to 1) carries South Asian and Malawian trials to North West Nigeria; swings the result 0.95 to 2.39 | either |
| Maternal deaths | partial | about 9% of result; the trials' 55% fall counted at 40% of itself (`maternal_effect_validity_adj`, 0.1 to 1) because the Jharkhand scale-up found none | either |
| Illness (maternal and newborn) | stand-in | about 7% of result, a shared share of the deaths' value (new fact, judgment); no trial measured it | up |
| Treatment costs averted | shared catch-all | about 15% of result (the shared GiveWell 20%) | up |
| Effects on older children, later development and earnings; women's empowerment | catch-all | `other_unmodelled_share` +2% (−5% to +10%), about 1.5% of result | small |
| Women's and volunteers' time; any rise in care-seeking costs | catch-all / left out | in `other_unmodelled_share`; beneficiaries' time is not costed by convention | down, small |
| Maternal mortality in the North West | stand-in | a judged 1.2× (1 to 1.8) on the DHS national MMR, because the WHO/UN estimate could not be fetched | either, small |
| Neonatal mortality today | stand-in | IGME 2021 national × the North West's ratio to the national rate in DHS 2018 | either |
| Year-one effect | improvised | no births counted in the set-up year (`setup_years`, 0.75 to 1.5); the trials' pooled effects include the groups' first months, so no further lag | either |
| Reach scale count (I3) | stand-in | reach is a judgment anchored on trial implementers' coverage (87k to 243k people), not a sourced count × share; the North West zone's population (31% of Nigeria's, DHS) is context only | either |
| `programme_share` | improvised | judgment 0.85 with no small-charity accounts as anchor; it does not move the result (the whole budget is the cost) | none |

## What was unclear, missing or wrong in the skill

1. **`variable_costs_later_years`:** idea-rows.json types it as a judgment, but I2 says it comes from unit costs at the reach assumed. I made it a formula (groups × cost per group), and the lint accepted it. The skill could say that a formula from unit costs is preferred.
2. **I3 asks for a sourced count of units × a share reached.** Where the scale is not binding (a zone of tens of millions), the share is a tiny number and the real judgment is the size a small team reaches. The skill could allow reach as a judgment anchored on comparable organisations when the scale is clearly not binding.
3. **Backtest dates:** with `source.published` set to the simulated today (2024-06-30) and real retrieval dates, the site treats the model as 2.5 years old. This applies the estimate-age discount and shows "The source analysis is about 2.5 years old". The skill and prompt don't say which `published` date a blind backtest should use; the discount biases the result down by up to about 20%.
4. **`scripts/summaries.ts` fails in the sandbox** (not a git repository), so the preflight "simulation out of date" low can't be cleared. make-sandbox could init a git repository.
5. **Audit file path:** the prompt names `audits/audit-r<n>.md`, while build-cea step 4 names `audits/<id>/audit-r<n>.md`. I followed the prompt.
6. **Neonatal deaths in the template:** direct-health's `value_per_death` uses age bands from under-five up, with no neonatal band. A newborn programme has to rewrite it with `@moral_weights.givewell_neonatal`. The template or templates.md could give the maternal-and-newborn recipe: neonatal and 15-49 weights, and `share_under5` meaning "newborn share".
7. **Adapting the programme:** the skill covers "another version only with the reason in the write-up and the summary naming it as ours". It doesn't say whether adapting the delivery to the setting (here men's groups, from a local trial's design) counts as "another version". The round 2 auditor treated it so.
8. **INV-2c:** a typed `morbidity_value_ratio` is flagged as "the evaluator's own" in a charityevals model. The fix (a new shared fact) works, but the message reads oddly for an own build.
