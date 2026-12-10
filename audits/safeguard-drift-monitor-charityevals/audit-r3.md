# Audit: safeguard-drift-monitor-charityevals, round 3 (scoped verification)
Result: 2.095e-4 daly/$ = 0.2095 years of healthy life per 1,000 dollars (range 0.000-3.199, 19% of draws at or below zero, as audit-model prints them). Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: 4f7f37b0e1dd6a152b02acd1224eaa936e1adcbdbab6f208e421b6e15fd8842d
Rules: 0.12.3
Scope: unchanged; only the changes since the last passing audit (git log since 2026-12-09T14:00 and the fixer's notes).
Preflight: pass (no blocking line); low: stale generated/distributions.json.
Previous round: r2 had no high or medium; low 1 (eval_uptake_adj drafting text) resolved: the unfinished clause is replaced by the AISI URL, which I fetched (HTTP 200). The edit is text only; the sentence reads correctly and the rest of the explainer is unchanged. Result 0.2091 to 0.2095 is simulation noise. New problems: none. Low 2 of r2 (other lows) remains the builder's.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated | Stale simulation. | preflight | Run npx tsx scripts/summaries.ts. | none |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
