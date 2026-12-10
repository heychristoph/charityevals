# Audit: continual-learning-evals-charityevals, round 11 (scoped verification)
Result: -0.04088 (before the rule: -0.03169) years of healthy life per $1,000; equals the "after" figure in inventory/rule-changes/no-staff-alumni.md (`npx tsx scripts/audit-model.ts continual-learning-evals-charityevals` prints it).
Verdict: pass
Model-sha: c1f1857f4bc1616dcfccb3f33698c3dc5b7bd7b6615cc102141b23fbe1182ff3
Rules: 0.16.0
Scope: the round 10 highs and mediums and the builder's fix commit 335485b3 (leftover route wording), plus any new high or medium; preflight rerun. No source or scope re-audit.
Previous round: round 10 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | none | | | No open high or medium. | | |

## Checks
- Round 10 mediums resolved: the gap `what` is now "Staff who go on to other AI-safety jobs" (preflight: no routes line) and the table share cell is an em dash.
- Fix commit 335485b3 changed text and metadata only (gap names, table cells, wording, typed Long-run figure); no value or formula changed, and the headline equals the inventory's "after".
- Scan of the model and write-up for the charity's own staff alumni described as counted or capped: none left (participants of its own programmes, where mentioned, still count).
- Preflight: passes (no blocking problem).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
