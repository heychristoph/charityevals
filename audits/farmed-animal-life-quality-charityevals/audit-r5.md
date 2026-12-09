# Audit: farmed-animal-life-quality-charityevals, round 5
Result: 2.718e-4 years of healthy life per 1,000 dollars (1.388e-5 uov/$; as in round 4, result unchanged) (as audit-model prints it). Verdict: pass.
Verdict: pass
Model-sha: 18f950b8c35cc6e1f586ad8c0ffbd8366ae35d3c0e9f91625819077faf4c189e
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Scoped verification of the follow-up fix to the story figure (/tmp/fixnotes/story-fix.md, "Follow-up"): the figure is now multiplied by `success_adj`. No row, input or result changed.
Preflight: pass (no blocking line); lows: simulation-spread notes and stale distributions.json, pre-existing
Previous round: round 4 had one open medium (story figure conditional on success).

No open high or medium.

Checked: both sentence figures (1000 * grants_informed * success_adj / cost_total and 1000 * money_moved * success_adj / cost_total) and the steps carry success_adj; moved_value carries it once (downstream_value is 0, so total_adj's copy does not apply), and the step-4 ratio divides by the same product so the steps close at result. In each case the shared `success_adj` is the one the result uses once (no second success factor), the ratio step divides by the same product so the chain ends at `result`, and the words "counting the chance the new charity fails" are true of the figure.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
