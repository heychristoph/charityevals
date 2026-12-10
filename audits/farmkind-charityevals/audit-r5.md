# Audit: farmkind-charityevals, round 5 (re-verification of rules coalition-credit and pledge-cost)
Result: 1.884e-4 uov/$ = 0.003690 years of healthy life per 1,000 dollars (range 0.001010 - 0.01186, 0% of draws at or below zero); ranked animal-welfare median about 0.0015 (x2.5). Was 0.001494 in round 4 (The Humane League at our models), now the five recipients each at their evaluator's own figure.
Verdict: pass
Model-sha: fbe40d0fe6a5936e8c142c8d0cbe8a6c2e6d0395cdda4a90b1fe4039ead29796
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD` on the model and write-up (no round on these rules yet; `git diff 9fde95c3..HEAD` shows the same two edits plus the PR 118 swap's undo). The `value_destinations` formula reads `#ace:the-humane-league` again with `#ace:` Sinergia, Dansk Vegetarisk Forening and Shrimp Welfare Project and `#charityevals:good-food-institute` (the Good Food Institute has no evaluator estimate on the site, so its own model is its figure); the summary, the explainer and the write-up ("Four of the figures are Animal Charity Evaluators' evaluations ... The Good Food Institute's is our own") agree with it and with each other. "Much lower in our own estimates" holds: ACE's THL figure is 0.0433 years per $1,000 against 0.00066 (corporate campaigns), 0.00165 (other programmes) and 0.00413 (grants), 10 to 65 times lower. Rules' path through the destinations: the three ACE imports and the Good Food Institute model are untouched by coalition-credit and pledge-cost (their files are not in the diff), and the only recipient the rules move is The Humane League's three models, which no destination reads now; so the rules change this model's result by nothing, and the +147% against round 4 is the switch back to ACE's figure. No other text types the old composition (grep).
Preflight: passes (no blocking line); low: simulation out of date.
Previous round: round 4 passed (no open high or medium; rules 0.11.1).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| (none) | - | - | - | No open high or medium. | - | - | - |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source changed. |

## Drivers
Unchanged: `mobiliser_share`, `@next_dollar.farmkind`, `missing_data_discount`, `daly_per_sad`, `win_years_counted`, `chicken_vs_person`; now also ACE's THL figure (about 0.043) in the destination mix.

Sanity check: 0.0037, 2.5x the ranked animal-welfare median, 0% of draws at or below zero; plausible given ACE's high THL figure, which the text says.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.002806 → 0.002796 (−0.37%), 10 rows changed, against the tree before the rule.
