# Backtest report: idea `structured-pedagogy-and-lesson-plans` (batch 2026-12-c)

Run as of 2024-02-29 under the blind rules, with the build-idea-cea skill. Model: `models/global-health/structured-pedagogy-and-lesson-plans-idea-charityevals.json` (template cash-income, measured-gain path, plus the idea rows), charity record `charities/structured-pedagogy-and-lesson-plans-idea.json`, write-up `writeups/structured-pedagogy-and-lesson-plans-idea-charityevals.md`. Research log: `scratch/notes/research.md`; research notes: `scratch/structured-pedagogy-and-lesson-plans-idea/research-notes.md`; audits and fix notes: `sandbox/audits/audit-r1..r3.md`, `fixes-r1..r3.md`.

## Programme chosen and setting

The idea's own write-up could not be read (blind rule), so the programme is ours, the version the evidence supports best: a **delivery charity partnering one northern Nigerian state's basic education board (SUBEB), placed in Sokoto State**, giving grades 1-3 of government primary schools structured pedagogy for reading and maths: daily lesson plans in teachers' guides matched to 1:1 pupil books, teacher training, and coaching visits by the state's own school support officers. Year 1: adaptation and a pilot (~3,000 pupils); years 2-5: about 10% of the state's grade 1-3 pupils (~200 of 1,990 schools, ~37,000 pupils a year at full size).

Setting history: first placed in Jigawa; audit round 1 found the UK's PLANE programme already does this there (and in Kano, Kaduna, Yobe, Borno), so it moved to Sokoto; round 2 found Sokoto took USAID's NEI+ structured Hausa reading (Mu Karanta) statewide in 2019-21 with its own and World Bank (BESDA) money, so the charity is modelled as reviving and extending the state's programme and adding maths, with a counterfactual of 40% (25-70%).

## Result

- Native: **0.004351 units of value per dollar** (uov).
- **1.66 years of healthy life per $1,000** (page range 5-95%: **0 to 9.64**); **20% of draws at zero** (the charity closes: the direct-idea success step).
- Budget counted: about $2.2M over five years (the shared new-charity budget figures plus about $7 per pupil a year, PRIMR's cost in 2023 prices).
- Path: 2.82 (first build) -> 3.32 (after round 1) -> 2.08 (after round 2) -> 1.66 (after round 3's medium).

## Top swings (tornado, years per $1,000 at the input's low / high)

Shared sliders lead: missing-data discount 0.33-3.32, discount rate 5.30-0.63, value of a healthy year vs income 3.82-0.95. Of the model's own and the idea's inputs:
1. `share_reached` (share of the state reached at full size, spreads the fixed costs): 0.71-2.64.
2. `@education.test_gain_persistence_to_adulthood` (shared): 0.84-2.87; and the new shared effect `@education.learning_gain_sd_structured_pedagogy_per_year` (0.2-0.65 SD/yr): 0.75-2.38.
3. `implementation_adj` (share of trial effect a state delivers): 0.83-2.49; `counterfactual_adj` (what Sokoto's own programme wouldn't deliver): 1.04-2.91.

## Newest source used

DAI, PLANE newsletter, **January 2024** (https://www.dai.com/uploads/PLANE_Newsletter_Jan_2024_Edition.pdf), used for the counterfactual and the choice of setting. Newest study: Moussa et al. (IJER, 2023-12-20) was seen in research but not used for a number; the newest study used for a number is the GEEAP Smart Buys report (May 2023, no number) / Angrist et al. J. Benefit-Cost Analysis (2023-08-18, government spend per pupil).

## Audit rounds (audit-cea, idea models, fresh opus subagent each)

| round | high | medium | low | main findings |
|---|---|---|---|---|
| 1 | 2 | 3 | 10 | H1 PLANE already in Jigawa; H2 the shared effect misread NULP (0.64 SD after one year, not two) and sat below the full-package trials; M1 delivery anchors misdescribed, RARA missing; M2 evidence and delivery adjustments overlapped; M3 reach anchor (Young 1ove budget/staff) unsupported |
| 2 | 1 | 0 | 4 | H1 Sokoto already took the package statewide (NEI+ -> state, BESDA) |
| 3 | 0 | 1 | 6 | M1 the counterfactual's source said the state bought the books in 2021, not that funding was in doubt |

**Stop rule not met within the 3 rounds**: round 3 left one medium. It was fixed afterwards (counterfactual 0.5 -> 0.4, text corrected, lows L2, L3, L5 fixed), but not re-audited because the run allows at most three rounds. The skill says to publish only on a passing latest round; this run's model stays in the sandbox's models/ as built, flagged here.

## Facts added

- `facts/education.json` `learning_gain_sd_structured_pedagogy_per_year`: 0.45 SD per pupil-year (0.2-0.65), judgment from PRIMR (0.55/yr), NULP (0.64 after 1 yr; 1.40 after 3), RARA northern Nigeria (0.60-0.78 in a year), Jukes et al. and Kim et al. meta-analysis (0.30) as low anchors (Convention I7).
- `facts/survey_consumption.json` `nga_survey_mean_2021ppp_day`: 4.80 (NLSS 2018-19, PIP 2021-PPP edition of Sept 2022; context only, the gain is proportional).
- `scripts/beneficiary-countries.ts`: OURS entry (NGA 1).
- No idea list (`inventory/ideas-*.md`) exists in the sandbox, so no row was updated.

## Sources not accessed

- The idea's own write-up and CEA (blind rule; `theoretical.url` is the incubator's home page, not the idea page).
- Tusome total cost ($96.2M over 8 years; BSG Oxford PDF unreadable): search summary only, not used.
- Nigeria MICS 2021 report (403); state learning data for Sokoto/Jigawa not found.
- USAID NEI+ midline report PA00WGT7 (proxy 502 for the auditor); Creative Associates May 2019 page (404; search snippet only, cited as such).
- Evans and Popova 2016, Snilstveit et al. 2016, Conn 2017, McEwan 2015: second-hand via Piper et al. 2018.
- TaRL Africa accounts; Young 1ove's Botswana accounts (only its US foundation's Form 990s).
- Several journal pages blocked fetches; read through Consensus full text or OpenAlex abstracts. No WebFetch tool in the main session.
- Whether Sokoto's reading programme still ran in 2022-24: nothing found.

## Blind-rule incidents

None breached. Seen in search results and not opened: a thelifeyoucansave.org page on TaRL Africa; post-cutoff papers and reports (Hoadley 2024-03, Piper and Dubeck 2024-08, Hwa et al. 2024-12, Angrist/Evans JDE 2024-10, a 2026 World Bank blog cost table, PLANE documents 2024-26, a 2025 LEAP Africa report, a 2026 FSU/UNICEF report, a 2025 phonics screening report); Young 1ove's 2022-24 filings listed by ProPublica (not used). The round-3 auditor's fetch script once saved a file outside the sandbox when no output path was given; it was not read and was fetched again into scratch. The Hart et al. fade-out meta-analysis (dated 2024-10) was noted by research but not used. No organisation that took the idea up was read.

## Skill: unclear, missing or wrong

- **No education family.** Education goes on cash-income's measured-gain path by precedent (other education models), but templates.md never says so; idea-rows.json's `reach_factor_into` for cash-income is `households`, which doesn't fit pupils (used `people_reached`).
- **I1 vs technical-assistance.md**: I1 says "never reach or flows bought after the budget ends", while technical-assistance allows a quality gain outlasting the training with a decay. I counted later cohorts as the residual value of what the budget bought (20%); the rule should say which applies.
- **Setting choice and I8**: the skill asks for reach in a named setting but gives no step to check existing donor/state programmes in candidate settings; two audit highs came from this. A research-checklist line ("for each candidate state, list donor and state programmes of the same intervention in the years counted, with sources") would have caught both.
- **Variable costs as a formula**: idea-rows.json types `variable_costs_later_years` as a judgment; tying it to reach × cost per unit keeps costs and reach consistent and might be the recommended recipe.
- **Blind runs**: `theoretical.url` must be the idea's source page, which the blind rules forbid opening; the auditor's idea-models.md step "open the source page" conflicts with them too.
- **Stop rule vs the run's 3-round cap**: the skill says to fix and verify once more; the backtest caps rounds at 3, so a medium found in round 3 can only be fixed unverified.
- **Tooling**: preflight's "simulation is out of date" low never clears: summaries.ts stores the distribution with extra keys (`judgment`, `points`) while preflight compares a bare simulation (scripts/preflight.ts ~line 186).

## Not modelled or improvised

| part of the work or result | handling | rough share |
|---|---|---|
| The state adopting the package statewide with its own money after the charity (as Kenya did with Tusome) | left out | unknown; could exceed the direct result; moves it up |
| Later cohorts taught by the trained teachers after the five years | stand-in judgment (`after_budget_effect_share` 20%, 0-50%, anchored on one South African trial) | ~15% of the result |
| More years of school (less dropout and repetition) | catch-all (+5% in `unmodelled_benefits_adj`) | ~5% of the result |
| Non-earnings benefits of literacy (health, mothers' schooling and child survival, life satisfaction) | catch-all (+5%) | ~5% of the result |
| Harms: lesson time from other subjects, coaches' time from other duties | catch-all (0 to -5%) | 0-5% of the result, down |
| Gains in grades 1-3 assumed additive per pupil-year | stand-in (each pupil-year gets a year's trial effect) | affects roughly two-thirds of pupil-years (years 2-3 of a pupil); down if gains flatten |
| Maths effect vs reading effect | folded into the shared per-year effect (0.45 SD blends reading and smaller maths effects) | the whole effect |
| What Sokoto's own Mu Karanta programme already delivers | judged counterfactual 40% (25-70%); its 2022-24 status unknown | 60% of the gross result removed |
| The state's in-kind resources (coaches' time, venues, teachers' training days) | attribution share 90% | ~10% of the result |
| Teachers' and coaches' salaries | not in cost (the state's, paid anyway) | n/a |
| The charity's fixed costs | the site's shared generic new-charity figures, not an education charity's accounts | ~63% of spending |
| Cost per pupil-year | stand-in: PRIMR Kenya 2013-14 cost to 2023 prices × judged ratio (0.6-2) | ~37% of spending |
| Enrolment | 2014 state count (673,960); grade 1-3 share a judgment (55%) | scales reach and variable cost together; the auditor thinks enrolment is undercounted (+21% if 1.4×) |
| Spillovers to siblings and classmates | 0 (0-10%) | 0% at default |
| Mortality effects | 0 (in the non-earnings catch-all) | 0% |
| Household size, baseline consumption | context rows only, not in the result | 0% |
