# Audit: open-source-pluralism-research-charityevals, round 4
Result: 2.707e-5 daly/$ = 0.0271 years of healthy life per 1,000 dollars at the risk-off best guess (was 0.0277). Verdict: pass.
Model-sha: 258be55b89f869a3ba2ae10d95dc5fd1a28fda6c6d15c30861bcc5fb41da6c93
Rules: 0.9.0
Scope: a scoped check of one change: the future-generation terms in `misalign_value_per_million` and `misuse_value_per_million` now come from two new `never_started` rows, so they count times `$never_started_weight` (normalization.md 2.25, INV-25). Round 3 had no open high or medium. Idea model (theoretical).
Preflight: pass (no blocking line). Lows: four "net near zero" simulation notes (as before), and generated/distributions.json is out of date (run `npx tsx scripts/summaries.ts`).

Previous round: no open high or medium (round 3's two lows are not reopened).

Checks, with a scratch run of the engine at the weight 0, 50% and 100% (a throwaway script, deleted):
- **Formulas right.** `misalign_future_value_per_million` = `@catastrophe.ai_extinction_cut_per_million * ai_future_per_year` and `misuse_future_value_per_million` = the same with the misuse extinction cut. They are the exact future tails removed from the two value rows (42.1 and 56.7 DALYs/year/$1M); the death parts are unchanged.
- **Weighted once.** The two new rows are marked and are read only by the two value rows, which are not marked themselves, so each future term is read as `$never_started_weight × row` once. `ai_future_dalys` (the effect row) was already marked and still is; it is a separate chain, not a second weighting of the shares. No marked row is computed from a marked row (preflight/INV-25 pass).
- **Value shares at the weight.** `misalign_value_per_million` is 208.5 at 0 (deaths only), 229.6 at 50%, 250.6 at 100% (+42.1 in full): the weight enters linearly. `misuse_value_per_million` is 20,106.5, 20,134.9, 20,163.3 (+56.7). The harm row `proliferation_harm_share` moves -49.9%, -49.5%, -49.1% and `jailbreak_hazard_share` -9.15%, -9.07%, -8.99%, sensible: the misuse side has the larger weight and the future adds little to either, so the shares move by under 2% across the whole slider.
- **Result.** 0.02707 at the default (matches the notes: 0.02765 to 0.02707), 0.02763 at 50%, 0.02820 at 100%. The change is -2% at the default, inside no threshold, and the sign and the top drivers are unchanged (tornado order as in round 3).
- **Labels and explainers.** The new rows' explainer (marked as lives that never start, counted times your weight, 0% by default) is accurate. `misalign_value_per_million`'s explainer still says "(deaths and the future kept)" and its label "(healthy years, before adjustments)": true at 100% only, at the default it is deaths (low 1). The write-up quotes the result only through `{{result}}`, `{{low}}`, `{{high}}` and does not mention the future, so it stays right.

No new high or medium. Mechanical: audit-model prints its range as before (the tooling inflation reported in round 2); nothing new.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | `misalign_value_per_million`, `misuse_value_per_million` | Explainers say the value includes "the future kept", which counts only above 0% on the never-started slider. | Value rows equal deaths only at weight 0 (208.5 vs 250.6 at 100%). | Add "(the future counts times your weight on lives that never start, 0% by default)". | none |
| 2 | low | presentation | generated/distributions.json | Stored simulation predates this change and round 3's. | Preflight "out of date". | Run `npx tsx scripts/summaries.ts`. | page figure refresh |

## Routes
No change. The change adds no route and touches no shared fact.

## Sources checked
No source row changed; none re-fetched.

## Drivers
Unchanged from round 3: `research_uptake_adj`, `proliferation_push_share`, `ai_misuse_cost_share`, `proliferation_uptake_adj`, then the AI catastrophe chance and the shared misuse cuts.

The never-started weighting is correct, applied once, and the value shares behave sensibly at 0, 50% and 100%. No high or medium is open, so the round passes.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline unchanged, 1 row changed, against the tree before the rule.
