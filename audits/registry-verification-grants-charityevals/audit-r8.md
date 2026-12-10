# Audit: registry-verification-grants-charityevals, round 8 (scoped verification)
Result: -0.03083 (before the rule: -0.02894) years of healthy life per $1,000; equals the "after" figure in inventory/rule-changes/no-staff-alumni.md (`npx tsx scripts/audit-model.ts registry-verification-grants-charityevals` prints it).
Verdict: pass
Model-sha: 386f7346dfc52de1e9865463872adf0c4c9f0ba4d6a455d0fb9f8ea828062939
Rules: 0.16.0
Scope: the round 7 highs and mediums and the builder's fix commit 335485b3 (leftover route wording), plus any new high or medium; preflight rerun. No source or scope re-audit.
Previous round: round 7 (Verdict: fail).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | none | | | No open high or medium. | | |

## Checks
- Round 7 medium resolved: the summary no longer says the staff route is counted at a small cap; it says the later careers of its own staff are not counted (owner decision of 10 December 2026). The gap is also renamed to the route's name.
- Fix commit 335485b3 changed text and metadata only (gap names, table cells, wording, typed Long-run figure); no value or formula changed, and the headline equals the inventory's "after".
- Scan of the model and write-up for the charity's own staff alumni described as counted or capped: none left (participants of its own programmes, where mentioned, still count).
- Preflight: passes (no blocking problem).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
