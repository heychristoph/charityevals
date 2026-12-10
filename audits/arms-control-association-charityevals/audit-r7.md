# Audit: arms-control-association-charityevals, round 7 (scoped verification: staff-alumni animal harm from unweighted future years)
Result: 13.72 years of healthy life per 1,000 dollars (unchanged to four figures from before the fix; range 1.196-117.9 as audit-model prints it). Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: 4cfd8fa3c655cb30f19fb0bb43f0a72ecca693a37b3a12e4067333454cb07ef9
Rules: 0.12.4
Scope: only the change in commit "Staff-alumni animal harm from unweighted future years" (git log -1 -p -- the model), run one model at a time.
Preflight: 1 blocking, pre-existing (no gaps list; also in the previous round); no new line; low: stale generated/distributions.json.

Checks:
- Formula: fb_staff_future_animal_harm = -(work dollars / 1e6 x fb_staff_future_per_million x pv_annuity_due(1, discount, years_of_impact)) x lives_added x animal_dalys_per_person_year_world: the same expression as fb_staff_future_dalys without the never_started weight (which is 0 by default, hence the old zero), so the harm now counts the unweighted future years; sign negative; fb_staff_future_dalys still never_started.
- Result change: The cap does not bind, so the harm enters: alumni_value_uncapped falls by a hundredth of a percent or less. Harm 0 -> -0.890; alumni_value 9475.63 -> 9475.49 (-0.0014%). Result before and after the fix: 13.72 years of healthy life per 1,000 dollars both, 13.72 -> 13.72
- Prose: the write-up reads the alumni figures through {{row:...}} references; no typed number depends on the changed rows (alumni_share is n/a before and after where typed, e.g. "23%"). The story is unchanged because no total moved.
- New problems: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated | Stale simulation. | preflight | Run npx tsx scripts/summaries.ts. | none |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, against 61efceb0.
