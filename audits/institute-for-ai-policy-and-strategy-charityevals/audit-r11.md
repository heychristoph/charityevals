# Audit: institute-for-ai-policy-and-strategy-charityevals, round 11 (scoped verification of rule no-staff-alumni)
Result: 2.649 before -> 2.488 years of healthy life per $1,000 after the rule (range 0.1129 - 25.07, 0% of draws at or below zero); the headline equals the "after" figure in inventory/rule-changes/no-staff-alumni.md.
Verdict: pass
Model-sha: 98ea7a7b6ee19b5ece723d8f4265ad56a9bcc980e578ce6ce311e31389bc00f7
Rules: 0.16.0
Scope: rule no-staff-alumni (commits 1aa73caf, 43cce887) only: the model diff since the last round, the headline, and model text and write-up for any description of the staff-alumni route as counted. Lows are notes.
Previous round: round 10 (Verdict: pass).

| # | Severity | Row/line | Finding | Fix | Status |
|---|---|---|---|---|---|
| - | - | - | - | No high or medium finding. | - | - |

## Checks
- The model diff since the last audit round's commit is the rule's only: the fb_staff_*/alumni_* rows (and the shared-fact wait/discount rows used by them alone) removed, the staff terms and alumni_cap_k taken out of the formulas that carried them, and wording; no other value or formula changed. The participants branch (fb_people, fb_work_dollars, fb_credit_share, fb_attribution_share and friends) is intact.
- Headline from `npx tsx scripts/audit-model.ts institute-for-ai-policy-and-strategy-charityevals`: 2.488, equal to the inventory's after figure.
- Every {{row:...}} and {{range:...}} placeholder in the write-up names a row that exists in the model (checked mechanically); no fb_staff_* or alumni_* id is left in the model text or write-up.
- Typed numbers the rewrite introduced were checked against the engine where there are any.
- The "generated/distributions.json out of date" preflight line is the regeneration step after the rule, not a model finding.

Re-stamped (10 Dec 2026): text and metadata only: leftover staff-alumni wording, route shares, gap names and lists (other reviewers' findings on sibling models). Mechanical: headline unchanged, against 43cce887.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, against 335485b3.
