# Idea rows and Conventions

An idea model is its family's skeleton (`../../build-cea/templates/<family>.json`) plus the rows in
[idea-rows.json](idea-rows.json), which every idea shares. build-cea's Conventions 1–13 all apply; these
add what a charity that doesn't exist yet needs. Terms: [glossary](../../build-cea/references/templates.md#glossary).
The shared figures are in facts/new_charity.json, and the one chance of success in facts/meta.json.

## Recipe

1. Rows of idea-rows.json whose id the skeleton has (`total_expenses`) replace it; the others go in their
   section, cost rows before `total_expenses`, `scale_share_if_running` before the family's reach total
   (`reach_factor_into`), which it multiplies, adjustment rows before `total_adj`.
2. Delete the rows in `remove` (`marginal_vs_past_average`) and take them out of the per-donor-dollar
   row: `<prefix>_per_donor_dollar = <prefix>_per_dollar * donor_cost_share`.
3. `total_adj` × `success_adj` (`total_adj_factor`); in a model with branches, each
   `<branch>_total_adj` (one charity: one success step for all of them). A money-moved or careers idea
   (policy-research-meta's moved-money rows) keeps the shared success step those rows already have and
   drops `scale_share_if_running` and the four success rows (I4).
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
  wait discounted, or the average wait), a reform programme's changes adopted within the years counted,
  each counted `$win_years_counted` from its adoption (Convention 3). Never reach or flows bought after the
  budget ends.
- **I2. Budget from the reference class.** Year one is `@new_charity.budget_year_1`; later years
  `(@new_charity.fixed_costs_at_scale + variable_costs_later_years) × later_years_scale_share`, the
  fixed costs from incubated charities' own accounts in years two to five (not an incubator's template), the
  growth into that full size the shared `@new_charity.later_years_scale_share` (80%, 60% to 100%; never typed:
  the lint's `idea` code flags a typed one unless it is a sourced estimate from the write-up's own plan). The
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
- **I4. One chance of success, one success step.** Every new organisation, meta or direct, takes the one
  shared chance `@meta.success_chance_new_org` and the one failure form, src/engine/moved-money.ts's
  success step word for word (`failure_money_share`, `failure_cost_share`).
  **Two forms of that one step, by what failure leaves** (the one place the rule is stated; INV-12 and
  the lint's `idea` checks allow both, and an audit does not flag either where it fits):
  - **Direct idea** (the charity itself delivers the change: hatcheries, farms, people reached; its whole
    output stops when it closes): the chance splits in two so the single event is only the closing.
    `organisation_success = @new_charity.survival_chance` (`single_event`; those that close do no
    significant good, so its `failure_money_share` is 0 and `failure_cost_share` its first
    `@new_charity.closing_years` of budget) and `scale_share_if_running = @meta.success_chance_new_org /
    @new_charity.survival_chance` on its reach (a running charity that stays small). About a fifth of
    draws are zero: the charity closed. The lint checks the three rows as idea-rows.json has them.
  - **Money-moved or careers idea** (policy-research-meta's moved-money rows): the shared step alone,
    `organisation_success = @meta.success_chance_new_org` with the meta failure branch
    (`@meta.failure_money_share` of the money still moved, spending for `@meta.failure_years_run`),
    because a meta organisation that fails mostly runs on unsuccessfully, still moving some money or
    changing some careers. No draw is zero, and that is expected, not a missing closing.
  - **Why they agree**: both take the expected value of the same shared chance (55.7%,
    `@meta.success_chance_new_org`); the direct split only moves where the shortfall falls (closing
    drawn, staying small as a share of reach), which matters only when a closed charity's output is
    nil. Use the split exactly when the idea's whole output stops if the charity closes; otherwise the
    shared step alone. Never both, never a third form.

  This is the only "does the charity get going" question: reach is the successful charity's (never shaded again for
  "may stay small"), `implementation_adj` the share delivered as intended, a policy branch's `p_success`
  the chance the policy passes given the charity campaigns (a separate event).
- **I5. Founders' and funders' counterfactuals.** Never subtracted (normalization.md decision
  2026-10-31 #3: the ranking is that comparison); the founders' forgone pay is the staff-pay step, at the
  shared gap for the kind of work. The seed funder is the donor whose dollar is modelled, not a co-funder.
- **I6. Thin evidence widens ranges.** Every `missing_data_adj` is `$missing_data_discount` (the lint
  checks). `evidence_adj` carries only named validity questions about a study whose effect is used; where
  no study measures the outcome it is 1, and thinness is `$missing_data_discount` and the shared figure's
  range (normalization.md 2.12: a generic haircut for weak evidence is that step's question). A new shared
  figure (I7) is set at its best guess too, never cut "because the evidence is thin". A judgment's range spans its reference class's disagreement, wider where the source names a
  problem rather than a tested solution; the best guess stays a best guess (build-cea principle 2), never
  shaded down for thinness, which the shared discount and the range already carry.
- **I7. Shared figures for new changes.** A physical change no fact covers (SADs per animal for a new
  practice, an effect per person) goes into facts/ as a ranged judgment with its anchors, so the charity
  that takes the idea up, and other ideas of the same intervention, read the same figure.
- **I8. Existing charities' work.** Where a charity already runs the intervention elsewhere or nearby,
  the idea counts only what it adds: `counterfactual_adj` and `share_not_yet_compliant` take out what
  that charity covers or will cover in the place modelled, `attribution_share_shared` its part in joint
  work; never its result. `counterfactual_adj` is only such named work reaching the same units in the
  years counted, never a trend or later adoption, which `$win_years_counted` answers (normalization.md
  2.9: the same question answered once). The write-up and the idea list name them.
- **I9. Never ranked, said plainly.** `theoretical` without `runs`; the summary opens "An idea, not a
  charity:", the write-up "This is an idea, not a charity". No comparison with charities or other ideas.
- **I10. The life stage counted.** The reach counts the animals at the stage the change touches (larvae
  stocked in a nursery, not fry sold), the shared figure prices that stage's days (those that die there
  counted for the share of the period they live), and a young animal's
  capacity to suffer reads the shared stage weight (`@sad_factors.young_fish_capacity_vs_adult` for fish
  larvae and fry; normalization.md 2.4), never a typed one.
- **I11. Explore, then pick (a category or a frontier problem).** Where the source names an area to explore
  rather than one programme (Ambitious Impact's 2027 categories and titles: "frontier problems rather than
  fully-scoped solutions"), the idea is the founders' exploration and their pick, not one version. Model
  two to four candidate versions, each the strongest credible programme of its kind (the source's example
  among them where it gives one), as branches of one model (Convention 4, prefixed `<b>_…`), and value the
  idea as the expected value of picking among them:
  - One budget: the shared rows plus `exploration_extra_cost` (scoping the candidates before committing:
    `@new_charity.exploration_extra_cost_field` where the candidates are field programmes in countries,
    industries or species, `@new_charity.exploration_extra_cost_desk` for research, grant or talent
    programmes) in `total_expenses` and in `failure_cost_share` (a charity that closes has spent it too);
    one success step for all branches. Each branch's wait adds `exploration_delay`
    (`@new_charity.exploration_delay`, about AIM's three months).
  - Each branch's result on its own chain, in the model's output unit if picked (`ced_<species>_if_picked`
    for animals, the shared species step; `<b>_<unit>_if_picked` otherwise).
  - `pick_accuracy` = `@new_charity.pick_accuracy` (shared, 0.7, 0.5 to 0.9): the chance the founders pick the branch that is truly
    best in the draw; otherwise the runner-up; the weakest of three or more never.
    `<b>_pick_weight = if(<b> >= max(all), pick_accuracy, if(<b> > min(all), 1 - pick_accuracy, 0))` for
    three branches (two: `pick_accuracy` and `1 - pick_accuracy`; four or more: the rank as a sum of
    `if(<other> > <b>, 1, 0)` terms, `>=` for branches listed earlier so ties go to the first, then
    `if(rank > 1, 0, if(rank > 0, 1 - pick_accuracy, pick_accuracy))`, as welfare-technology does). The simulation ranks the candidates in each draw (and draws every candidate's inputs, also one ranked
    last at the best guesses), so its mean counts what the exploration can learn, never the oracle's
    maximum (pick_accuracy 1) nor a bet on one version. The figure shown weights the candidates as the best
    guesses rank them (best `pick_accuracy`, runner-up the rest); the write-up says so and never calls it
    the expected value of the per-draw pick.
  - The output sums each branch's share weighted by its pick weight (`sads_<s> = if(outcome_total <> 0,
    sads_per_donor_dollar × <b>_pick_weight × <b>_outcome / outcome_total, 0)`, so a zero total gives zero and a net harm keeps its sign); the canonical rows
    are the branches' outcome-weighted averages, for reading only. Branches are alternatives: never added.
  - The exploration learns what it can: reach, cost and producers' willingness, not shared value judgments
    (a species' weight, SADs per change). The per-draw ranking also ranks on those; that small upward lean
    (a few per cent) is accepted and said in the write-up.
  - Candidates are chosen by step 2b's versions (the most good, sized roughly first), each placed where it
    does the most and no charity runs it yet (I8); a candidate a charity already runs is never one. Adding a
    weak candidate does not lower the result (it is never picked), so list the candidates considered and
    not modelled in `gaps`.
