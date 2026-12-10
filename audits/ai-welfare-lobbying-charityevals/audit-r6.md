# Audit: ai-welfare-lobbying-charityevals, round 6 (verification of rule reform-speedup)
Result: -0.001508 years of healthy life per 1,000 dollars (range -77.4 – 0.000034, as the page shows it). Verdict: pass.
Model-sha: f3cb66a083e4a744ede8803a599d060de1ea8fb176f023103a7ca29c519f66ef
Rules: 0.15.1
Scope: scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.catastrophic_policy, reworded explainers/notes naming the slider); no other row changed. Kind used: catastrophic_policy.
Previous round (r5): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: Companies adopt AI welfare protections and governments keep the question open: the nearest kind is catastrophic_policy (AI policy), as the brief says; it is a voluntary corporate norm rather than a law, but no kind fits better and the animal pledges kind is about animal pledges. Three text spots reworded (row explainer, counterfactual_adj, one gap note); write-up line 48 and 69 say 'the years a won change counts (shared)', still true.
3. Preflight passes (one medium lint, p_ai_can_feel has no range, untouched by the rule and present on main).

No open high or medium.
