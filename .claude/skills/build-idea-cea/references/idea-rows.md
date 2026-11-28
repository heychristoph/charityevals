# Idea rows and Conventions

An idea model is its family's skeleton (`../../build-cea/templates/<family>.json`) plus the rows in
[idea-rows.json](idea-rows.json), which every idea shares. build-cea's Conventions 1–13 all apply; these
add what a charity that doesn't exist yet needs. Terms: [glossary](../../build-cea/references/templates.md#glossary).
The shared figures are in facts/new_charity.json.

## Recipe

1. Rows of idea-rows.json whose id the skeleton has (`total_expenses`) replace it; the others go in their
   section, cost rows before `total_expenses`, adjustment rows before `total_adj`.
2. Delete the rows in `remove` (`marginal_vs_past_average`) and take them out of the per-donor-dollar
   row: `<prefix>_per_donor_dollar = <prefix>_per_dollar * donor_cost_share`.
3. `total_adj` × `success_adj` (`total_adj_factor`); in a model with branches, each
   `<branch>_total_adj` (one charity: one success step for all of them).
4. `program_expenses = total_expenses * programme_share` (a ranged judgment, Convention I2),
   `program_spend = program_expenses`; the skeleton's `overhead_ratio` and `cost_total` stay.
5. Replace every `IDEA:` explainer, source and example value (the lint's `placeholder` code); `TEMPLATE:`
   as build-cea says.

src/engine/lint.test.ts builds an idea the same way from the corporate-campaign skeleton; keep it passing
when the rows change.

## Conventions for ideas

- **I1. What a dollar is.** A dollar of the new charity's whole budget over `years_counted`
  (`@new_charity.years_counted`, five years), `cost_total` that budget, `estimate_basis` `marginal`.
  Costs are not discounted (the dollar is given now); every benefit's wait counts from the gift
  (`years_until_effect`: the research or pilot year plus the ramp, discounted). Reach and outcomes are
  what those years buy: a delivery programme's yearly flows summed over the years counted (each year's
  wait discounted, or the average wait), a reform programme's changes added by the last year, counted
  `$win_years_counted` from adoption (Convention 3). Never years after the budget ends.
- **I2. Budget from the reference class.** Year one is `@new_charity.budget_year_1`; later years
  `(@new_charity.fixed_costs_at_scale + variable_costs_later_years) × later_years_scale_share`. The
  variable costs come from unit costs of comparable programmes at the reach assumed (staff per farm,
  per school, per district; materials; grants). `programme_share` is anchored on the accounts of small
  charities in the same field two to five years after founding (an incubator's alumni, their audited
  accounts or Form 990). The idea write-up's own budget replaces a row only as a sourced input; its
  cost-effectiveness is a named cross-check, never an input (Convention 12).
- **I3. Reach from scale and capacity.** A sourced count of the units the idea could reach (animals,
  farms, people, a country's production) × a ranged judgment of the share a team of the budgeted size
  reaches by the last year counted, anchored on how many units such a team can work with and on comparable
  organisations' published reach a few years after founding (their reach, never their results). Name the
  country or setting the model places the charity in.
- **I4. One success step.** `charity_success = @new_charity.success_chance` (`single_event`), the
  failing charity's spending `@new_charity.failure_cost_share`, and `success_adj` in `total_adj`. It is
  the only "does the charity get going and deliver" question: `evidence_adj` is the effect given delivery,
  `implementation_adj` the share delivered as intended, a policy branch's `p_success` the chance the
  policy passes given the charity campaigns (a separate event). No row lowers the result again for "it
  may not work".
- **I5. Founders' and funders' counterfactuals.** Never subtracted (normalization.md decision
  2026-10-31 #3: the ranking is that comparison); the founders' forgone pay is the staff-pay step, at the
  shared gap for the kind of work. The seed funder is the donor whose dollar is modelled, not a co-funder.
- **I6. Thin evidence widens ranges.** Every `missing_data_adj` is `$missing_data_discount` (the lint
  checks). A judgment's range spans its reference class's disagreement, wider where the source names a
  problem rather than a tested solution; the best guess stays a best guess (build-cea principle 2), never
  shaded down for thinness, which the shared discount and the range already carry.
- **I7. Shared figures for new changes.** A physical change no fact covers (SADs per animal for a new
  practice, an effect per person) goes into facts/ as a ranged judgment with its anchors, so the charity
  that takes the idea up, and other ideas of the same intervention, read the same figure.
- **I8. Existing charities' work.** Where a charity already runs the intervention elsewhere or nearby,
  the idea counts only what it adds: `counterfactual_adj` and `share_not_yet_compliant` take out what
  that charity covers or will cover in the place modelled, `attribution_share_shared` its part in joint
  work; never its result. The idea list notes it.
- **I9. Never ranked, said plainly.** `theoretical` without `runs`; the summary opens "An idea, not a
  charity:", the write-up "This is an idea, not a charity". No comparison with charities or other ideas.
