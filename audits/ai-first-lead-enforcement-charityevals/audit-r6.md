# Audit: ai-first-lead-enforcement-charityevals, round 6 (verification of rule reform-speedup)
Result: 0.3552 years of healthy life per 1,000 dollars (range 3.4e-10 – 45737, as the page shows it). Verdict: pass.
Model-sha: 5ab09318f1b51952afa56a6c3fe84381fea54417f9f06cd38de57e4e95cb48b7
Rules: 0.14.3
Scope: scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.health_laws, reworded explainers/notes naming the slider); no other row changed. Kind used: health_laws.
Previous round (r5): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: Enforcement of India's lead paint rule: health_laws fits (the fact's own anchor is lead-paint limits). Evaluator years (LEEP 8) stay in the explainer.
3. Preflight passes.

No open high or medium.
