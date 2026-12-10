# Audit: continual-learning-evals-charityevals, round 9 (scoped verification)
Result: -0.03169 years of healthy life per $1,000 (range -0.08301 to 0.006608, 72% of draws at or below zero); round 8: -0.03283 (range -0.08699 to 0.006287, 72%)
Verdict: pass
Model-sha: 6bac6c93c4fa5f6a1116063d696d649397427b75ed2798a19741be1e5134ce8e
Rules: 0.15.2
Scope: commit b874cf4b (false assurance / safety stamp moved out of unmodelled_benefits_adj into the shared safety_washing_share): the double count, the new best and range of unmodelled_benefits_adj against its explainer, routes, gaps and write-up, typed numbers the change touched, and any new high or medium. No source or scope re-audit.
Previous round: round 8 (Verdict: pass).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | none open | double count | unmodelled_benefits_adj | Resolved: false assurance (about -3%, down to -8%) is out of the explainer; best 8% to 11% (+12 less 1 for Goodhart), low -10% to -3%; the route (line 213) points to safety_washing_share as modelled; the gap entry is removed; write-up lines 43, 77 and 120 agree. Nothing else left the catch-all (the Goodhart route, still -1% in the catch-all, stays). Note this model reads the 'research' version of the shared share. | - | result about 3.5% less negative |
| 2 | low | wording | explainer | 'companies train to ...' begins a sentence in lower case after '0 to +30%.' | Capitalise, or prefix '(-)'. | none |

## Checks
- Items: +5, +4, +3 = +12, less 1 = +11% best, matching the stated net.
- Typed staff-alumni sizes: none typed in the model apart from the first-sizing history; the write-up does not type them.
- Headline from audit-model.ts.
- Placeholders in the model and write-up all name existing rows (checked by script).
- Grep of model and write-up: no sentence says the AI cut includes Rethink's backfire chance (the remaining 'backfire step included' text is on the pandemic and nuclear rows, where it is true), and no speed-up share.
- safety_washing_share is in the formula of the result; the item no longer appears in the catch-all list, its route points to it as modelled, and its gap entry is gone.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
