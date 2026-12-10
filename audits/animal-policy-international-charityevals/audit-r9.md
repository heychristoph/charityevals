# Audit: animal-policy-international-charityevals, round 9 (verification of rule reform-speedup)
Result: 0.0008905 years of healthy life per 1,000 dollars (range -0.000087 – 22.9, as the page shows it). Verdict: pass.
Model-sha: 766aacf5e98736386ed6272f526f01caefb0924b33671f6e78337d3a5320f3ce
Rules: 0.15.1
Scope: scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.animal_laws, reworded explainers/notes naming the slider); no other row changed. Kind used: animal_laws.
Previous round (r8): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: Import rules for eggs and pork (EU, UK, NZ), a regulation: animal_laws fits. One formula changed.
3. Preflight: 1 blocking (high gaps), identical on main.

No open high or medium.
