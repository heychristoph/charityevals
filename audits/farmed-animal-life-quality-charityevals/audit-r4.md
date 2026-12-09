# Audit: farmed-animal-life-quality-charityevals, round 4
Result: 1.388e-5 uov/$ = 2.718e-4 years of healthy life per 1,000 dollars (range -3.2e-5–0.00204, 7% of draws at or below zero, as audit-model prints them); cause median as audit-model prints it. Verdict: fix needed.
Verdict: fix needed
Model-sha: 2692dcd147b49d74b7d62d154522e3e9a76761386062798fa3b92abc8354db46
Rules: 0.10.1
Scope: scoped verification of the owner's story-wording change (2026-12-09, /tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: pass (blocking: none). Lows only: stale generated/distributions.json and simulation-spread notes, pre-existing.
Previous round: round 3 passed; no open high or medium.

Checked: The sentence says "$1,000 ... would improve the choices behind about {1000 * grants_informed / cost_total} of funders' animal grants and bring about {1000 * money_moved / cost_total} of extra giving, ... counting the chance the new charity fails". But grants_informed = grants_reading_estimates * share_bearing_on_estimates * share_not_done_otherwise * discounted_years and money_moved = movement_funding * extra_giving_share * share_not_done_otherwise * discounted_years: neither contains success_adj or organisation_success. success_adj is applied only later (moved_value and total_adj). Both figures are conditional on the charity succeeding, so the new words are false. The result itself is right (success_adj is applied once); only the story figures are conditional.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | story.sentence (and steps 2-3 totals) | Figure is conditional on success while the words say it counts the chance the charity fails. | grants_informed and money_moved carry no success factor; only total_adj and moved_value do. | Multiply both story figures by the expected share of the work done, (organisation_success + (1 - organisation_success) * failure_money_share), e.g. {1000 * grants_informed * (organisation_success + (1 - organisation_success) * failure_money_share) / cost_total|$}, and fit the steps' ops and totals to the same factor (the final op's ratio is computed from result, so it keeps closing); or, if the figures are meant to be conditional, end the sentence "if the new charity succeeds" (the old wording). | none to the result; the story figures fall by (1 - the expected share) |

## Sources checked
None re-fetched: no sourced number changed this round.

## Drivers
Unchanged from the previous round.
