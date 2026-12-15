# Audit: first-domino-charityevals, round 5 (scoped verification of rule no-staff-alumni)
Result: 0.02334 uov/$ = 0.4571 years of healthy life per 1,000 dollars (range 0.01392 - 3.293 years per $1,000, 4% of draws at or below zero); moved by the rule from 0.4742 (inventory/rule-changes/no-staff-alumni.md, before and after as in its table).
Verdict: pass
Model-sha: 5a31376524e924ff7a8edc0f623091ba2a6f1bbec17ff58d841ef6b88ad797ef
Rules: 0.16.0
Scope: this model moved only because it reads other models' values (value_destinations, moved_dollar_value, prior_dollar_value and the founded-organisation cost rows), which moved with the rule. `git diff e1305230 HEAD -- models/catastrophic-risk/first-domino-charityevals.json writeups/first-domino-charityevals.md` is empty.
Previous round: round 4 (not re-opened).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No finding. | | |

## Checks
- The model and write-up are byte-identical to round 4's; the model has no staff-alumni rows and no programme-participant branch of its own, so the rule changes nothing in it directly.
- audit-model: 0.4571 years per $1,000, equal to the "after" in the inventory.
- Typed numbers that read the moved rows still hold against the engine: gh_money_moved 124,311 (text: about $124,000), moved_value 18,901 (text: about 19,000 units), gh_moved_dollar_net_value 0.304 (text: about 11,500 units for $250,000 x 30% x half new money); career share about two thirds and donations a little over a quarter of the total.
- No text describes a staff-alumni route, a cap or an alumni percentage (grep).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline 0.4525 → 0.4533 (+0.16%), 19 rows changed, against e1305230.

Re-stamped (15 Dec 2026), rule lead-figure-refs: Every #owner:charity reference reads the charity's lead evaluator (INV-29); evaluators' own models keep their own figures. Mechanical: headline 0.4533 → 0.4532 (−0.021%), 10 rows changed, against the tree before the rule.

Re-stamped (15 Dec 2026): Text: The Humane League named at the figure its page leads with (rule lead-figure-refs). Mechanical: headline unchanged, against 911a6c10.
