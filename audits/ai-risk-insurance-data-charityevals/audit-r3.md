# Audit: ai-risk-insurance-data-charityevals, round 3
Result: 3.614e-6 daly/$ = 0.0036 years of healthy life per 1,000 dollars (range 0.000–0.04252, 22% of draws at or below zero, as audit-model prints them: the page's); cause median 0.336 (×0.011). Verdict: pass.
Model-sha: 9f3eb00c39d501827ad58ff4da9443ebe0114b4f921455979a40610d0ff5aec0
Rules: 0.9.0
Scope: unchanged. An idea model (theoretical): a US nonprofit building an open AI loss database and risk models for insurers over five years. This is a scoped check of one change, the never-started weighting in `ai_misuse_value_share` (git diff origin/main -- models/).
Preflight: pass (one low: generated/distributions.json out of date, run `npx tsx scripts/summaries.ts`)
Previous round: round 2 had no open high or medium. Its two lows are still open (finding 1 below).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `ai_misuse_value_share` explainer | Still says "even at the field's 10% mix"; the fact `ai_safety_grants_misuse_share` is 0.08. Carried over from round 2. | explainer text | Replace "10%" with `{{row:ai_misuse_cost_share}}`. | none |

The change checks out:
- `misuse_future_value_per_million` = `ai_misuse_cost_share × @catastrophe.ai_misuse_extinction_cut_per_million × ai_future_per_year`. That is exactly the misuse term inside `ai_future_per_million`, whose misalignment term uses `(1 − share) × ai_extinction_cut`. `ai_future_value_per_million` is an alias of `ai_future_per_million`, so numerator and denominator are on the same basis.
- Both new rows are `never_started`, so the weight enters once, where `ai_misuse_value_share` reads them. The share row is not itself marked and reads no marked row twice. Preflight and INV-25 pass: no row reads `$never_started_weight` directly.
- The deaths terms are put in healthy years with `value_per_death × dalys_per_death_value`, the same conversion the deaths row uses, so deaths and future years are in one unit.
- Share at weight 0 / 50% / 100% (scratch run, nothing saved): 0.893 / 0.884 / 0.875. The share stays sensible and moves slightly down as future generations (misuse future ≈ 10% of the future total) count more. At weight 0 the future terms vanish and the share is the earlier deaths-only value, so the result is unchanged at 0.003614. At 100% the headline moves to 0.003662 through the counterfactual and credit mix. The attribution share stays 0.75.
- The label and explainer now describe "value", with the weight mentioned; they match the formula.

No new high or medium.

## Sources checked
None needed: no number or source changed.

## Drivers
Unchanged from round 2: `ai_catastrophe_chance`, `@catastrophe.ai_misuse_catastrophe_cut_per_million`, `mobiliser_share`, `uptake_adj`, `win_years_counted` and `speedup_harm_share`.
