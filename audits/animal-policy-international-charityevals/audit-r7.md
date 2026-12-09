# Audit: animal-policy-international-charityevals, round 7 (verification of rules coalition-credit and pledge-cost)
Result: 6.605e-4 years of healthy life per $1,000 (0.1116 ced/$; range -0.001437 to 0.01038 as the page shows it, 65% of draws at or below zero); pledge-cost moved it 7.057e-4 -> 6.605e-4 (-6.4%), coalition-credit did not touch it. Composition: gain 0.1480 ced (the old 0.1559 less the larger leakage and the new substitution) less the shoppers' cost 0.0367 (ced_from_uov, unchanged).
Verdict: fail
Model-sha: 151ea845b169406a7e9db6a0b8cab0448869d4b91e0912a3e1be61cb82fa0fb2
Rules: 0.14.0
Scope: `git diff 9fde95c3..HEAD -- models/animal-welfare/animal-policy-international-charityevals.json writeups/animal-policy-international-charityevals.md` (the model: `se_leakage_share` split by species, new `se_substitution_share` and `egg_gain_share`, `unmodelled_benefits_adj`, `eu_battery_cost_ratio` now the shared fact; the write-up is unchanged); the shared facts the rows read (facts/sad_factors.json, facts/compliance_costs.json); docs/normalization.md 2.21; the beneficiary fields (already passed in round 6).
Previous round: round 6, no open high or medium (its low on `beneficiaries_note` is in the file as fixed).

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | stale text | write-up, "Adjustments" bullet (line 27) | It says "some caged eggs and crated pork are still sold elsewhere (the shared leakage figure)". The model now reads two leakage figures by species (eggs -9%, pork -26%, weighted by the hens' share of the gain, `egg_gain_share` 0.95) and a new egg-to-chicken substitution row (-5% of the hens' part). The reader of the page is told of one figure and no substitution. | In writeups/animal-policy-international-charityevals.md line 27 replace "some caged eggs and crated pork are still sold elsewhere (the shared leakage figure)" with "some caged eggs and crated pork are still sold elsewhere (the shared leakage figures: -9% of the hens' gain, -26% of the sows', weighted by their shares of the gain), and dearer cage-free eggs move some buyers to chicken (the shared substitution figure, -5% of the hens' gain)". | none |
| 2 | low | data | `eu_battery_cost_ratio`, `eu_cost_full_usd` | Not a finding of substance: the row now reads `@compliance_costs.cage_free_battery_cost_ratio` (1.4, 1.3-1.5), the same 1.4 as the typed row, so `eu_compliance_uov` and `nz_compliance_uov` are unchanged (ced_from_uov 0.0367 as in round 6). Noted so nobody re-checks it. | none | none |

## Checks
- The move is the rule's: leakage, which was one flat -10% (bundled with the chicken switch), is now eggs -9% and pork -26% weighted by `egg_gain_share` = (EU outcome + New Zealand's hens' part of its outcome) / all outcomes (formula checked: the New Zealand split uses the same branch multipliers on both parts, so the hens' fraction of `nz_raw` carries over; no circularity, since `egg_gain_share` reads `eu_outcome` and `nz_outcome`, which do not read the side effects). Substitution is added on the hens' part only (-5% x 0.95), as the brief says; the pork part gets none. Net side effect -14.6% against -10%: the gain x 0.949, matching the headline's -6.4% with the cost unchanged.
- No double counting: the rule's cost rows were already here (`eu_/uk_/nz_compliance_uov`, the reference pattern), so no new cost row is added, as the brief says for this model; `border_enforcement_adj` stays a separate haircut (the proposal keeps both); no `se_spillover` row exists in this model.
- `unmodelled_benefits_adj` = leakage + substitution multiplies the animals' gain only, not the compliance rows (`outcome_total` = gains x (1 + adj); `compliance_uov` is separate), unchanged in structure.
- Shared values against their sources: `egg_market_leakage_share` -9% = 1 - 0.91, `pork_market_leakage_share` -26% = 1 - 0.74 (Norwood and Lusk 2011 figure 8.2, as the facts cite), `egg_to_chicken_substitution_share` -5% (a stated judgment with its arithmetic); nothing clearly wrong. Decisions not reopened.
- Preflight: one blocking line, `gaps` (no gaps list), the same as main (main has no `gaps` either); low: simulation out of date. audit-model: 0 findings (all invariants hold, INV-28 not triggered: the cost rows read the shared cage-free cost).
- Summary and story still match: "net harm only with chickens weighed about four times lower" (cost 0.0367 / gain 0.1480 = 0.25, so about four), "about a quarter of the gain" in `beneficiaries_note` (24.8%).

## Sources checked
No new source fetched: no source or sourced value changed in this model; the shared facts' sources were read, not re-fetched (decisions made).

## Drivers
daly_per_sad, mobiliser_share, eu_attribution_share_shared, win_years_counted, missing_data_discount (unchanged).
