# Audit: pauseai-global-charityevals, round 7 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.05770 years of healthy life per $1,000 (range -0.003025 to 0.4960, 6% of draws at or below zero), unchanged
Verdict: pass
Model-sha: 1091cfe67312dd058b087b8e89cea9fe4121ca5d19774d9dae25ba7ac288d486
Rules: 0.15.2
Scope: only the previous round's (round 6) open high and medium findings and the changes made for them (`git diff d92c63ef..HEAD -- writeups/pauseai-global-charityevals.md models/catastrophic-risk/pauseai-global-charityevals.json`, builder commit b720aea5), plus any new high or medium they introduced. Lows are not re-opened.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium (r6 #1) | write-up | line 35 | Backfire sentence: RESOLVED, now "without its backfire step: the model counts PauseAI's own harms itself (a small push to capabilities, {{row:capabilities_dollars_per_dollar}} dollars ... and backlash, {{row:backlash_harm_share}})"; rows exist (0.05, -0.08). | - | text only |
| 2 | low (r6 #2) | row text | hazard_harm_share, unmodelled_benefits_adj explainers | Not re-opened (a low). | - | none |

## Checks
- Model diff since round 6 (d92c63ef): one line, the `ai_*_cut_per_million` explainer now says the cut is Rethink's without its backfire step (rule ai-cut-wording); no number, formula or row added or removed. Headline unchanged by audit-model (0.05770 years of healthy life per $1,000).
- Every {{row:...}}, {{low:...}}, {{high:...}} and {{range:...}} placeholder in the write-up names a row of the model.
- No `0.772` and no claim that the result cannot be negative in the write-up (grep).
- audit-model: exit 0, no high finding.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
