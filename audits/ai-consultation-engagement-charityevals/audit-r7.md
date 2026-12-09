# Audit: ai-consultation-engagement-charityevals, round 7 (re-verification of rules sads-v2 and broiler-breeders)

Result: 0.003824 ced/$ = 2.263e-5 years of healthy life per 1,000 dollars (range -0.1647 - 0.02748 ced/$, 51% of draws at or below zero). Unchanged by the fix (text only): animals 4.409 ced/$ against payers' costs -4.406, `sign_turn_weight_multiple` 0.9991.
Verdict: fail
Model-sha: 30e1b37328d2527371ded1c4d6da54473a8e6e598054ec0895a29b1fc1396393
Rules: 0.11.1
Scope: the fix of df130819 for round 6 (`git diff 38123601..df130819` on the model and write-up: summary, beneficiaries_note, the explainer of `sads_per_animal_year_changed`, routes and gaps notes, write-up lines 3, 29-32, 57-84), each number and composition word the fixer typed checked against `audit-model` and the engine rows. Preflight: passes (no blocking line; lows only, the simulation lines are the near-zero net's).
Previous round: round 6, finding 1 (high, text: "net harm" everywhere): resolved in kind. Summary, write-up paragraph, routes and gaps notes, the table rows and the beneficiaries note now say "close to zero ... almost cancel, the loss being 0.9991 times the gain" and "about half of the draws are at or below zero"; no "net harm", "about 24 times" or "every draw" remains (grep). Finding 2 (low, typed old SADs): resolved; 7.84, 7.65, 3.72, 0.08 and 0.76 equal facts/sad_factors.json (7.841, 7.653, 3.716, 0.07605, 0.7607). The fix introduced the medium below.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | text | route note "Version: a triage that chose asks by cost per suffering spared" (routes, `step_vs_reform_cost_ratio` version); write-up line 32 ("The version modelled") and the "ruled out" table row | The fixer typed "giving a positive result about five times the default's" and "would make the result clearly positive (about five times the default's)". The tornado and the preflight say otherwise: at `step_vs_reform_cost_ratio` 0.3 the result is 0.01827 years per 1,000 dollars against the default 2.263e-5, about 800 times (preflight: "moves the result x808"). The default sits on a knife edge, so a multiple of it is meaningless and "five" understates by two orders of magnitude. | Replace "giving a positive result about five times the default's (the loss then falls well below the gain)" with "giving about 0.018 years of healthy life per $1,000 (the loss then falls to a third of the gain or less, and at 0.3 the gain is clearly the larger)"; in the write-up replace "would make the result clearly positive (about five times the default's)" with "would make the result clearly positive (about 0.018 years of healthy life per 1,000 dollars at the ratio's low end)". Check the "a third" against `sign_turn_weight_multiple` with the ratio set to 0.3 (or drop the parenthesis). | Text only |
| 2 | low | text | write-up line 57 | "the result turns positive at about 0.9991 times the default weight": at the default it is already positive by a hair. | "the loss and the gain cancel at about 1 times the default weight (the row is {{row:sign_turn_weight_multiple}})". | Text only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged: the compliance cost per year of California's Proposition 12, `step_vs_reform_cost_ratio`, `daly_per_sad`, `chicken_vs_person`. The result is the difference of two near-equal terms; every text about its size or sign should say "close to zero", which the fix now does except for the typed multiple above.
