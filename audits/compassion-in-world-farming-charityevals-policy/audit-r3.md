# Audit: compassion-in-world-farming-charityevals-policy, round 3 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.3360 ced/$ = 0.001988 years of healthy life per $1,000 (range -1.662e-4 – 0.02741, 27% of draws at or below zero, as audit-model prints them); main was 0.07825 ced/$ = 0.0002076 (x9.6). Composition at the defaults, chicken-equivalent pain days per donor dollar: hens spared +0.4930, sows +0.0086, hen and sow compliance costs -0.1312, extra tonnes -0.0343.
Verdict: pass
Model-sha: 5c476c7ba49edc5dbdffcfcfde40584fa7affe7cfc80cc211eb497794c2e7562
Rules: 0.11.1
Scope: what the two rules changed in this model. `git diff 6ca6ece6..HEAD` on the model file and `writeups/compassion-in-world-farming-charityevals-policy.md` is empty: facts moved, not the model. The facts it reads that moved (`facts/sad_factors.json`): `sads_per_hen_year_enriched_to_aviary` 3.05 -> 3.716 (v2 days x the 2025 hen weight), `sads_per_sow_year_free_farrowing` 3.3 -> 1.511; and the slider `$chicken_vs_person` 0.0023237 -> 0.0051832. Result and range re-run from the current tree (`npx tsx scripts/audit-model.ts`); main re-run from `git archive 6ca6ece6`.
Preflight: `npx tsx scripts/preflight.ts compassion-in-world-farming-charityevals-policy` passes (no blocking line; low: generated/distributions.json out of date). audit-model: no high; its one medium (spread of the model's own ranges, 3024x) is the model's, on main too, and the summary already says the result is mostly uncertainty.

## Checks
- **The move is the rules', and goes the way they say.** The ninefold rise is a difference of two large flows, not a change in either: per donor dollar (ced) the hen benefit goes 0.4046 -> 0.4930 (+22% on the fact, and the species step divides by the 2025 weight and multiplies by Rethink's range as before), the sow benefit 0.0187 -> 0.0086 (the fact falls to 0.46x), while the compliance costs (money, in units of value) and the tonnes are divided by `$chicken_vs_person`, which rose 2.23x: -0.2688 -> -0.1312 and -0.0763 -> -0.0343. Net 0.0783 -> 0.3360. In healthy years the hen benefit rises 2.7x, the money costs do not move (compliance_uov -441 -> -480 units, the mobiliser-share snapshot), exactly the rule's "cage-free hen figures barely move in days, count about 2.2x more against a person".
- **Branch signs still match the text.** Per branch, at the defaults (ced, benefit + costs): England hens +0.0775 - 0.0087 = +0.069; EU hens +0.455 - 0.073 = +0.382; England crates +0.0008 - 0.0029 = -0.002; EU sows +0.0084 - 0.0467 = -0.038. The summary's "the hen cage bans do more good than they cost, while the farrowing-crate laws cost more than the sows gain" and the write-up's "Per hen, the suffering spared outweighs the extra cost ... per sow, free farrowing's cost outweighs the suffering spared" hold.
- **No judgment anchored on an old shared figure.** The model has no SADs constants of its own: both SADs rows read the shared facts, `sads_chicken`/`sads_pig` split `sads_per_donor_dollar` by branch, and `ced_chicken` / `ced_pig` are the standard species step (2025 hen weight over itself with `$rp_species_weights` off; Rethink's ranges on). The attribution shares, years until effect, shares still caged and p(law) are not anchored on a per-animal figure.
- **Text.** No typed number or composition the rules changed (no per-hen figure, meal, "about 430", result share) in the summary, routes, gaps or write-up.
- Broiler-breeders: the model reads no broiler figure; no effect.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | low | presentation | `hen_sads_enriched`, `sads_chicken`, `sow_sads_free_farrowing`, `sads_pig` explainers | They say "(2025 SADs)" and "(2024 SADs)"; the stored figures are now Ambitious Impact's 2026 days on those bases (docs/normalization.md 2.4, "2026 basis"). | Say "(2026 SADs, stored on the 2025 basis)" and "(2026 SADs, stored on the 2024 basis)". | Text only |

## Sources checked
No sourced number of the model changed; none re-fetched. The restated facts are audited with the rules.

## Drivers
daly_per_sad, mobiliser_share, win_years_counted, missing_data_discount, `sads_per_hen_year_enriched_to_aviary` (1.828 – 7.433), `chicken_vs_person`: the sign of the whole result rests on the hens' benefit outweighing the compliance costs, which the slider moves in the hens' favour as it rises.
