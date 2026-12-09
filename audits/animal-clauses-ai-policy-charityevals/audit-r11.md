# Audit: animal-clauses-ai-policy-charityevals, round 11 (scoped verification of rule ecosystem-earth-systems, after fix commit e2c8e91f)

Result: 0.02947 ced/$ = 0.00007817 years of healthy life per $1,000; unchanged by the fix (the model's numeric rows are as in round 10). Composition at the defaults, recomputed from the rows: animals 55.6%, tonnes 27.4%, health 12.9%, species on freed land 7.2%, compliance (ced_from_uov) -3.1%.
Verdict: pass
Model-sha: 8d2c15576c4e2b96eedb721423af4490cdf89b7cf0bd8b7b2355cee11fdcdb08
Rules: 0.10.0
Scope: the findings of round 10 and the text changes made for them (`git diff b36c2df4..e2c8e91f`), each shares quoted by the fixed text recomputed from the rows (compute() on the library, then each ced_ or dalys_ row over the total). No row value, formula, source, discounting or wiring changed, so no number was re-sourced.
Preflight: `npx tsx scripts/preflight.ts animal-clauses-ai-policy-charityevals`: no new blocking line; any blocking line is pre-existing on main (gaps list) and out of scope. audit-model: result as in round 10.

Previous round: Finding 1 (medium, routes note says about 29%): RESOLVED. The note now says 'about 7%'; computed 7.2%, equal to the route's share (0.072) and the write-up table (7%).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No open high or medium; the fix introduced none. Text only (one routes note). | | none |

## Sources checked
No sourced number changed; none re-fetched.
