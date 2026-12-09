# Audit: registry-verification-grants-charityevals, round 3 (scoped verification)
Result: 5.686e-6 daly/$ = 0.005686 years of healthy life per 1,000 dollars (range 0.000-0.07057, 22% of draws at or below zero, as audit-model prints them). Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: a0632847c2b50f32d0acefe5a4e9863d91641aaaf2cbf1cf4827ce47c11c8a62
Rules: 0.12.3
Scope: unchanged; only the changes since the last passing audit (git log since 2026-12-09T14:00 and the fixer's notes).
Preflight: pass (no blocking line); low: stale generated/distributions.json.
Previous round: r2 had no high or medium; lows 1 and 2 checked. Low 1 resolved ('and leverage' removed from the write-up). Low 2 resolved: new row host_inkind_total = host_inkind_per_year x (1 + (years_counted - 1) x later_years_scale_share), the same weights the budget rows give it (first year in full, later years at later_year_budget's scale); fb_staff_people numerator = program_expenses - host_inkind_total x programme_share (consistent with program_expenses = total_expenses x programme_share); full_cost_per_staff_year excludes host_inkind_per_year (it is in fixed_costs_at_scale). The explainers use tokens; no typed number is stale. Alumni cap still binds (gap and route say the uncapped value is several hundred times larger), so the result is unchanged (0.005674 to 0.005686, noise); staff-alumni rule intact (23%, own mix, capped). Row hosting_per_year renamed hosting_data_per_year (formula reader updated; the fact it clashed with is not in this tree, so no waiver is needed). New problems: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated | Stale simulation. | preflight | Run npx tsx scripts/summaries.ts. | none |
