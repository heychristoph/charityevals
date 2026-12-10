# Audit: secret-loyalties-investigations-charityevals, round 8 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.03565 years of healthy life per $1,000 (range -0.1320 to 1.483, 35% of draws at or below zero)
Verdict: pass
Model-sha: 1483490b3ddb89ff5ad240bc61b4d0e86d472706a8bf11a86ccbae43afc47c38
Rules: 0.15.2
Scope: previous round 7's high and medium findings and the edits made for them (`git diff d92c63ef..HEAD -- models/**/secret-loyalties-investigations-charityevals.json writeups/secret-loyalties-investigations-charityevals.md`, commit b720aea5 and rule ai-cut-wording 18fb0781), plus any new high or medium they introduced. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | lines 46 and 50 | Round 7 #1: backfire included; "build no capabilities" next to a cited push; "beyond a typical project's backfire". | Resolved: line 46 "without its backfire step"; line 50 "harms of its own" and "the audits build little ({{row:capabilities_dollars_per_dollar}} ..., counted in healthy years)". | none |
| 2 | low | row text | hazard_harm_share, capabilities_dollars_per_dollar explainers | Round 7 #2, unchanged; a low. | As round 7. | none |

## Checks
- Model diff since d92c63ef: one line, the `ai_*_cut_per_million`-reading row's explainer now says "cross-cause model without its backfire step, since each AI model counts its own harms" (rule ai-cut-wording); no number, formula or range changed. Headline unchanged from round 7.
- Grep of the write-up: no other backfire, 0.772 or speedup_harm text.
- Every {{row:...}} / {{range:...}} placeholder in the write-up names a row that exists in the model (checked by script).
- audit-model (`npx tsx scripts/audit-model.ts secret-loyalties-investigations-charityevals`): exit 0, no high; audit-receipt Model-sha above (changed only by the explainer text).
