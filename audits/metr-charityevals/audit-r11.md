# Audit: metr-charityevals, round 11 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 0.01101 years of healthy life per $1,000 (range -2.426 - 1.408, 36% of draws at or below zero)
Verdict: pass
Model-sha: c893eeddb55a5be7699c09c7894afefc1fe5515872d70408b51b9af13eb6587e
Rules: 0.15.2
Scope: previous round 10's high and medium findings and the edits made for them (`git diff d92c63ef..HEAD -- models/**/metr-charityevals.json writeups/metr-charityevals.md`, commit b720aea5 and rule ai-cut-wording 18fb0781), plus any new high or medium they introduced. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | line 19 | Round 10 #1: said the cut includes Rethink's backfire chance. | Resolved: now "without its backfire step: this model counts its own harms in healthy years". | none |
| 2 | medium | write-up | line 37 | Round 10 #2: described the removed speedup_harm_share (-10%). | Resolved: the line now names {{row:safety_washing_share}}, {{row:hazard_harm_share}}, the speed-up in healthy years ({{row:capabilities_dollars_per_dollar}}) and {{row:regulation_grounding_share}}. | none |
| 3 | medium | write-up | lines 51-54 | Round 10 #3: pre-rule sensitivities. | Resolved: retyped to 0.00084 to 0.110, -0.020 to 0.319, 0.461 and 1.176, exactly the engine values round 10 listed; not re-run by me (the model is unchanged apart from the explainer, headline identical). | none |
| 4 | low | audit-model | far-below | Round 10 #4, explained, unchanged. | None. | none |

## Checks
- Model diff since d92c63ef: one line, the `ai_*_cut_per_million`-reading row's explainer now says "cross-cause model without its backfire step, since each AI model counts its own harms" (rule ai-cut-wording); no number, formula or range changed. Headline unchanged from round 10.
- Sensitivity figures are round 10's engine values, taken as given since no number in the model changed.
- Every {{row:...}} / {{range:...}} placeholder in the write-up names a row that exists in the model (checked by script).
- audit-model (`npx tsx scripts/audit-model.ts metr-charityevals`): exit 0, no high; audit-receipt Model-sha above (changed only by the explainer text).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
