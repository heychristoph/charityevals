# Audit: nuclear-threat-initiative-charityevals, round 18 (scoped verification)
Result: 6.373 (before the rule: 8.265) years of healthy life per $1,000; equals the "after" figure in inventory/rule-changes/no-staff-alumni.md (`npx tsx scripts/audit-model.ts nuclear-threat-initiative-charityevals` prints it).
Verdict: pass
Model-sha: 67ff9a439b117b8191025c288bb2317c7a20f3aa517a5cad92bb7c5d57b988e5
Rules: 0.16.0
Scope: the round 17 highs and mediums and the builder's fix commit 335485b3 (leftover route wording), plus any new high or medium; preflight rerun. No source or scope re-audit.
Previous round: round 17 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | none | | | No open high or medium. | | |

## Checks
- Round 17 medium resolved: the write-up's Long-run figure is now "about 32" (engine 31.7). A gaps list with the left-out staff route was also added; preflight shows no blocking line (a medium shared-fact on capabilities_dollars_per_dollar shared with the Bulletin is not blocking).
- Fix commit 335485b3 changed text and metadata only (gap names, table cells, wording, typed Long-run figure); no value or formula changed, and the headline equals the inventory's "after".
- Scan of the model and write-up for the charity's own staff alumni described as counted or capped: none left (participants of its own programmes, where mentioned, still count).
- Preflight: passes (no blocking problem).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, against 335485b3.
