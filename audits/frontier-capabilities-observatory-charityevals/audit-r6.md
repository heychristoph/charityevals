# Audit: frontier-capabilities-observatory-charityevals, round 6 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 1.005 years of healthy life per $1,000 (range -3.996 - 17.85, 32% of draws at or below zero)
Verdict: pass
Model-sha: ce998653a71cbba3a81f94ca6504c1dde44e109340af53bc4645437456713c8e
Rules: 0.15.2
Scope: previous round 5's high and medium findings and the edits made for them (`git diff d92c63ef..HEAD -- models/**/frontier-capabilities-observatory-charityevals.json writeups/frontier-capabilities-observatory-charityevals.md`, commit b720aea5 and rule ai-cut-wording 18fb0781), plus any new high or medium they introduced. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | line 41 | Round 5 #1: table row described the removed speedup_harm_share. | Resolved: now "counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work". | none |
| 2 | medium | write-up | line 71 | Round 5 #2: pre-rule pair "0.596 to 0.775". | Resolved: now "0.756 to 1.005"; 1.005 equals the engine headline, 0.756 equals round 5's engine value without the route (0.7555). | none |
| 3 | low | write-up | line 60 | Round 5 #4 (safety_washing_share not mentioned): also fixed, the line now adds {{row:safety_washing_share}}. Round 5 #3 (capabilities figure) remains a judgment low. | none | none |

## Checks
- Model diff since d92c63ef: one line, the `ai_*_cut_per_million`-reading row's explainer now says "cross-cause model without its backfire step, since each AI model counts its own harms" (rule ai-cut-wording); no number, formula or range changed. Headline unchanged from round 5.
- Typed pair 0.756 / 1.005 checked against the engine headline (1.005) and round 5's recomputation (0.7555).
- Every {{row:...}} / {{range:...}} placeholder in the write-up names a row that exists in the model (checked by script).
- audit-model (`npx tsx scripts/audit-model.ts frontier-capabilities-observatory-charityevals`): exit 0, no high; audit-receipt Model-sha above (changed only by the explainer text).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
