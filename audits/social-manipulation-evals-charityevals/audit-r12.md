# Audit: social-manipulation-evals-charityevals, round 12 (scoped verification)
Result: -0.01516 years of healthy life per 1,000 dollars, equal to round 11's (`npx tsx scripts/audit-model.ts social-manipulation-evals-charityevals` prints it).
Verdict: pass
Model-sha: b5535dfa032d3ca45d17946054d70e670b253e0475b7cb2fd2b2ac7ae6e4198f
Rules: 0.16.0
Scope: round 11's high (preflight: safety-stamp route lacks an overlap) and the builder's fix (commit 5a55bccc); headline; preflight; any new high or medium.
Previous round: round 11 (Verdict: fail, 1 high).

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | routes | Round 11 #2: the stamp route now has an overlap saying the harm is counted only in safety_washing_share (a share of the modelled value) and the chatbot users' wellbeing counted by the other routes is not counted again. Preflight passes. | none | none |

Checks:
- Preflight: passes (no blocking line, no medium).
- The diff added the overlap text only; headline -0.01516 equals round 11's.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 5a55bccc.
