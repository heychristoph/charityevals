# Audit: ai-consultation-engagement-charityevals, round 9 (verification of rule reform-speedup)
Result: 0.00003051 years of healthy life per 1,000 dollars (range -4.0e-7 – 103670, as the page shows it). Verdict: pass.
Model-sha: 96ec50e6dc1aba8ff872b0a3f25150673a7d177e57cfafca8e7d6b19c7b53675
Rules: 0.14.3
Scope: scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.animal_laws, reworded explainers/notes naming the slider); no other row changed. Kind used: animal_laws.
Previous round (r8): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: Won farmed-animal consultation changes (rules, standards): animal_laws fits. Explainers reworded, text 'years-counted slider's question' reworded.
3. Preflight passes.

No open high or medium.
