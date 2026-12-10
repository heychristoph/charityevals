# Audit: secret-loyalty-audits-charityevals, round 10 (scoped verification of rule no-staff-alumni)
Result: 0.0005559 years of healthy life per 1,000 dollars (before the rule: 0.002907, per inventory/rule-changes/no-staff-alumni.md; audit-model.ts prints 0.0005559).
Verdict: pass
Model-sha: 838263de9d37bf20ffee8b4d5dd1cd2d12b6e0f69035f4d41376634537f4ac6d
Rules: 0.16.0
Scope: round 9's highs and mediums and the builder's fixes (commit 335485b3, leftover route wording), plus any new high or medium; the headline; preflight; a scan of model text and write-up for staff alumni counted or capped.
Previous round: round 9 (Verdict: fail on mediums of stale text).

| # | Severity | Row/line | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|
| - | - | - | No open high or medium. | | | |

Checks:
- Round 9: Round 9 #1 (23% share cell) and #2 (walkthrough step 'plus the staff ... (capped)') resolved. A fix is in the file, not a note.
- Numbers: the commit's diff changes text and metadata only (gap names, a share cell, wording); the headline 0.0005559 equals the inventory's "after".
- Preflight: passes (no blocking problem); only lows and non-blocking notes.
- Scan: grep of model and write-up for alumni, staff who, capped, family rule, own staff finds only 'not counted / left out (owner decision)' wording, the rule's explainer, and low leftover words ('alumni' in a range note or labels of the zero participants' branch).
