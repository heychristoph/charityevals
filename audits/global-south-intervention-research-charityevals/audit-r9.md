# Audit: global-south-intervention-research-charityevals, round 9
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 7 on main, renumbered.)
Scoped verification of the follow-up to the story-wording round (/tmp/fixnotes/story-fix.md, "Follow-up"). Previous round 6 failed with one medium: the story figure was conditional on success. No row, input or result changed in this round; only the story sentence and steps.
Result: unchanged from the previous round (no row, input or result changed).
Verdict: pass
Model-sha: 4fc46939e81920ec386e1cf5c81201b35c2606a6e08921c2e6b491dce2081e6a
Rules: 0.10.1
Scope: unchanged. Idea model (theoretical). Round 6's medium (story figure conditional on success) and the changes made for it.
Preflight: two blocking lines, both pre-existing and not introduced by the story change (no `gaps` list, no `routes` list), treated as pre-existing lows per the round brief; low: simulation out of date.
Previous round: round 6 had one open medium (story).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | resolved (was medium) | story | `story.sentence`, `story.steps` | Resolved. The story figure is now multiplied by `success_adj`, the shared success step the result uses, so it is the unconditional expectation and "counting the chance the new charity fails" is true. | `1000 * moved_per_dollar * success_adj` (sentence and step total), op `× {moved_per_dollar * success_adj}`, ratio op `result / (1000 * moved_per_dollar * success_adj)`. `moved_value = informed_money_value * success_adj * (1 + research_side_effects)`: the same `success_adj`, once. | none | none |

No new high or medium found. Lows (pre-existing, not reopening the round): generated/distributions.json out of date (run `npx tsx scripts/summaries.ts`).

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from the previous round.
