# Audit: align-ai-models-animal-welfare-charityevals, round 7 (scoped verification of rule ecosystem-earth-systems, after fix commit e2c8e91f)

Result: 0.03555 ced/$ = 0.00009431 years of healthy life per $1,000; unchanged by the fix (the model's numeric rows are as in round 6). Composition at the defaults, recomputed from the rows: animals 55.7%, tonnes 25.4%, health 14.2%, species on freed land 4.65%.
Verdict: pass
Model-sha: e1b1781a34a7345c7419a065975914f86757fba3f176ad399f337d9bbc3dacd4
Rules: 0.10.0
Scope: the findings of round 6 and the text changes made for them (`git diff b36c2df4..e2c8e91f`), each shares quoted by the fixed text recomputed from the rows (compute() on the library, then each ced_ or dalys_ row over the total). No row value, formula, source, discounting or wiring changed, so no number was re-sourced.
Preflight: `npx tsx scripts/preflight.ts align-ai-models-animal-welfare-charityevals`: no new blocking line; any blocking line is pre-existing on main (gaps list) and out of scope. audit-model: result as in round 6.

Previous round: Finding 1 (medium, routes note says about 30%): RESOLVED. The note now says 'about 5%'; computed 4.65%, equal to the route's share (0.047) and the summary and write-up ('about a twentieth'). Summary and write-up line 64 composition (animals over half, gases about a quarter, health about a seventh) recomputed: 55.7 / 25.4 / 14.2, all match.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No open high or medium; the fix introduced none. Text only (one routes note). | | none |

## Sources checked
No sourced number changed; none re-fetched.
