# Audit: wwf-charityevals, round 8 (re-verification of rule reform-speedup)
Result: 1.371e-4 years of healthy life per 1,000 dollars (range 3.356e-5 - 5.777e-4, 0% at or below zero).
Verdict: pass
Model-sha: 9602b7eb797685c7e74fc8aeb0141c466ac4b6cd7d1164435921b3990c2b7ecb
Rules: 0.15.1
Scope: `git diff 8014f440..HEAD` on the model, the write-up and scripts/beneficiary-countries.ts (reform-speedup fixes). Text only: both passages in the write-up now give deals "about a quarter", grasslands "about a third", protection policy "about an eighth", companies' forests "about a seventh", mangroves "about a tenth". Rows (credit zeroed in turn): 24.5%, 33.6%, 12.7%, 14.4%, 10.7% (r7's 26% for grasslands was approximate). Preflight at HEAD against main (95314ddc): identical, no blocking line main does not show.
Previous round (r7): medium 1 (stale): resolved. No new finding.

## Findings
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up, "The biggest swings" | "At 4 healthy years a species the result is about two thirds of the default's; at 50,000, about 40 times": the tornado gives 0.78 and 29 (0.77 and 30 on main). | species_existence_value 1.069e-4 / 0.003924 vs 1.371e-4 | "about three quarters ... about 30 times". | none |

## Sources checked
No sourced number changed.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main (#130-#132) into the reform-speedup branch: both sides' changes combined. Mechanical: headline 0.0001371 → 0.001633 (+1.1e+3%), 21 rows changed, against 7628e504.
