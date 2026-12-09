# Audit: humane-society-of-the-united-states-charityevals-plant-based, round 8 (verification of rules coalition-credit and pledge-cost)

Result: 0.001823 years of healthy life per $1,000 (0.3081 ced/$; check.ts prints 0.0018), headline 0.002425 -> 0.001823 (-25%), matching the inventory. Pledge-cost does not apply (no pledge branch). Composition at the defaults, recomputed: animals 27.8% (ced_fish 0.0265 + ced_chicken 0.0443 + ced_pig 0.0148), eaters' health 32.2%, tonnes 30.0%, species on freed land 10.0%: the summary's "about three tenths each ... about a tenth" still holds (the credit share scales every part alike). Verdict: **pass** (0 high, 0 medium, 1 low).
Verdict: pass
Model-sha: c925147635840eab519b9fac2ad02940279a39d728de30153d02af8963a21a9e
Rules: 0.14.0
Scope: `git diff 9fde95c3..HEAD -- models/animal-welfare/humane-society-of-the-united-states-charityevals-plant-based.json writeups/humane-society-of-the-united-states-charityevals-plant-based.md` (write-up unchanged): attribution_share_shared typed 60% -> a SAD-weighted mix of us_attribution_share_shared (shared US institutional pool) and intl_attribution_share_shared (Brazil's pool and a typed rest), with new rows intl_brazil_share and intl_other_attribution_share_shared.
Previous round: round 7 passed (no open high or medium).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | text | intl_brazil_share explainer | Says Brazil is "a fifth" of the meals abroad and in the same sentence that the beneficiaries field puts about 1% of the result in Brazil; both can hold (meals abroad are 1.6% of the SADs) but the sentence reads as a contradiction. | Rows. | Say "a fifth of the 2.3 million meals abroad, which are 1.6% of the model's SADs". | none |

## Checks
- **The move is the rule's.** US pool: Humane World 45% (@coalition_credit.us_institutional_meals_humane_world, 22-68%); Brazil pool: 20% (brazil_school_meals_humane_world); both shares read, not typed. The combined share is weighted by SADs as the outcome is: weights us_meals_committed x us_new_share x us_meal_mix versus intl_meals_committed (the formula of meal_mix_vs_reference), so the weighted share equals the credit-weighted outcome: 0.4511 at the defaults (US 0.45, abroad 0.52 = 0.2 x 0.20 + 0.8 x 0.60). attribution_share = 0.4511 x mobiliser_share 0.3 = 0.1353; total_adj 0.0186; outcome 8.636e5 SADs.
- **Nothing else changed.** counterfactual_adj stays 1; no other row in the diff; the 0.6 -> 0.4511 move gives the -25% (0.4511/0.6 = 0.752).
- **Text.** The summary has no credit share or number besides the composition, which holds (above); the write-up is a generated stub.
- **Preflight.** Five blocking lines (four shared-fact lines, `gaps`), the same five main shows (round 7); low: distributions.json out of date. No new line.
