# Audit: american-cancer-society-charityevals, round 7 (verification of rule reform-speedup)
Result: 0.002499 years of healthy life per 1,000 dollars (range 2.8e-7 – 1.9, as the page shows it). Verdict: fail.
Model-sha: d197797b41c822ade133fe99084bffd806cd04fdb75b5b61588686dce335f2d0
Rules: 0.15.1
Scope: scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9): rows that read the removed $win_years_counted now read @reform_speedup.<kind>. `git diff 95314ddc..HEAD` on the model and write-up: only the rule's changes (formula to @reform_speedup.health_laws, reworded explainers/notes naming the slider); no other row changed. Kind used: health_laws.
Previous round (r6): pass.

Checks:
1. Diff: only the rule's change. Evaluator view: not an import, nothing to reproduce (check.ts: model valid, headline as above).
2. Kind and text: One row, adv_years_of_impact, now @reform_speedup.health_laws and feeds both branches: tobacco advocacy (taxes, smoke-free and flavour rules: health_laws, right) and coverage advocacy (screening and biomarker-testing coverage laws, follow-up coverage, cancer-research budgets: the fact's social_policy, 'aid and budgets, R&D funding, medicines access'). The coverage branch credits 7 years where its kind gives 5.
3. Preflight: 2 blocking (high shared-fact share_burden_averted_per_research_year id clash, high gaps); both in lines the diff does not touch, so on main too; not new.

| Severity | Finding | Fix |
|---|---|---|
| medium | adv_years_of_impact (read by adv_discounted_years, the coverage and budget branch) uses health_laws; coverage mandates and research budgets are social_policy. | Add row tob_years_of_impact = @reform_speedup.health_laws (explainer: tobacco taxes and smoke-free, flavour rules), point tob_discounted_years at it, and set adv_years_of_impact = @reform_speedup.social_policy; reword the tob_discounted_years and tob_counterfactual_adj explainers to tob_years_of_impact and the adv_counterfactual_adj one to @reform_speedup.social_policy; re-run summaries and re-stamp. |
