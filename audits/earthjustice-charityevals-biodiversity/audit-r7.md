# Audit: earthjustice-charityevals-biodiversity, round 7 (scoped verification of rule ecosystem-earth-systems, after fix commit e2c8e91f)

Result: 4.694e-7 years of healthy life per $1,000; unchanged by the fix (the model's numeric rows are as in round 6). Composition at the defaults, recomputed from the rows: of 88.2 healthy years before adjustments: tonnes (Tongass carbon) 71.4% (62.92), species 20.4% (existence_dalys 18.02), pollination 6.1% (ecosystem_dalys 5.40), breakdown risk 2.1% (dalys_from_uov 1.84).
Verdict: pass
Model-sha: 5ddd945c8c4dae40ac63373a78aa1f8690b610a566bf8544f2e3cd7ce7d0776b
Rules: 0.10.0
Scope: the findings of round 6 and the text changes made for them (`git diff b36c2df4..e2c8e91f`), each shares quoted by the fixed text recomputed from the rows (compute() on the library, then each ced_ or dalys_ row over the total). No row value, formula, source, discounting or wiring changed, so no number was re-sourced.
Preflight: `npx tsx scripts/preflight.ts earthjustice-charityevals-biodiversity`: no new blocking line; any blocking line is pre-existing on main (gaps list) and out of scope. audit-model: result as in round 6.

Previous round: Finding 1 (medium, charity write-up still says the result is from the forest's carbon): RESOLVED. Line 7 now says 'from the Tongass forest's carbon (about 70% of it), the species its old growth holds (about a fifth, at a value the reader sets) and what the intact forest does for people, such as pollination (the rest)'; computed 71.4 / 20.4 / 8.2, all match, as does the model summary's 'about a fifth'. Line 29 now names the species and the services the old growth gives while intact. Lows 2 and 3 are the builder's, not re-opened. Pre-existing blocking line (no gaps list) is on main and out of scope.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| none | | | | No open high or medium; the fix introduced none. Text only (two write-up lines). | | none |

## Sources checked
No sourced number changed; none re-fetched.
