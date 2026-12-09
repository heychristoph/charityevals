# Audit: wwf-charityevals, round 8 (re-verification of rule reform-speedup)
Result: 1.371e-4 years of healthy life per 1,000 dollars (range 3.356e-5 - 5.777e-4, 0% at or below zero).
Verdict: pass
Model-sha: 593c0cd76d400e050fa903850772b533dcfba0a7ba09dbf95410070bdfd82f25
Rules: 0.14.3
Scope: `git diff 8014f440..HEAD` on the model, the write-up and scripts/beneficiary-countries.ts (reform-speedup fixes). Text only: both passages in the write-up now give deals "about a quarter", grasslands "about a third", protection policy "about an eighth", companies' forests "about a seventh", mangroves "about a tenth". Rows (credit zeroed in turn): 24.5%, 33.6%, 12.7%, 14.4%, 10.7% (r7's 26% for grasslands was approximate). Preflight at HEAD against main (95314ddc): identical, no blocking line main does not show.
Previous round (r7): medium 1 (stale): resolved. No new finding.

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, "The biggest swings" | "At 4 healthy years a species the result is about two thirds of the default's; at 50,000, about 40 times": the tornado gives 0.78 and 29 (0.77 and 30 on main). | species_existence_value 1.069e-4 / 0.003924 vs 1.371e-4 | "about three quarters ... about 30 times". | none |

## Sources checked
No sourced number changed.
