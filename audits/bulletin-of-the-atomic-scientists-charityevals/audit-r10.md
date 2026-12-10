# Audit: bulletin-of-the-atomic-scientists-charityevals, round 10 (scoped verification: staff-alumni animal harm from unweighted future years)
Result: 5.381 years of healthy life per 1,000 dollars (unchanged to four figures from before the fix; range 0.6544-43.63 as audit-model prints it). Verdict: pass.
Verdict: pass (0 high, 0 medium)
Model-sha: fafd532f95a36ac7cc5f35ee5ab7b6ff0e3d86f91989ae7c6afcdd637a2c9fdf
Rules: 0.12.4
Scope: only the change in commit "Staff-alumni animal harm from unweighted future years" (git log -1 -p -- the model), run one model at a time.
Preflight: 1 blocking, pre-existing (no gaps list; also in the previous round); no new line; low: stale generated/distributions.json.

Checks:
- Formula: fb_staff_future_animal_harm = -(work dollars / 1e6 x fb_staff_future_per_million x pv_annuity_due(1, discount, years_of_impact)) x lives_added x animal_dalys_per_person_year_world: the same expression as fb_staff_future_dalys without the never_started weight (which is 0 by default, hence the old zero), so the harm now counts the unweighted future years; sign negative; fb_staff_future_dalys still never_started.
- Result change: The alumni route is capped and the cap binds (alumni_value = cap_share x outcome_before_alumni), so the harm, which only lowers the uncapped value, moves nothing. Harm 0 -> -1.139; capped 7313.07 both. Result before and after the fix: 5.381 years of healthy life per 1,000 dollars both, no change
- Prose: the write-up reads the alumni figures through {{row:...}} references; no typed number depends on the changed rows (alumni_share is n/a before and after where typed, e.g. "23%"). The story is unchanged because no total moved.
- New problems: none.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated | Stale simulation. | preflight | Run npx tsx scripts/summaries.ts. | none |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline 5.381 → 5.381 (+0.000013%), 14 rows changed, against 61efceb0.
Re-stamped (9 Dec 2026), rule ai-harms-healthy-years: AI models count their own harms in healthy years: no backfire step in the AI cuts; speedup from the capabilities investment a dollar of the work is worth, safety-washing and regulation-grounding rows; results can go below zero. Mechanical: headline 5.381 → 5.399 (+0.33%), 43 rows changed, against the tree before the rule.
Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline 5.399 → 5.399 (+0.000013%), 14 rows changed, against 027fa773.
