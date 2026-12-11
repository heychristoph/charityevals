# Audit: humane-society-of-the-united-states-charityevals-plant-based, round 10 (verification of rule reform-speedup)

Result: 0.0016 years of healthy life per $1,000 (check.ts, our view); the evaluator view is not touched (own model, no imports). Verdict: pass.
Verdict: pass
Model-sha: 6c873fbdc7d27e007dcaa73520b9121774e0e6bb59288b7ff66bdb2bcef7686c
Rules: 0.15.1
Scope: `git diff 95314ddc..HEAD` on the model and write-up (only years_of_impact now read @reform_speedup.institutional_food; explainers reworded), kind fit, text quoting the years or the slider, preflight.
Previous round: round 9; its open findings are not re-opened (scoped).

## Checks
- Diff: only the rule's change; nothing else changed. Kind: menu commitments: institutional_food fits.
- Preflight: no blocking line beyond those the untouched model rows already gave on main (gaps/routes lists, shared-fact lines, out-of-date simulation); none is from this rule.

No findings.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline 0.001603 → 0.009054 (+4.6e+2%), 5 rows changed, against 8b6a06ab.

Re-stamped (10 Dec 2026), rule cattle-transport: Cattle get their own suffering figures and welfare range, and live transport is counted: the replaced meal, its species shares (a new cattle, sheep and goats share at Ambitious Impact's 2024 cattle weight), the alternative-protein meal, the dairy serving and the person-year are rebuilt on the shared dairy, calf, veal and beef figures and the per-journey transport figures (facts built by scripts/_cattle-transport-facts.py); welfare_ranges.cattle_vs_chicken becomes cattle's own judgment (the pig's range times Ambitious Impact's cattle-to-pig sentience ratio); every model that counted cattle in its pig row gets sads_cattle and ced_cattle; Compassion in World Farming's other campaigns get a live-export branch (Stena Line's end of calf shipments from Ireland to France) in place of part of their catch-all. Mechanical: headline 0.009054 → 0.009031 (−0.26%), 14 rows changed, against the tree before the rule.

Re-stamped (11 Dec 2026), rule climate-side-effect: Greenhouse gases in a model whose cause isn't climate are a side effect: tonnes tagged in the 18 models that lacked it, and the tonnes' conversion reads its own non-death weight as 1 there, so the side-effects setting applies once (owner decision 2026-12-11). Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
