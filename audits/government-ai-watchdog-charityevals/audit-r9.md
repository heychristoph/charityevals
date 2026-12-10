# Audit: government-ai-watchdog-charityevals, round 9 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 4.338e-5 daly/$ = 0.04338 years of healthy life per $1,000 (range -0.1017 - 0.5920, 29% of draws at or below zero); unchanged from round 8.
Verdict: pass
Model-sha: 6a0ed6cb20abc4ca65a2780783b57c8b4419ade325dd08092f8f2046abb2eea2
Rules: 0.15.3
Scope: previous round's high and medium findings and the write-up edits of b720aea5 (`git diff d92c63ef..HEAD -- models/catastrophic-risk/government-ai-watchdog-charityevals.json writeups/government-ai-watchdog-charityevals.md`); rule ai-cut-wording (0.15.2). No source or scope re-audit.
Previous round: round 8 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (round 8) | write-up | government-ai-watchdog-charityevals | Table cell named the removed speed-up share | Resolved: now "counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar". | text only |
| 2 | medium (round 8) | write-up | government-ai-watchdog-charityevals | Typed alumni pair 0.0349 to 0.0454 was pre-rule | Resolved: retyped 0.0325 to 0.0434; the with-route end equals the engine headline 0.04338. | text only |

## Checks
- Model diff since the previous round (`git diff d92c63ef..HEAD`): one row explainer (the AI cut row, rule ai-cut-wording); no number changed.
- Placeholders all name existing rows.
- Effect line says the backfire step is left out; matches the explainer.
- audit-model: no high finding at the previous round's level; the headline is as stated above (audit-receipt prints the Model-sha above).
