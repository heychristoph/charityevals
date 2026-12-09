# Audit: animal-charity-evaluators-charityevals, round 13 (re-verification of rules sads-v2 and broiler-breeders)

Result: 6.855e-5 uov/$ = 0.001342 years of healthy life per $1,000 (range 4.178e-4 to 0.004544, 0% of draws at or below zero, as audit-model prints them), unchanged by the fix (text only).
Verdict: pass
Model-sha: ac42f709be4ea87e63ae7f15f9b3f8ff688ac2d5a53cc5521ae17b4724692c36
Rules: 0.11.1
Scope: the findings of round 12 and the changes made for them (`git diff 38123601..df130819` on the model and write-up: one clause of the `moved_dollar_value` explainer and one sentence of the write-up's "How it is counted" paragraph). No row value or formula changed.
Preflight: `npx tsx scripts/preflight.ts animal-charity-evaluators-charityevals`: one blocking line, `gaps` (no gaps list), which main (6ca6ece6) shows too (the model has no `gaps` key on either); low 'simulation out of date'. audit-model: 0 findings, result as in round 12.

Previous round:
- Finding 1 (medium, write-up says the figures are all ACE's own evaluations): RESOLVED. The write-up now reads "Those figures are ACE's own evaluations, except The Humane League's, which is read at our own models of it (owner decision, December 2026); so this model is not an independent check of ACE's choices." It matches the formula (`#charityevals:the-humane-league`, the other seven `#ace:`), the summary and the row explainer.
- Finding 2 (low, 85-89% unsourced): RESOLVED. The explainer now says ACE's import "credits it with most of every pledge it works on".
- Finding 3 (low, joint high negative in audit-model): not a fix of the builder's; unchanged, a corner of every input at its end at once, not the page's range. Still open as a low, never re-opening a round.

No new high or medium introduced by the fix.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | mechanical | audit-model joint low-high | Joint high is negative (4.043e-8 to -0.4212), as in round 12. | Check which input pair flips the sign at the corner (resource_shares and the Humane League aggregate's negative branches); no change needed if it is the corner only. | none at defaults |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source changed. |

## Drivers
mobiliser_share, daly_per_sad, missing_data_discount, `@next_dollar.animal_charity_evaluators`, win_years_counted, chicken_vs_person; as in round 12.
