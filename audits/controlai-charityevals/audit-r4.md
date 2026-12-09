# Audit: controlai-charityevals, round 4 (scoped verification: staff-alumni animal harm from unweighted future years)
Result: 0.02277 years of healthy life per 1,000 dollars (unchanged to four figures from before the fix; range 0.001783-0.1557 as audit-model prints it). Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: 5fbed0d03ffe394d8013d4df7ffa0d0997976e5eaf29e6743adfa000268294ce
Rules: 0.12.4
Scope: only the change in commit "Staff-alumni animal harm from unweighted future years" (git log -1 -p -- the model), run one model at a time.
Preflight: pass (no blocking line); low: stale generated/distributions.json (not mine to refresh).

Checks:
- Formula: fb_staff_future_animal_harm = -(work dollars / 1e6 x fb_staff_future_per_million x pv_annuity_due(1, discount, years_of_impact)) x lives_added x animal_dalys_per_person_year_world: the same expression as fb_staff_future_dalys without the never_started weight (which is 0 by default, hence the old zero), so the harm now counts the unweighted future years; sign negative; fb_staff_future_dalys still never_started.
- Result change: The alumni route is capped and the cap binds (alumni_value = cap_share x outcome_before_alumni), so the harm, which only lowers the uncapped value, moves nothing. Harm 0 -> -0.040; capped 37.676 both. Result before and after the fix: 0.02277 years of healthy life per 1,000 dollars both, 0.02277 -> 0.02277
- Prose: the write-up reads the alumni figures through {{row:...}} references; no typed number depends on the changed rows (alumni_share is 0.23 before and after where typed, e.g. "23%"). The story is unchanged because no total moved.
- New problems: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated | Stale simulation. | preflight | Run npx tsx scripts/summaries.ts. | none |
