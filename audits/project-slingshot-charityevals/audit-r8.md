# Audit: project-slingshot-charityevals, round 8 (scoped verification of rule ecosystem-earth-systems, after fix commit e2c8e91f)

Result: 0.2170 ced/$ = 5.756e-4 years of healthy life per $1,000; unchanged by the fix (the model's numeric rows are as in round 7). Composition at the defaults, recomputed from the rows: animals 66.9% (chicken pledges 27.4+6.1 = 33.5%, fish 32.0%, pigs 1.4%), tonnes 18.0%, eaters' health 11.2%, species on freed land 5.5%, compliance costs -1.6%.
Verdict: pass
Model-sha: f51168f4e71a3803bba65c380b116181673fad33795bfdcdde0d526a5aad4525
Rules: 0.10.0
Scope: the findings of round 7 and the text changes made for them (`git diff b36c2df4..e2c8e91f`), each shares quoted by the fixed text recomputed from the rows (compute() on the library, then each ced_ or dalys_ row over the total). No row value, formula, source, discounting or wiring changed, so no number was re-sourced.
Preflight: `npx tsx scripts/preflight.ts project-slingshot-charityevals`: no new blocking line; any blocking line is pre-existing on main (gaps list) and out of scope. audit-model: result as in round 7.

Previous round: Finding 1 (medium, routes note says about 23%): RESOLVED. The note now says 'about 5.5%'; computed 5.52%, equal to the route's share (0.055), the summary ('about a twentieth') and the write-up (about 6%). Finding 2 (low, 'UK and US mix' label): also fixed in the row label, now 'US mix (used for the UK too)'; a label only. Finding 3 (low, generated/ out of date) is the builder's, not re-opened.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No open high or medium; the fix introduced none. Text only (routes note, one row label). | | none |

## Sources checked
No sourced number changed; none re-fetched.
