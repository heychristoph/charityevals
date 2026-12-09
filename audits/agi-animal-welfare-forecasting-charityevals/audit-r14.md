# Audit: agi-animal-welfare-forecasting-charityevals, round 14 (verification of rule reform-speedup)
Result: 0.00032 years of healthy life per 1,000 dollars (range -0.000017 – 9.1, as the page shows it). Verdict: pass.
Model-sha: 73df3210247971547ad730d32faf6342c94d127b7246212de38caed3346693ec
Rules: 0.15.1
Scope: scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.other, reworded explainers/notes naming the slider); no other row changed. Kind used: other.
Previous round (r13): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: years_of_impact reads @reform_speedup.other; policy branch unused (0), so no won reform is credited. Fits. The animal charities are read live and carry their own kinds.
3. Preflight passes.

No open high or medium.
