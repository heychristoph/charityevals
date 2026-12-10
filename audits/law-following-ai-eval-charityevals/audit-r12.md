# Audit: law-following-ai-eval-charityevals, round 12 (scoped verification)
Result: -0.01656 years of healthy life per 1,000 dollars, equal to round 11's (`npx tsx scripts/audit-model.ts law-following-ai-eval-charityevals` prints it).
Verdict: pass
Model-sha: 59201287e0e240530c4971bf214e58fc602f69d14efb6190ae41b719b852fe11
Rules: 0.16.0
Scope: round 11's medium (fb_people observed 0 without a source) and the builder's fix (commit 5a55bccc); headline; preflight; any new high or medium.
Previous round: round 11 (Verdict: fail, 1 medium).

| # | Severity | Row/line | Finding | Fix | Effect on result |
|---|---|---|---|---|---|
| 1 | resolved | fb_people | Round 11 #1: fb_people now has a source (charityevals Ideas page, title, url, retrieved 2026-12-10, a page locator naming the pitch with no training or placement programme); the lint is gone from preflight. | none | none |

Checks:
- Preflight: passes (no blocking line, no medium).
- The diff changed only fb_people's source; value 0 unchanged, headline -0.01656 equals round 11's.

Re-stamped (10 Dec 2026): Merge of main's rules reform-speedup and species value into this branch's talent-to-labs and no-staff-alumni (rules 0.17.0): both changes combined. Mechanical: headline unchanged, 1 row changed, against 5a55bccc.
