# Audit: american-cancer-society-charityevals, round 8 (re-verification of rule reform-speedup)
Result: 0.002328 years of healthy life per 1,000 dollars (r7: 0.002499; the move is the tob_/adv_ split, 7 and 5 years). Verdict: pass.
Model-sha: 7c6c8eb12d261d42c0975fc8e18f9937765a0f5abff7e872fc7f0678d63ca57c
Rules: 0.15.1
Scope: re-verification of the reform-speedup fixes (`git diff 8014f440..HEAD` on the model, write-up and scripts/beneficiary-countries.ts). Not an import. tob_years_of_impact = @reform_speedup.health_laws feeds tob_discounted_years and the tobacco counterfactual explainer; adv_years_of_impact = @reform_speedup.social_policy feeds adv_discounted_years and adv_counterfactual_adj; no other reader of either row; explainers and labels name the right row and kind; no typed number. social_policy for screening/biomarker coverage laws, follow-up coverage and research budgets is defensible (the fact names budgets, R&D funding, medicines access). Preflight: `gaps` and the shared-fact share_burden_averted_per_research_year lines, both also on main (rows not in the diff).
Previous round: r7 (fail): its medium (coverage branch on health_laws) is resolved.

| Severity | Finding | Fix |
|---|---|---|
| low | Write-up line 24 says 'a won policy counts the site's shared number of years'; the two branches now read two figures (7 and 5). | Write 'a won policy counts the years its kind comes earlier (7 for tobacco rules, 5 for coverage and budgets)'. |
