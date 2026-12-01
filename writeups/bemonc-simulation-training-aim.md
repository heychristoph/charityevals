### Summary

This is an idea, not a charity. Ambitious Impact recommends founding a charity that trains skilled birth attendants at primary health facilities in low- and middle-income countries to handle emergencies at birth (a newborn who isn't breathing, heavy bleeding after delivery, eclampsia, infection) through short, frequent, hands-on practice on simulators. Charity-employed master mentors run two four-day sessions at each facility, train two or three staff as in-facility champions who lead weekly practice for a year, and coach them by phone and text message. No charity has been founded from the idea yet. Taking Ambitious Impact's headline (the average of eight countries' cost per year of healthy life for the training-only programme) and valuing the deaths it averts the way every model on the site does, it comes to about **{{result}} years of healthy life per 1,000 dollars**. Every number is a projection: the effects come from studies of other programmes, and the costs from a bottom-up budget built on one trial in Ghana.

### How the model works

Each step follows Ambitious Impact's spreadsheet cell by cell, separately for each country:

- **Reach**: births in the country (Our World in Data) times the share in health facilities (DHS surveys); the charity reaches 75% of those in small countries, 50% in medium ones and 37.5% in large ones, at a number of births per facility AIM estimates country by country from facility surveys. One master mentor can take on about {{row:assuming_that_mms_work_3_days_per_week_allow_for_travel_etc}} facilities a year.
- **Costs**: master mentors, in-house trainers and supervisors at AIM's local wage data plus 10% payroll costs; travel, lodging and food for each session; simulators that last three years; text-message mentoring (Willcox et al., 2017); and {{row:total_fixed_costs_at_scale}} a year of fixed costs (founders, seven support staff, set-up spread over five years) in every country. Costs are a year's budget at scale, in 2023 dollars.
- **Newborn deaths**: the neonatal mortality rate, 30% lower among facility births, times the share of neonatal deaths in the first week ({{row:share_neonatal_deaths_first_week}}), times the training's effect: {{row:neonatal_effect_size:evaluator}} from AIM's review of facility-based training, marked down for internal and external validity to {{row:neonatal_effect_adjusted}}.
- **Maternal deaths**: the newborn deaths averted times the country's ratio of maternal to neonatal mortality, so mothers' lives saved move in step with babies'.
- **Stillbirths during labour**: the stillbirth rate (30% lower among facility births), times the share that happen during labour ({{row:fresh_stillbirth_share}}), times a {{row:stillbirth_reduction:evaluator}} reduction marked down to {{row:stillbirth_effect_adjusted}}.
- **Timing and what would happen anyway**: the effect of a year's training lasts one year, discounted over the five years (eight in Nigeria, Pakistan and India) it takes the charity to reach scale; the chance that others bring the same training to the same facilities ({{row:chance_change_happens_anyway_per_year}} a year) plus the yearly fall in mortality from general improvements, compounded over those years, is taken off.
- **Bottom line**: each country's cost per DALY averted, averaged over eight countries as AIM's headline does (Chad and Guinea-Bissau, at $99 and $156, are left out of it). AIM's own figure is {{row:usd_per_daly_average:evaluator}} per DALY; its other cases (the countries' own figures, $16 to $76, and $25 to $99 if the charity also buys four essential medicines) are the range.

All 417 of the spreadsheet's numbers on the path to the headline reproduce in the evaluator view.

### Where we differ from Ambitious Impact

- **Newborn deaths** (changed for consistency): AIM counts {{row:dalys_per_neonatal_death:evaluator}} DALYs per neonatal death averted (years of life lost at age 0); ours is GiveWell's value of averting the death of a child under five, {{row:dalys_per_neonatal_death}} healthy years at the shared rate.
- **Maternal deaths** (changed for consistency): AIM counts 31 DALYs (the average of its years of life lost at ages 15 and 30); ours is GiveWell's value for ages 15 to 49, {{row:dalys_per_maternal_death_age_15}}.
- **Stillbirths** (changed for consistency): AIM counts a stillbirth during labour at 0.9 of a newborn death, {{row:dalys_per_stillbirth_averted:evaluator}} DALYs; ours is the site's shared value of averting a stillbirth, {{row:dalys_per_stillbirth_averted}}.
- **Discounting** (changed for consistency): AIM discounts health benefits at {{row:discount_rate_health_impact:evaluator}} a year over the years to scale; ours uses the shared discount rate.
- **Health effects beyond deaths** (our step): AIM counts deaths only (1 in the evaluator view); our view multiplies by {{row:excluded_health_effects}} for averted illness in mothers and newborns and long-term effects on surviving children, anchored on GiveWell's maternal and newborn health adjustments (3% and 10%), from no gain (survivors of birth asphyxia may be left impaired) to the +25% GiveWell applies, which AIM cites.
- **Chance of success**: AIM models the charity as if it reaches scale (a 100% chance of success, its convention for direct-delivery ideas); our view keeps that, as for the other Ambitious Impact idea estimates.
- **Value of a life**: all three death values move with the weight Your values put on a life.
- **Staff pay**: with credit by share of resources on, staff's forgone pay counts as part of the cost (staff are {{row:staff_cost_share}} of AIM's costs).
- **Thin evidence**: an idea-stage estimate with projected reach and effects gets the site's missing-data discount.
- AIM's sheet subtracts no counterfactual use of the founders' time or the funding, so there is nothing of that kind to leave out; its chance that others do the same work is kept.

### Biggest uncertainties

- **The effect size.** The cut in newborn deaths and stillbirths rests on AIM's reading of training studies, then marked down by judgment; the sheet runs no sensitivity analysis.
- **Maternal deaths are a proxy.** They are derived from newborn deaths averted through each country's ratio of maternal to neonatal mortality rather than from a measured effect on mothers.
- **Births per facility.** AIM calls it the input that drives most of the difference between countries; it comes from scattered facility surveys and is uncertain in each country.
- **Costs at scale.** The budget is built bottom-up from one Ghanaian programme; fixed costs are the same in every country, so large countries may be under-costed and small ones over-costed.
- **Medicines.** If facilities lack oxytocin, misoprostol, tranexamic acid or magnesium sulfate, the charity may need to supply them, raising the cost per year of healthy life by about a quarter on average (AIM's Estimate 2).

### What isn't modelled

- Effects on families of a mother's death, and income gains.
- Effects lasting beyond the year of training (AIM assumes none without retraining).
- Chad and Guinea-Bissau, which AIM's headline drops.

### Sources

- Ambitious Impact, [Simulation-based training for emergency obstetric and newborn care](https://research.ambitiousimpact.com/bemonc) (2026), section 6, Cost-effectiveness analysis; CC BY 4.0, Zenodo record 21850279.
- Ambitious Impact, [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/1qzLTQbqSK3VSZki6Y_nDRbJ0ArZuSpKk8ZYE9B19gvQ/edit), tabs Results table, Results, Effects, Reach, Costing, Tractability & Counterfactuals, Assumptions & Guidance (retrieved 1 December 2026).
- Willcox et al. (2017), [costing of low-dose, high-frequency training in Ghana](https://doi.org/10.1186/s12992-017-0313-x); Gomez et al. (2018), [the Ghana LDHF trial](https://doi.org/10.1186/s12884-018-1705-5).
