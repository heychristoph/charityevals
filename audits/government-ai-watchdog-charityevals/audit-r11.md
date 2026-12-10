# Audit: government-ai-watchdog-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 0.03253 years of healthy life per 1,000 dollars (before the rule: 0.04338, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.03253).
Verdict: pass
Model-sha: fed3065d41fedcd0c4c5dea8180b2ed0bf177422d7f6de08d13ec6d0f242b7f1
Rules: 0.16.0
Scope: round 10's highs and mediums and the builder's fixes (commit 335485b3, leftover route wording), plus any new high or medium; the headline; preflight; a scan of model text and write-up for staff alumni counted or capped.
Previous round: round 10 (Verdict: fail on mediums of stale text).

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | - | - | No open high or medium. | | | |

Checks:
- Round 10: Round 10 #1 (23% share cell) resolved: now a dash; gap name aligned to the route. A fix is in the file, not a note.
- Numbers: the commit's diff changes text and metadata only (gap names, a share cell, wording); the headline 0.03253 equals the inventory's "after".
- Preflight: passes (no blocking problem); only lows and non-blocking notes.
- Scan: grep of model and write-up for alumni, staff who, capped, family rule, own staff finds only 'not counted / left out (owner decision)' wording, the rule's explainer, and low leftover words ('alumni' in a range note or labels of the zero participants' branch).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
