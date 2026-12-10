# Audit: controlai-charityevals, round 7 (scoped verification of rule no-staff-alumni)
Result: 0.02254 years of healthy life per 1,000 dollars (before the rule: 0.02957, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.02254).
Verdict: pass
Model-sha: a8f925c75e993f3f4fcfdf2ae338a14c789f3befcff49a45c6d09b2746645a89
Rules: 0.16.0
Scope: round 6's highs and mediums and the builder's fixes (commit 335485b3, leftover route wording), plus any new high or medium; the headline; preflight; a scan of model text and write-up for staff alumni counted or capped.
Previous round: round 6 (Verdict: fail on mediums of stale text).

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | - | - | No open high or medium. | | | |

Checks:
- Round 6: Round 6 #1 (23% share cell in the route table) resolved: now a dash; the gap name now starts with the route's name. A fix is in the file, not a note.
- Numbers: the commit's diff changes text and metadata only (gap names, a share cell, wording); the headline 0.02254 equals the inventory's "after".
- Preflight: passes (no blocking problem); only lows and non-blocking notes.
- Scan: grep of model and write-up for alumni, staff who, capped, family rule, own staff finds only 'not counted / left out (owner decision)' wording, the rule's explainer, and low leftover words ('alumni' in a range note or labels of the zero participants' branch).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 335485b3.
