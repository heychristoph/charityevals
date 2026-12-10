# Audit: mats-charityevals, round 13 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 3.688 years of healthy life per $1,000 (range 0.1790 - 33.92, 0% of draws at or below zero), unchanged
Verdict: pass
Model-sha: 03bb7b4ea3058c8452be3338db092a83f0ee4d8858f720cbd735b14a24a9ad57
Rules: 0.15.2
Scope: only the previous round's (round 12) open high and medium findings and the changes made for them (`git diff d92c63ef..HEAD -- writeups/mats-charityevals.md models/catastrophic-risk/mats-charityevals.json`, builder commit b720aea5), plus any new high or medium they introduced. Lows are not re-opened.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (r12 #1) | write-up | line 18 | Backfire sentence: RESOLVED, now "without its backfire step: this model counts its own harms in healthy years (speedup_dalys)". | - | text only |
| 2 | medium (r12 #2) | write-up | line 41 | "-7% for speeding up AI": RESOLVED, now counted in healthy years with {{row:capabilities_dollars_per_dollar}} (row = 3), -1% hazard clause kept. | - | text only |

## Checks
- Model diff since round 12 (d92c63ef): one line, the `ai_*_cut_per_million` explainer now says the cut is Rethink's without its backfire step (rule ai-cut-wording); no number, formula or row added or removed. Headline unchanged by audit-model (3.688 years of healthy life per $1,000).
- Every {{row:...}}, {{low:...}}, {{high:...}} and {{range:...}} placeholder in the write-up names a row of the model.
- No `0.772` and no claim that the result cannot be negative in the write-up (grep).
- audit-model: exit 0, no high finding.

