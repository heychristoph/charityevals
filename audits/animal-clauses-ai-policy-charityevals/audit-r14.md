# Audit: animal-clauses-ai-policy-charityevals, round 14 (verification of rule reform-speedup)
Result: 0.00003466 years of healthy life per 1,000 dollars (range -2.7e-10 – 42672, as the page shows it). Verdict: pass.
Model-sha: 310a9da75fdd001a6eeb1621e969beafdfdffb122d1d2aa93f98439baa91264c
Rules: 0.15.1
Scope: scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.catastrophic_policy, reworded explainers/notes naming the slider); no other row changed. Kind used: catastrophic_policy.
Previous round (r13): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: A clause in the EU AI code of practice: an AI policy, so catastrophic_policy per the brief, though its effect is on farmed animals (animal_laws is the other candidate; a voluntary code's clause is nearer to AI policy than to a farm law). Text reworded (explainer, gap note).
3. Preflight passes.

No open high or medium.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline 0.00003466 → 0.0002105 (+5.1e+2%), 9 rows changed, against 8b6a06ab.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.0002105 → 0.0002099 (−0.25%), 19 rows changed, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
