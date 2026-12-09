# Audit: animal-clauses-ai-policy-charityevals, round 14 (verification of rule reform-speedup)
Result: 0.00003466 years of healthy life per 1,000 dollars (range -2.7e-10 – 42672, as the page shows it). Verdict: pass.
Model-sha: 3ae4e3307433dc0614f06ad3b4944176824ae42a971254ec2977b48fe9b7de29
Rules: 0.14.3
Scope: scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.catastrophic_policy, reworded explainers/notes naming the slider); no other row changed. Kind used: catastrophic_policy.
Previous round (r13): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: A clause in the EU AI code of practice: an AI policy, so catastrophic_policy per the brief, though its effect is on farmed animals (animal_laws is the other candidate; a voluntary code's clause is nearer to AI policy than to a farm law). Text reworded (explainer, gap note).
3. Preflight passes.

No open high or medium.
