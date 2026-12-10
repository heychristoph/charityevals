# Audit: ai-risk-forecasting-service-charityevals, round 14 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 4.655e-4 ced/$ = 0.4655 years of healthy life per 1,000 dollars (range 0.000 - 5.151, 26% of draws at or below zero); unchanged by the edits since round 13 (headline equals audit-model.ts).
Verdict: pass
Model-sha: b4876a5955cfc2463805fed1ab7acf77f76abdeaa7a9a34105663bf2c0c64624
Rules: 0.15.2
Scope: round 13's high and medium findings and the changes made for them (`git diff <round 13 commit>..HEAD -- writeups/ai-risk-forecasting-service-charityevals.md`, commit b720aea5), the model diff since round 13, and any new high or medium the edits introduced. No source or scope re-audit.
Previous round: round 13 (Verdict: fail).

| # | Severity | Row | Finding | Fix |
|---|---|---|---|---|
| 1 | medium | writeup line 116 (and 5, 58) | resolved: 'Without it the result is about 0.18' is right (rerun with the funders' branch zeroed: 0.1837; headline 0.4655, share 60.5%). 'About 60%' on lines 58 and 116 and 'three fifths' on line 5 agree. | - |
| 2 | low | model notes / routes | the model's route share is still 0.61 and its notes (lines 342, 414) say 'about 59%'; the write-up now says 60%. Round both to one figure at the next edit. | - |

## Checks
- Model diff since round 13: one line, the capabilities-cut row explainer ('Rethink Priorities' cross-cause model without its backfire step, since each AI model counts its own harms'); no number, formula or row changed.
- Placeholders: every {{row:..}}, {{range:..}} in the write-up names a row of the model (checked mechanically).
- Write-up: no 0.772, no claim that the result cannot be negative, no remaining backfire wording for the AI cut.
- audit-model: exit 0, headline as in Result; audit-receipt Model-sha as above.
- Branch share recomputed with a throwaway in-memory override (fb_work_dollars = 0 on a copy of the library; no repo file touched).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
