# Audit: farmkind-charityevals, round 4 (re-verification of rules sads-v2 and broiler-breeders)

Result: 7.626e-5 uov/$ = 0.001494 years of healthy life per 1,000 dollars (range 0.0003425 - 0.004917, 0% of draws at or below zero). Unchanged by the fix (text only).
Verdict: pass
Model-sha: ea542405922b27e1a57b96c5aedba817f7cd6e3bf1191a3625f4fe7e8d5b01b0
Rules: 0.11.1
Scope: the fix of df130819 (write-up line 32, the `value_destinations` explainer). Preflight: passes (no blocking line).
Previous round: round 3. Finding 1 (medium, composition of the five figures): resolved; the write-up now says two are our own models (The Humane League's and The Good Food Institute's) and three are ACE's (Sinergia Animal, Dansk Vegetarisk Forening, Shrimp Welfare Project), as the formula reads (`#charityevals:the-humane-league`, `#charityevals:the-good-food-institute`, three `#ace:`). Finding 2 (low): done; the explainer names the Humane League's three models (corporate campaigns, Open Wing Alliance grants, other programmes), which exist as models/animal-welfare/the-humane-league-charityevals-*. No other text types the old composition (grep).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| (none) | - | - | - | No open finding. | - | - |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged: `mobiliser_share`, `@next_dollar.farmkind`, `missing_data_discount`, `daly_per_sad`, `win_years_counted`, `chicken_vs_person`.
