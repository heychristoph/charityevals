# Audit: social-manipulation-evals-charityevals, round 9 (scoped verification)
Result: -0.01413 years of healthy life per $1,000 (range -0.03457 to 5.075e-4, 82% of draws at or below zero); round 8: -0.01413 (same)
Verdict: pass
Model-sha: 13baffe48dded88aa8be1430f921e20b8337d462ca04bf16aa6c6d783af22c1b
Rules: 0.15.2
Scope: commit b874cf4b (false assurance / safety stamp moved out of unmodelled_benefits_adj into the shared safety_washing_share): the double count, the new best and range of unmodelled_benefits_adj against its explainer, routes, gaps and write-up, typed numbers the change touched, and any new high or medium. No source or scope re-audit.
Previous round: round 8 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | high or medium (round 8) | double count | unmodelled_benefits_adj | Resolved: the explainer's items (+5, +3, -3, -5, -3, -2) already summed to -5% without the stamp, which it states is in safety_washing_share; the stale catch-all route and gap entry are now gone and the route points to safety_washing_share as modelled; write-up lines 63 and 113 agree. Best and range correctly unchanged. | - | none (headline unchanged) |

## Checks
- Explainer items sum to -5%, equal to the best; no item was dropped.
- Headline from audit-model.ts equals round 8's, as expected: the number never held the stamp.
- No typed number was touched.
- Placeholders in the model and write-up all name existing rows (checked by script).
- Grep of model and write-up: no sentence says the AI cut includes Rethink's backfire chance (the remaining 'backfire step included' text is on the pandemic and nuclear rows, where it is true), and no speed-up share.
- safety_washing_share is in the formula of the result; the item no longer appears in the catch-all list, its route points to it as modelled, and its gap entry is gone.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
