# Audit: mercy-for-animals-charityevals, round 6 (re-verification of rules coalition-credit and pledge-cost)
Result: 0.5490 ced/$ = 0.003249 years of healthy life per 1,000 dollars (range 6.633e-4 - 0.01694, 1% of draws at or below zero); unchanged by the fix. Result shares by branch (ced, net of the cost): hens 79%, broilers 17%, shrimp 4%, Transfarmation under 0.1%.
Verdict: fail
Model-sha: 28f97fd07c7877463955bb71d4ebbd023a94ef68af03631d243e8021c75f5c3d
Rules: 0.13.0
Scope: `git diff aa76aa5b..HEAD` on the model, write-up, facts/next_dollar.json and scripts/beneficiary-countries.ts, against the previous round's findings; every number the fixer typed or rendered recomputed with the engine (`audit-model.ts`, row values at the defaults). Round 5 finding 1 (`hen_switches_cap` peer mention): resolved. Finding 3 (text): resolved: the hens bullet says "weren't brought by a state law instead of the pledge", the dearer-eggs side effect and a Compliance cost bullet are added (the bullet sits after a blank line, a cosmetic list break), "What drives the result" names the cost, the summary names it, the left-out "buyers' higher prices" gap, route and write-up line are replaced by a modelled route (share 0.22, rows `hen_compliance_uov`, `br_compliance_uov`; cost is 22% of gross, checked). Finding 4 (low, prose): done, the explainer renders `{{row:hen_attribution_share_shared}}`. Finding 2 (`beneficiaries`): NOT resolved, see 1.
Preflight: passes (no blocking line); low: simulation out of date. No `peer-mention`.
Previous round: round 5 (fail: 3 mediums).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | `beneficiaries`, `beneficiaries_note`, scripts/beneficiary-countries.ts | The note and weights took the SADs' composition (hens 73%, broilers 13%, shrimp 14%) as the share of the result. The result is in ced, where a shrimp-year weighs about a fifth of a chicken-year (`ced_shrimp` 0.0225 against `ced_chicken` 0.534 + `ced_chicken_2025` 0.151 gross) and the cost nets the hens (`ced_from_uov` -0.158, 92% of it hens'). Shares of the result: hens 79% (0.434), broilers 17% (0.093), shrimp 4% (0.0225) of 0.549 (gross 82/15/3). The `world` weight 0.14 is about 3 times too large and the US, Brazil and Mexico weights too small (main had shrimp at about 2%, a right order). | row values at defaults (`ced_shrimp`, `ced_chicken`, `ced_chicken_2025`, `hen_compliance_uov`, `br_compliance_uov`) | Set `beneficiaries` to {"USA":0.70,"BRA":0.08,"MEX":0.08,"CAN":0.06,"IND":0.04,"world":0.04} and the note to "Hens out of cages (about 79%) ... broilers ... (about 17%) ... shrimp ... (about 4%)", in the model and in the `OURS` entry of scripts/beneficiary-countries.ts. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| shared pools | facts/coalition_credit.json (us_cage_free_pledges 25/25/20/10/10/10, tesco 40/20/40) | read | sums 100% |

## Drivers
Unchanged: `daly_per_sad`, `mobiliser_share`, `win_years_counted`, `missing_data_discount`, `chicken_vs_person`, `hen_switches_cap`, `hen_touch_share`.

Sanity check: 0.0032, 2.2x the ranked animal-welfare median, 1% of draws at or below zero; plausible.
