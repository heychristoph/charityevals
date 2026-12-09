# Audit: ai-diet-coach-charityevals, round 10 (scoped verification of rule ecosystem-earth-systems, after fix commit e2c8e91f)

Result: 1.117 ced/$ = 0.002964 years of healthy life per $1,000; unchanged by the fix (the model's numeric rows are as in round 9). Composition at the defaults, recomputed from the rows: tonnes 36.1%, health 12.7%, animals 44.3%, species on freed land 7.0%.
Verdict: pass
Model-sha: 7e076f2ccdb2aa05809ddf3ebc099ef0dbf5a36a2cb88a18f3561ddfab180b14
Rules: 0.10.0
Scope: the findings of round 9 and the text changes made for them (`git diff b36c2df4..e2c8e91f`), each shares quoted by the fixed text recomputed from the rows (compute() on the library, then each ced_ or dalys_ row over the total). No row value, formula, source, discounting or wiring changed, so no number was re-sourced.
Preflight: `npx tsx scripts/preflight.ts ai-diet-coach-charityevals`: no new blocking line; any blocking line is pre-existing on main (gaps list) and out of scope. audit-model: result as in round 9.

Previous round: Finding 1 (medium, routes note says about 26%): RESOLVED. The note now says 'about 7%'; computed ced_from_existence / ced_per_donor_dollar = 7.0%, equal to the route's share (0.07), the summary ('about a fourteenth') and the write-up table (7%). Summary composition also recomputed: tonnes plus health 48.7% ('about half'), animals 44.3% ('over two fifths').

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No open high or medium; the fix introduced none. Text only (one routes note). | | none |

## Sources checked
No sourced number changed; none re-fetched.
