# Audit: frontier-lab-accountability-charityevals, round 9 (scoped verification)
Result: 0.926 (before the rule: 1.207) years of healthy life per $1,000; equals the "after" figure in inventory/rule-changes/no-staff-alumni.md (`npx tsx scripts/audit-model.ts frontier-lab-accountability-charityevals` prints it).
Verdict: fail
Model-sha: 6338a9225053774dc61d59a9001ca7a0b8bf27fb8a65527853185a24da438349
Rules: 0.16.0
Scope: the round 8 highs and mediums and the builder's fix commit 335485b3 (leftover route wording), plus any new high or medium; preflight rerun. No source or scope re-audit.
Previous round: round 8 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | high | preflight | capabilities_dollars_per_dollar | Preflight blocks: shared-fact, the row's 0.3 equals @catastrophe.capabilities_per_dollar_policy (0.3). Pre-existing (round 8 noted it), copied as a high per the round rules. | Read the shared fact @catastrophe.capabilities_per_dollar_policy in this row (or add a waiver with the reason if the quantities differ), then rerun preflight. | none (value unchanged) |

## Checks
- Round 8 mediums resolved: the gap is renamed to the route's name, and the write-up's "What isn't modelled" now says the route is not counted (owner decision of 10 December 2026).
- Fix commit 335485b3 changed text and metadata only (gap names, table cells, wording, typed Long-run figure); no value or formula changed, and the headline equals the inventory's "after".
- Scan of the model and write-up for the charity's own staff alumni described as counted or capped: none left (participants of its own programmes, where mentioned, still count).
- Preflight: one blocking line, listed above.
