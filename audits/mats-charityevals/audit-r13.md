# Audit: mats-charityevals, round 13 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 3.688 years of healthy life per $1,000 (range 0.1790 - 33.92, 0% of draws at or below zero), unchanged
Verdict: pass
Model-sha: 5c589a1d24a9ecd500e31752bbb0d8892a6b6f342210c3a4aae639bd66224ff1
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

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.

Re-stamped (10 Dec 2026), rule talent-to-labs: Talent to laboratories: people a charity moves into AI capabilities work count as capabilities investment, in healthy years (MATS, 80,000 Hours, Consultants for Impact); High Impact Professionals drops its backfire share, its AI employers' models carry the harm. Mechanical: headline 3.688 → 3.693 (+0.15%), 15 rows changed, against the tree before the rule.
