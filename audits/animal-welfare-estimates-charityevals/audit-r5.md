# Audit: animal-welfare-estimates-charityevals, round 5
Result: 6.313e-8 uov/$ = 2.745e-5 years of healthy life per 1,000 dollars (range 2.537e-6–1.438e-4, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×0.164). At Rethink Priorities' chicken weight (chicken_vs_person 0.332, rp_species_weights 1): +0.09182. Verdict: pass.
Model-sha: 6f463e0eda225030ec303d6177ffbd63eaf3cce88588a95b45b3e0f91f62ad1d
Rules: 0.6.2
Scope: an idea model (no accounts), unchanged: our own version of the owner's idea (a register of the shared animal figures, a yearly elicitation and 2–4 commissioned studies a year), five years' budget of about $2.53M; two branches, better choices behind funders' grants and extra giving persuaded.
Preflight: pass (preflight-r5.txt: one low, generated/distributions.json out of date). audit-model: one low (spread; the summary says so); no invariant violation, and no waiver for this model remains in src/engine/normalization-waivers.json.
Previous round: F1 (high), the source split held by a waiver that wasn't a false positive: resolved by reverting to the rule. F2 (medium), the break-even share: resolved. Lows: L3 (stale bookkeeping explainers) moot; L4 (incubator count) addressed; L5 (incubator filed as a side effect) still open, low; L6 (unanchored share facts) moot.

This is a scoped round-5 verification of round 4's high and medium and the changes made for them. The fixes touch the money rows and the sign, so I recomputed every figure with the engine on the working tree, using a scratch script that calls `compute` and `headline` with overrides.

## How each earlier finding was checked

- **F1 (high): resolved.** `git diff` against HEAD no longer touches facts/meta.json or src/engine/normalization-waivers.json. Neither `animal_estimates_from_*` fact exists in facts/ or src/. prior_dollar_value is the shared single-cause formula `@meta.prior_vs_cash * #givedirectly / #cause:global-health * #cause:animal-welfare`, unchanged from HEAD (no diff on the row), with its original label and explainer. INV-12 passes with no waiver. The cross-cause leak is now a left-out gap, "Persuaded giving drawn out of global health, and estimates that move money from animals to global health". It cites 2.8 (November 2026) and says it moves the result down. The owner has been asked whether to change 2.8 site-wide; that question is the owner's, not this model's.
- **F2 (medium): resolved.** The gap says "more than about one in two thousand", and so does the write-up's "Where the persuaded giving would otherwise have gone" and "What isn't modelled". This matches the engine. Round 4's probe found the break-even at about 0.049% of the shifted half. Under the restored prior, that probe's g = 0 case gives exactly today's result, 2.745e-5. The summary no longer states a threshold. "A tenth would cost about 4%" at Rethink Priorities' weights also matches: 0.0918 against 0.0880 at a tenth.
- **L3 (low): moot.** With the within-cause prior, shifted_gain_share is 0.868 at the defaults and 0.893 at Rethink's weights. informed_money is $410k and $398k. The explainers ("below 1 at the defaults", "an ordinary animal charity") read true again.
- **L4 (low): addressed.** The explainer says "one to two a year: one in the year to March 2025, @meta.aim_founded_2025_animal". Its arithmetic checks. One a year: $2.5M × 60% × 16.8% × 20% × 45% = $22.7k, 0.26 of the funders' $86.4k. Two a year: 0.53, so "a quarter to a half of the funders' gain" is right. The overlap with the funders' $120M base is still not mentioned (finding 2).
- **Kept from round 4:** moved_value applies (1 + research_side_effects) only to informed_money_value. Side effects at 0 give 2.138e-5 at the defaults and 0.0717 at Rethink's weights.

## Texts at both settings

- **Sign:** positive at both settings: 2.745e-5 at the defaults and 0.0918 at Rethink Priorities' weights. No text now says the result is below zero.
- **"Most of the result" for the persuaded giving:** true at both. With extra_giving_share at 0 the result is 1.213e-5 of 2.745e-5 at the defaults and 0.0403 of 0.0918 at Rethink's weights, so the persuaded giving is 56% at both. This holds for the summary, the story's last step ("the giving persuaded (most of the result)"), the write-up's drivers ("the persuaded giving, most of the result") and its uncertainties.
- **The write-up's "about 60 hours":** the part from global health turns into a gain only above about 60 hours, as round 4 probed (a small gain at 60 hours).
- **Nothing still refers to the split.** I searched the model and write-up for split, from_global_health, from_animals, "comes out of", 0.002% and thousandth. Only the template's pre-existing generic uses of "split" remain (value_destinations, moved_dollar_value, the success explainer). The write-up's "How this model was checked" now says the model keeps the site's rule and names the harm and its break-even in the gaps. No site text compares with other charities, a median or peers.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | summary | Above about one in two thousand of the shifted giving, the left-out gap would turn the result negative at the defaults. The model summary, the text a donor sees first, says nothing of it; only the gaps and the write-up do. | The gap note; the summary's text. | Add to the summary, after the result: "It leaves out giving the estimates might draw out of global health, which at the site's default values would turn it negative (see what isn't modelled)." | none |
| 2 | low | double-counting | research_side_effects | The incubated charities' later grants sit inside grants_reading_estimates, a small overlap the route audit flagged. The explainer doesn't say the incubator is credited only for which charities exist. Also, 100% sits at the top of the explainer's own sum, about 50% plus a quarter to a half. The route audit's ~150% is cited as the reason. | Explainer text. At 75%: 2.593e-5 at the defaults (−5.5%), about −5.5% at Rethink's weights. | Add "the incubated charities' later grants are in grants_reading_estimates; the incubator is credited only for which charities exist". | about −5% if the best guess moved to 75% |
| 3 | low | structure | research_side_effects | Round 4's L5 is unchanged. The incubator's choice of charities is an intended use of the estimates, the same mechanism as the funders' choices, but it is filed in a row tagged side_effect. Setting side effects to 0 removes it. | normalization.md 2.16 | Move it into the funders' branch as rows feeding gain_on_grants, or say in the explainer why it is a side effect. | none at the defaults |

Checked and found right in this round's changes: the reverted prior row, facts and waivers; INV-12 passing; the gap's break-even and Rethink Priorities' cost; the write-up's live figures ({{result}}, {{row:...}}); the side effects on the funders' branch only; the story step; the gaps (the left-out cross-cause case, AI assistants, the broadened catch-all). No new high or medium.

## Sources checked
No observed or estimate input changed.

| Row | URL | Status | Note |
|---|---|---|---|
| research_side_effects (incubator count) | facts/meta.json aim_founded_2025_animal | verified | 1 in the year to March 2025, as the explainer now says. |
| research_side_effects (the 16.8% gain) | docs/animal-assumptions-voi.md, section 2 table | verified | "Builds and ideas, top 5, All of the above: +16.8%". |

## Drivers
mobiliser_share, win_years_counted and missing_data_discount (shared settings), chicken_vs_person and daly_per_sad (shared value judgments), then extra_giving_share (judgment; the first step sourced, two judged), choice_gain_if_known (anchored on the site's value-of-information runs), share_not_done_otherwise, share_of_gain_realised and evidence_adj (judgments). At Rethink Priorities' weights the persuaded giving is 56% of the result, the funders' gain about 22% and the side effects about 22%.

What would most improve the model: the owner's answer on 2.8 for giving that can come out of another cause. Then an anchor for extra_giving_share's two judged steps, and for where animal donors' other giving goes.

Re-stamped (3 Dec 2026): round 5's lows 1 and 2 in wording: the summary names the global-health break-even, and the side effects' explainer states the overlap with the funders' grants. Mechanical: headline unchanged, against 89cf0457.

Re-stamped (3 Dec 2026), rule income-wellbeing-anchor: after merging main: the break-even share of giving drawn from global health restated (about one in three hundred at the defaults, under 1% at Rethink Priorities' weights), and choice_gain_if_known's quote and the side effects' incubator share restated from the value-of-information runs redone with each input's domain kept (Codex review); no value changed. Mechanical: headline 0.00002745 → 0.00002829 (+3.1%), 16 rows changed, against fe64ef64.

Re-stamped (3 Dec 2026): Impact-routes list added and the catch-all gaps split one per route (text only); headline unchanged. Mechanical: headline unchanged, against HEAD.

Re-stamped (3 Dec 2026): Two typed inputs (funders' grants that read estimates, the movement's spending) moved to shared facts in facts/meta.json, values unchanged, so the farmed-animal-life-quality idea reads the same figures. Mechanical: headline unchanged, against b0e3d9ba.
