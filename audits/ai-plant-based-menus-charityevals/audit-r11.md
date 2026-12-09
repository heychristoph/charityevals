# Audit: ai-plant-based-menus-charityevals, round 11 (verification of rule reform-speedup)
Result: 0.00047 years of healthy life per 1,000 dollars (range -4.9e-11 – 445, as the page shows it). Verdict: pass.
Model-sha: afafb973dc029e0429122f64f1d7d19f7458472536fcc97e56fae169b94d8429
Rules: 0.15.1
Scope: scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.institutional_food, reworded explainers/notes naming the slider); no other row changed. Kind used: institutional_food.
Previous round (r10): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: Municipal school menus won: institutional_food fits.
3. Preflight passes.

No open high or medium.
