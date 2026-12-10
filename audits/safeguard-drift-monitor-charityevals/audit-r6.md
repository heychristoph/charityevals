# Audit: safeguard-drift-monitor-charityevals, round 6 (scoped verification)
Result: 0.2515 years of healthy life per $1,000 (range -0.2098 to 7.281, 30% of draws at or below zero); round 5: 0.2403 (range -0.3217 to 9.263, 32%)
Verdict: fail
Model-sha: 3ac1b4318a1628a24f08ffd8ece551bbf0a663dfe74b1b8e8b83613184567a61
Rules: 0.15.2
Scope: commit b874cf4b (false assurance / safety stamp moved out of unmodelled_benefits_adj into the shared safety_washing_share): the double count, the new best and range of unmodelled_benefits_adj against its explainer, routes, gaps and write-up, typed numbers the change touched, and any new high or medium. No source or scope re-audit.
Previous round: round 5 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | none open | double count | unmodelled_benefits_adj | Resolved: the false-assurance item is out of the explainer and the best (+1% to +5%, items +4, +3, -2, +0 = +5%) and low (-12% to -5%); route (line 259) points to safety_washing_share as modelled; gap entry removed; write-up lines 43, 67 and 114 point to {{row:safety_washing_share}}. | - | result about 5% higher |
| 2 | medium (new) | typed number | model gaps line 179 and route note line 338 | The staff-alumni uncapped size is typed as +352% of the result without the route; the engine gives fb_staff_value_uncapped 2863.75 / outcome_without_alumni 431.79 = +663%, which the write-up now states (the builder recomputed the write-up, 692% to 663%, but not these two model notes). The model and its write-up now disagree by nearly 2x. | Replace both +352% with +663% (or use a placeholder). | none on the result |
| 3 | low | stale text | route notes | None other found. | - | none |

## Checks
- Typed +663% checked: _rowvals fb_staff_value_uncapped 2863.75 and outcome_without_alumni 431.79, ratio 6.63; the write-up's three mentions agree; the model's two mentions (+352%) do not.
- alumni_cap_share 0.3, unmodelled_benefits_adj 0.05, safety_washing_share -0.05 as the model states.
- Headline from audit-model.ts.
- Placeholders in the model and write-up all name existing rows (checked by script).
- Grep of model and write-up: no sentence says the AI cut includes Rethink's backfire chance (the remaining 'backfire step included' text is on the pandemic and nuclear rows, where it is true), and no speed-up share.
- safety_washing_share is in the formula of the result; the item no longer appears in the catch-all list, its route points to it as modelled, and its gap entry is gone.
