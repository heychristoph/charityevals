# Audit: animal-law-enforcement-charityevals, round 12 (scoped verification of rules cattle-transport and cattle-transport-fixes)
Result: -0.006277 ced/$ = -0.00003714 years of healthy life per 1,000 dollars (range -0.004950 – 0.003044, 93% of draws at or below zero, as audit-model prints them); cause median 0.001863 (×-0.020). Verdict: pass.
Model-sha: d55b37121458d07b28d41e22af2750a600ab3098e4401c3b236f9fd56c14c71c
Rules: 0.18.1
Scope: only what the two rules changed for this model. The model file and write-up are byte-identical to round 11 and to main (same Model-sha; `git diff origin/main` empty on both); the headline moved -0.00003571 (main) → -0.0000383 (0.17.0) → -0.00003714 (0.18.0, unchanged at 0.18.1) through the lives-added term inside `$uov_per_ln_consumption` only (`payer_uov_per_dollar`, `public_payer_uov_per_dollar`, `compliance_uov`, `inspection_public_cost_uov`, `ced_from_uov`).
Preflight: one blocking line (no routes list), pre-existing and unchanged since round 10, outside this scoped round as in round 11; lows (net-near-zero simulation notes, a typed "2.4", generated/distributions.json flagged out of date though its entry carries this headline).
Previous round (r11): pass; its low (the shared lives-added rows leaving out the cattle share) is resolved by rule cattle-transport-fixes.

Checks:
1. The move is the rules': computed on main and now (engine, defaults): the pigs' gain `ced_pig` 0.22446 unchanged; the payers' loss `ced_from_uov` -0.23049 → -0.23073 (+0.1%), as money carries a little less animal harm (high-income row, cattle term in). Net -0.006035 → -0.006277 ced/$ (-4.0% against main; +3.0% against 0.17.0, as the fixes' record says). Direction right.
2. Applied as it says: yes; round 11's scratch estimate with the bare cattle term was -0.00003772, the fixes' other parts take it to -0.00003714.
3. Text not stale through the rules: the summary's "(1.03 times)" is 0.23073 / 0.22446 = 1.028; "about zero, slightly negative" holds; 93% of draws at or below zero, as the write-up says.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, paragraph on the defaults | "the pigs' gain (0.20 chicken pain days a dollar) and the cost term (0.21) are within 2% of each other" and "9% are above zero": the figures are 0.22 and 0.23 (within 3%) and 7% (100 − 93); already so on main (0.2245 and 0.2305), not the rules'. | Engine rows above; distributions.json `zero` 0.927. | "(0.22 chicken pain days a dollar) and the cost term (0.23) are within 3%", "7% are above zero", or read them live (`{{row:ced_pig}}`). | Text only |
| 2 | low | normalization | shared `lives.bovine_supply_high_income` | The cattle term scales dairy cows by beef and sheep meat, not milk (rule audit round 2, finding 2). | Scratch copy: -0.00003714 → -0.00003706. | The shared fix; no edit here. | +0.2% |
