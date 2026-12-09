# Audit: ai-pledge-accountability-charityevals, round 9 (re-verification of rules coalition-credit and pledge-cost)

Result: 0.0003519 years of healthy life per $1,000 (0.0595 ced/$), unchanged by the fix (text and routes). An idea, never ranked. Verdict: **pass** (0 high, 0 medium, 1 low).
Verdict: pass
Model-sha: 8acb3a2110e3d5d2767301d79aa34e5c2815c055eed34c3d2f98b704b66c2419
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/ai-pledge-accountability-charityevals.json writeups/ai-pledge-accountability-charityevals.md`: gaps note on leakage, routes list (new compliance-cost route, rescaled shares), payer_consumption_hic and hen_compliance_uov explainers, the write-up's route table.
Previous round: round 8 (fail: 2 medium, 2 low).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | model | route shares | The leakage route keeps share 0.056 although the other shares were rescaled by the new cost route: -14% of the hens' gain against the main route's 0.439 is 0.061 (the table's "6%" is right to the percent; the sum of shares is 1.001-1.006). | Routes list. | Set 0.061 and take the 0.005 off the main route's rounding, or leave. | none |

## Previous round
- Finding 1 (medium, peer mention): RESOLVED.
- Finding 2 (medium, routes and table stale): RESOLVED. The leakage gap and route name both shared figures (-9%, -5%, -14% together) and the substitution row; a modelled route "Cost of keeping hens cage-free falls on egg buyers" (rows hen_compliance_uov, compliance_uov, ced_from_uov; 27% share, about 61% of the hens' gain, LMIC payers 88%) is in the routes list and the write-up table; the other shares are rescaled (0.439 main: 0.268 / 0.439 = 61% = the cost against the gain; spillover 0.044 = 10% of 0.439; data 0.02, pressed 0.053, reputation 0.014 likewise). The values match the rows (se_leakage_share -0.09, se_substitution_share -0.05, ced_from_uov -0.0924 of ced_chicken 0.1419).
- Finding 3 (low): unchanged. Finding 4 (low, cost grows with non-housing side effects): RESOLVED by a note in the explainer (accepted; about -1% of the cost).

## Checks
- Preflight passes (lows: three sensitivities, a route with no share, distributions.json). No new high or medium introduced.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
