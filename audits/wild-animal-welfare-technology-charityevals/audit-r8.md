# Audit: wild-animal-welfare-technology-charityevals, round 8
Result: 1.134e-4 years of healthy life per 1,000 dollars (5.790e-6 uov/$) (range 1.367e-5 to 7.074e-4, 0% of draws at or below zero) (as audit-model prints it). Verdict: pass.
Verdict: pass
Model-sha: 71f5ac69ae2d1f81b9518035f489cd18c18a9c5b63369a615ebbb3d8a3b583c7
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Scoped verification of the follow-up fix to the story figure (/tmp/fixnotes/story-fix.md, "Follow-up"): the figure is now multiplied by `success_adj`. No row, input or result changed.
Preflight: pass (low: distributions.json out of date, pre-existing)
Previous round: round 7 had one open medium (story figure conditional on success).

No open high or medium.

Checked: story figure is 1000 * moved_per_dollar * success_adj; moved_value carries success_adj once (downstream_value is 0), and the ratio step closes at result. In each case the shared `success_adj` is the one the result uses once (no second success factor), the ratio step divides by the same product so the chain ends at `result`, and the words "counting the chance the new charity fails" are true of the figure.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
