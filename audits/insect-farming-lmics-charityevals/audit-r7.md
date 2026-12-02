# Audit: insect-farming-lmics-charityevals, round 7
Result: 19.26 ced/$ = 0.002198 years of healthy life per 1,000 dollars (range -0.02449–0.08925, 69% of draws at or below zero, as audit-model prints them: the page's); cause median 0.0001643 (×13.38). Verdict: pass.
Model-sha: 153c2855f18523665e1bf2996f61d076de7fcb5cb403e6f9a78c7440718ff719
Rules: 0.6.1
Scope: unchanged (an idea model: a new advocacy group in Kenya against public subsidies, donor funding and eased licensing for black soldier fly farming); a scoped verification of `git diff 9f927c0e dea46227` for this model: round 6's findings, the new gaps entries, the ratios against the engine, nothing else changed.
Preflight: pass (no blocking line). Low only: generated/distributions.json out of date (`npx tsx scripts/summaries.ts`); the five simulation lines of round 5 no longer print as blocking.
Previous round:
- 1 (high, no `gaps` list): resolved. Five entries, all "left-out": the larvae's good time (insect_good_never_lived 0, 2.25; "would lower the result if counted": right, the suffering spared would net against it), wild flies bred in the waste (not counted, no sourced figure), donor money's alternative use (2.20) and greenhouse gases and soy land use (small), the group's other reforms (would raise). Each matches a bullet of the write-up's "What isn't modelled"; its fifth bullet (founders' alternatives, a site convention) is not a gap. No catch-all row, no uncovered programme line.
- 2 (medium, stale ratios): resolved. Summary and write-up now read "about eight", "about four" and "a chicken weighed about four times higher"; engine round 6: subsidy / larvae 7.9, farmers / larvae 4.05, turn at a chicken weight 4.05, fish about half a per cent. "about one in twenty-five" holds (turn 3.8%).
- 3 (low, the 11.2): accepted. The weight is AIM's excruciating scaling as normalization.md 2.4 states it; no shared fact exists.

Nothing else changed: the diff is the summary's two ratios, the `gaps` list and the write-up's same two ratios; no row, value or fact moved, the headline is 0.002198 as in round 6, the result and range as before.

## Findings
None at high or medium.
| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | generated | whole model | `generated/distributions.json` is out of date. | preflight. | Run `npx tsx scripts/summaries.ts` before merging. | none |

## Sources checked
No new source.

## Drivers
Unchanged from round 6.
