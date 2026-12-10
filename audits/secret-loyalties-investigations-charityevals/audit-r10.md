# Audit: secret-loyalties-investigations-charityevals, round 10 (scoped verification)
Result: 0.0257 (before the rule: 0.03565) years of healthy life per $1,000; equals the "after" figure in inventory/rule-changes/no-staff-alumni.md (`npx tsx scripts/audit-model.ts secret-loyalties-investigations-charityevals` prints it).
Verdict: pass
Model-sha: 6c233637d140733430c834d8550d3568f79155d63fb1dde2b73a5133074a1748
Rules: 0.16.0
Scope: the round 9 highs and mediums and the builder's fix commit 335485b3 (leftover route wording), plus any new high or medium; preflight rerun. No source or scope re-audit.
Previous round: round 9 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | none | | | No open high or medium. | | |

## Checks
- Round 9 medium resolved: the write-up's build history now says staff who go on to other jobs are left out (owner decision, 10 December 2026), and the table's 23% is an em dash.
- Fix commit 335485b3 changed text and metadata only (gap names, table cells, wording, typed Long-run figure); no value or formula changed, and the headline equals the inventory's "after".
- Scan of the model and write-up for the charity's own staff alumni described as counted or capped: none left (participants of its own programmes, where mentioned, still count).
- Preflight: passes (no blocking problem).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
