# Backtest report: idea-guided-self-help-for-depression (batch 2026-12-c)

Skill: build-idea-cea, run blind as of 2020-08-31. Model `models/global-health/guided-self-help-for-depression-idea-charityevals.json`, charity record `charities/guided-self-help-for-depression-idea.json`, write-up `writeups/guided-self-help-for-depression-idea-charityevals.md`, audits `audits/audit-r1.md`, `audits/audit-r2.md` (also copied to `audits/<id>/` so the receipt test finds them).

## Programme chosen and setting

The idea's source names only the intervention, and I could not read it under the blind rules. So the programme is our own version, and the summary and write-up say so. It is a new charity in **India**. It offers adults with moderate depression a structured self-help programme on their phones (behavioural activation and problem solving, in Hindi and English), with up to about six short calls and written feedback from trained **lay guides**, under a psychologist's supervision. People are recruited online and through colleges and clinics, and those at high risk are referred on.

Why this version:
- Guided self-help matches face-to-face CBT in meta-analyses (Cuijpers 2010; Cuijpers 2019 JAMA Psychiatry NMA).
- Digital programmes in low- and middle-income countries pool 0.54 SD against treatment as usual (Fu et al. 2020).
- The closest tested delivery is lay-guided online behavioural activation in Indonesia (Arjadi 2018).
- India has 56.7M people with depression (WHO 2017), a 79% treatment gap (NMHS 2015-16), about 500M smartphone users, and RCT evidence that lay counsellors can deliver behavioural activation there (HAP).

Template family: wellbeing, plus the idea rows. It uses the direct-idea form of the success step (I4).

## Result

| | |
|---|---|
| Native unit | 0.002303 WELLBYs per dollar |
| **Years of healthy life per $1,000** | **0.111**, range 0.000 to 0.651 (5–95%, as the page shows it) |
| Draws at zero | 21% (the charity closes) |
| Budget | $2.14M over five years |
| People expected to start | about 25,500 |
| Cost per person starting | about $84, all costs included |
| Total adjustment | 0.149 |

The suicides averted are 4.7% of the outcome.

## Top 3 swings (tornado, years of healthy life per $1,000)

The shared sliders lead the tornado: `$missing_data_discount` (0.022–0.223) and `$daly_per_wellby` (0.086–0.452). The model's own inputs that swing it most are:

1. `initial_effect_sd`, 0.10–1.00 (Fu 2020's prediction interval, read as 95%): 0.025–0.202.
2. `share_reached`, about 4,000–34,000 people a year at full size: 0.051–0.198.
3. `effect_duration_years`, 0.75–3 years: 0.056–0.218.

`implementation_adj` comes next (0.056–0.158).

## Newest source used

Fu et al. (2020), Lancet Psychiatry, online 29 August 2020 (Europe PMC gives 28 August), so inside the cutoff. It sets the effect. Etzelmueller et al. (JMIR, 31 August 2020) appears in the research notes only, not in the model.

## Audit rounds

Each round was a fresh opus subagent with the audit-cea skill (idea models), given the same blind rules.

| Round | High | Medium | Low | What it found |
|---|---|---|---|---|
| 1 (full) | 1 | 2 | 8 | **High:** the effect's range was the pooled mean's 95% CI with no `interval`, so the simulation read it as 90%; it should be the prediction interval. **Medium:** reach anchored on one organisation, with two unsourced StrongMinds years. **Medium:** a story step named only the closing chance. |
| 2 (scoped) | 0 | 0 | 3 | **Pass.** All of round 1's high and mediums verified fixed. |

Fixes after round 1:
- The effect is now {0.10, 0.54, 1.00} with `interval` 0.95.
- Friendship Bench's reach of about 40,000 a year (Fogarty 2018, fetched and verified) was added as a second anchor, and the unsourced StrongMinds years were dropped.
- The story step was reworded.
- Five lows were fixed (title, wording, the summary's uncertainties, a story question, and GBD kept for the suicide rate with the reason).

Lows left open from round 1:
- Variable costs are charged at the hoped-for reach. That is the shared I2 formula, so it is an owner question; changing it would add +11%.
- `theoretical.url` points at the incubator's home page (blind rule).
- `generated/distributions.json` is still flagged "out of date" after running `summaries.ts`.

Round 2's three lows were fixed without changing any value. I re-stamped the receipt by hand with a note, because `restamp.ts` needs git history the sandbox lacks.

## Checks

- Preflight passes; its one low is the generated simulation.
- `check.ts` passes, and `story.ts --check` holds.
- `npx vitest run`: 12 failing tests, none from this model. They fail because the sandbox lacks `inventory/`, `worker/`, `generated/logos.json`, the removed reference models and the rules release.
- This model's audit-receipt test passes once the audits are at `audits/<id>/`.

## Facts added

None. Every shared figure was already there: `@depression.*`, `@wellby_factors.*`, `@household_size.india`, `@new_charity.*`, `@meta.success_chance_new_org`, `@staff_pay.*`.

The I7 rule ("an effect per person" for a new change goes into facts/) was not applied. The effect is a sourced literature estimate typed in the model, not a new physical change, but a later guided-self-help model would want it as a shared fact. Beneficiaries: `IND: 1` was added to OURS in `scripts/beneficiary-countries.ts`.

## Sources I could not access

- **The incubator's idea page and report:** out of bounds under the blind rules.
- **Lay counsellor pay and per-minute cost:** Buttorff 2012's Appendix A was not fetched, and scielosp returned 403.
- **WHO "Suicide in the world" (2019) and the GHE 2016 country tables:** the WHO IRIS shell served no PDF. I used GBD 2016 instead, about 1% effect.
- **Bot checks:** the WEF Friendship Bench article (403), the MoHFW NMHS summary report, and PMC via `fetch.sh`. PMC pages were read through the web-fetch agent instead.
- **Patel 2017 (Lancet):** the auditor's API returned errors; the builder read the abstract via search.
- **No data found:** digital advertising cost per enrolment.

## Blind-rule incidents

- No forbidden page was opened.
- Searches showed items after the cutoff, and none was opened or used: the Kiran helpline (Sept 2020), a 2023 HAP/CAP costing paper, StrongMinds reports from 2021 on, papers dated Sept–Dec 2020, and a Nov 2020 techwireasia article.
- **StrongMinds report upload date:** the report used is a Q4 2019 report, dated March 2020 in its file name, but the copy was uploaded to its site in 2024.
- **Downloads outside the permitted folders:** the research subagent's `scripts/fetch.sh` downloads went to `/tmp/charityevals-fetch` before TMPDIR was set to scratch. That folder is outside the sandbox and scratch dir, and was written but not listed or searched.
- **Retrieval dates:** model `retrieved` dates are 2020-08-31 (the as-of date), while the research log records the real retrieval date.
- **Model age:** audit-model flags the estimate as "about 6 years old" because of the blind date.

## Unclear, missing or wrong in the skill

- **Audit paths:** the prompt puts audits at `audits/audit-r<n>.md`, but the receipt test and `restamp.ts` expect `audits/<id>/audit-r<n>.md`.
- **Hand re-stamp:** `restamp.ts` and `restamp-wording.ts` need git commits, so in a sandbox the pass-round re-stamp has to be done by hand.
- **Story check command:** step 5's `npm run check` and the story check aren't named in build-idea-cea; I found `scripts/story.ts --check` myself.
- **No wait row in the wellbeing template:** I1 asks for every wait from the gift to be discounted, but the template has no wait row. I added `years_until_effect` (a reach-weighted formula) and `wait_discount` into `total_adj`. A recipe for delivery ideas would help, and the magic-number lint flags the obvious formula with "/2".
- **Variable costs and the success split (I2/I4):** costs are charged at the hoped-for reach, while reach is scaled by `scale_share_if_running`, which lowers the result about 10%. That needs an owner decision.
- **`idea-rows.json` reach factor:** `variable_costs_later_years` is a typed judgment there, but for a delivery idea it is better tied to reach (people × cost per person). The I2 text allows it, but the row's note doesn't say so.
- **`summaries.ts`:** it didn't clear preflight's "distributions out of date" low in the sandbox.
- **Shared fixed costs (`@new_charity.fixed_costs_at_scale`):** these come from fish-welfare charities and stand in for a mental-health charity. That is about two-thirds of spending.
- **No inventory file:** there was no `inventory/ideas-*.md` in the sandbox, so there was no idea-list row to update.

## Not modelled or improvised

| What | Handling | Rough share | Direction |
|---|---|---|---|
| The effect: pooled digital programmes in other LMICs (mostly students in China, Iran, Romania, Brazil) against treatment as usual; no India trial of guided self-help | stand-in (literature, then `evidence_adj` 0.6, `implementation_adj` 0.6, missing-data 0.5) | 100% of result | either way |
| Reach: a judgment of about 11,000 people a year at full size, anchored on StrongMinds and Friendship Bench, not a count | stand-in | 100% of result | either way |
| Engagement outside trials (`implementation_adj`), from reviews of mostly unguided apps plus guided-vs-unguided completion | stand-in | about 40% cut | either way |
| Fixed costs: the shared new-charity figure from fish-welfare charities' accounts | stand-in | about 66% of spending | either way |
| Variable cost per person ($20: guide time, recruitment, platform): judged; no Indian pay or ad-cost data found | stand-in | about 34% of spending | either way |
| Variable costs charged at the hoped-for reach, not the expected reach (shared idea rows) | improvised by the template | about 10% of result | lowers |
| Household spillover: the shared HLI psychotherapy ratio, not measured for self-help | stand-in (shared) | about 33% of result | either way |
| Suicides averted: the site's recipe with a judged 15% of excess risk removed; the rate from GBD, not WHO | partial | 4.7% of result | either way |
| The wait from the gift: computed with equal later years, not an actual ramp | improvised (formula) | about 11% discount | small |
| Anxiety and other outcomes beyond depression | left out | maybe +10% | raises |
| Work, income and caregiving gains beyond the household spillover | left out | a few % | raises |
| Screening and referral of high-risk people: cost in budget, benefit not counted | left out | part of variable cost (under 10% of spending) | raises |
| Deterioration or delayed fuller care | left out (netted in trials) | small | either way |
| People helped after the five years counted | left out by rule | n/a | raises |
| Site-wide estimate-age divisor for a 2020 estimate (about 0.74 at today's engine date) | shared step, not the model's | about 26% cut | lowers |
