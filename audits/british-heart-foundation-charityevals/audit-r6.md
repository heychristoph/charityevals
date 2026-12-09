# Audit: british-heart-foundation-charityevals, round 6 (verification of rule reform-speedup)
Result: 0.003274 years of healthy life per 1,000 dollars (range 1.6e-7 – 7.7, as the page shows it). Verdict: pass.
Model-sha: 3d0f5ce4a2b4cf27ea890294a8462988b04241cd94df428735ed19428f05dbb7
Rules: 0.15.1
Scope: scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.health_laws, reworded explainers/notes naming the slider); no other row changed. Kind used: health_laws.
Previous round (r5): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: Policy branch is the Tobacco and Vapes Act (a sales ban): health_laws fits. Write-up line 63 ('Years brought forward: 2 to 15') belongs to the research branch, still true; line 51 says 'the site's shared years' without a number.
3. Preflight: 1 blocking (high gaps), identical on main.

No open high or medium.
