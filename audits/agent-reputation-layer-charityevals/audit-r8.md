# Audit: agent-reputation-layer-charityevals, round 8 (scoped verification: staff-alumni animal harm from unweighted future years)
Result: 0.01431 years of healthy life per 1,000 dollars (unchanged to four figures from before the fix; range 0.000-0.1725, 21% of draws at or below zero as audit-model prints it). Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: e2c74f9bc1934e72a4ea72650328b8229d02ad2054f2ff36322e36830ef094e8
Rules: 0.12.4
Scope: only the change in commit "Staff-alumni animal harm from unweighted future years" (git log -1 -p -- the model), run one model at a time.
Preflight: pass (no blocking line); low: stale generated/distributions.json (not mine to refresh).

Checks:
- Formula: Formula: alumni_dalys_before_adj = deaths part + fb_staff_future_dalys (now never_started) - the same unweighted years x lives_added x animal_dalys_per_person_year_world; the unweighted expression equals the old fb_staff_future_dalys at weight 1, so the harm is as before applied to the unweighted years. fb_staff_future_dalys unchanged (122.1).
- Result change: The alumni route is capped and the cap binds (alumni_value = cap_share x outcome_before_alumni), so the harm, which only lowers the uncapped value, moves nothing. Alumni_dalys_before_adj falls 29334 -> 29212 (-0.4%), capped alumni_value stays 12.59. Result before and after the fix: 0.01431 years of healthy life per 1,000 dollars both, no change
- Prose: the write-up reads the alumni figures through {{row:...}} references; no typed number depends on the changed rows (alumni_share is 0.23 before and after where typed, e.g. "23%"). The story is unchanged because no total moved.
- New problems: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated | Stale simulation. | preflight | Run npx tsx scripts/summaries.ts. | none |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
