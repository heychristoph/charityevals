# Audit: humane-society-of-the-united-states-charityevals-farm-animals, round 6 (re-verification of rules coalition-credit and pledge-cost)

Result: 6.653e-4 years of healthy life per $1,000 (0.1124 ced/$; check.ts prints 0.00067), unchanged by the fix (text only). Verdict: **pass** (0 high, 0 medium, 2 low).
Verdict: pass
Model-sha: 9ab7ab01c1fbfe23f9085e48b6df3e4ad1c5f3d7da859d470921455fa7412967
Rules: 0.14.0
Scope: `git diff aa76aa5b..HEAD -- models/animal-welfare/humane-society-of-the-united-states-charityevals-farm-animals.json writeups/humane-society-of-the-united-states-charityevals-farm-animals.md facts/next_dollar.json scripts/beneficiary-countries.ts` (write-up unchanged; the facts and script diffs touch other models): the summary, story step 4, and the explainer on sads_pig.
Previous round: round 5 (fail: 1 medium, 3 low).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | model | sads_chicken, sads_pig | Round 5 finding 3 (species split weights the branches by raw outcomes, pigs 1.4% of the SADs) is unchanged; immaterial. | Rows. | Leave, or weight each branch by its own (1 + side effects). | under 1% |
| 2 | low | model | compliance cost of the pig branch | The pig branch's missing compliance cost is now explained (round 5 finding 2, resolved); no further fix. Listed only so the explainer stays read with the pig row. | Rows. | none | none |

## Previous round
- Finding 1 (medium, summary and story step 4 stale): RESOLVED. The summary now says "Keeping the cage-free pledges and defending the laws also carries their compliance costs (about $300 million a year net of retailers' margin for Proposition 12, and the extra cost of cage-free hens, mostly in the producer work abroad), which take about three tenths off the animals' gain ... so the result is positive but small". Checked against the rows: ced_from_uov -0.0490 of the animals' 0.170 (29%); the producer branch abroad is 576 of the 857.5 uov of compliance_uov (67%); the result is +6.653e-4 (positive). Story step 4 reads "less what the pledges and the defended laws cost shoppers and the cage-free hens' extra emissions". The old "below zero" clause is gone.
- Finding 2 (low, pig branch explainer): RESOLVED (explainer on sads_pig).
- Findings 3 and 4 (low): unchanged, never re-open a round.

## Checks
- `npx tsx scripts/check.ts`: 0.112 ced/$, 0.00067 years/$1k, as round 5; the model's rows did not change, only text.
- Preflight: one blocking line, `gaps` (no gaps list), which main (9fde95c3) shows too; low: distributions.json out of date. No new line.
- No new high or medium introduced.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026): Row reads the shared USDA count @united_states.cage_free_hens_added_2025 (same value) instead of a typed copy. Mechanical: headline unchanged, against 8b6a06ab.
