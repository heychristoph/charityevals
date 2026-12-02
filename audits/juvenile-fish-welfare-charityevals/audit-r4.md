# Audit: juvenile-fish-welfare-charityevals, round 4
Result: 2.239 ced/$ = 0.0002556 years of healthy life per 1,000 dollars (range 0.000–0.004152, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 0.0001643 (×1.56). Verdict: pass on the four checks of this round, with one medium (finding 1, the write-up's "twenty-five-fold") and one blocking preflight line that predates this change (finding 2) for the caller to clear.
Model-sha: 4be7d3d9faae839ec25deff53f7122e3ef89a0358e5048419c4699a8502fe8e3
Rules: 0.6.1
Scope: a scoped verification after rule pain-weights-2026-anchors (commit 2a770b12; docs/normalization.md 2.4). It covers four things: the one moved fact is the rule's and applied as its note says; nothing else in the model changed; the hard-coded numbers in the write-up and explainers that depended on the old 0.17 or old headline still read true; preflight. The idea, programme, budget and reach are unchanged from round 3.
Preflight: one blocking line, not from this change: high `gaps` ("no gaps list", rule from 7b66c7ea, Convention 14); the model has no `gaps` field (finding 2). Lows: fish welfare range swing note, generated/distributions.json out of date (`npx tsx scripts/summaries.ts`).

1. The move is the rule's. `sad_factors.sads_per_juvenile_fish_nursery_reform` went from 0.17 (0.03–0.8) to 0.2 (0.04–0.9). Recomputed from its note: 5.2 / 42 = 0.1238 and 4.3 / 56 = 0.0768 a day (note: 0.124 and 0.077); gain 0.0470; a sixth 0.00784 (note 0.0078); × 1.5 = 0.01176, taken as 0.012; 17 × 0.012 = 0.204 (note 0.2); ends 15 × 0.0026 = 0.039 (0.04) and 20 × 0.047 = 0.94 (0.9). Matches, with roundings the note states. The days (17, 15–20) and the 1.5 factor are untouched.
2. Nothing else changed. `git diff ee93d692 HEAD -- models/animal-welfare/juvenile-fish-welfare-charityevals.json` is empty; the Model-sha equals round 3's. The headline moves 0.0002173 to 0.0002556 (×1.1763); the fact moves 0.2 / 0.17 = ×1.1765. The path is a product, so the pass-through is linear, and the rest is rounding.
3. Dependent text. The Effect bullet's new wording (git diff ee93d692 2a770b12) carries no number of the old figure. The summary and write-up use {{result}} and give no share of draws or multiple of the cause median; the 18% of draws at or below zero is unchanged. The row explainer for `sads_per_animal_year` and the fact's explainer name no old number. One stale figure: the write-up's "spans about twenty-five-fold" (finding 1). Tornado: the fact is still third.
4. Preflight and audit-model run (node_modules/.vitest-cache cleared). audit-model: 0 findings.

## Findings
| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | medium | stale text | write-up, "Which practices, and how much they spare" | "the figure per larva spans about twenty-five-fold" was 0.8 / 0.03 = 27; now 0.9 / 0.04 = 22.5. | Change "about twenty-five-fold" to "about twenty-fold" in writeups/juvenile-fish-welfare-charityevals.md line 39. |
| 2 | high (preflight, not from this change) | gaps | whole model | Preflight's `gaps` check (added after round 3) finds no `gaps` list; round 3 predates it. | Add `gaps` to the model (templates.md, Convention 14), which changes the Model-sha and needs a re-stamp. |
| 3 | low | generated | whole model | `generated/distributions.json` is out of date. | Run `npx tsx scripts/summaries.ts` before merging. |

## Sources checked
No new source fetched: the figures rest on the fact's note (ACE's 2026 SADs summary of Ambitious Impact's v2 SADs; Welfare Footprint's broiler slaughter ages), whose arithmetic is recomputed above; the sheet and page were not re-fetched in this round.
