# Audit: animal-law-enforcement-charityevals, round 10 (verification of rule reform-speedup)
Result: -0.00003571 years of healthy life per 1,000 dollars (range -5.6 – 0.0000024, as the page shows it). Verdict: pass.
Model-sha: d55b37121458d07b28d41e22af2750a600ab3098e4401c3b236f9fd56c14c71c
Rules: 0.14.3
Scope: scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.animal_laws, reworded explainers/notes naming the slider); no other row changed. Kind used: animal_laws.
Previous round (r9): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: Enforcement won by court cases on the pig tail-docking ban: animal_laws ('law, rule or enforcement action') fits exactly.
3. Preflight: 1 blocking (high routes: no routes list), unchanged by the diff, so on main too.

No open high or medium.
