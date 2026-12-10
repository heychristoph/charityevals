# Audit: horizon-institute-for-public-service-charityevals, round 8 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 1.305 years of healthy life per $1,000 (range 0.1148 - 8.747, 0% of draws at or below zero), unchanged
Verdict: pass
Model-sha: 53d5f4476d170fb743cc2d3ea2dbd1721554039844a0d21534f3903338ae6e13
Rules: 0.15.3
Scope: only the previous round's (round 7) open high and medium findings and the changes made for them (`git diff d92c63ef..HEAD -- writeups/horizon-institute-for-public-service-charityevals.md models/catastrophic-risk/horizon-institute-for-public-service-charityevals.json`, builder commit b720aea5), plus any new high or medium they introduced. Lows are not re-opened.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (r7 #1) | write-up | line 29 | Removed capped share "-4%": RESOLVED, cell now "counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work" (row = 0.5). | - | text only |
| 2 | medium (r7 #2) | write-up | line 38 | Backfire for AI: RESOLVED, now "without its backfire step for AI (this model counts AI harms in healthy years) and with it for pandemics". | - | text only |
| 3 | low (r7 #3) | write-up | line 58 | The missing reason is added ("above plain policy research, because fellows placed in agencies can push racing frames"). | - | none |

## Checks
- Model diff since round 7 (d92c63ef): one line, the `ai_*_cut_per_million` explainer now says the cut is Rethink's without its backfire step (rule ai-cut-wording); no number, formula or row added or removed. Headline unchanged by audit-model (1.305 years of healthy life per $1,000).
- Every {{row:...}}, {{low:...}}, {{high:...}} and {{range:...}} placeholder in the write-up names a row of the model.
- No `0.772` and no claim that the result cannot be negative in the write-up (grep).
- audit-model: exit 0, no high finding.

