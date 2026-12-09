# Audit: animal-welfare-academic-research-charityevals, round 5
Result: 6.813e-4 years of healthy life per 1,000 dollars (`npx tsx scripts/headlines.ts animal-welfare-academic-research-charityevals` prints 0.000681334, the same as round 4). Verdict: pass.
Model-sha: 04561f44b5392fb560761cfae413d9e4e1aa2c4153da958260b98bfb936bfe77
Rules: 0.11.3
Scope: A text-only verification round (round 5) of round 4's one medium (M1). Round 4 found that line 80 of writeups/animal-welfare-academic-research-charityevals.md gave the result's move as "from about 0.00065 to about 0.00051", which did not match the live headline. This round checks three things: that line 80 now gives the move as a ratio, that no other number in the write-up contradicts the model, and that the model's fingerprint is unchanged since round 4. The model, the facts and the sources were not re-audited.

**Fingerprint:** `scripts/audit-receipt.ts` (the `modelSha` that src/engine/audit-receipts.test.ts uses) prints 2dcade34…fa3a, the same as round 4. So the model has not changed since round 4.

**M1 (round 4): resolved.** Line 80 now reads "Together these lower the result by about a fifth (×0.78 at the best guesses, everything else held)." The stale absolute figures are gone. ×0.78 matches round 4's measured ×0.778. The only absolute result in the write-up is the live {{result}} tag.

**Other numbers in the write-up, checked against the model and facts/welfare_research.json:**
- Every `{{row:}}` tag names a row that exists in the model.
- The typed figures match the model and facts:
  - grant per study $55,000 (was $40,000);
  - yearly grants $400,000;
  - the not-funded share 47%, from 30% to 75% (was 60%);
  - own research $100,000 a year, a sixth of the $600,000 budget;
  - outreach take-up "a tenth" (0.1);
  - money a used project bears on, "twenty-five-fold" ($200k–$5M);
  - side effects from 0% to +50%;
  - meta success step, "first three years" (`failure_years_run` 3);
  - five years counted.
- The route shares (about a quarter, a fifth, a quarter, a sixth, and a seventh net for the side effects) agree with round 4's path arithmetic (0.25, 0.20, 0.25, 0.17, and 0.15/1.15).
- The figures attributed to Ambitious Impact (40 projects, 40 academics, $30,000 a project, 22.3 welfare points, 300,000 points a project, 20 projects a career) are its own figures, not this model's, and match the sheet as modelled in animal-welfare-academic-research-aim.
- No contradiction found.

**Open from earlier rounds:** round 4's L1 (the source block of `studies_not_funded_otherwise` does not cite the Stray Dog Institute weights) is a low. It is not in scope here and does not block.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| — | — | — | — | No new findings. M1 (round 4) is resolved. | Line 80 as quoted above; Model-sha unchanged; headlines.ts 0.000681334 | — | none |

Re-stamped (4 Dec 2026): Name-only change: the short name the Ideas page lists the idea by (at most 45 characters, main's rule), chosen to cover every version the model explores; no formula, value or other text changed. Mechanical: headline unchanged, against HEAD.
