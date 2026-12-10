# Audit: independent-ai-auditors-charityevals, round 8 (scoped verification of the write-up fixes for rule ai-harms-healthy-years)
Result: 1.758 years of healthy life per $1,000 (range 0.000 - 19.45, 18% of draws at or below zero)
Verdict: pass
Model-sha: 09685b529a383fb244ff69efa140383a462b05fb7bccc27f4fbbc192c83acdce
Rules: 0.15.2
Scope: previous round 7's high and medium findings and the edits made for them (`git diff d92c63ef..HEAD -- models/**/independent-ai-auditors-charityevals.json writeups/independent-ai-auditors-charityevals.md`, commit b720aea5 and rule ai-cut-wording 18fb0781), plus any new high or medium they introduced. No source or scope re-audit.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | write-up | line 44 | Round 7 #1: legitimacy harm put on the capabilities row. | Resolved: the side-effects line now gives legitimacy to {{row:safety_washing_share}} (-5%), laws resting on audits to {{row:regulation_grounding_share}} (+10%), and the capabilities row only for reliability removing a brake, in healthy years. | none |
| 2 | medium | write-up | line 57 | Round 7 #2: pre-rule pair "0.979 to 1.27". | Resolved: now "1.35 to 1.76"; 1.76 equals the headline 1.758, 1.35 equals round 7's engine value without the route (1.348). | none |
| 3 | low | write-up | line 27 | Table row "False assurance ... -4%, in the harm share" is the safety_washing_share row (-5%); small mismatch of wording and size. Round 7 #3 (capabilities figure) remains a judgment low. | Say "-5%, in the safety-washing share". | none |

## Checks
- Model diff since d92c63ef: one line, the `ai_*_cut_per_million`-reading row's explainer now says "cross-cause model without its backfire step, since each AI model counts its own harms" (rule ai-cut-wording); no number, formula or range changed. Headline unchanged from round 7.
- Typed pair 1.35 / 1.76 checked against the engine headline and round 7's recomputation.
- Every {{row:...}} / {{range:...}} placeholder in the write-up names a row that exists in the model (checked by script).
- audit-model (`npx tsx scripts/audit-model.ts independent-ai-auditors-charityevals`): exit 0, no high; audit-receipt Model-sha above (changed only by the explainer text).

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, 1 row changed, against 027fa773.
