# Audit: rule climate-side-effect, round 1

Verdict: **pass** (0 high, 0 medium; 7 lows, the builder's to fix, one of them an owner note).
Audited: HEAD 9d46171a on claude/project-thread-wmjb2k (the diff against origin/main is the whole rule: script, 18 model files,
src/engine/model.ts `withAssumptionAt` and the `tonnesSideEffect` switch, docs/normalization.md 2.5 and 2.16, the new test in
src/engine/normalization.test.ts, 19 receipts, audits/versions.json 0.19.1).
Rules: 0.19.1
Method: every headline in the library (745 models) computed at HEAD~1 (before the rule, a detached worktree) and at HEAD, in our view at
`$side_effect_weight` 100%, 25% and 0% and in the evaluator view at 100% and 0%; every bridge row that writes
`@climate.nondeath_damages_vs_deaths` computed at the three settings; the per-tonne value the bridges read compared with the tco2e unit's
`to_common`; `scripts/audit-model.ts` on four models; the two test files run.

## Checks

1. **Weight once on the whole climate part.** 36 non-climate models have a tonnes bridge (34 `ced_from_tco2e`/`dalys_from_tco2e`/`uov_from_tco2e`,
   China Animal Welfare's `fish_ced_from_tco2e`): the 18 tagged by this rule (`climate_side_effect`) and 18 tagged before it (`tco2e_total`,
   `cage_tco2e`/`brl_tco2e`, `fish_tco2e_total`, `homes_tco2e_averted`, `landfill_tco2e_averted`, `tco2e_added`, `tco2e_from_aid`, and
   `tco2e_bridged` in Cage-Free Outreach Asia (AIM)). Every bridge is exactly 0 at 0%. At 25%, 29 are exactly 0.25 of themselves; 7 are
   below (check 4). The per-tonne value each bridge reads equals the tco2e unit's conversion at 100% at every setting (ratio 1.0000 with
   `$lives_added` off; 0.9999–1.0002 with it on, from the bridge's beneficiary shares against the unit's world shares, pre-existing), so
   heat deaths, non-death damages, tipping deaths, the farm or fuel air pollution and climate-driven species loss all carry the tag's
   weight once. The substitution also sets the lives-added second-order term inside the bridge (`if($lives_added, $side_effect_weight * …)`,
   src/engine/population.ts) to 1, so that term too is weighted once, by the tag. The 18 previously tagged models no longer weight non-death
   damages twice (they move only at 25%, by −0.9% to +1.7%). No climate value reaches a headline outside the bridges: the rows upstream of
   each output were walked; the remaining climate rows are 42 catastrophic-risk models' climate-programme branch (`#cause:climate`, the
   climate average, a programme whose aim is climate, Bulletin of the Atomic Scientists 22% of its costs), UNICEF's and WFP's adaptation
   work, the Council on Strategic Risks' climate security (none of them tonnes), and ammonia or SO2 air-pollution branches.
2. **Climate models unchanged.** All 45 climate-cause models (and the 45 non-climate models that read
   `#cause:climate`) give identical headlines before and after at 100%, 25% and 0%, and in the evaluator view. `tonnesSideEffect` is false for
   them, so their nodes are untouched; `cause` is required by the schema, no variant differs in cause from its parent.
3. **Defaults.** No headline of the 745 moves at 100% (our view and evaluator view), matching the record. audit-model at HEAD: Good Food
   Institute 0.003228, Heifer 0.003754, AI plant-based menus 0.003671 (as recorded), Clean Air Task Force 0.004727 (climate, unchanged).
   25% / 0%, before → after: GFI 0.001148 → 0.000876 / 0.000455 → 0.0000920; Heifer 0.003770 → 0.003744 / 0.003744 → 0.003744 (its added
   methane was tagged; only the double weight on non-death damages goes); AI plant-based menus 0.001057 → 0.000822 / 0.000311 → 0.0000118.
   Over the 18 newly tagged models at 0%: ×0.04 to ×0.69, median ×0.27 (Automated violation reporting turns positive: its climate harm now
   goes with the setting; Free Vegan Food and Prosocial Movement ×1.00). Farmkind and Feeding America's advocacy move with the models they read.
4. **Nested cases.** In 7 models a tagged share sits upstream of the tonnes, so the climate of the spillover or unmodelled part carries
   w × w: AI plant-based menus 0.2214 of itself at 25%, Align AI models 0.2078, Animal clauses in AI policy 0.2284, Animal Equality diet change
   0.2255 and other programmes 0.2330, Free Vegan Food 0.2411, Prosocial Movement 0.2255. Their eaters' health and land-species bridges show
   the same ratios (e.g. menus 0.2214 / 0.2214 / 0.2214; Prosocial's species 0.2255, its members' own health untagged), so the climate is now
   treated exactly as those models' other diet side effects. Not a double count: the value counted never exceeds the full value at any
   setting and equals it at 100%. It is a second weight on the spillover part, which 2.16 ("A side effect computed from another is an error
   (it would be weighted twice)") forbids in spirit; the engine check misses it for climate, health and habitat alike because the tag sits on
   a constant (`climate_side_effect` = 1, a per-kg figure) multiplied in, not on a row computed from the share. Effect: weighting once would
   raise those 7 headlines at 25% by 0.6% to 2.3%; nothing at 0% or 100%. Finding 1.
5. **Criterion.** `(file.cause ?? parent?.cause) !== "climate"` and a written formula containing `@climate.nondeath_damages_vs_deaths`
   catches exactly the 36 bridges and nothing else today; no model lacks a cause (schema); variants inherit consistently; the evaluator
   view pins the weight to 1, so it is unaffected. Gaps it would not catch: a non-climate model whose output unit is tco2e (its headline
   conversion goes through `unitFormula`, not a row, so non-death damages would be weighted twice with a tag, or deaths not at all without);
   a bridge written through a derived assumption; a non-bridge row that happens to write the fact (all its `$side_effect_weight` reads would
   become 1). None exists now. Finding 6.
6. **Text.** The new rows' label and explainer say what the code does except "once" in the 7 nested models. docs 2.5 is accurate. docs 2.16
   is inaccurate in its details (findings 2, 4). Summaries and write-ups that still set the climate apart from the side effects: finding 5.
   The bridges of the 18 previously tagged models now show `(1 + 1 × 2.05)` in "How it's worked out" (src/components/Working.tsx shows the
   computed node) with nothing on the page saying why: finding 3.
7. **Tests.** `npx vitest run src/engine/normalization.test.ts src/engine/audit-receipts.test.ts`: 2 files, 454 tests passed (104 s).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low (owner note) | double-counting | `climate_side_effect` × an upstream tagged share in 7 models | The climate of a tagged spillover or unmodelled share is weighted w × w, while docs 2.16, the row's explainer and the commit say "once"; the new test only checks `≤ 0.25`, so it lets this through. Consistent with how the same models weight the eaters' health and the land species (same ratios), and never an overcount. | Check 4: bridge at 25% = 0.2078–0.2411 of itself; health and species bridges identical | Owner to choose. Either (a) keep w × w, the way health and habitat already work, and say so: in 2.16 add "a side effect of a tagged share (the spillover meals' climate, health and land) carries both weights", reword the explainer's "once" to "once on the programme's own meals; the climate of the spillover and unmodelled shares carries their weight too", and tighten the test to exactly 0.25 where no tagged row sits upstream of the tonnes; or (b) weight once everywhere: tag the per-meal effects only on the main path (split `meals_credited` into main and tagged-share parts and apply the effect tags to the main part only) for climate, health and habitat in the 7 models, and make the test require exactly 0.25. | 0 at 100% and 0%; +0.6% to +2.3% at 25% under (b) |
| 2 | low | presentation | docs/normalization.md 2.16 "Greenhouse gases outside climate" | Says the tag is `tco2e_total`, or `climate_side_effect` "where a share upstream is already tagged"; in fact the rule added `climate_side_effect` to all 18 models (11 with nothing tagged upstream), and the 18 earlier tags have other ids. It names only the non-death weight as read at 1; the substitution also reads the lives-added second-order term at 1 (correct, weighted once by the tag). The commit message counts 17 previously tagged models; there are 18 (Cage-Free Outreach Asia, AIM, tags `tco2e_bridged`). | `git show HEAD -- docs/normalization.md`; scan of side_effect tags | Reword: "a tagged row on the tonnes' path: the tonnes themselves where a model tagged them before (18 models), or `climate_side_effect` = 1 on `tco2e_bridged` (the 18 tagged by this rule); every `$side_effect_weight` the bridge reads (non-death damages, the lives-added term) reads 1 there". | none |
| 3 | low | presentation | bridge explainers (`ced_from_tco2e` etc.) in the 18 previously tagged models | The page's working shows the non-death factor as `1 + 1 × 2.05` with no row explaining why the slider isn't there; the bridges' explainer still says the tonnes go "through the climate unit's own conversion". | src/components/Working.tsx `computed` shows the substituted node | Append to each non-climate bridge's explainer: "Here the greenhouse gases are a side effect, weighted once where they are tagged, so this conversion counts their non-death damages in full (docs/normalization.md 2.16)." | none |
| 4 | low | presentation | inventory/rule-changes/climate-side-effect.md; docs 2.16 "Effect" | The record's before-and-after is at the default only, where nothing moves; the rule's whole effect is at other settings. 2.16's "At 0%, 185 of 365 models move, median ×0.73" predates this rule and a library of 745. | Check 3 | Add to the record: "At 0%: the 18 newly tagged models ×0.04 to ×0.69, median ×0.27 (Automated violation reporting turns positive, Free Vegan Food and Prosocial ×1.00); the 18 tagged before move only at 25% (−0.9% to +1.7%); climate models unchanged at every setting." Date the 2.16 Effect line ("November 2026") or recompute it. | none |
| 5 | low | presentation | summaries and write-ups | Text that still sets the climate apart from the side effects: GFI summary "a few percent each from eaters' health (a side effect)"; write-ups free-vegan-food ("the climate and health, and the side effects (…)") and ai-diet-coach (health "a side effect", climate not). | `models/animal-welfare/good-food-institute-charityevals.json` summary; `writeups/free-vegan-food-charityevals.md`; `writeups/ai-diet-coach-charityevals.md` | GFI: "…over a tenth from the greenhouse gases and farm ammonia of the animal products displaced and a few percent each from eaters' health (both side effects) and the animals spared". free-vegan-food: "the climate and health (side effects), and the other side effects (…)". ai-diet-coach: "…valued through the site's climate conversion, a side effect, …". | none |
| 6 | low | structure | src/engine/model.ts `tonnesSideEffect`; the new test | The criterion is a string match on a row's written formula; a non-climate model with output unit tco2e, or a bridge written through a derived assumption, would escape it, and the test only looks at rows that write the fact. The 42 catastrophic-risk climate branches (`#cause:climate`) are rightly not side effects, but 2.16's "a model whose cause isn't climate" reads as if they were. | Check 5 | In the test, also assert that no non-climate model has output unit `tco2e` and that every row writing `@climate.nondeath_damages_vs_deaths` in a non-climate model is a bridge (src/engine/bridges.ts `bridgeFormula`). In 2.16 write "tonnes a non-climate model counts through its own tco2e bridge; a climate programme read as the climate average (`#cause:climate`) counts as climate models do". | none |
| 7 | low | process | generated/browser-models.json, bulk-summaries.json, distributions.json | At HEAD the browser's stand-ins predate the rule: they lack the `climate_side_effect` tag for the 18 models, while the browser's engine already reads their non-death weight as 1, so on the site those 18 would count their climate in full at every setting. The working tree holds the regenerated files (GFI's stand-in has the tag). | `git show HEAD:generated/browser-models.json` vs the working tree | Commit the regenerated generated/ files (scripts/summaries.ts) in the same PR as the rule, before merge. | browser only, until committed |

## Drivers

Not a single-model audit. What the rule moves: at 0%, the climate share of the 18 newly tagged models (largest: Supermarket plant protein
ratio (AIM) ×0.08, Alt protein scale-up funding (AIM) ×0.28, AI plant-based menus ×0.04); at 25%, the same models and the 18 earlier ones
by the end of the double weight on non-death damages. At 100% nothing moves.
