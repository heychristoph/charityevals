# Audit: ai-animals-field-coordination-charityevals, round 5
Result: 3.805e-4 years of healthy life per 1,000 dollars (1.943e-5 uov/$) (range 4.448e-5 to 0.002623, 0% of draws at or below zero, as audit-model prints them: the page's). Verdict: fix needed.
Verdict: fix needed
Model-sha: 83643b832ca01845a055ff331543b1f3e4b016b86924e8e2a14a223150c22401
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Scoped check of one change: the story wording "if the charity succeeds" became "counting the chance the new charity fails" (/tmp/fixnotes/story-fix.md). No row, input or result changed.
Preflight: pass (lows: one route has no share; distributions.json out of date; both pre-existing)
Previous round: round 4 passed with no open high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | story | `story.sentence` and the step text that carries the same figure | The sentence now says the figure counts the chance the new charity fails, but the dollars changed (`1000 * moved_per_dollar`) comes from `moved_per_dollar = informed_money / cost_total`, which does not include `success_adj` (the shared success step is applied only further down, in the value rows). The figure is what the charity changes if it runs, so the new words are false. | `story.sentence`, `story.steps`; rows `moved_per_dollar = informed_money / cost_total`, `success_adj` | Multiply the sentence's figure and the matching total step by `success_adj` (the live expression `1000 * X * success_adj`; the ratio step `result / (...)` then follows), or word it 'if the charity keeps running' again; the owner asked for the first wording, so include the success step. | none (words and story arithmetic only) |

Checked: `informed_money` has no organisation_success term. `success_adj` enters at `moved_value`, which the story's last step (`result / (1000 * moved_per_dollar)`) covers, but the sentence and the third step stop before it.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
