# Audit: ai-company-ratings-agency-charityevals, round 7 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 1.943e-4 ced/$ = 0.1943 years of healthy life per 1,000 dollars (range -0.1477 - 7.829, 26% of draws at or below zero); unchanged from round 6.
Verdict: pass
Model-sha: 27e831d2856b439ec6255d4e3a0ca95e5c344162272d347148250dbcaa040b60
Rules: 0.15.2
Scope: previous round's high and medium findings and the write-up edits of b720aea5 (`git diff d92c63ef..HEAD -- models/catastrophic-risk/ai-company-ratings-agency-charityevals.json writeups/ai-company-ratings-agency-charityevals.md`); rule ai-cut-wording (0.15.2). No source or scope re-audit.
Previous round: round 6 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 6) | write-up | ai-company-ratings-agency-charityevals | Typed "0.124 to 0.161" for the alumni route | Resolved: the sentence now reads "the headline of {{result}} ... includes it"; no stale pair left. Also fixed in the same commit: safety-washing now {{row:safety_washing_share}}, the effect line says the backfire step is left out. | text only |

## Checks
- Model diff since the previous round (`git diff d92c63ef..HEAD`): one row explainer (the AI cut row, rule ai-cut-wording); no number changed.
- Placeholders in the write-up all name existing rows (script check).
- The new safety-washing cell and side-effects line match the model (safety_washing_share present, capabilities_dollars_per_dollar in healthy years).
- The remaining typed "about 30%" is the alumni cap (30% of the result without the route), unchanged.
- audit-model: no high finding at the previous round's level; the headline is as stated above (audit-receipt prints the Model-sha above).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
