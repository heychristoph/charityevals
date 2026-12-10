# Audit: threat-modeling-institute-charityevals, round 10 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.4323 years of healthy life per $1,000 (range 0.000 to 4.318, 21% of draws at or below zero)
Verdict: fail
Model-sha: 2bcaf5c94c2e21972c69f386e71d0e1f545d90f86bdc016d59f6754d40bcfefe
Rules: 0.15.2
Scope: previous round 9's high and medium findings and the edits made for them (`git diff d92c63ef..HEAD -- models/**/threat-modeling-institute-charityevals.json writeups/threat-modeling-institute-charityevals.md`, commit b720aea5 and rule ai-cut-wording 18fb0781), plus any new high or medium they introduced. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | lines 40 and 60 | Round 9 #1: harm described as a -1% share. | Resolved: line 40 now "its own row, in healthy years, {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $"; line 60 cites the row, counted in healthy years. | none |
| 2 | medium | write-up | line 54 (new, missed by round 9, still false) | "That cut comes from Rethink Priorities' cross-cause model, with its chance of backfiring." The AI cuts leave the backfire step out (rule ai-cut-wording, and the model's own cut explainer now says so); the page contradicts the model. | Reword to "... cross-cause model, without its backfire step: this model counts its own harms in healthy years." | none (text) |

## Checks
- Model diff since d92c63ef: one line, the `ai_*_cut_per_million`-reading row's explainer now says "cross-cause model without its backfire step, since each AI model counts its own harms" (rule ai-cut-wording); no number, formula or range changed. Headline unchanged from round 9.
- Grep of the write-up for backfir found the line 54 hit above; no 0.772 or speedup_harm text.
- Every {{row:...}} / {{range:...}} placeholder in the write-up names a row that exists in the model (checked by script).
- audit-model (`npx tsx scripts/audit-model.ts threat-modeling-institute-charityevals`): exit 0, no high; audit-receipt Model-sha above (changed only by the explainer text).
