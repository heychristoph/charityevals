# Backtest report: idea-crime-cbt (batch 2026-12-b)

Skill: build-idea-cea. Blind date 2024-09-30. Model `models/global-health/crime-cbt-charityevals.json` (template `domestic-services` plus the idea rows), charity record `charities/crime-cbt.json`, write-up `writeups/crime-cbt-charityevals.md`.

## Programme chosen and setting

The idea's own write-up is an incubator report, which the blind rules forbid, so the delivery is ours (and the summary and write-up say so). In our version, a new charity in Brazil runs 8–10-week group CBT courses on the Liberian (STYL) and Chicago (Becoming a Man) model: about 18 adolescents a group, two trained facilitators, three sessions a week. The participants are adolescents serving community socio-educational sentences (assisted liberty or community service; 101,799 nationally in 2023), referred by the municipal social-assistance centres (CREAS) in one or two high-homicide states (Bahia, Ceará). Why this group: it is the population the evidence fits best (people who have already offended, at high risk of reoffending), and the existing referral channel can reach it.

The chain:
- Killings averted: the participants' own homicide perpetration, plus part of their own homicide risk.
- Custody averted: the deaths it causes and the life satisfaction it takes, with the site's shared side effects for families and earnings.
- Everything else is in one judged net share (`ue_other`).
- All bridged into healthy years through the domestic-services bridges.

## Result

- **Native unit:** 3.453e-5 DALYs per dollar. The native and output rows coincide; donor share is 1.
- **Years of healthy life per $1,000:** **0.0312**, range 0.000 to 0.218 (5% to 95%). **26% of draws are at zero or below.** That is the charity closing (about 20%) plus draws of the shared CBT effect near its low end of 0.
- **Budget and reach:** the five-year budget is about $1.98M, and about 1,135 participants are reached if the charity keeps going.
- **Effect per participant:** 0.0049 deaths averted before adjustments; total_adj is 0.25.
- **Where the result comes from:** about 51% killings averted, about 49% custody averted.
- **Against the cause median:** 0.096× (0.326). The audit traced this gap to the shared fixed costs (cost per participant about $1,745, against $350 for the course itself), the small per-participant effect and the adjustments.

## Top 3 swings (tornado, years per $1,000)

1. `@crime.cbt_offending_reduction` (new shared fact), 0 to 0.45 → 0.000 to 0.056.
2. `$missing_data_discount`, 0.1 to 1 → 0.006 to 0.062.
3. `@crime.cbt_effect_years` (new shared fact), 1 to 6 → 0.016 to 0.087.

Next: `share_reached_per_year`, `homicides_committed_rate`.

## Newest source used

- **Newest that feeds the model:** Fórum Brasileiro de Segurança Pública, Anuário Brasileiro de Segurança Pública 2024, published July 2024.
- **Cited in an explainer only:** the PIA Pelotas trial (Prevention Science, July 2024).
- **Next newest:** Atlas da Violência 2024 (June 2024).
- **Seen but not used:** the Campbell update protocol (Smith et al., 31 July 2024), which has no results.

## Audit rounds

| Round | High | Medium | Low | Notes |
|---|---|---|---|---|
| 1 (full, opus) | 3 | 5 | 8 | All highs and mediums fixed (details below). Result went from 0.0242 to 0.0312. |
| 2 (scoped verification, opus) | 0 | 0 | 4 | **Pass**, Model-sha 71cf3197…. |

Round 1 fixes:
- Dropped the publication-bias cut, because the review finds none. The trial-quality question moved into the shared effect's low end of 0, anchored on Beaudry 2021.
- Corrected the reach anchors.
- Read the shared incarceration side effects. This was done in-unit, because the auditor's mixed-unit share failed INV-10.
- `implementation_adj` changed from 0.75 to 0.9, removing a double cut.
- `counterfactual_adj` changed from 0.9 to 1.
- Custody deaths now use Brazil's remaining life at 17 (56.5 years, IBGE 2022).
- `cbt_victimisation_link` changed from 0.3 to 0.2, with Liberia's 13-against-4 violent-death count.
- The summary now says "our version".

Round 2 lows:
- **Fixed:** the write-up's "Not modelled" line, a value-preserving text-only change in the write-up; the model file is unchanged since round 2.
- **Not fixed:**
  - the `deaths_averted_per_person` label;
  - the custody gap share (0.45 → 0.5);
  - anchoring the low end (48) of the new remaining-life fact;
  - stale `generated/distributions.json`.

  The first three would change the model or fact file after the passing receipt. `scripts/restamp.ts` needs git history, and the sandbox isn't a git repo, so they are listed for the owner. `scripts/summaries.ts` couldn't refresh the generated files for the same reason.

## Facts added

- **`facts/crime.json` (new):**
  - `cbt_offending_reduction` 25% (0–45%)
  - `cbt_effect_years` 2 (1–6)
  - `cbt_victimisation_link` 20% (0–60%)
- **`facts/brazil.json`:**
  - `homicides_2022` 46,409
  - `homicide_rate_young_men_2022` 86.7 per 100k
  - `adolescents_open_measures` 101,799 (2023)
  - `remaining_life_men_17_2022` 56.5 (48–58)

Other changes:
- **Waivers:**
  - INV-13 household-size: a one-person service.
  - shared-fact-pair: `ue_other` 0.12 coincides with a Red Cross model's figure.
- **Beneficiaries:** a `BRA` entry in `scripts/beneficiary-countries.ts`.
- **Template proposal:** `.claude/skills/build-cea/templates/proposals/2024-09-30-domestic-services-middle-income-one-person.md`. The two medium lints, `household_size` = 1 and `consumption_mean` not `@united_`, are false positives for a one-person service in Brazil.

## Sources I could not access

- **The incubator's idea write-up and CEA:** forbidden by the blind rules and not read. So `theoretical.url` points to `https://charityevals.org/crime-cbt` as a placeholder, not the idea's real source page. The owner should set the real link.
- **Campbell review DOI page:** returned 403. The review was read through Consensus's open-access copy.
- **WSIPP Becoming a Man page:** seen in search results only, not opened.
- **Salario.com.br psychologist pay:** search summary only. No pre-cutoff CAGED wage data was found, so the course cost per participant is a judgment.
- **Not retrieved:**
  - Fica Vivo! cost and reach (Cedeplar TD 336, 2008);
  - Fight for Peace Brazil accounts;
  - NEPI budgets;
  - homicide or arrest rates for Brazilian adolescents on community sentences. The nearest figure is Liu et al. 2021 for detained boys, which the auditor found.
- **Beaudry 2021 pooled OR:** the research subagent didn't extract it; the round-1 auditor read it (OR 0.87, 0.68–1.11).

## Blind-rule incidents

- **Post-cutoff pages in search results:** none was opened. They were:
  - Atlas 2026;
  - Anuário 2025/2026 press coverage;
  - a Fight for Peace 2023 report uploaded in 2026;
  - UN Liberia 2025 newsletters;
  - an MPTF 2025 project document.
- **Search summaries leaked a few post-cutoff facts:** Atlas 2026 youth figures and NEPI scale goals. They were not used.
- **One wrong guessed URL:** NBER w30826, an unrelated 2025 revision. It was fetched and discarded, with no numbers taken.
- **Audits:** none of the auditors saw an incubator or funder report, an organisation running the idea, or charityevals.org.
- **Unread on purpose:** the shared `failure_money_share` row's source, a 2025 incubator sheet. It is site infrastructure and was copied verbatim.

## Unclear, missing or wrong in the skill

- **No family for crime and violence:** `domestic-services` fits the chain (deaths, WELLBYs, uov), but its lint assumes a rich country (`@united_`) and a household (`@household_size.`).
- **`reach_factor_into` in idea-rows.json** has no entry for domestic-services. I applied `scale_share_if_running` to `households_reached`.
- **`programme_share`:** the recipe (I2, step 4) names it, but it is not among the rows of idea-rows.json.
- **No crime or homicide shared figures existed:** no perpetration rate, victimisation link or CBT effect. I7 covers adding them, but the family docs give no recipe for "deaths averted through crime averted" or for the overlap between custody deaths and homicide risk.
- **`$uov_per_daly`:** the audit skill's suggested mixed-unit share for side effects (`custody_value_share` reading `$uov_per_daly`) fails INV-2b/INV-10. The site needs a stated recipe for shared side effects that are shares of one branch in a multi-unit model. Applying them inside each unit's own rows (as innocence-project does) works.
- **Restamping a passing round** after value-preserving fixes needs git, so it can't run in a blind sandbox.
- **No idea list:** the sandbox has no `inventory/ideas-*.md`, so no idea-list row was updated.
- **`theoretical.url`** requires the source page, which a blind run can't read.

## Not modelled or improvised

| What | Handling | Rough share | Direction |
|---|---|---|---|
| The participants' homicide perpetration and victimisation rates | Stand-in: judgments anchored on national rates, US and Liberian high-risk groups, and Liu 2021 for detained boys | ~51% of the result | Either way |
| CBT's effect on homicide | Stand-in: the fall in offending overall; no trial measures homicide, and Liberia's violent deaths were higher with therapy alone (n.s.) | All of the killings part (~51%) | Either way |
| Deaths caused by custody in Brazil | Stand-in: shared New York parolee figure (2 life-years per prison-year) over a Brazilian 17-year-old's remaining life | ~49% of the result | Probably understated (Brazilian custody is deadlier) |
| Overlap between custody deaths and the participants' own homicide risk | Left out | Small | Lowers |
| Non-fatal injuries, victims' fear, thefts and robberies beyond the transfer, schooling and mental health, minus drug-market replacement and peer-grouping risk | Catch-all `ue_other` | +12% of modelled value (−10% to +45%) | Net raises |
| Families and earnings after custody | Shared side-effect shares on the custody value | About +12% of the custody half | Raises |
| Course cost per participant (Brazilian pay) | Judgment, no pay survey reached | Variable costs ~30% of the budget | Either way |
| Reach | Judgment (0.5% of the national open-measure caseload a year, about a tenth of Bahia's and Ceará's) | Scales the result | Either way |
| Programme share of budget | Judgment, no comparable accounts | No effect on the result | — |
| First year's pilot cohort | Left out | Small | Lowers |
