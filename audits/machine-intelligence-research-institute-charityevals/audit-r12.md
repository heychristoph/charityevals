# Audit: machine-intelligence-research-institute-charityevals, round 12 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 3.900e-5 daly/$ = 0.0390 years of healthy life per $1,000 (range -0.2572 - 1.490, 19% of draws at or below zero); unchanged from round 11.
Verdict: pass
Model-sha: 4daeda542fdcbe4ab5f3321a6be7c020c64d12530348baafcabdce1244413599
Rules: 0.15.2
Scope: previous round's high and medium findings and the write-up edits of b720aea5 (`git diff d92c63ef..HEAD -- models/catastrophic-risk/machine-intelligence-research-institute-charityevals.json writeups/machine-intelligence-research-institute-charityevals.md`); rule ai-cut-wording (0.15.2). No source or scope re-audit.
Previous round: round 11 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 11) | write-up | machine-intelligence-research-institute-charityevals | Write-up said the cut includes the backfire chance | Resolved: now "without its backfire step: this model counts its own harms in healthy years (speedup_dalys)". | text only |
| 2 | medium (round 11) | write-up | machine-intelligence-research-institute-charityevals | Typed 0.0024 to 0.31 | Resolved: retyped 0.0030 to 0.39, the previous round's engine figures (model numbers unchanged). | text only |

## Checks
- Model diff since the previous round (`git diff d92c63ef..HEAD`): one row explainer (the AI cut row, rule ai-cut-wording); no number changed.
- Placeholders all name existing rows.
- audit-model: no high finding at the previous round's level; the headline is as stated above (audit-receipt prints the Model-sha above).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
