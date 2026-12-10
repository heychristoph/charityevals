# Audit: sentinel-bio-charityevals, round 11 (scoped verification of the round 10 fix)
Result: 1.846 years of healthy life per $1,000 (unchanged; model not edited since round 10).
Verdict: pass (0 high, 0 medium)
Model-sha: d2d701ee10f9d6fcad70805888d4c703231e5391e4ae95bfd4f05053e336d04c
Rules: 0.17.0
Scope: the write-up edit since round 10 (git diff HEAD), against the round 10 finding.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | preflight | gaps | "no gaps list" blocks; pre-existing and untouched (also in rounds 9 and 10). | Add a gaps list in the model's own next round. | none |

## Checks
- Round 10 medium 1: resolved; the write-up now reads "at 1 year the result is about 1.0 and at 12 about 3.0", matching the tornado's 1.034 and 2.994 as round 10 verified.
- No new text introduced besides that sentence; the model sha is unchanged.
- Preflight: only the pre-existing gaps line blocks; the stale simulation line is the regeneration step.
