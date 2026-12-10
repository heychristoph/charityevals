# Audit: open-source-pluralism-research-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 0.01938 years of healthy life per 1,000 dollars (before the rule: 0.03045, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.01938).
Verdict: pass
Model-sha: cdffd9018cbaf89b83ab4c54f73ba9f8ed36d8df737608a908ab86530093896c
Rules: 0.16.0
Scope: round 10's highs and mediums and the builder's fixes (commit 335485b3, leftover route wording), plus any new high or medium; the headline; preflight; a scan of model text and write-up for staff alumni counted or capped.
Previous round: round 10 (Verdict: fail on mediums of stale text).

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | - | - | No open high or medium. | | | |

Checks:
- Round 10: Round 10 #1 (gap name) and #2 (23% share cell) resolved. Low #3 (orphan row staff_work_year_cost) still present, a low. A fix is in the file, not a note.
- Numbers: the commit's diff changes text and metadata only (gap names, a share cell, wording); the headline 0.01938 equals the inventory's "after".
- Preflight: passes (no blocking problem); only lows and non-blocking notes.
- Scan: grep of model and write-up for alumni, staff who, capped, family rule, own staff finds only 'not counted / left out (owner decision)' wording, the rule's explainer, and low leftover words ('alumni' in a range note or labels of the zero participants' branch).
