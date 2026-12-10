# Audit: animal-ballot-initiatives-charityevals, round 5
Result: 2.256 ced/$ = 0.01335 years of healthy life per 1,000 dollars (range 0.000–0.1439, 48% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001231 (×10.85). Verdict: pass.
Model-sha: e71e876d9a39d65deac18cfa7c6501cb6a5e8962c81c68dabeb69f7c8743be51
Rules: 0.15.3
Scope: a scoped verification round (audit-cea "Rounds"; the round 4 medium was a write-up sentence, the changes to rows are two guards) of the changes since round 4: R4-1, R4-2 and R4-4. `git diff` shows two files changed, the model (two formulas) and the write-up (two lines), and nothing else.
Preflight: pass (no blocking line; low: generated/distributions.json out of date, run `npx tsx scripts/summaries.ts`, R4-5). audit-model's lint: one medium `far-above` (×10.85 the cause median), traced in round 2 to its rows and unchanged.
Previous round: R4-1 (medium) resolved. R4-2 resolved for the two rows, one related row left (R5-1, low). R4-3 left for the owner. R4-4 resolved. R4-5 open, to be done by `npx tsx scripts/summaries.ts`.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| R5-1 | low | structure | cage_sads_per_animal_year | The R4-2 guard on `cage_success_draw` works, but a reader's edit that sets Ohio's chance of a law to 0 still gives NaN, one row further down: `cage_downstream / (cage_hen_years + cage_sow_years)` is 0/0 when `cage_p_success` is 0 (both years rows carry `cage_p_success`). The row was not changed in this round and read the same before. The California side gives a number (its `brl_sads_per_animal_year` has no such division). | `headline` with edits: {brl_p_qualify: 0} 0.01001; {brl_p_pass: 0, brl_deal_chance: 0} 0.01001; {brl_p_pass: 0} 0.01022; {cage_p_qualify: 0} NaN; {cage_p_pass: 0, cage_deal_chance: 0} NaN. With {cage_p_qualify: 0} the rows that turn NaN start at cage_sads_per_animal_year, then cage_outcome, outcome_total and the rest. No simulation draw reaches 0 (the chances are drawn above 0). | Guard it as the other outcome-weighted rows are: `if(cage_hen_years + cage_sow_years > 0, cage_downstream / (cage_hen_years + cage_sow_years), 0)`; the branch then carries 0 through `cage_p_success` as the California branch does. | nil at the defaults |

Checks made:

- **R4-1, resolved.** The sentence in "How this model was checked" is the auditor's text, word for word: "(it raised the simulation's average by about a tenth); the votes are now drawn after the pick: the best guess is unchanged, the figure at the default setting for long shots, which reads the simulation, falls by about a fifth, and round 4 (audit-r4.md) checked the change." It matches round 4's numbers (mean ×1.09; page figure −21% once `scripts/summaries.ts` runs). Round 4 is cited as audit-r4.md, which exists. The rest of the paragraph is unchanged.
- **R4-2, resolved for both rows.** `brl_success_draw` and `cage_success_draw` read `if(<b>_p_success > 0, <numerator> / <b>_p_success, 1)`; the numerator and the divisor are unchanged. At the best guesses both are 1 as before (the best guess is unchanged, below). Forced edits: brl_p_qualify 0 and the brl pass and deal chances both 0 give 0.01001 (a number); cage's two edits still give NaN through the other row (R5-1).
- **R4-4, resolved.** The bullet "The chance of a law" now reads "...is drawn as one event after the founders have picked, so the pick never sees the vote's outcome." with no row id in the parenthesis. I searched the write-up for any `brl_` or `cage_` outside `{{row:...}}` placeholders: none.
- **Best guess unchanged.** audit-model: 2.256 ced/$ = 0.01335 years per $1,000, the same as round 4, with the same tornado (cage_p_pass 0.01026–0.01676), joint ranges and 48% of draws at or below zero.
- **Nothing else changed.** `git diff --stat`: two files, four lines (two formulas, two write-up lines). No value, range, source, explainer or other row changed. The new write-up lines type no number and make no comparison with other charities or a median.
- **R4-3 and R4-5** are as round 4 left them (R4-3 for the owner; R4-5 is the stale generated simulation, fixed by running `npx tsx scripts/summaries.ts` after this round).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | | | No source, value or range changed. |

## Drivers
Unchanged from round 4: the shared value judgments (`$daly_per_sad`, `$mobiliser_share`, `$missing_data_discount`, `@reform_speedup.animal_laws`, `$chicken_vs_person`), then cage_campaign_cost, the SADs figures, cage_p_pass and cage_share_still_caged (judgments with reference classes). The most useful next evidence is still an Ohio caged share by housing type, and a poll of Ohio and California voters on the two measures.
