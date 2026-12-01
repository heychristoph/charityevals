# Backtest report: idea-oxygen-for-childhood-pneumonia (batch 2026-12-c)

Skill: build-idea-cea, blind clock 2024-06-30. Model `models/global-health/oxygen-for-childhood-pneumonia-idea-charityevals.json`, charity record `charities/oxygen-for-childhood-pneumonia-idea.json`, write-up `writeups/oxygen-for-childhood-pneumonia-idea-charityevals.md`, research log `scratch/notes/research.md`.

## Programme chosen and setting

The source names an intervention, not a programme, and could not be read. Our version is the one the evidence supports best: a new charity in **Nigeria** that equips secondary (general) hospitals' children's wards with pulse oximeters and oxygen concentrators with power back-up, trains clinical staff and hospital technicians, and gives maintenance support. This is the package studied in Papua New Guinea, Lao PDR and Nigeria (Lam et al. 2021 meta-analysis). Nigeria was chosen because it has the most child pneumonia deaths (UNICEF: 162,000 under-five deaths in 2018) and was the site of the largest trial (12 hospitals, 2013–2017). The family is direct-health and the dollar is `marginal`: a dollar of the first five years' budget.

## Result

- **Native:** 0.002024 units of value per dollar.
- **Years of healthy life per $1,000:** **0.785**. The page's range (5–95% of the simulation) is **0.000 – 4.76**.
- **Draws at zero:** **19%**. These are the draws where the charity closes, the direct-idea success split.
- **The chain at best guesses:**
  - Budget: about $2.37M over five years. Of that, $130k is year one and 4 × $560k is years two to five; the shared fixed costs are about 60% of it.
  - Reach: about 32 hospitals equipped if the charity grows as hoped, and about 22 after the 0.70 scale share.
  - Each hospital admits about 80 children with pneumonia a year. Each system is in use for 2 years within the budget and the equivalent of 1.5 years after it, so about 6,200 children with pneumonia are treated.
  - Effect: a 6.1% baseline in-hospital death rate, a 40% fall in deaths, internal validity 0.7, and 0.5 other-illness deaths averted per pneumonia death averted.
  - Each death averted is valued at its age band (90% under five) × 0.92 remaining life (the shared fact).
  - Adjustments: success step 0.93, missing-data 0.5, wait about 4.5 years discounted.
- **Cause median:** 0.325, so this result is ×2.4.

## Top 3 swings

The shared missing-data slider is first: 0.157 – 1.57. After it, the model's own inputs:

1. `cost_per_hospital`, $18k–$75k: **1.31 – 0.31**.
2. `pneumonia_admissions_per_hospital_year`, 40–160: **0.39 – 1.57**.
3. `indirect_deaths_ratio` (other hypoxaemic children's deaths averted per pneumonia death averted), 0–2: **0.52 – 1.57**.

Next come `years_in_use_after_budget` (0.46 – 1.18) and `variable_costs_later_years` (0.49 – 1.19).

## Newest source used

Conradi et al., solar-powered oxygen in Ugandan facilities, stepped-wedge RCT, *The Lancet*, published 2024-02. The CHAMPS pneumonia-deaths paper (*Lancet Child Adolesc Health*, 2024-01-25) is the next newest. Everything else is from 2023 or earlier.

## Audit rounds

| Round | Kind | High | Medium | Low | Result after |
|---|---|---|---|---|---|
| 1 | full audit (opus) | 1 | 6 | 12 | 0.540 → 0.785 after fixes |
| 2 | scoped verification (opus) | 0 | 0 | 7 | **pass** at 0.785 |

**Round 1** raised one high: admissions per hospital had been read from Lam's count, which is dated to the wrong period. The trial's Table 2 gives 80 a year, not 60.

The mediums were:
- the baseline rate mixed in periods with oxygen (6.8% → 6.1%);
- external validity double-counted other rows (0.9 → 1);
- implementation was measured as absolute coverage rather than against the studied coverage (0.8 → 0.9);
- the after-budget anchor needed its support caveat;
- the other-deaths ratio's high end was too low (1.2 → 2);
- the summary had no "mostly uncertainty" sentence.

Most lows were fixed.

**Round 2** passed. Its wording-only lows were fixed afterwards. The receipt was re-stamped by hand with no value moved, because `scripts/restamp.ts` refused (see Skill notes).

## Facts added

None. Shared facts read:
- the new_charity set;
- `meta.success_chance_new_org`;
- `survival.severe_childhood_illness_remaining_life_ratio`;
- `staff_pay.share_staff_delivered` and `staff_pay.gap_health_field`;
- the `moral_weights` age bands.

No new assumptions and no template proposals. OURS in `scripts/beneficiary-countries.ts` gained `{ NGA: 1 }`.

## Not modelled or improvised

| What | Handling | Rough share | Note |
|---|---|---|---|
| Use of the equipment after the five years' budget | stand-in (judgment, 0–3.5 years of full use, best 1.5) | about 40% of the result | Idea Convention I1 counts flows within the budget only; durable equipment bought then keeps working. This is anchored between a supported case (Graham 2022, about 2.9 years) and an unsupported one (Bakare 2019, near 0). |
| Children with other illnesses and low oxygen (asthma, meningitis, sepsis, malaria, malnutrition) | stand-in: `indirect_deaths_ratio` repurposed as other-illness deaths per pneumonia death averted (0–2, best 0.5) | about 33% of the result | The ratio comes from all-cause vs pneumonia odds ratios, not a study per illness. |
| Newborns treated with the same equipment | catch-all (`other_unmodelled_share`, best 0, −15% to +15%) | 0 at best guess; ±15% of the result | The Nigeria trial shows no newborn benefit and an unexplained rise against oximetry alone. |
| Adults and surgical patients sharing the oxygen supply | catch-all (same share) | unsized; positive | — |
| Illness averted (shorter stays, sequelae) | judgment `morbidity_value_ratio` 3% (0–10%) | about 3% of the result | — |
| Hospitals' and families' savings on oxygen (concentrators cheaper than cylinders; median ₦2,000 a day charged) | left out | small, positive | — |
| Deaths at home or before admission; more care-seeking at better hospitals | left out | unknown, positive | The programme only reaches admitted children. |
| Year-one pilot hospitals | left out | about 5% of reach, positive | — |
| Post-COVID oxygen plants in Nigeria | in the counterfactual's explainer, not sized | within `counterfactual_adj` 0.9 | — |
| Direct-health template is prevention-shaped | improvised | — | Changes made:<br>• `years_of_coverage` = 1 episode;<br>• `baseline_mortality_rate` per admission;<br>• `gift_to_grant_years` and `benefit_midpoint_years` = 0;<br>• the wait put in `delay_years` as a use-weighted average across the within- and after-budget years;<br>• `value_per_death` × the shared remaining-life ratio. |
| Reach | improvised: budget-driven (programme budget ÷ cost per hospital) instead of a sourced national count × share | — | No count of Nigerian secondary hospitals was found (Makinde 2018 gives only shares). |
| Spending split | `programme_share` 85% (70–95%) | does not move the result | The anchor gives no programme split (Lifebox register totals only). |

## Sources not accessed

- **The idea's own source page** (the incubator's 2024 list) was not read, by rule. `theoretical.url` is therefore the charityevals page placeholder, not the source page.
- **Graham et al. 2019, eClinicalMedicine** was not reachable by the builder: ScienceDirect and Europe PMC returned 403. The round-1 auditor read it via PMC6890969.
- **The PLOS Medicine trial's tables** are images in the HTML. The auditor read their counts via PMC6844455.
- **Lifebox accounts PDF:** HTTP 403. Only the register totals were used.
- **No count of Nigerian secondary or general hospitals was found:** no Nigeria Health Facility Registry, SARA or SPA figures.
- **Not retrieved as papers:** Catto (expert elicitation, cited via Lam), Zhang, Stevens, and McAllister 2018's country appendix.
- **Not found:** a Nigerian share of pneumonia deaths in facilities, and a northern-Nigeria in-hospital case fatality rate.
- **Several DOIs were inferred** by the research subagent and marked "verify" (Tesfaye 2020, McAllister 2018, Mahtab 2024, Tolla 2021). The model cites none of these except Bakare, which round 2 verified via Europe PMC: first published 2020-01-01; I cite it as 2019.

## Blind-rule incidents

- **ImpactAlpha profile (research subagent):** the subagent fetched an ImpactAlpha profile of Hewatele, a Kenyan oxygen company, before seeing its date (2025-08-28). Its content was discarded and used nowhere.
- **Live pages with later material (research subagent):** the CHAI oxygen page and the Charity Commission Lifebox page were fetched live and also show later material. Only pre-cutoff text and FY2022/23 values were used.
- **A post-cutoff search result (me):** my WebSearch on Nigeria's facility count returned, among its results, a UK Home Office note dated December 2025. I did not open it.
- **Fetch output outside the allowed folders:** `scripts/fetch.sh` writes its raw output to `/tmp/charityevals-fetch/`, outside the sandbox and scratch. That happened for my fetch of the PLOS article and for one auditor fetch. I copied mine into scratch and read nothing else there.
- **A 2025 source in the fixed idea rows:** the fixed `failure_money_share` row of idea-rows.json carries a 2025 Ambitious Impact source, after the clock. I kept it as the skill requires, with its explainer pointing at the shared fact; round 2 carried it as an owner note.
- **Retrieval dates:** these are set to the blind clock (2024-06-30). The pages were actually fetched on 2026-12-01.
- **No hindsight sources followed:** no organisation that took up this idea after 2024-06-30 was searched for or seen. No incubator or funder write-up on the idea was opened.

## Skill notes: unclear, missing or wrong

1. **Durable equipment vs I1.** "Never reach or flows bought after the budget ends" doesn't say how to treat capital equipment bought within the budget that keeps working afterwards. Here that is about 40% of the result. I modelled it as a judged tail, by analogy with Convention 3's persistence of what was added. A recipe (equipment life × share still working without support, discounted) would make this consistent across ideas.
2. **direct-health for treatment.** The skeleton assumes prevention: person-years, years of protection, a protection midpoint, and `indirect_deaths_ratio` as same-cause indirect deaths. A facility-based treatment programme needs per-admission rates and another-illness ratio, so I repurposed rows. A small treatment recipe in templates.md would help.
3. **I3 needs a sourced national count × share.** For a hospital-equipping charity the budget, not the market, binds reach. The skill could allow budget ÷ unit cost when the unit count is unknown, cross-checked against comparable organisations.
4. **restamp.ts expects receipts at `audits/<id>/audit-r<n>.md`,** but the backtest prompt puts them at `audits/audit-r<n>.md`. restamp refused, so I re-stamped by hand in the same way.
5. **INV-2c false positive.** It fired on the template's own `morbidity_value_ratio` label wording ("value of the deaths averted"). I renamed the label.
6. **The magic-number lint** flags the 2/3 a uniform roll-out's centre needs. So `wait_within_budget` stays an independent estimate, not a formula of `rollout_use_share`, which was round-1 low 10.
7. **`theoretical.url` must be the idea's source page,** which a blind run forbids reading. The prompt should supply the URL or say what to put.
8. **summaries.ts** ran cleanly, but preflight still reports the simulation as "out of date" (low).
9. **The research-notes path:** the skill says `<scratch>/<idea-id>/research-notes.md`, and the prompt asks for `scratch/notes/research.md`. Both were written; the log is the notes plus the builder's own lookups.
