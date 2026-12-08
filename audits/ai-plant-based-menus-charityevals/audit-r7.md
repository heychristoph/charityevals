# Audit: ai-plant-based-menus-charityevals, round 7 (scoped verification of rule ecosystem-earth-systems, after fix commit e2c8e91f)

Result: 0.2703 ced/$ = 0.000717 years of healthy life per $1,000; unchanged by the fix (the model's numeric rows are as in round 6). Composition at the defaults, recomputed from the rows: tonnes 47.7%, animals 36.9% (fish 32.6, chicken 2.8, pig 1.4), species on freed land 10.8%, health 4.6%.
Verdict: pass
Model-sha: d22aadf7372676c28c1b69829d50277fe4e09b2043b30c834923dd60b36e752d
Rules: 0.10.0
Scope: the findings of round 6 and the text changes made for them (`git diff b36c2df4..e2c8e91f`), each shares quoted by the fixed text recomputed from the rows (compute() on the library, then each ced_ or dalys_ row over the total). No row value, formula, source, discounting or wiring changed, so no number was re-sourced.
Preflight: `npx tsx scripts/preflight.ts ai-plant-based-menus-charityevals`: no new blocking line; any blocking line is pre-existing on main (gaps list) and out of scope. audit-model: result as in round 6.

Previous round: Finding 1 (medium, routes note says about 29%): RESOLVED. The note now says 'about 11%'; computed 10.8%, equal to the route's share (0.11) and the summary ('about a tenth'). Finding 2 (medium, write-up Animals bullet 'a few percent each'): RESOLVED. The bullet now says climate about 48%, animals about 37%, species about 11%, pupils' health about 5%; computed 47.7 / 36.9 / 10.8 / 4.6, all match. Summary ('nearly half', 'over a third', 'about a tenth') also holds.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No open high or medium; the fix introduced none. Text only (routes note, write-up bullet). | | none |

## Sources checked
No sourced number changed; none re-fetched.
