# Audit: welfare-technology-charityevals, round 8 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 5 on main, renumbered.)
Result: 2.698e-4 years of healthy life per 1,000 dollars (main 1.21e-4, +123%; range 0 – 0.002476 as the page shows it, 17% of draws at or below zero). Composition at the defaults: all chickens (male layer chicks never hatched), 100% animals; no tonnes, health or species terms.
Verdict: pass
Model-sha: d2eb7824ff91ee569cdb51b377580cd2b23e72bd694cbff48f42a793943913ac
Rules: 0.11.1
Scope: Idea model (a new charity bringing in-ovo sexing to India's layer hatcheries). Rules sads-v2 (rules 0.11.0) and broiler-breeders (0.11.1, which does not touch this model's facts). The model file is unchanged since round 4 (git diff 6ca6ece6..HEAD is empty for the model and its write-up); the shared facts it reads moved. Scoped to the move, to text that types a changed figure, and to the preflight.
Previous round (r4): pass, name-only re-stamp; no high or medium was open.

Findings: none.

## Checks
- **The move is the rules'.** The model reads two 2026-SADs facts (`sad_factors.sads_per_male_chick_cull_averted`, `sads_per_layer_cockerel_reared`), which sads-v2 leaves in 2026 days. Figures already in 2026 SADs count about 2.2x more through the re-anchored `$chicken_vs_person` (0.0023237 → 0.0051832, ratio 2.23). Headline 1.21e-4 → 2.698e-4 is 2.23x, exactly that ratio: nothing else moved. Direction as the rules say (a 2026-SADs branch rises about 2.2x); broiler-breeders does not apply (no broiler row).
- **No judgment anchored on an old shared figure.** The model has no meal, hen-year or 28.94-SADs anchor and no model-own SADs constant: `sads_per_chick_killed` and `sads_per_male_reared` are both shared facts, the species step is the standard 2026 one (`ced_chicken` = `sads_chicken / @aim_sads.chicken_2026 ...`, weight 1).
- **Text.** The summary, the row explainers and `writeups/welfare-technology-charityevals.md` type no SADs figure, meal composition or chicken count that the rules changed.
- **Preflight** (`npx tsx scripts/preflight.ts welfare-technology-charityevals`): two blocking lines, `gaps` and `routes` (no gaps list, no routes list). Both are pre-existing: the model, `scripts/preflight.ts` and `src/engine/lint.ts` are byte-identical to main, so main prints the same two. Out of scope for this round. Low: `generated/distributions.json` is out of date (run `npx tsx scripts/summaries.ts`).

## Sources checked
No source changed. The shared facts' sources were checked by the rules' own round; this model's own sources are as round 3 passed them.

## Drivers
Tornado at the defaults (years of healthy life per $1,000, low – high): share_reached 2.7e-5 – 0.00162; mobiliser_share 4.5e-5 – 9.0e-4; win_years_counted 5.8e-5 – 8.2e-4; share_males_killed 6.4e-4 – 5.0e-5; daly_per_sad 6.4e-5 – 6.4e-4; chicken_vs_person 1.7e-4 – 6.7e-4. Against the cause median of the ranked animal-welfare models (see audit-model) the idea sits below it; the result is mostly judgment (95% of the uncertainty) and carries the missing-data discount.
