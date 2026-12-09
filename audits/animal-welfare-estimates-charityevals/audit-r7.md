# Audit: animal-welfare-estimates-charityevals, round 7
Result: 8.824e-4 years of healthy life per 1,000 dollars (4.505e-5 uov/$) (range 1.147e-4 to 0.004905, 0% of draws at or below zero, as audit-model prints them: the page's). Verdict: fix needed.
Verdict: fix needed
Model-sha: 6fb6e3db58b52e81dee530b9e92e155a552486d7cb55ba4323d46a3c990d4f09
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Scoped check of one change: the story wording "if the charity succeeds" became "counting the chance the new charity fails" (/tmp/fixnotes/story-fix.md). No row, input or result changed.
Preflight: pass (low: distributions.json out of date, pre-existing)
Previous round: round 6 passed with no open high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | story | `story.sentence` and the step text that carries the same figure | The sentence now says the figure counts the chance the new charity fails, but both figures, grants informed and extra giving (`grants_informed`, `money_moved`) comes from `grants_informed / money_moved`, which does not include `success_adj` (the shared success step is applied only further down, in the value rows). The figure is what the charity changes if it runs, so the new words are false. | `story.sentence`, `story.steps`; rows `grants_informed / money_moved`, `success_adj` | Multiply the sentence's figure and the matching total step by `success_adj` (the live expression `1000 * X * success_adj`; the ratio step `result / (...)` then follows), or word it 'if the charity keeps running' again; the owner asked for the first wording, so include the success step. Apply it to both figures in the sentence and the step total. | none (words and story arithmetic only) |

Checked: `grants_informed` and `money_moved` are products of spending, shares and years only; `success_adj` enters at `moved_value`, after both.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
