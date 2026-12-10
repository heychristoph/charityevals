# Audit: darkweb-ai-misuse-monitoring-charityevals, round 4
Result: 0.07406 years of healthy life per 1,000 dollars (range 0.000–1.016, 21% of draws at or below zero, as audit-model prints them); cause median 0.2985 (×0.248); cause median as audit-model prints it. Verdict: pass.
Verdict: pass
Model-sha: 57f9b6f8ab29b5821bca7ad5fe722734b8e9ec42bce19b9e2dc6876f425af84c
Rules: 0.11.1
Scope: scoped verification of the 2026-12-09 story-wording change (/tmp/fixnotes/story-fix.md): "if the charity succeeds" became "counting the chance the new charity fails"; no row, input or result changed.
Preflight: passes (no blocking problem)
Previous round: no open high or medium in round 3.

No findings. The sentence figure cost_total / (deaths_averted * total_adj * donor_cost_share) now has no `/ success_adj`; `total_adj` includes `success_adj` (evidence_adj * counterfactual_adj * attribution_share * leverage_funging_adj * missing_data_adj * success_adj), so it is the unconditional expectation and "counting the chance the new charity fails" is true. Step texts already name the chance it fails; the result and rows are unchanged.

Lows (pre-existing): generated/distributions.json out of date (run npx tsx scripts/summaries.ts).

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
