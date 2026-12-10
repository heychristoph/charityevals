# Audit: safeguard-drift-monitor-charityevals, round 5 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.2403 years of healthy life per $1,000 (range -0.3217 to 9.263, 32% of draws at or below zero), unchanged
Verdict: pass
Model-sha: 4910f15de8437cf13423fd70d7216797f7db3ee89184a07a4bfdf78d2be78791
Rules: 0.15.2
Scope: only the previous round's (round 4) open high and medium findings and the changes made for them (`git diff d92c63ef..HEAD -- writeups/safeguard-drift-monitor-charityevals.md models/catastrophic-risk/safeguard-drift-monitor-charityevals.json`, builder commit b720aea5), plus any new high or medium they introduced. Lows are not re-opened.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (r4 #1) | write-up | line 45 | Speed-up table row: RESOLVED, now "its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work"; the false-assurance row now points to {{row:safety_washing_share}} (-5%). | - | text only |
| 2 | low (r4 #2) | double count | unmodelled_benefits_adj explainer | Not re-opened. | - | none |
| 3 | low (r4 #3) | write-up | +352% | Fixed: +692% typed; engine gives fb_staff_value_uncapped 2863.8 over alumni_value 124.14 / 0.3 = 413.8, i.e. +692%. Checked. | - | none |

## Checks
- Model diff since round 4 (d92c63ef): one line, the `ai_*_cut_per_million` explainer now says the cut is Rethink's without its backfire step (rule ai-cut-wording); no number, formula or row added or removed. Headline unchanged by audit-model (0.2403 years of healthy life per $1,000).
- Every {{row:...}}, {{low:...}}, {{high:...}} and {{range:...}} placeholder in the write-up names a row of the model.
- No `0.772` and no claim that the result cannot be negative in the write-up (grep).
- audit-model: exit 0, no high finding.
- New text introduced by the fix (false assurance in its own share, Goodhart left in the side-effect share) agrees with the model rows safety_washing_share and hazard_harm_share.
- Model-sha differs from round 4 only by the explainer line.

