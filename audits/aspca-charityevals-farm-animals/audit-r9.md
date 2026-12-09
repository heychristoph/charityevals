# Audit: aspca-charityevals-farm-animals, round 9 (verification of rule reform-speedup)
Result: 0.0003335 years of healthy life per 1,000 dollars (range -1.1e-8 – 19.2, as the page shows it). Verdict: pass.
Model-sha: 25ac8c02a91ef451ae16a816bb36394c749c6271ec9e3521f58afb14c4b62566
Rules: 0.14.3
Scope: scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.animal_laws, reworded explainers/notes naming the slider); no other row changed. Kind used: animal_laws.
Previous round (r8): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: def_ branch defends state and federal laws against rollback: animal_laws fits. One formula changed.
3. Preflight: 1 blocking (high gaps), identical on main.

No open high or medium.
