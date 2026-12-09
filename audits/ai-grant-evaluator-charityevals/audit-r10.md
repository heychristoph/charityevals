# Audit: ai-grant-evaluator-charityevals, round 10 (scoped verification)
Result: 3.855e-4 uov/$ = 0.007549 years of healthy life per 1,000 dollars (range 4.362e-4 to 0.05462, 0% of draws at or below zero, as audit-model prints them). Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: 89971ab4d4025f93af3d33985ce973ad9a9c71c7bfd1d6086c9d2753b46bff34
Rules: 0.12.3
Scope: unchanged; only the changes since the last passing audit (git log since 2026-12-09T14:00 and the fixer's notes).
Preflight: pass (no blocking line); low: stale generated/distributions.json.
Previous round: r9 had no high or medium; L1 (SFF source) checked: the SFF resource note and the write-up now cite survivalandflourishing.fund/2025/recommendations and /2026/recommendations. Fetched both (HTTP 200): the 2025 page states $34.92MM, the 2026 page $63.64MM, matching the typed figures; the home-page caveat (earlier round shown) is kept. The longtermwiki link and its $34.3M second source are removed from both places consistently; the GrantedAI mention stays only in the resource note. No numbers moved (0.007536 to 0.007549, noise). New problems: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated | Stale simulation. | preflight | Run npx tsx scripts/summaries.ts. | none |
