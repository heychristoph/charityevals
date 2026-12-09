# Audit: union-of-concerned-scientists-charityevals-climate, round 12 (re-verification of rule reform-speedup)
Result: 6.439e-4 years of healthy life per 1,000 dollars (0.001314 tonnes of CO2e per donor dollar; range 8.17e-5 - 0.004032, 0% at or below zero).
Verdict: pass
Model-sha: 35252cfe846649c3f07e1953ba9426b75e333c7896257179c32cdad60f7aa68f
Rules: 0.14.3
Scope: `git diff 8014f440..HEAD` on the model, the write-up and scripts/beneficiary-countries.ts (reform-speedup fixes). Text only: the summary reads "about 0.0042 tonnes of CO2e (about $240 a tonne)", as r11 asked: gross tonnes per dollar of cost (130,634 + 6,517) / 32.8M = 0.00418. The act is 58.5% of the gross tonnes ("about three fifths"). Preflight at HEAD against main (95314ddc): identical, no blocking line main does not show.
Previous round (r11): medium 1 (stale): resolved. No new finding.

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `summary` | The typed 0.0042 matches neither page row (tco2e_per_dollar 0.0040 net of the money rows; tco2e_per_donor_dollar 0.0013 after the next-dollar 0.33), for "a dollar given"; "takes off about 4%" is 4.8% (4.8% on main too). | tco2e_from_uov -6,517 | Read `{{row:tco2e_per_donor_dollar}}` like the sister climate models and write "about 5%". | none |

## Sources checked
No sourced number changed.
