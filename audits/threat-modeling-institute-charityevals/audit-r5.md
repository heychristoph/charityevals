# Audit: threat-modeling-institute-charityevals, round 5
Result: 2.614e-4 DALY/$ = 0.2614 years of healthy life per 1,000 dollars (range 0.000–2.107, 18% of draws at or below zero, as audit-model prints them). Verdict: pass.
Model-sha: d9c5f40fe7ccdc0f5b7c1cd9acbc4b47feec616acd726368b8186be5dbd8a71c
Rules: 0.7.1
Scope: unchanged since round 3; this round verifies one change only (never-started weighting in the AI value shares).
Preflight: pass (one low: the stored simulation is out of date, run `npx tsx scripts/summaries.ts`).
Previous round: no open high or medium in rounds 3 and 4 (round 4 passed).

Checked: the new rows misalign_future_value_per_million and misuse_future_value_per_million are marked `never_started` and read only by misalign_value_per_million / misuse_value_per_million (deaths part unmarked, so it still counts in full). No row reads `$never_started_weight` itself (INV-25); audit-model finds 0 invariant or lint findings. The future term appears once in each value row, so there is no double weighting; ai_future_per_million (effect section) is a separate row for the result, not for the shares. I computed the result and shares at weights 0 / 50% / 100%:

| weight | result (years/$1,000) | inhouse_value_share | ai_misuse_value_share |
|---|---|---|---|
| 0 | 0.2614 | 3.9% | 94.8% |
| 50% | 0.2664 | 4.3% | 94.3% |
| 100% | 0.2714 | 4.7% | 93.8% |

Shares move smoothly and sensibly (the future tail is the same cut for both presets, so more weight pulls the shares slightly toward the misalignment cut). Result at defaults matches the notes (0.2640 to 0.2614).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | misalign_value_per_million, misuse_value_per_million | The explainers say "deaths and future alike"; the future part now counts times the never-started weight (0% by default). | Row text. | Say "the future part counted times your weight on lives that never start". | none |
| 2 | low | presentation | generated/distributions.json | Stored simulation out of date. | preflight | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
None this round; no source or input value changed.

## Drivers
ai_catastrophe_chance (judgment), ai_misuse_catastrophe_cut_per_million (estimate, Rethink Priorities), mobiliser_share (judgment), win_years_counted (judgment), missing_data_discount (judgment). Unchanged by this round.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
