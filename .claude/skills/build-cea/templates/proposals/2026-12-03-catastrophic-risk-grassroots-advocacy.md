# catastrophic-risk: grassroots advocacy (organisers, volunteers, protest evidence)

From the PauseAI Global and PauseAI UK builds (pauseai-global-charityevals, pauseai-uk-charityevals).

## What

1. **Field-building for organisers.** The skeleton's `fb_work_dollars` values every added work-year at
   `@catastrophe.cost_per_work_year` ($250k, a researcher's or policy professional's cost). A movement's
   chapter-building trains organisers and campaigners whose work costs far less. Add to the family doc
   (Shared figures, Pitfalls): "People trained for organising or campaigning: `fb_work_dollars` reads
   `@catastrophe.organiser_cost_per_work_year` ($90k, 50-140k) and `fb_evidence_adj` the branch's advocacy
   multiplier, since their later work is advocacy, not a typical project."
2. **Volunteers in advocacy branches.** Convention 2 puts volunteers' unpaid hours in the co-funders'
   denominator. In an advocacy branch whose multiplier is judged per dollar of all the work's resources
   (as the shared protest multiplier must be, to be read by charities with different volunteer ratios),
   two rows carry it: `resources_per_dollar = (spend + volunteer_value) / spend` on the evidence side and
   `volunteer_credit_share = spend / (spend + volunteer_value)` on the attribution side; they cancel by
   design. Add to the family doc: "A grassroots branch's multiplier is per dollar of all resources; the
   volunteers' value enters both sides (resources_per_dollar, volunteer_credit_share) and nets out."
3. **Shared advocacy figures** (added to facts/catastrophe.json in this build):
   `grassroots_protest_evidence_adj` (0.5, 0.1-1.5; Dickens 2025, Social Change Lab) and
   `grassroots_backlash_share` (-8%, -35% to 0), read by every model of grassroots protest work on AI
   risk through `protest_evidence_adj` and a side-effect row `backlash_harm_share` in `outcome_total`.

## Why

Without (1), one organiser trained would count as $250k a year of typical work, overstating a movement's
chapter-building by about 2.8 times. Without (2), a builder either double counts volunteers (a per-own-dollar
multiplier that already reflects their work, and no attribution) or drops them from the rule. Without (3),
each advocacy build would type its own protest multiplier.

## The diff

- `references/families/catastrophic-risk.md`, Shared figures table: three rows for
  `organiser_cost_per_work_year`, `grassroots_protest_evidence_adj`, `grassroots_backlash_share`.
- Pitfalls: the two sentences in (1) and (2).
- No template row changes: the rows live in the two models (`protest_share`, `protest_evidence_adj`,
  `lobbying_evidence_adj`, `advocacy_evidence_adj`, `volunteer_hours`, `volunteer_hour_value`,
  `volunteer_value`, `resources_per_dollar`, `volunteer_credit_share`, `coorganiser_share`,
  `backlash_harm_share`) and could be copied as an optional block if more grassroots charities are built.
