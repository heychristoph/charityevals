# Audit: campaign-for-tobacco-free-kids-charityevals, round 10 (verification of rule reform-speedup)

Result: 0.07568 years of healthy life per $1,000 (main 0.05613, +35%: the move is the rule's, health_laws (5 -> 7 years)). Verdict: pass
Model-sha: e8543e8b611c05e9c3f9fa2477eb6cf33ff15722780be6f4fd0148273103a84d
Rules: 0.15.1
Scope: Scoped verification of rule reform-speedup (rules 0.15.0/0.15.1, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: 5 rows, `$win_years_counted` -> `@reform_speedup.health_laws` (the `adv_years_of_impact` row, its `adv_years_of_impact` text and three formula/text mentions); write-up not changed. The kind fits: tobacco taxes and laws, plus the incubator's food, salt and road-safety laws, are health laws. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: the only blocking line is the `gaps` one (no gaps list), which main (95314ddc) shows too (the model has no `gaps` key there either); nothing new.
Previous round: r9 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | low | text | `adv_years_of_impact` explainer; write-up line 26 | "The site's one figure" / "the site's standard number of years" describe the old slider; the figure is now the health-law one (7 years, 3 to 12). | Reword: "the years a won health law comes earlier than it would have (@reform_speedup.health_laws, normalization.md 2.9)". |
