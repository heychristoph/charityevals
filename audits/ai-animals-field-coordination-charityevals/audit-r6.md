# Audit: ai-animals-field-coordination-charityevals, round 6
Result: 3.805e-4 years of healthy life per 1,000 dollars (1.943e-5 uov/$) (range 4.448e-5 to 0.002623, 0% of draws at or below zero) (as audit-model prints it). Verdict: pass.
Verdict: pass
Model-sha: 68cc311b1a29c245b44ebe0014d4972f5c55fcb4ebb65bf0dff78b5aeefdb334
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Scoped verification of the follow-up fix to the story figure (/tmp/fixnotes/story-fix.md, "Follow-up"): the figure is now multiplied by `success_adj`. No row, input or result changed.
Preflight: pass (lows: one route has no share; distributions.json out of date; both pre-existing)
Previous round: round 5 had one open medium (story figure conditional on success).

No open high or medium.

Checked: story figure is 1000 * moved_per_dollar * success_adj; moved_value carries success_adj once, so the step 'result / (1000 * moved_per_dollar * success_adj)' closes at result. In each case the shared `success_adj` is the one the result uses once (no second success factor), the ratio step divides by the same product so the chain ends at `result`, and the words "counting the chance the new charity fails" are true of the figure.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
