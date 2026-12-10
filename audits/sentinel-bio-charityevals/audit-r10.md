# Audit: sentinel-bio-charityevals, round 10 (scoped verification of the merge of rules no-staff-alumni/talent-to-labs with reform-speedup)
Result: 1.846 years of healthy life per $1,000 (receipt basis 1.946; audit-model and lr.ts print 1.846; long-run value set 26.23; range 0.4183 to 11.05, 0% of draws at or below zero).
Verdict: fail (0 high, 1 medium)
Model-sha: d2d701ee10f9d6fcad70805888d4c703231e5391e4ae95bfd4f05053e336d04c
Rules: 0.17.0
Scope: the text of the merged model (summary, story, explainers) and writeups/sentinel-bio-charityevals.md against the merged values, after the builder's text edits (/tmp/merge-fix/sentinel-bio-charityevals.md); no staff-alumni route counted and no win-years slider described.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | stale sensitivity | write-up, "Biggest uncertainties" (years a cut counts) | The text says "at 1 year the result is about 0.40 and at 12 about 3.9". Those figures come from overriding the fact in the whole library (so it also flows through the Rethink preset facts' own formulas). The page's tornado and a reader's own edit of @reform_speedup.other (range 1 to 12) give 1.034 and 2.994 (verified with headline(..., {"@reform_speedup.other": 1 or 12}) and audit-model's tornado line). A reader moving the figure sees 1.0 and 3.0, not 0.40 and 3.9. | Replace with "at 1 year the result is about 1.0 and at 12 about 3.0" (the tornado's figures). | none (text) |
| 2 | low | shares | summary, "What drives the result" | Branch shares (CSR 42%, three typical grants 45.5%, fellowships 10.6%, advised gift 1.8%) are right by zeroing each grant for CSR, fellowships and the advised gift (42.1, 10.6, 1.8); the typical grants' 45.5% is the remainder (zeroing them alone drops 29.8%, because the weighted adjustments are not additive). Wording "almost half" stands as a remainder. | none needed | none |
| 3 | low | preflight | gaps | Preflight blocks on "no gaps list"; also blocking at round 9 and the merge did not touch it (pre-existing). | Add a gaps list in the model's own next round. | none |

Checks:
- Headline 1.846 and long-run 26.23 from `npx tsx scripts/audit-model.ts` and `/tmp/tools/lr.ts`; the write-up's "about 26" matches.
- Typed values checked against rows: next dollar 49% and its range 17% to 90% (@next_dollar.sentinel_bio, tornado), reserves of $9.1M against $1.53M spending (six times), adjustments 0.8, 0.7, 0.8, 0.9, 1 in 10 fellows, five years, side effects +2% (0.05 - 0.03), "ten times either way" on the Rethink cuts: all match.
- No staff-alumni route and no win-years slider wording remains in the model or write-up (grep); the old "0.45 under the old slider" is gone. History lines in "How this model was checked" are dated rounds, not current claims.
- Preflight: only "no gaps list" blocks (pre-existing); the stale simulation line is the regeneration step.
