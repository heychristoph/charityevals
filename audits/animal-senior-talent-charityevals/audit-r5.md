# Audit: animal-senior-talent-charityevals, round 5
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 4 on main, renumbered.)
Result: 9.822e-4 years of healthy life per 1,000 dollars (5.015e-5 uov/$) (range 1.219e-4 to 0.005757, 0% of draws at or below zero, as audit-model prints them: the page's). Verdict: fix needed.
Verdict: fix needed
Model-sha: 66bc37ca1d53a1aa7c3e393ad435ac679832e8a6617cd6a91e6a379b4332936c
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Scoped check of one change: the story wording "if the charity succeeds" became "counting the chance the new charity fails" (/tmp/fixnotes/story-fix.md). No row, input or result changed.
Preflight: two blocking lines, both pre-existing and not from this change (no `gaps` list, no `routes` list: highs for the builder, out of scope for this round); distributions.json out of date (low)
Previous round: round 3 passed with no open high or medium.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | story | `story.sentence` and the step text that carries the same figure | The sentence now says the figure counts the chance the new charity fails, but the managers brought into senior roles (`1000 * careers_changed / cost_total`) comes from `careers_changed = fellows_placed * share_hired_senior`, which does not include `success_adj` (the shared success step is applied only further down, in the value rows). The figure is what the charity changes if it runs, so the new words are false. | `story.sentence`, `story.steps`; rows `careers_changed = fellows_placed * share_hired_senior`, `success_adj` | Multiply the sentence's figure and the matching total step by `success_adj` (the live expression `1000 * X * success_adj`; the ratio step `result / (...)` then follows), or word it 'if the charity keeps running' again; the owner asked for the first wording, so include the success step. | none (words and story arithmetic only) |

Checked: `careers_changed` has no organisation_success term; `success_adj` is applied only in `outcome_total`.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
