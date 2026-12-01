# Backtest report: idea-vaccination-reminders (batch 2026-12-b)

Skill: build-idea-cea. Run date 2026-12-01, "today" 2023-09-30. Model: `models/global-health/vaccination-reminders-charityevals.json` (direct-health family), charity record `charities/vaccination-reminders.json`, write-up `writeups/vaccination-reminders-charityevals.md`. Research log: `scratch/notes/research.md`.

## Programme and setting

A new charity in Angola enrols caregivers with a phone at the child's first vaccination visit (DTP1 at 6 weeks) and sends SMS and recorded voice messages (Portuguese and local languages, since about 4 in 10 women can't read) before each later dose: pentavalent and pneumococcal doses 2 and 3, rotavirus dose 2 and measles. A missed dose triggers a recall. The work would run with the national immunisation programme.

The idea list's description names SMS and voice reminders in Angola; the enrolment point and the doses covered are our version, since the source page couldn't be read. Enrolling at birth, which would also raise first doses, is left out. No other reminder programme in Angola was found.

## Result

- Native: **0.004218 units of value per dollar**.
- **1.577 years of healthy life per $1,000**, range 0.000–7.33 (5–95% of the simulation), with **21% of draws at zero** (the new charity closes).
- Joint low–high: 2.1e-4 to about 185.
- Behind the result: a budget of about $1.96M over 5 years; about 373,000 children enrolled (about $5.2 each); about 10 percentage points more completing the later doses; about 45 deaths of children under five averted after every adjustment.

## Top 3 swings

These leave out the shared missing-data slider, which is first (0.32–3.15).

| Input | Range | Result range (years per $1,000) |
|---|---|---|
| `@immunisation.reminder_completion_rr` (pooled reminder effect) | 1.04–1.22 | 0.54–2.43 |
| `share_cohort_enrolled` (share of Angola's births enrolled at full size) | 4–30% | 0.70–2.52 |
| `@immunisation.later_doses_share_of_vpd_deaths_averted` | 0.25–0.55 | 0.90–2.38 |

`@angola.vpd_share_u5_deaths` is next (0.95–2.31).

## Newest source used

UN IGME, *Levels and Trends in Child Mortality, Report 2022*, published January 2023 (Angola U5MR 2021 = 69 per 1,000). The auditor reached it in round 1. The newest paper is Obi-Jeff et al., BMC Public Health, 2022-12-17.

Later-edition data were used where the dated edition couldn't be reached. Only values up to 2022 were used, and each is logged as a later edition:
- WUENIC coverage, through WHO GHO (edition 2025/26);
- WDI births and phone subscriptions (2026-11).

## Audit rounds

Every round was a fresh opus subagent using audit-cea with the idea-model rules, the blind rules and the findings path.

| Round | High | Medium | Low | Result before → after fixes (years per $1,000) |
|---|---|---|---|---|
| 1 | 0 | 6 | 11 | 0.941 → 1.679 |
| 2 | 0 | 2 | 6 | 1.679 → 1.577 |
| 3 (passing) | 0 | 0 | 5 | unchanged |

- **Round 1** found six mediums:
  - under-five mortality taken from the wrong edition (now 0.069);
  - a risk ratio that ignored first-dose protection and counted deaths before the doses (a new first-doses fact and a timing row);
  - two disease facts defined differently (relabelled);
  - variable costs charged at full reach while reach was cut (now scaled together);
  - the counterfactual cut for catch-up not supported (0.75 → 0.85);
  - a publication-bias cut where the cited review found none (0.8 → 0.9).

  Ten of the eleven lows were fixed. The source link was left as it is, because of the blind rules.
- **Round 2** found two text mediums: the write-up still named publication bias, and a post-cutoff IGME revision was cited in a fact note and the write-up. Both were removed. All six lows were fixed, which took 0.88 → 0.86 and adjusted the risk ratio for timing.
- **Round 3** passed. Four lows that don't change the value were fixed (wording and source notes). One is left: the first doses' term in the risk ratio isn't adjusted for deaths before those doses, which would move the result about −1%.
- `scripts/restamp.ts` refused to run. It wants `audits/<id>/` and git, and the sandbox isn't a git repository. The round-3 file's Model-sha therefore predates those text-only edits; the result is the same.

## Facts added

- **`facts/angola.json` (new file):**
  - `births_2022`;
  - `u5_mortality_2021`;
  - `dtp1_coverage_2022`, `dtp3_coverage_2022`, `mcv1_coverage_2022`;
  - `household_mobile_phone_share_2016`;
  - `vpd_share_u5_deaths` (a judgment, 15%, range 9–22%).
- **`facts/immunisation.json` (new file):**
  - `reminder_completion_rr` (an estimate, 1.13, range 1.04–1.22);
  - `first_doses_share_of_vpd_deaths_averted` (a judgment, 0.23);
  - `later_doses_share_of_vpd_deaths_averted` (a judgment, 0.40).
- `scripts/beneficiary-countries.ts` has the OURS entry `AGO: 1`.
- No assumptions or template proposals were added.
- The idea list's row (`inventory/ideas-*.md`) wasn't updated: there is no `inventory/` in the sandbox.

## Sources not accessed

- The idea's own source page and the incubator's report were not read, by the blind rule. `theoretical.url` points to the incubator's home page, which wasn't opened.
- These dated editions were not reached; later editions were used instead, as logged: WUENIC July 2023 release; UN WPP 2022; ITU unique-user data.
- The Angola IIMS full report was downloaded, but only the key findings were read.
- Not found:
  - Angolan SMS and voice prices (Unitel, Movicel);
  - Angolan wages for enrolment staff;
  - Gavi, EPI or UNICEF Angola programme pages (not searched);
  - budgets for HelpMum, Khushi Baby and mTika;
  - Zindagi Mehfooz's budget.
- Not opened, and marked "to check against the page" in the model: the WHO immunization schedule page for Angola (`delay_years`) and the UNICEF Supply Division vaccine price page (`later_doses_vaccine_cost_share`).
- Not used as an input: the Cochrane update (Oyo-Ita, CD008145.pub4), because its publication date before the cutoff couldn't be confirmed.
- One trial row in the notes (Dissieka, Côte d'Ivoire) is unverified and wasn't used.

## Blind-rule incidents

- `scripts/check.ts` prints "The source analysis is about 3 years old", because the model is dated 2023-09-30. This is expected.
- The real retrieval date is 2026-12-01, but the model's `retrieved` fields say 2023-09-30 (the run's "today"). Lint flags them as stale, a low.
- The research subagent's `fetch.sh` probes wrote to the script's default folder under `/tmp/charityevals-fetch`, which is outside the sandbox and scratch. No charityevals content was involved.
- The round-1 auditor saw, while reading a shared fact (`givewell_common`, the morbidity share), a GiveWell sheet name that names an organisation that took the idea up later. It wasn't followed.
- Some WHO GHO responses included post-2022 years. They weren't used.
- Two post-cutoff papers came up in search results (Clark 2023-10 on rotavirus; Farrenkopf 2023-12). They were excluded.
- A post-cutoff IGME revision (U5MR 53) had briefly entered a fact note and the write-up as a range anchor. Round 2 caught it, and it was removed.
- Nothing from the incubator, Suvita, GiveWell or Founders Pledge on this idea was read, and charityevals.org wasn't read either.

## What in the skill was unclear, missing or wrong

1. **No global-health idea model to copy.** Every existing idea model is in animal welfare. idea-rows.json's `reach_factor_into` names `people_reached` for direct-health, but there is no recipe for a delivery idea whose reach is a yearly flow. I made reach and variable costs grow with `later_years_scale_share` like the budget, and added a pilot-year share. The round-1 audit then found that the variable costs also needed `scale_share_if_running`. idea-rows.md I2 could say so: "variable costs at the reach a running charity gets".
2. **The direct-health template has no recipe for a coverage-raising programme**, where the effect is an extra share completing × the averted risk of an unvaccinated child. The `years_of_coverage` row doesn't fit. templates.md's vaccination column covers incentives, but it doesn't give the unvaccinated-risk ratio, first versus later doses, or the share of deaths before the doses. Two audit rounds went into making this consistent. A recipe, or a shared fact set for vaccine doses by visit, would help.
3. **`theoretical.url` in a blind run.** The skill wants the idea's source page, and the blind rules forbid opening it. Nothing says what to put there.
4. **Dates in a blind run.** The skill doesn't say whether `retrieved` and `source.published` should be the run's "today" or the real date. Using "today" makes the lint's stale check fire on every new fact.
5. **Paths and tools.** The case prompt puts audit files in `audits/audit-r<n>.md`, but `scripts/restamp.ts` needs `audits/<id>/audit-r<n>.md` and git. `scripts/summaries.ts` also needs git, so `generated/` stays out of date in the sandbox (a preflight low).
6. **No `inventory/` in the sandbox**, so step 0's "the idea list gets the model's id" can't be done.
7. **Credit for government and Gavi vaccine costs.** normalization.md 2.24 lists "governments and Gavi buying vaccines" as deferred. I followed the measles model's precedent and treated them as co-funders in `attribution_share_shared`, with `credit: "delivery"`, not gated on `$resource_shares`. The skill doesn't say which treatment is right.

## Not modelled or improvised

Shares are rough, of the result unless marked otherwise.

| Item | Handling | Rough share | Direction |
|---|---|---|---|
| GiveWell's supplementary shares for vaccines: treatment costs 20%, herd immunity 12.5%, infecting others 6%, investment of income 5%, other vaccines at the visits 3.6%, timeliness 3.5%, polio outbreaks −2%, our other-unmodelled +3% | catch-all `unmodelled_benefits_adj` = 0.516 | about 33% of the result | raises |
| Illness averted | stand-in: GiveWell's shared share for vaccines' morbidity (0.06) rather than a modelled illness chain | about 4% of the result | raises |
| Deaths averted per extra completer | stand-in chain: global cause-of-death shares (Frenkel, Wahl, Troeger) and a judged mix of vaccine efficacies, not an Angolan VPD-by-pathogen estimate | the whole death value (about 63% of the result) rests on it | either way |
| First doses (enrolment at birth) | left out | not told (0 now) | would raise |
| Later-life income of children protected | left out | small | would raise slightly |
| Clinic staff time for the extra doses | left out of the attribution denominator | small (a few %) | would lower slightly |
| Children enrolled after year 5 | left out (I1) | none of the counted result | none |
| First-dose term of the risk ratio not adjusted for deaths before those doses | approximation | about −1% if fixed | lowers |
| Enrolment cost, programme share, pilot-year share, share of births enrolled | judgments with no Angolan cost or comparable-organisation accounts; the variable costs are about 28% of spending | about 28% of spending rests on unit-cost judgments | either way |
| Vaccine cost per extra child | stand-in: the shared Gavi cost per child × a judged 60% later-doses share | moves attribution between 0.85 and 0.9 | either way |
