# Audit: environmental-defense-fund-charityevals, round 18 (verification of rule reform-speedup)

Result: 0.0009228 years of healthy life per $1,000 (main 0.001123, -18%: the move is the rule's, climate_policy (5 -> 4 years); the home-credit row is min(4, the years they paid)). Verdict: fail
Model-sha: baf5ea00893f8e8188cb542ab42a804e986353c4b47b667058a74ced257394bc
Rules: 0.14.3
Scope: Scoped verification of rule reform-speedup (rules 0.14.2/0.14.3, docs/normalization.md 2.9). `git diff 95314ddc..HEAD` on the model and write-up: `years_of_impact` and `ira_credit_years_counted` (min with the years the credits paid) read `@reform_speedup.climate_policy`; nothing else; write-up not changed. The kind fits: methane, power-plant and vehicle rules and the IRA are climate policy. Not an import, so the evaluator-view check does not apply; `scripts/check.ts` passes (model valid). Preflight: the only blocking line is the `gaps` one (no gaps list), which main (95314ddc) shows too (the model has no `gaps` key there either); nothing new.
Previous round: r17 (pass); no open high or medium to re-check, so this round checks the rule's change only.

| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium | text (stale) | write-up line 15 ("the years a won reform counts (5)") | Names 5 years; the model now reads climate policy's 4 (1 to 10). | Write "the years a won climate policy comes earlier (4, 1 to 10, @reform_speedup.climate_policy)". |
| 2 | low | text | summary: "about 0.0018 tonnes ... about $560 a tonne" | Rows give 0.0011 tonnes per donor dollar (0.0035 per average dollar), 0.0013 on main: already off before the rule. | Restate from `tco2e_per_donor_dollar`. |
