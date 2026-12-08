# Audit: good-food-institute-charityevals, round 8 (scoped verification of rule ecosystem-earth-systems, after fix commit e2c8e91f)

Result: 0.2138 ced/$ = 0.000567 years of healthy life per $1,000; unchanged by the fix (the model's numeric rows are as in round 7). Composition at the defaults, recomputed from the rows: tonnes 52.1%, health 22.0%, animals 16.9%, species on freed land 9.0%.
Verdict: pass
Model-sha: 2efdb49542f67656baeb8065490094f1339d02c63a57e689348304d780fef7a3
Rules: 0.10.0
Scope: the findings of round 7 and the text changes made for them (`git diff b36c2df4..e2c8e91f`), each shares quoted by the fixed text recomputed from the rows (compute() on the library, then each ced_ or dalys_ row over the total). No row value, formula, source, discounting or wiring changed, so no number was re-sourced.
Preflight: `npx tsx scripts/preflight.ts good-food-institute-charityevals`: no new blocking line; any blocking line is pre-existing on main (gaps list) and out of scope. audit-model: result as in round 7.

Previous round: Finding 1 (medium, write-up 'What isn't modelled' lists the freed land as not modelled): RESOLVED. The bullet now reads 'Wild animals' welfare on the land freed ...: the sign is unresolved (docs/normalization.md 2.28), so none is counted. The species themselves are counted (above).' and line 3 and the summary do say the species on the freed land are counted (9.0%, 'about a tenth'); the two no longer contradict. Pre-existing blocking line (no gaps list, no routes) is on main and out of scope.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No open high or medium; the fix introduced none. Text only (one write-up bullet). | | none |

## Sources checked
No sourced number changed; none re-fetched.
