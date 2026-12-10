# Audit: pauseai-uk-charityevals, round 9 (scoped verification)
Result: 0.05832 years of healthy life per 1,000 dollars (equals the inventory's after).
Verdict: pass
Model-sha: 9a9c7ac7fb0ed2d6bc49e8945b87e8e0940bc65bc5c17d271d892c176b933437
Rules: 0.16.0
Scope: round 8's highs and mediums and the builder's fixes (commit 335485b3, `git show 335485b3 -- models/catastrophic-risk/pauseai-uk-charityevals.json writeups/pauseai-uk-charityevals.md`); the headline; preflight; a scan of the model text and write-up for staff alumni described as counted or capped. No source or scope re-audit.

| # | Severity | Row/line | Finding | Fix | Status |
|---|---|---|---|---|---|
| - | - | - | No open high or medium. | - | - |

Checks:
- Round 8 findings: Round 8's medium is fixed: the gap's `what` is now "Staff who go on to other AI-risk advocacy jobs", note kept. Preflight passes (no blocking line); it lists one non-blocking medium, the shared-fact pair capabilities_dollars_per_dollar typed in controlai-charityevals too. It is old, unrelated to this rule and not blocking, so recorded here as a note for the builder (low).
- Numbers: the fix commit changed text and metadata only (no row value or formula); `npx tsx scripts/audit-model.ts pauseai-uk-charityevals` gives the headline above, equal to the "after" in inventory/rule-changes/no-staff-alumni.md.
- Scan: every mention of the charity's own staff's later careers in the model (routes, gaps, rows, summary) and the write-up says left out / not counted; no staff alumni count, cap or share remains (alumni_* leftovers are only participants' labels and the row id outcome_before_alumni, which are fine).

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, against 335485b3.
