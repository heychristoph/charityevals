# Audit: animal-clauses-ai-policy-charityevals, round 14 (verification of rule reform-speedup)
Result: 0.00003466 years of healthy life per 1,000 dollars (range -2.7e-10 – 42672, as the page shows it). Verdict: pass.
Model-sha: 5afe9521d4495ec47c8e226927b0c3bac74368b9fac84a26f37b65b1e5ebe66b
Rules: 0.15.1
Scope: scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.catastrophic_policy, reworded explainers/notes naming the slider); no other row changed. Kind used: catastrophic_policy.
Previous round (r13): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: A clause in the EU AI code of practice: an AI policy, so catastrophic_policy per the brief, though its effect is on farmed animals (animal_laws is the other candidate; a voluntary code's clause is nearer to AI policy than to a farm law). Text reworded (explainer, gap note).
3. Preflight passes.

No open high or medium.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline 0.00003466 → 0.0002105 (+5.1e+2%), 9 rows changed, against 8b6a06ab.
