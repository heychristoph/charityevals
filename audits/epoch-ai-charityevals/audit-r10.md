# Audit: epoch-ai-charityevals, round 10 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: -6.014e-6 daly/$ = -0.006014 years of healthy life per $1,000 (range -0.01012 - 0.001240, 59% of draws at or below zero); unchanged from round 9.
Verdict: pass
Model-sha: 7f6c3a85de105f54858e890eb9f1fd61d3f72688346c193f0a2b1f7cea8f25ad
Rules: 0.15.2
Scope: previous round's high and medium findings and the write-up edits of b720aea5 (`git diff d92c63ef..HEAD -- models/catastrophic-risk/epoch-ai-charityevals.json writeups/epoch-ai-charityevals.md`); rule ai-cut-wording (0.15.2). No source or scope re-audit.
Previous round: round 9 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 9) | write-up | epoch-ai-charityevals | Line 39 described the removed 9% speed-up share | Resolved: now "counted in healthy years ... {{row:capabilities_dollars_per_dollar}} ({{range:...}}) ... the result is below zero; the sign is set by this row"; the intro also says the result is below zero. | text only |
| 2 | medium (round 9) | write-up | epoch-ai-charityevals | Typed sensitivities were the old model's | Resolved: retyped. Checked against audit-model's tornado: capabilities_dollars_per_dollar 0.5 to 50 gives 0.046 to -0.689; misuse share 0 to 8% gives -0.045 to 0.1385; misuse cut 0.0062 to -0.128; 59% of draws at or below zero. The 73% share sentence is gone. The chance range (-0.00046 to -0.0601) and Long-run 0.188 are the previous round's recomputed figures, model numbers unchanged. | text only |

## Checks
- Model diff since the previous round (`git diff d92c63ef..HEAD`): one row explainer (the AI cut row, rule ai-cut-wording); no number changed.
- Placeholders all name existing rows.
- Low 3 (say the sign is set by the row) is done; low 4 (template explainer) was done by rule ai-cut-wording.
- audit-model: no high finding at the previous round's level; the headline is as stated above (audit-receipt prints the Model-sha above).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
