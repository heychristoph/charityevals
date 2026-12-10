# Audit: ai-company-ratings-agency-charityevals, round 9 (scoped verification)
Result: 0.1469 (before the rule: 0.1943) years of healthy life per $1,000; equals the "after" figure in inventory/rule-changes/no-staff-alumni.md (`npx tsx scripts/audit-model.ts ai-company-ratings-agency-charityevals` prints it).
Verdict: fail
Model-sha: 135f3e26a1ca4926c35f554eb2f7b9b46aa7e9edac2f19251d2bf028d470ba7c
Rules: 0.16.0
Scope: the round 8 highs and mediums and the builder's fix commit 335485b3 (leftover route wording), plus any new high or medium; preflight rerun. No source or scope re-audit.
Previous round: round 8 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | high | preflight | capabilities_dollars_per_dollar | Preflight blocks: shared-fact, the row's 0.3 equals @catastrophe.capabilities_per_dollar_policy (0.3) and is typed into frontier-lab-accountability-charityevals too. Not touched by the rule or the fixes, but copied as a high per the round rules. | Read the shared fact @catastrophe.capabilities_per_dollar_policy in this row (or add a waiver with the reason if the quantities differ), then rerun preflight. | none (value unchanged) |

## Checks
- Round 8 medium 1 (23% in the route table) resolved: cell is now an em dash, and the gap is renamed to the route's name (preflight no longer reports a missing gap).
- Fix commit 335485b3 changed text and metadata only (gap names, table cells, wording, typed Long-run figure); no value or formula changed, and the headline equals the inventory's "after".
- Scan of the model and write-up for the charity's own staff alumni described as counted or capped: none left (participants of its own programmes, where mentioned, still count).
- Preflight: one blocking line, listed above.
