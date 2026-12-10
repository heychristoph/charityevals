# Audit: ai-readable-animal-data-charityevals, round 9 (re-verification of rules coalition-credit and pledge-cost)
Result: 1.971e-4 years of healthy life per $1,000 (0.03332 ced/$; range 0.000 to 0.001729, 20% of draws at or below zero), unchanged from round 8; shoppers' cost -0.001621 ced (4.6% of the gross gain).
Verdict: pass
Model-sha: 5dd9f978c1064e4fe57598cb656ee49808393206e7e2935592ce2e6fcd26a62d
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/ai-readable-animal-data-charityevals.json writeups/ai-readable-animal-data-charityevals.md facts/next_dollar.json scripts/beneficiary-countries.ts`: the `gaps` entry for shoppers' prices (deleted), the routes entry (now modelled, share 0.05), the write-up's routes table (lines 22 and 31), line 79 and the deleted bullet on shoppers' prices. The facts/next_dollar.json and scripts/beneficiary-countries.ts changes are other models' (Mercy For Animals, THL), not read by this one.
Previous round: round 8: medium 1 (page said shoppers' prices are not counted) resolved; low 2 (leakage row text, eggs' 10%) resolved; low 3 was a note.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up 'Side effects' bullet (line 50) and summary | Neither names the new cost (about 5% of the gain) beside the climate harm they describe; the table row 31 does. | Add to line 50 "The shoppers' higher prices are counted as the resource cost of the change, about 5% of the gain." | none |

## Checks
- Text now agrees with the rows: table row 22 names the substitution; row 31 reads modelled, -5% (cost 1.621e-3 of gross 0.0353 = 4.6%, route note hens 8.8%, chickens 3.5% as the audit found); line 79 says 9% (the shared egg leakage); the 'not counted as a cost' bullet is gone; the `gaps` stand-in entry is gone and the route is modelled with rows hen_compliance_uov, chk_compliance_uov, compliance_uov, ced_from_uov. No remaining text says the premium is not a cost (grep).
- Composition words: hens' climate harm about 5% of their gain, hens a fifth of the gross, the leakage sixth (3e-5 of 1.97e-4): all hold at the unchanged result.
- audit-model result unchanged; preflight: no blocking line; the one medium (`implementation_adj`) is on main too.

## Sources checked
None re-fetched: no source or sourced value changed by the fix.

## Drivers
Unchanged from round 8.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.
