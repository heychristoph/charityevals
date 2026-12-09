# Audit: peta-charityevals-policy, round 7 (verification of rule reform-speedup)
Result: -0.002890 years of healthy life per 1,000 dollars (main -0.002143, +35% larger harm; range -0.08643 - 0.04844, 32% at or below zero).
Verdict: pass
Model-sha: e20012b1beaff81d270a79a2a0afdd68afaa24ca7748a7e9766339be9c3c3cca
Rules: 0.14.3
Scope: `git diff 95314ddc..HEAD` on the model and write-up (rule reform-speedup, rules 0.14.2 and 0.14.3): `years_of_impact` -> `@reform_speedup.animal_laws`; one explainer reworded (the pointer to the removed "Your values" page dropped). The kind each row reads against what it credits, text quoting the years or the result composition, the result against the rule-change list; no import, so no evaluator view.
Previous round (r6): pass; no open high or medium.

Checks:
- Only the rule changed: rows reading `$win_years_counted` now read the fact; nothing else in the model differs from 95314ddc.
- Kind: NIH and FDA moves on animal testing are regulations on animal use: animal_laws (7). The freed-animals branch keeps its own `wild_years_sooner`. Rows moved as the rule says: the federal branch x1.348 (7 vs 5 years, discounted), the side effect on people's health moves with it (-0.52 of -0.49 ced), so "almost all of it a side effect on people's health" still holds. Preflight against main (95314ddc): identical (no blocking line main does not show; the same pre-existing lines, plus the low simulation out of date).

## Findings
No open high or medium.

## Sources checked
No sourced number changed. `facts/reform_speedup.json` rows read for the kind each model uses.
