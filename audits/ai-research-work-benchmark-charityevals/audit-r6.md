# Audit: ai-research-work-benchmark-charityevals, round 6 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: -1.011e-4 ced/$ = -0.1011 years of healthy life per 1,000 dollars (range -0.1092 - 4.277e-5 years per $1,000, 94% of draws at or below zero)
Verdict: pass
Model-sha: ffed7e52aced676da3711e53af31e719ccbca1a0d764a046b926883eacd64555
Rules: 0.15.2
Scope: previous round 5's high and medium findings and the edits made for them (`git diff d92c63ef..HEAD -- models/**/ai-research-work-benchmark-charityevals.json writeups/ai-research-work-benchmark-charityevals.md`, commit b720aea5 and rule ai-cut-wording 18fb0781), plus any new high or medium they introduced. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | writeup/model | writeup lines 20 and 125 | Round 5 #1: stale "(down to -45%)" / "-12% (down to -35%)" and the speed-up in the judged-share list. | Resolved: line 20 now reads "{{row:capabilities_dollars_per_dollar}} ... counted in healthy years ({{range:capabilities_dollars_per_dollar}})" and "2 (0.2 to 30), counted in healthy years" (the shared capability-evals figure); line 125 lists only privacy and information for attackers. | none |
| 2 | low | speedup_base_dollars | speedup_base_dollars | Round 5 #2 (base ignores lab_cost_share), unchanged; a low, not re-opened. | Keep or multiply by ai_cost_share. | small |

## Checks
- Model diff since d92c63ef: one line, the `ai_*_cut_per_million`-reading row's explainer now says "cross-cause model without its backfire step, since each AI model counts its own harms" (rule ai-cut-wording); no number, formula or range changed. Headline unchanged from round 5.
- Grep of the write-up for backfire, 0.772, speedup_harm and "harm share": no stale hit.
- Every {{row:...}} / {{range:...}} placeholder in the write-up names a row that exists in the model (checked by script).
- audit-model (`npx tsx scripts/audit-model.ts ai-research-work-benchmark-charityevals`): exit 0, no high; audit-receipt Model-sha above (changed only by the explainer text).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
