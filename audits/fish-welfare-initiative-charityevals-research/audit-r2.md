# Audit: fish-welfare-initiative-charityevals-research, round 2
Result: 0.009621 ced/$ = 5.693e-5 years of healthy life per 1,000 dollars (range 0–0.001003, 83% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00135 (×0.042). Verdict: pass.
Model-sha: 62552c2fb87d89c8f10ab920083e6c217caef54b38f6f590d96e28c26565270a
Rules: 0.15.3
Scope: unchanged from round 1 (research and development in India and China field-building, Form 990 2025 lines 4a and 4b plus their share of 4d, × overhead: $539,334). Round 2 is a scoped verification on the strongest model, because the fix changed a sourced fact that moves the whole result.
Preflight: pass. Two low lines: the `fish_vs_chicken` swing (the checked false positive from round 1: linear in a shared fact) and generated distributions out of date. audit-model: far-below (×0.042) and spread (179,537×) are the same as round 1, where both were traced to their rows (two single-event chances of success, credit and the next dollar) and found right.
Previous round: 1 high (@next_dollar.fish_welfare_initiative): resolved. No mediums. Lows 2–5 fixed.

| # | R1 severity | Row | Status | Check |
|---|---|---|---|---|
| 1 | high | @next_dollar.fish_welfare_initiative | resolved | I fetched https://www.fishwelfareinitiative.org/donate on 2026-12-10 (scripts/fetch.sh, status 200). The FAQ reads "As of November 2026, our funding gap for 2027 is about $500,000 (out of a ~$1M budget), and more for future years." The fact quotes it exactly and is dated within a year. Room 0.85 (0.6–1) × use 0.8 × run 0.95 = 0.646 ≈ 0.65, range 0.4–0.85. The low and high are room's ends with use and run near their ranged ends. The November 2025 post is recorded as superseded, citing its own "in about a year". Only this model reads the fact (grep). The write-up's "Your dollar" bullet and the row's explainer now cite the November 2026 gap. The result moved from 3.328e-5 to 5.693e-5 (×1.71 = 0.65 / 0.38, linear, as round 1 predicted). |

Low fixes checked: the rd_net_gain_share arithmetic is in its explainer (7–16 SADs a dollar before adjustments, about 0.7–1.6 after, hence 0.2–0.6; 0.5 kept); the charity's own use of the research is in rd_info_share's explainer; the study pond is in `gaps`; the write-up says rohu, not catla, and the audit line is updated.

## New findings (round 2)

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | generated/ | The preflight low line says distributions are out of date. | preflight. | Run `npx tsx scripts/summaries.ts` before merging. | none |

No new high or medium.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @next_dollar.fish_welfare_initiative | https://www.fishwelfareinitiative.org/donate | verified | "As of November 2026, our funding gap for 2027 is about $500,000 (out of a ~$1M budget), and more for future years." Retrieved 2026-12-10 |

## Drivers
1. `@welfare_ranges.fish_vs_chicken` (shared): linear.
2. `$mobiliser_share` (shared).
3. `daly_per_sad`, `$missing_data_discount` (shared).
4. `@sad_factors.sads_per_carp_year_water_quality_management` (shared judgment).
5. `rd_fish_years_if_success`, `rd_p_success` (judgments; reference class: the charity's thresholds and its stream outcomes to December 2026).
