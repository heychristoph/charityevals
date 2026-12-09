# Audit: breeding-for-welfare-charityevals, round 10 (scoped verification of rules sads-v2 and broiler-breeders)
(Made on main's version of the model, before the explore-then-pick rebuild merged into it; round 8 on main, renumbered.)
Result: 4.055 ced/$ = 0.02399 years of healthy life per 1,000 dollars (range 0.000 – 0.6141, 90% of draws at or below zero as audit-model prints them: the draws where no breeder commits are exactly zero; same shape on main). Composition: broilers only, 0.02814 SADs a bird (0.002814 a generation x 10 generations) over the commercial birds of one of the two breeding companies. Headline 0.01414 -> 0.02399 (+70%).
Verdict: pass
Model-sha: 9fedf80b78fbb59d3ebf253a90739a6a9f4ccdc5d4b2ef3bdca4a61c6fe594fc
Rules: 0.11.1
Scope: The two rules (sads-v2, broiler-breeders; docs/normalization.md 2.4) against this model: the model JSON and its write-up are byte-identical to main 6ca6ece6 (`git diff 6ca6ece6..HEAD` empty), so only shared facts moved. Checked that the headline moved by the rules' factor and direction, that no model-own judgment is anchored on a restated figure, and that no text types a figure or composition the rules changed. Engine run in a clean export of 6ca6ece6 and at HEAD. Headline before -> now: 0.01414 -> 0.02399 (+69.6%). The move is the rules' and exactly their factor: `sads_per_broiler_per_generation` 0.0037 -> 0.002814 (x0.7605, the broiler's own BCC part, 0.4867 against 0.64) times the slider x2.2306 = x1.696 (engine: 0.023994 / 0.014144 = 1.696). The cap on the build-up (`broiler_welfare_selection_max_share` 0.17 x `sads_per_broiler_bcc`, now 0.1293 with breeders' hunger) does not bind at the best guess (0.02814 < 0.1293). `parent_hunger_side_effect` (5% of the result, a separate gain) is not a double count of the breeders' hunger now inside BCC while the cap does not bind.
Preflight: pass (no blocking problem).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | sources/consistency | broiler_welfare_selection_max_share (shared) via sads_per_animal_year | The cap is 17% of BCC, built as 'about half of Welfare Footprint's averted pain (lameness, heart and lung disorders) x a third still open'. BCC now includes the breeders' hunger (0.79 of its 0.7607 days-weighted figure), which selection on gait does not reach, so the cap rose 19% (0.109 -> 0.129) when it should not. Binds only in high draws (per generation high 0.0152 x 10 = 0.152). | facts/sad_factors.json at HEAD; engine: sads_per_animal_year 0.02814 at best. | In the shared fact, set best 0.17 -> 0.11 (0.17 x 0.4867 / 0.7607) and say in the note that the share is of the broiler's own part of BCC. | none at the best guess; trims the high tail |
| 2 | low | text | writeups/breeding-for-welfare-charityevals.md 'How this model was checked' | The December history sentence says the chicken slider 'moved from 1/10,000 to about 1/430, which raises this model's years of healthy life about 23-fold'. The slider is now 1/193 (0.0051832). | grep line 50. | Append: ', and in rules sads-v2 (9 December 2026) to about 1/193 with the shared suffering figures restated on Ambitious Impact's 2026 days, which together raised the result 1.7-fold to 0.024'. | none |


## Sources checked
| (all rows) | engine at 6ca6ece6 and at HEAD | verified | sads_per_broiler_per_generation, sads_per_animal_year, outcome_total compared; cap checked not binding |
| facts/sad_factors.json note for the per-generation fact | (shared) | read | scaled x0.760 with the broiler's own BCC part |

## Drivers
- `mobiliser_share`, then `@sad_factors.sads_per_broiler_welfare_selection_per_generation` (judgment, restated): #2.
- `win_years_counted`, `daly_per_sad`, `missing_data_discount`, `commitment_chance`: the usual idea-model drivers.

Sanity check: 0.024 is 16x the ranked animal-welfare median (the audit-model far-above lint, pre-existing at 9.5x on main), driven by the one-breeder-commits chance; 90% of draws are at zero because no breeder commits in most. The move is mechanical and the page's text types no restated figure.
