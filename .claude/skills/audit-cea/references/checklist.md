# Audit checklist

Each item is a way a model can count something twice, miss a step or mix units; terms are in the
[glossary](../../build-cea/references/templates.md#glossary).

## Double counting

- [ ] Overhead counted twice: `program_spend` already includes allocated overhead *and* `overhead_ratio` > 1.
- [ ] Credit shared twice: reach attributed to the charity *and* `attribution_share_shared` < 1;
      the charity's share of reach × full-credit totals; or the adopter (government, company) in the
      share's denominator *and* `mobiliser_share` applied.
- [ ] Counterfactual twice: the effect is an RCT treatment-vs-control difference (already net of
      what would have happened) *and* `counterfactual_adj` discounts for the same thing. In this
      setting `counterfactual_adj` is only for what's different from the trial (other providers here).
- [ ] Discounting twice: an input that is already a present value (a PV of lifetime income) multiplied
      by `discounted_years`. A typed-in present value is a finding anyway: rebuild it on `$discount_rate`.
- [ ] Benefits twice: illness in `dalys_averted_per_person` *and* in `unmodelled_benefits_adj`;
      household spillovers in the effect size *and* in `household_multiplier`; mortality inside a
      consumption effect *and* as its own branch.
- [ ] Animals twice: hens counted per commitment and per company when commitments overlap; meals
      counted per pledge and per participant.
- [ ] Delivery twice: reach counted only where the reform is already delivered (stunners bought,
      cages removed) *and* multiplied by the fulfilment rate.
- [ ] Stocks as flows: observed switches under pressed pledges × the fulfilment rate, or ÷ years
      pressed again; running wins ÷ their average age instead of ÷ the campaign's years; one year's
      cost against many years' wins.
- [ ] Credit twice: money moved valued with the shared new-money share (already counterfactual) *and*
      a counterfactual_adj.
- [ ] Thinness twice: an `evidence_adj` below 1 whose reason is only that nothing measures the effect
      ("no study", "reasoned guess", "judged count") on a branch whose `missing_data_adj` is the slider.
      evidence_adj discounts a named study's validity; with no study it is 1 (normalization.md 2.12;
      the lint's `evidence-twice` catches the plain wording, not every paraphrase).
- [ ] The same party or cause in two rows: a co-campaigner (a UN campaign, a partner NGO) in both
      `counterfactual_adj` and the credit share; enforcement in both `evidence_adj` and
      `implementation_adj`; "brings the change forward" in `counterfactual_adj` *and* the years a win counts.
- [ ] An evaluator's discount repeated by ours (imports): the evaluator's credit share puts the adopters
      (governments, companies, kitchens, "action") in its denominator *and* the model is `mobilised`
      (audit-model notes these rows as `credit-adopters`); the evaluator's own generic evidence haircut
      *and* our missing-data step; a next-dollar figure whose "use" reason (what the next dollar buys) is
      already inside the evaluator's scope (normalization.md 2.10, one figure per average); the evaluator's
      fulfilment, speed-up or persistence *and* our shared one (ours replaces it, never stacks).
- [ ] Species weight twice: Ambitious Impact's (AIM's) SADs already carry its species weight; only the
      `ced_<s>` rows (the species step) swap it for Rethink Priorities'. A SAD figure scaled by a welfare range anywhere else counts it twice.

## Missing adjustments

- [ ] Evidence: publication bias, self-report bias, small or single studies, effect measured on a
      different population.
- [ ] Counterfactual: other providers, government programs, existing trends (cage-free trend,
      falling mortality since the trial).
- [ ] Attribution: coalition campaigns, co-funders, government delivery partners.
- [ ] Implementation: adherence, dosage/completion, coverage-survey vs. admin count, pledges kept.
- [ ] Persistence and discounting: does the effect fade? Does everything that lasts more than a
      year read `$discount_rate`? (Decay rates are separate inputs, not the discount rate.)
- [ ] Deaths: does every value of a death read `$life_value_multiplier`?
- [ ] Funging and leverage (global health): would a government or the Global Fund have paid?
- [ ] Production response (diet change): `@sad_factors.production_response` applied.
- [ ] Won reforms: `$win_years_counted`, the wait until effect discounted, pledges kept from the shared rate.
- [ ] Past averages: the charity's `@next_dollar.<charity>` on the path, and only for `past_average`.
- [ ] Scope: every programme, by funding weight; the latest year. Thin branches × `$missing_data_discount`.
- [ ] Several units: each outcome in its own unit, entering only through the template's bridge rows.
- [ ] Negative effects: substitution, rebound, harms of the intervention.

## Units

- [ ] Per person vs. per household; per year vs. per lifetime vs. per program round.
- [ ] Nominal USD vs. PPP; local currency converted at the right year's `@fx` rate, never a typed one.
- [ ] Household size from `@household_size.<place>`, not a typed or study-sample figure without reason.
- [ ] Animal SADs: the `ced_<s>` row's SAD version is the shared figure's (2024 hens out of battery
      cages and meals; 2025 enriched cages, broilers, shrimp).
- [ ] Signs: downsides as negative shares of value lost, validity as multipliers.
- [ ] Percent as 45 vs 0.45; per 1,000 or per 100,000 rates divided correctly.
- [ ] Mortality rate per person-year vs. probability over 5 years (U5MR is a cumulative probability
      per 1,000 live births, not an annual rate).
- [ ] SD vs. raw scale points; SD-years vs. WELLBYs.
- [ ] Animals in supply chain per year vs. at any one time (hens live ~1.5 years in production).
- [ ] Output row is per dollar of `cost_total`, then × `donor_cost_share` (animal models: then the species step).
- [ ] Deaths valued by their age band. No exchange rate between outcomes inside the model, no constant
      beside a slider, deaths in a WELLBY model only through `wellbys_from_uov`: preflight catches these
      by label; look for the same thing under other words.
- [ ] Species split: shares sum to 1 and are sourced; each species uses its own welfare range (or the
      stand-ins in docs/normalization.md, decision 6), not a chicken's.

## Plausibility (reference classes)

- [ ] Cost per unit reached compared with the charity's own published figure and with peers.
- [ ] Effect sizes within the CI of the cited meta-analysis.
- [ ] Result within 10× of peers in the same unit (years of healthy life per $1,000), or the row that explains it found (in the audit, never in site text).
- [ ] The same physical change uses the same SADs figure as every other model (`@sad_factors`).
- [ ] Canonical rows compared with other charityevals models of the same family.
- [ ] Ranges: judgment ranges reflect real disagreement (cite the disagreeing sources), not a
      reflexive ±20%.

