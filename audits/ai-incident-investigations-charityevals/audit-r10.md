# Audit: ai-incident-investigations-charityevals, round 10 (scoped verification of rule no-staff-alumni)
Result: 0.3287 years of healthy life per 1,000 dollars (before the rule: 0.4297, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.3287).
Verdict: pass
Model-sha: 0f6f9964fe70f181cb4e0b8f558e9c95a8ff590f8bd9b339d16b662fcb469727
Rules: 0.16.0
Scope: round 9's highs and mediums and the builder's fixes (commit 335485b3, leftover route wording), plus any new high or medium; the headline; preflight; a scan of model text and write-up for staff alumni counted or capped.
Previous round: round 9 (Verdict: fail on mediums of stale text).

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | - | - | No open high or medium. | | | |

Checks:
- Round 9: Round 9 #1 (gap name), #2 (23% to a dash), #3 (counted-sentence replaced by 'not counted') resolved; the summary-walkthrough text 'the later work of staff who move on included' also removed. A fix is in the file, not a note.
- Numbers: the commit's diff changes text and metadata only (gap names, a share cell, wording); the headline 0.3287 equals the inventory's "after".
- Preflight: passes (no blocking problem); only lows and non-blocking notes.
- Scan: grep of model and write-up for alumni, staff who, capped, family rule, own staff finds only 'not counted / left out (owner decision)' wording, the rule's explainer, and low leftover words ('alumni' in a range note or labels of the zero participants' branch).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
