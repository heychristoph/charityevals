# Audit: ai-grant-evaluator-charityevals, round 8 (verification of rule reform-speedup)
Result: 0.003356 years of healthy life per 1,000 dollars (range 3.1e-11 – 423, as the page shows it). Verdict: pass.
Model-sha: 34676ef45a86563d036454981405909587931a791a7fca8335c336e974989ef6
Rules: 0.14.3
Scope: scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.other, reworded explainers/notes naming the slider); no other row changed. Kind used: other.
Previous round (r7): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: years_of_impact reads @reform_speedup.other; policy branch unused, no won reform. Fits.
3. Preflight passes.

No open high or medium.
