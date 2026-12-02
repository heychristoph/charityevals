# Audit: juvenile-fish-welfare-charityevals, round 5
Result: 2.239 ced/$ = 0.0002556 years of healthy life per 1,000 dollars (range 0.000–0.004152, 18% of draws at or below zero, as audit-model prints them: the page's); unchanged from round 4. Verdict: pass.
Model-sha: 3cc66b5c84364d314117fa00ca420deef9aaca44c0f1625e62c50969d1ef73ec
Rules: 0.7.1
Scope: a scoped verification of `git diff 9f927c0e dea46227` for this model: round 4's findings resolved, the `gaps` entries true to the model and write-up, nothing else changed, preflight.
Preflight: pass (no blocking problem). Lows: fish welfare range swing note; generated/distributions.json out of date (`npx tsx scripts/summaries.ts`). audit-model: 0 findings.

1. Round 4 resolved. Finding 1 (medium): the write-up now says "spans about twenty-fold" (0.9 / 0.04 = 22.5). Finding 2 (high, `gaps`): the model carries a `gaps` list and preflight no longer blocks. Finding 3 (low, generated) remains for the caller.
2. Gaps true to the model and write-up. "More larvae surviving the nursery", `stand-in`: `survivors_side_effect` (signed side effect, best 0, low -0.3, high 0.1) matches "best guess zero, from a 30% loss to a 10% gain"; the write-up's "More survivors" bullet says the same; a loss at the low end lowers the result, as the note says. "Spread beyond the hatcheries engaged", `left-out`: not in any row; the write-up lists it as not counted; it would raise the result. The write-up's third bullet (founders' and funders' alternatives) is the site-wide convention, not a model gap, and is rightly absent.
3. Nothing else changed. The diff to the model is the added `gaps` array only (no row, fact or formula); the write-up's only change is the one word. Result and headline unchanged (2.556e-4).

## Findings
None at high or medium.
| # | Severity | Category | Row | Finding | Fix |
|---|---|---|---|---|---|
| 1 | low | generated | whole model | `generated/distributions.json` is out of date. | Run `npx tsx scripts/summaries.ts` before merging. |

## Sources checked
No new source: the diff adds no number or citation.
