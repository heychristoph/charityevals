# Audit: wild-animal-welfare-technology-charityevals, round 9 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.0001187 years of healthy life per $1,000 after both rules (range 1.431e-5 – 7.405e-4; 0% of draws at zero or below), before 0.0001134 (+4.7%: +4.2% sads-v2, +0.43% broiler-breeders). All of it money informed, valued at the animal-welfare portfolio read live. Verdict: pass.
Verdict: pass
Model-sha: dcc1aca0eac3a6d4b55328e27593f11d8601c2c7bb62155514061edeb56beed2
Rules: 0.11.1
Scope: Only the shared-fact changes of rules sads-v2 and broiler-breeders as they reach this model (it reads #cause:animal-welfare, #givewell and #givedirectly; no SADs row of its own), plus its text. The model file and writeup are unchanged since 6ca6ece6 (git diff empty). No re-audit of earlier rounds.

Findings: none open at medium or high.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | mechanical | audit-model | 'far-below' medium (0.0597x the median of ranked animal-welfare models) is not new (0.076x before) and was accepted in rounds 1 to 8: the summary says the result is mostly uncertainty and the technology's later use is not in it. | audit-model | none | none |

Checks
- **The move is the rule's**: value_destinations (the animal-welfare portfolio, which holds 2026-SADs and pain-day models) 0.000801 to 0.000838 (+5%); prior_dollar_value +6%; informed_money_value 11.75 to 12.30; moved_value 10.02 to 10.49; value_global_health 1.0276 to 1.0284. Nothing else moved. No meal, hen or broiler row is read directly.
- **Model-own judgments anchored on an old shared figure**: none (the shares are of spending, not SADs).
- **Text**: the summary and write-up type no figure the rules changed (the route table's shares are the dated quick estimates, money-based).
- **Preflight**: passes (only 'distributions out of date', low).

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | not re-fetched | Scoped to shared facts. |

## Drivers
Not re-assessed. How much of the field's small budget the roadmap reaches and how much of it changes.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.0000503 → 0.00005007 (−0.47%), 11 rows changed, against the tree before the rule.
