# Audit: ai-plant-based-menus-charityevals, round 11 (verification of rule reform-speedup)
Result: 0.00047 years of healthy life per 1,000 dollars (range -4.9e-11 – 445, as the page shows it). Verdict: pass.
Model-sha: 771f0dd9aee53643ceb3280ba33d8c915ab166f104eca2dc2c0bcb342dca8416
Rules: 0.15.1
Scope: scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.institutional_food, reworded explainers/notes naming the slider); no other row changed. Kind used: institutional_food.
Previous round (r10): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: Municipal school menus won: institutional_food fits.
3. Preflight passes.

No open high or medium.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline 0.00047 → 0.003673 (+6.8e+2%), 5 rows changed, against 8b6a06ab.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.003673 → 0.003671 (−0.056%), 16 rows changed, against the tree before the rule.
