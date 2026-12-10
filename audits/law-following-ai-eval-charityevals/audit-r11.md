# Audit: law-following-ai-eval-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: -0.01656 years of healthy life per 1,000 dollars (before the rule: -0.01596, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints -0.01656).
Verdict: fail (0 high, 1 medium)
Model-sha: e52899b8d4ed5b4dc30fd97ef6ee599bb8da1a4a64d4ab0f69a5d691bc88d84b
Rules: 0.16.0
Scope: round 10's highs and mediums and the builder's fixes (commit 335485b3, leftover route wording), plus any new high or medium; the headline; preflight; a scan of model text and write-up for staff alumni counted or capped.
Previous round: round 10 (Verdict: fail on mediums of stale text).

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | fb_people | The rule's edit left fb_people a typed observed 0 with no source: preflight (non-blocking) lints medium 'observed input has no source URL', 'no retrieval date', 'no locator'. | npx tsx scripts/preflight.ts law-following-ai-eval-charityevals | Make it a judgment with a range and reason (as the explainer already says), or cite the model's own budget (no training programme) with url, retrieved and a quote. | none |

Checks:
- Round 10: Round 10 #1 (summary sentence saying staff are counted and capped) resolved: replaced by 'not counted (owner decision of 10 December 2026)'; the gap name aligned to the route. A fix is in the file, not a note.
- Numbers: the commit's diff changes text and metadata only (gap names, a share cell, wording); the headline -0.01656 equals the inventory's "after".
- Preflight: passes (no blocking problem); only the medium lint on fb_people above and the low generated-file note.
- Scan: grep of model and write-up for alumni, staff who, capped, family rule, own staff finds only 'not counted / left out (owner decision)' wording, the rule's explainer, and low leftover words ('alumni' in a range note or labels of the zero participants' branch).
