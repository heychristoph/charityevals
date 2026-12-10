# Audit: ai-consultation-engagement-charityevals, round 11 (scoped verification of rules cattle-transport and cattle-transport-fixes)
Result: -0.001093 ced/$ = -0.000006466 years of healthy life per 1,000 dollars (range -0.2222 – 0.03703, 49% of draws at or below zero, as audit-model prints them); cause median 0.001863 (×-0.0035). Verdict: pass.
Model-sha: 96ec50e6dc1aba8ff872b0a3f25150673a7d177e57cfafca8e7d6b19c7b53675
Rules: 0.18.1
Scope: only what the two rules changed for this model. The model file and write-up are byte-identical to round 10 and to main (same Model-sha; `git diff origin/main` empty on both); the headline moved -0.00003628 (0.17.0) → -0.000006466 (0.18.0, unchanged at 0.18.1) through shared rows only: the lives-added term of `$uov_per_ln_consumption` (`animal_dalys_per_person_year_high_income`), which reaches `payer_uov_per_dollar`, `compliance_uov`, `people_uov`, `ced_from_uov`.
Preflight: passes (no blocking problem); lows only (net-near-zero simulation notes, one route without a share, generated/distributions.json flagged out of date though its entry carries this headline, -6.46572e-06, and range).
Previous round (r10): high 1 (the shared lives-added rows dropped the cattle share): **resolved** by rule cattle-transport-fixes (rule audit inventory/rule-changes/cattle-transport-audit-r2.md, round 1's finding 1). Low 2 (write-up "about 0.018") stays a low.

Checks:
1. The move is the rules': no row, value or text of the model changed. Computed on main and now (engine, defaults): the animals' gain, `ced_chicken + ced_pig + ced_fish` = 5.9459 chicken days a dollar, is unchanged; the payers' loss `ced_from_uov` -5.9407 → -5.9470 (+0.105%), because a person-year of income now carries 5.3% less animal harm in chicken days (world 140.8 → 133.3; high-income, this model's group, with the cattle term). Net 0.0052 → -0.0011 ced/$: the sign turns, as the record says. Direction right.
2. Applied as it says: yes. The five lives-added rows now read the cattle share with `lives.bovine_supply_*`; round 10's scratch estimate with the bare cattle term was -0.0000213, the fixes' other parts (the cattle share 0.0282 → 0.02962, the person-year 95.03 → 95.21) take it to -0.0000065. Reproduced by audit-model.
3. Text not stale: the summary and write-up read the result and the loss-to-gain multiple live (`{{result}}`, `{{row:sign_turn_weight_multiple}}`, now 1.0002); "close to zero" and "about half of the draws at or below zero" (49%) hold; the story's "but cost the farms and shoppers … more" matches a negative net.
4. Sensitivity, for the record: the net is 0.02% of the gross, so a 0.1% change in the lives-added channel moves this result about 8%. Two open lows of the rule audit (round 2, findings 1 and 2) would move it -21% and +35%; both keep the sign and the page's text, and are fixed in the shared facts, not here.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, "The version modelled" | Still "about 0.018 years of healthy life per 1,000 dollars at the ratio's low end"; audit-model's tornado gives 0.0246 at `step_vs_reform_cost_ratio` 0.3. Carried from round 10. | Tornado line. | "about 0.025". | Text only |
