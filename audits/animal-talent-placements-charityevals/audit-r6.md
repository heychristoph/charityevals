# Audit: animal-talent-placements-charityevals, round 6
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 5 on main, renumbered.)
Result: 0.000941 years of healthy life per 1,000 dollars (range 1.226e-4 to 0.005753, 0% of draws at or below zero) (as audit-model prints it). Verdict: pass.
Verdict: pass
Model-sha: d3a94e476a83703ac076f4c9668043550e9ba8b2288c55104301de4cac38129a
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Scoped verification of the follow-up fix to the story figure (/tmp/fixnotes/story-fix.md, "Follow-up"): the figure is now multiplied by `success_adj`. No row, input or result changed.
Preflight: pre-existing blocking lines only (no gaps list, no routes list), out of scope this round; low: generated simulation out of date
Previous round: round 4 had one open medium (story figure conditional on success).

No open high or medium.

Checked: cost per person placed is cost_total / (careers_changed * success_adj) and people placed 1000 * careers_changed * success_adj / cost_total; outcome_total multiplies the whole sum by success_adj once, so these are expectations and the ratio step closes at result. In each case the shared `success_adj` is the one the result uses once (no second success factor), the ratio step divides by the same product so the chain ends at `result`, and the words "counting the chance the new charity fails" are true of the figure.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
