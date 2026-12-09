# Audit: ai-consultation-engagement-charityevals, round 8 (re-verification of rules sads-v2 and broiler-breeders)
Result: 0.003824 ced/$ = 2.263e-5 years of healthy life per 1,000 dollars (range -0.1647 - 0.02748 ced/$, 51% of draws at or below zero); unchanged from round 7 (text only).
Verdict: pass
Model-sha: 3a6e02e78d9a5c833851a4e4fb52ceb4418234b3a67cacc74b2129496de394dc
Rules: 0.11.1
Scope: the fix commit edead416 (`git diff 32d7ca47..edead416`: the `step_vs_reform_cost_ratio` version note in the routes, write-up line 32 and line 57); the typed figures recomputed by running the model with `step_vs_reform_cost_ratio` set to 0.3.
Previous round: round 7 finding 1 (medium, "about five times the default's"): resolved. With the ratio at 0.3 the engine gives 0.01827 years of healthy life per $1,000 (headline), so "about 0.018" is right; `sign_turn_weight_multiple` is 0.2997 (payers' loss 1.322 against the animals' gain 2.839 + 1.291 + 0.280 = 4.410 ced/$), so "the loss then falls to a third of the gain or less, and at 0.3 the gain is clearly the larger" holds. The route note and write-up line 32 now both read as the round-7 fix asked; no "five times" remains (grep). Finding 2 (low, "turns positive at about 0.9991 times"): resolved; line 57 now says "the loss and the gain cancel at about {{row:sign_turn_weight_multiple}} times the default weight". Line 29's table row says "a clearly positive result", which the 0.018 backs.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| (none) | | | | No new finding from the fix. | | |

## Checks
- Preflight: passes, no blocking line (lows: the simulation lines of the near-zero net, one route without a share, simulation out of date), as on main. audit-model: no high.
- Value changes: none.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| (none) | - | - | Scoped round: no source or number changed. |

## Drivers
Unchanged: the compliance cost per year of California's Proposition 12, `step_vs_reform_cost_ratio`, `daly_per_sad`, `chicken_vs_person`.

Re-stamped (9 Dec 2026), rule pledge-cost: A corporate pledge's branch owns the resource cost of the change it credits (docs/normalization.md 2.21), and the egg and pork market side effects are two shared figures plus an egg-to-chicken substitution figure. Mechanical: headline unchanged, against the tree before the rule.
