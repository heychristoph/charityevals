# Audit: american-heart-association-charityevals, round 3 (verification of rule reform-speedup)
Result: 0.002552 years of healthy life per 1,000 dollars (range 3.3e-7 – 2.5, as the page shows it). Verdict: pass.
Model-sha: c3954f7fa0d6e78ec62a4fd89498a21c1844dc6397eb3228597ad6f5f1e94dae
Rules: 0.15.1
Scope: scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.health_laws, reworded explainers/notes naming the slider); no other row changed. Kind used: health_laws.
Previous round (r2): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: Tobacco advocacy (health_laws, fits) and 'other heart and stroke policy' (school CPR, sugary-drink taxes, nutrition standards, coverage). The second branch is mostly health laws and standards, so one kind is defensible; coverage is a minority. Low only: if the builder wants exactness, give the non-tobacco branch its own row, as for ACS.
3. Preflight: 1 blocking (high gaps), identical on main.

No open high or medium.
