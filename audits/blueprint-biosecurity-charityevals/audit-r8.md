# Audit: blueprint-biosecurity-charityevals, round 8 (scoped verification: staff-alumni animal harm from unweighted future years)
Result: 1.800 years of healthy life per 1,000 dollars (unchanged to four figures from before the fix; range 0.1831-12.23 as audit-model prints it). Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: 70469c8483bde769986a7dbe1130a1804dcbd1c233fda2caa6035d24b0865bda
Rules: 0.12.4
Scope: only the change in commit "Staff-alumni animal harm from unweighted future years" (git log -1 -p -- the model), run one model at a time.
Preflight: 1 blocking, pre-existing (no gaps list; also in the previous round); no new line; low: stale generated/distributions.json.

Checks:
- Formula: fb_staff_future_animal_harm = -(work dollars / 1e6 x fb_staff_future_per_million x pv_annuity_due(1, discount, years_of_impact)) x lives_added x animal_dalys_per_person_year_world: the same expression as fb_staff_future_dalys without the never_started weight (which is 0 by default, hence the old zero), so the harm now counts the unweighted future years; sign negative; fb_staff_future_dalys still never_started.
- Result change: The alumni route is capped and the cap binds (alumni_value = cap_share x outcome_before_alumni), so the harm, which only lowers the uncapped value, moves nothing. Harm 0 -> -2.069; uncapped 3888.53 -> 3888.22, capped 3475.45 both. Result before and after the fix: 1.800 years of healthy life per 1,000 dollars both, no change
- Prose: the write-up reads the alumni figures through {{row:...}} references; no typed number depends on the changed rows (alumni_share is n/a before and after where typed, e.g. "23%"). The story is unchanged because no total moved.
- New problems: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated | Stale simulation. | preflight | Run npx tsx scripts/summaries.ts. | none |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, against 61efceb0.
Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
