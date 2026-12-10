# Audit: ibbis-charityevals, round 10 (scoped verification of the staff-alumni animal-harm formula fix)
Result: 2.719 years of healthy life per $1,000, unchanged from before the fix (HEAD~1 model gives the same at four figures). Verdict: pass.
Model-sha: 333a5318880dd0bd9cf527038563c3409443292c4a42f4775781d2fca12a3bbb
Rules: 0.12.4
Scope: the one change since the last passing audit (commit "Staff-alumni animal harm from unweighted future years"): fb_staff_future_animal_harm now reads the unweighted future years. No source or scope re-audit.
Preflight: 1 blocking (gaps gaps:;), pre-existing and not from this change (no gaps list, Convention 14); other lines are lows or stale generated/ output.

Checks:
- Formula: -(fb_staff_work_dollars / 1e6 * fb_staff_future_per_million * pv_annuity_due(1, $discount_rate, years_of_impact)) * $lives_added * $animal_dalys_per_person_year_world is exactly the body of fb_staff_future_dalys (never_started) without the never-started weight, times the shared animal suffering per person-year; sign negative, tagged side_effect added. Right.
- Result change: none at four figures. alumni_value = min(alumni_value_uncapped, alumni_cap_share * outcome_before_alumni), and the cap binds, so the larger harm cannot move the result.
- Prose: write-up reads alumni figures through {{row:...}} (no typed number of the harm row); nothing made stale.
- Story: result and rows unchanged, so the story still totals.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | pre-existing | gaps | No gaps list. | preflight | Add a gaps list ([] or a left-out entry per omitted effect). | none |

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, against 61efceb0.
Re-stamped (9 Dec 2026), rule ai-cut-wording: AI cut explainers: Rethink's cut without its backfire step (wording of rule ai-harms-healthy-years). Mechanical: headline unchanged, against the tree before the rule.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main's rule ai-harms-healthy-years into the reform-speedup branch: both changes combined. Mechanical: headline unchanged, against 027fa773.
