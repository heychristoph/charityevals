# Audit: peta-charityevals, round 8
Result: 0.001206 ced/$ = 1.377e-7 years of healthy life per 1,000 dollars (range 1.302e-8 – 8.561e-7, 0% of draws at or below zero, as audit-model prints them: the page's). Verdict: pass.
Model-sha: c22d29c55126c296609ac67a9b22540244aa47f20f15834f58dae7995a97d979
Rules: 0.6.2
Scope: A scoped verification (round 8) of round 7's medium H1 and low H2, as commit 8bde9690 fixes them.
Preflight: passes (no blocking line). The `implementation_adj` medium is the checked false positive from r3 to r7; the low is that generated/distributions.json is out of date.
Previous round (r7): H1 (medium), H2 and H3 (lows).

Checks:
1. Nothing else changed: `git diff e08ef01c 8bde9690 -- models/animal-welfare/peta-charityevals.json` is the one `gaps` line, and within it only the never-bred and stand-in notes differ; the catch-all and policy entries are identical. The result is the same as r7's.
2. H1 resolved. The never-bred note now says the good of their lives "is not counted (rows at 0, for want of a sourced figure ...)" and that the slider "adds nothing here at any setting". This matches `lab_never_started_good` and `fur_never_started_good` (formula 0) and 2.25.
3. H2 resolved. The stand-in list adds raccoon dogs, alligators and ostriches, matching the `sads_pig` and `sads_other` labels.

No open high or medium. Remaining low: generated/distributions.json (the owner's `npx tsx scripts/summaries.ts`).
