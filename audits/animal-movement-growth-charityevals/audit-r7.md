# Audit: animal-movement-growth-charityevals, round 7
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 6 on main, renumbered.)
Result: 6.061e-5 uov/$ = 0.001187 years of healthy life per 1,000 dollars (range 3.374e-4 to 0.004015, 0% of draws at or below zero) (as audit-model prints it). Verdict: pass.
Verdict: pass
Model-sha: ea4f89429f8e4e453935e1f8fd24a61257632517219e11dc880258fffe0e7ac3
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Scoped verification of the follow-up fix to the story figure (/tmp/fixnotes/story-fix.md, "Follow-up"): the figure is now multiplied by `success_adj`. No row, input or result changed.
Preflight: pre-existing blocking lines only (no gaps list, no routes list), out of scope this round; low: generated simulation out of date
Previous round: round 5 had one open medium (story figure conditional on success).

No open high or medium.

Checked: story.sentence and steps carry 1000 * apprentices_funded * placement_years * 365 * success_adj / cost_total. success_adj multiplies both branches of the result (careers_value and placement_work_value), so the days of work figure is the unconditional expectation. In each case the shared `success_adj` is the one the result uses once (no second success factor), the ratio step divides by the same product so the chain ends at `result`, and the words "counting the chance the new charity fails" are true of the figure.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
