# Audit: pauseai-uk-charityevals, round 7 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.07634 years of healthy life per $1,000 (range 0.002415 to 0.5973, 3% of draws at or below zero)
Verdict: pass
Model-sha: d2b12b5e0b08e0188a4d5fd7c97cbcac71a20c0f2d78a7770f1fe42c0b10bb4c
Rules: 0.15.2
Scope: previous round 6's high and medium findings and the edits made for them (`git diff d92c63ef..HEAD -- models/**/pauseai-uk-charityevals.json writeups/pauseai-uk-charityevals.md`, commit b720aea5 and rule ai-cut-wording 18fb0781), plus any new high or medium they introduced. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | line 37 | Round 6 #1: "including its chance that a project backfires". | Resolved: now "without its backfire step: the model counts PauseAI's own harms itself", citing {{row:capabilities_dollars_per_dollar}} and {{row:backlash_harm_share}} (both exist). | none |
| 2 | low | row text | hazard_harm_share, unmodelled_benefits_adj | Round 6 #2, "Beyond a typical project's backfire" in row explainers: not changed; a low. | Drop the phrase. | none |

## Checks
- Model diff since d92c63ef: one line, the `ai_*_cut_per_million`-reading row's explainer now says "cross-cause model without its backfire step, since each AI model counts its own harms" (rule ai-cut-wording); no number, formula or range changed. Headline unchanged from round 6.
- Grep of the write-up: no other backfire, 0.772 or speedup_harm text.
- Every {{row:...}} / {{range:...}} placeholder in the write-up names a row that exists in the model (checked by script).
- audit-model (`npx tsx scripts/audit-model.ts pauseai-uk-charityevals`): exit 0, no high; audit-receipt Model-sha above (changed only by the explainer text).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
