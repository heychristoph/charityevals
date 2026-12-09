# Audit: ai-first-lmic-regulatory-readiness-charityevals, round 6
Result: 0.5130 years of healthy life per 1,000 dollars (0.02619 uov/$) (range 0.000 to 4.321, 21% of draws at or below zero, as audit-model prints them: the page's). Verdict: fix needed.
Verdict: fix needed
Model-sha: 88387cae778582ce93e549de7446b52e66f5a868b20792f10c421946137439eb
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Scoped check of one change: the story wording "if the charity succeeds" became "counting the chance the new charity fails" (/tmp/fixnotes/story-fix.md). No row, input or result changed.
Preflight: pass (low: distributions.json out of date, pre-existing)
Previous round: round 5 passed with no open high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | story | `story.sentence` and the step text that carries the same figure | The sentence now says the figure counts the chance the new charity fails, but the years of a new treatment's use brought forward (`1000 * pair_years_brought_forward / cost_total`) comes from `pair_years_brought_forward = units_affected_per_year * support_years * p_success * years_of_impact`, which does not include `success_adj` (the shared success step is applied only further down, in the value rows). The figure is what the charity changes if it runs, so the new words are false. | `story.sentence`, `story.steps`; rows `pair_years_brought_forward = units_affected_per_year * support_years * p_success * years_of_impact`, `success_adj` | Multiply the sentence's figure and the matching total step by `success_adj` (the live expression `1000 * X * success_adj`; the ratio step `result / (...)` then follows), or word it 'if the charity keeps running' again; the owner asked for the first wording, so include the success step. The figure is explicitly conditional on running: `units_affected_per_year` uses `scale_share_if_running`. | none (words and story arithmetic only) |

Checked: `pair_years_brought_forward` has no success_adj; `success_adj` sits in `total_adj`, applied after the story figure. Its `p_success` is a different chance (decisions come earlier).

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
