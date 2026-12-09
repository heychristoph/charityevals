# Audit: charityevals-charityevals, round 4
Result: 0.08945 uov/$ = 1.752 years of healthy life per 1,000 dollars (range 0.325–8.32, 0% of draws at or below zero, as audit-model prints them); cause median as audit-model prints it. Verdict: fix needed.
Verdict: fix needed
Model-sha: d010bdb55cdbfc60ae9df0d374efddc75911960436a65ebfaf385b09eebf95fc
Rules: 0.10.1
Scope: scoped verification of the owner's story-wording change (2026-12-09, /tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: one blocking line, "high routes: no routes list". Pre-existing (not introduced by this change; out of scope for this round per the change notes): noted as a pre-existing low, not failing the round on it. Other line: stale generated/distributions.json (low).
Previous round: round 3 passed; no open high or medium.

Checked: The sentence says "$1,000 to charityevals as a new organisation would move about {1000 * (money_moved + informed_money) / cost_total|$} ..., counting the chance the new charity fails". money_moved = donor_giving_years * donor_own_effect * donor_wait_discount * donors_missing_data_adj and informed_money = founders_informed_money + orgs_informed_money carry no organisation_success or success_adj (total_adj here has none either); success_adj is applied only in moved_value and the route values. The figure is conditional on success, so the new words are false. The result is right; only the story figure is conditional.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | story.sentence (and the step total) | Figure is conditional on success while the words say it counts the chance the charity fails. | money_moved and informed_money have no success factor; moved_value multiplies by success_adj afterwards. | Multiply the figure by (organisation_success + (1 - organisation_success) * failure_money_share) in the sentence and in the step's op and total (the last op's ratio is computed from result, so it keeps closing); or end the sentence "if the new charity succeeds" (the old wording). | none to the result; the story figure falls by (1 - that share) |
| 2 | low | structure | routes | Pre-existing: no routes list (preflight high line). | scripts/preflight.ts | Add the routes list per build-cea references/impact-routes.md. | none |

## Sources checked
None re-fetched: no sourced number changed this round.

## Drivers
Unchanged from the previous round.
