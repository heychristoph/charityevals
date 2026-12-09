# Audit: council-on-strategic-risks-charityevals, round 14 (scoped verification: staff-alumni animal harm from unweighted future years)
Result: 8.849 years of healthy life per 1,000 dollars (unchanged to four figures from before the fix; range 1.220-58.44 as audit-model prints it). Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: 5b15a16eb76b2ac45780383cc1de0d77e9731c5d3481bb9d3a674a1aafda07c8
Rules: 0.12.4
Scope: only the change in commit "Staff-alumni animal harm from unweighted future years" (git log -1 -p -- the model), run one model at a time.
Preflight: 1 blocking, pre-existing (no gaps list; also in the previous round); no new line; low: stale generated/distributions.json.

Checks:
- Formula: fb_staff_future_animal_harm = -(work dollars / 1e6 x fb_staff_future_per_million x pv_annuity_due(1, discount, years_of_impact)) x lives_added x animal_dalys_per_person_year_world: the same expression as fb_staff_future_dalys without the never_started weight (which is 0 by default, hence the old zero), so the harm now counts the unweighted future years; sign negative; fb_staff_future_dalys still never_started.
- Result change: The cap does not bind, so the harm enters: alumni_value_uncapped falls by a hundredth of a percent or less. Harm 0 -> -1.820; alumni_value 9771.66 -> 9771.38 (-0.0028%). Result before and after the fix: 8.849 years of healthy life per 1,000 dollars both, 8.849 -> 8.849
- Prose: the write-up reads the alumni figures through {{row:...}} references; no typed number depends on the changed rows (alumni_share is n/a before and after where typed, e.g. "23%"). The story is unchanged because no total moved.
- New problems: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated | Stale simulation. | preflight | Run npx tsx scripts/summaries.ts. | none |
