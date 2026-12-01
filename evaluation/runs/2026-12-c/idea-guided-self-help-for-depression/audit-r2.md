# Audit: guided-self-help-for-depression-idea-charityevals, round 2

Result: 0.002303 wellby/$ = 0.1112 years of healthy life per 1,000 dollars (range 0.000–0.651, 21% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3246 (×0.34). Verdict: pass.
Model-sha: ba501651622bdde5d9ccdc20811f398bf787c0c79e711ed3d54db656713b57d5
Rules: 0.5.11
Scope: unchanged from round 1. This is an idea model (build-idea-cea) placed in India: phone-based guided self-help (behavioural activation and problem solving) with lay guides. It counts the first five years' budget, $2.14M, against the 25,481 people expected to start in those years.
Preflight: pass. There is no blocking line. One low remains: generated/distributions.json is out of date for this model.
Previous round:
- #1 (high, `initial_effect_sd` range): resolved.
- #2 (medium, `share_reached` single anchor): resolved.
- #3 (medium, `story.steps[3]` wording): resolved.

Round 2 is a scoped verification (the skill's "Rounds" section). It checks only round 1's highs and mediums, the changes made for them, and any new high or medium those changes introduced. Lows 4, 10 and 11 stay with the builder and the owner and do not re-open the round. The blind rules were kept: I did not open `theoretical.url` or any incubator page, and the only page I fetched is the Fogarty International Center article dated March/April 2018.

## Verification of round 1's highs and mediums

**#1 (high), `initial_effect_sd`: resolved.**
- The model now has value {low 0.10, best 0.54, high 1.00} with `"interval": 0.95`.
- That range is Fu et al. 2020's prediction interval of 0.15–1.07 (without the two single-session trials), shifted down by 0.07 to centre on the treatment-as-usual estimate of 0.54. The low end is floored at 0.10 for the positive domain. The explainer and the source note say all of this and quote the overall interval (−0.01 to 1.21) and I² 74%.
- audit-model: the tornado for this row runs 0.0249–0.2015. The page range is 0.000–0.651, up from 0.576, as round 1 predicted. The best guess is unchanged.

**#2 (medium), `share_reached`: resolved.**
- A second reach anchor is in the source note and the explainer: Friendship Bench, from the Fogarty International Center's Global Health Matters, March/April 2018 (Vol. 17 No. 2). I fetched the page and it says: "Now, more than 70 Zimbabwean communities have benches, 400 grandmothers have been trained, and nearly 40,000 people received therapy last year, according to Chibanda." That is verified, and the article predates the cutoff. The page now carries a 2026 site banner, but the article itself is dated 2018.
- The unsourced StrongMinds 2014 and 2015 figures are gone. The 2016–2019 figures come from the Q4 2019 chart, which round 1 verified.
- The explainer states that the judgment is a number of people per year: about 11,000, from 4,000 to 34,000. That sits between StrongMinds' fourth to sixth years (8,000–19,000) and Friendship Bench's 40,000 through government clinics a decade after its pilot. The explainer correctly calls the second figure an upper anchor. The explainer also gives the share against adults (about 0.05%), which closes round 1's low #7 as well.
- Expected reach in years 2–5 is still about 1.4× StrongMinds' years 2–5 at most, under I3's 3× threshold.

**#3 (medium), `story.steps[3]`: resolved.**
- The step now reads "…after discounting the trials' effect for how well it carries over, how much people use it outside a trial, the wait, missing data and the chance the charity closes". Every factor in total_adj is named.
- `npx tsx scripts/story.ts guided-self-help-for-depression-idea-charityevals --check`: "story holds".

**New highs or mediums from the changes:** none.
- The summary's new sentence is about uncertainty: reach, duration, carry-over and use. It makes no comparison with peers, a median or other charities, and it states no stale number (it reads `{{result}}` and `{{row:cost_total}}`).
- The new source is reach only, never a result, as I3 requires.
- The result's point value has not moved.
- The write-up ("How this model was checked") is not in the sandbox, so I could not check it. The model's own summary and story are live.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `share_reached` | The source title still says "people treated per year, 2014-2019", but the 2014/2015 figures were dropped and the chart the row cites covers 2016–2019. | `share_reached.source.title`; round 1 #2 (the chart covers 2016–2019 only). | Set `source.title` to "StrongMinds, Q4 2019 report: people treated per year, 2016-2019". | None. |
| 2 | low | source | `initial_effect_sd` | The explainer lists the treatment-as-usual subgroup's pooled outcomes as "depression, anxiety, distress". Fu et al.'s outcomes also include PTSD and substance misuse, which round 1 noted. The point is only that the 0.54 is not depression-only, and the explainer already says that. | Round 1 #5; Fu et al. 2020 Table 2. | Write "all outcomes pooled (depression, anxiety, distress and others)", or list the outcomes from Fu et al.'s Table 1 for the eight treatment-as-usual trials. | None. |
| 3 | low | presentation | `story.steps[3]` | `outcome_total` also includes the suicides averted (`wellbys_from_uov`, 232 of 4,917 WELLBYs, 4.7%). The step's wording presents it as life satisfaction only. It is not misleading at this size. | audit-model canonical rows: `wellbys_from_uov` 232.3, `outcome_total` 4917. | Optionally append "including suicides averted" to the step text. | None. |

Still open from round 1, not re-opened (lows): #4 (variable costs at hoped-for reach, an owner question for the shared I2 formula), #10 (`theoretical.url` points at the home page; not checkable under the blind rules), #11 (preflight still reports generated/distributions.json out of date after summaries.ts; low, not blocking).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| share_reached (new anchor) | https://www.fic.nih.gov/News/GlobalHealthMatters/march-april-2018/Pages/low-cost-mental-health-innovation.aspx | verified | "nearly 40,000 people received therapy last year, according to Chibanda"; March/April 2018, Vol. 17 No. 2. |
| share_reached | StrongMinds Q4 2019 report | verified in round 1 | 2016–2019 chart figures as quoted; the 2014/2015 figures have been removed. |
| initial_effect_sd | https://doi.org/10.1016/S2215-0366(20)30256-X | verified in round 1 | The prediction intervals quoted in the new note (−0.01 to 1.21; 0.15–1.07) match round 1's reading of the paper. |

## Drivers
These are unchanged from round 1, except that `initial_effect_sd`'s wider range now swings the result 0.025–0.20:
1. `$missing_data_discount` (shared slider, judgment)
2. `initial_effect_sd` (estimate, verified)
3. `$daly_per_wellby` (shared slider)
4. `share_reached` (judgment, now with two sourced anchors)
5. `effect_duration_years` (judgment)

What would most improve the model: guided-programme completion data from routine care, to narrow `implementation_adj`.

Counts: high 0, medium 0, low 3.

Re-stamped by the builder after value-preserving fixes of this round's three lows (share_reached source title 2016-2019; initial_effect_sd explainer wording on pooled outcomes; story step 3 names the suicides averted). Headline unchanged at 0.1112 years of healthy life per $1,000; restamp.ts needs git history the sandbox lacks, so done by hand.
