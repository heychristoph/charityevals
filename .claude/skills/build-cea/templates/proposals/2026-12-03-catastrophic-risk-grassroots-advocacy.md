# catastrophic-risk: grassroots advocacy (organisers, volunteers, protest evidence)

From the PauseAI Global and PauseAI UK builds (pauseai-global-charityevals, pauseai-uk-charityevals), with
the fixes of their first audit round.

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
   volunteers' value enters both sides (resources_per_dollar, volunteer_credit_share) and nets out.
   In the field-building branch, volunteers who train or support the people counted are co-funders in
   `fb_attribution_share_shared`, at the local wage:
   `cost_total * fb_cost_share / (cost_total * fb_cost_share + fb_volunteer_hours * volunteer_hour_value) * fb_trainer_share`.
   Trainees' own hours are never a resource (they are the beneficiaries')."
3. **Shared advocacy figures** (added to facts/catastrophe.json in this build):
   `grassroots_protest_evidence_adj` (0.5, 0.1-1.5; Dickens 2025, Social Change Lab) and
   `grassroots_backlash_share` (-8%, -35% to 0), read by every model of grassroots protest work on AI
   risk through `protest_evidence_adj` and a side-effect row `backlash_harm_share` in `outcome_total`.
4. **Only new roles in `fb_share_working`.** Add to Pitfalls: "`fb_share_working` counts only people
   trained in the year who take up paid or full-time roles they did not already hold and would not
   otherwise have taken. Posts moved between related organisations' payrolls, roles the charity itself
   fills within the year (its own spending) and people already doing the work are not new roles. Anchor it
   on a published follow-up of trainees (a course's alumni outcomes), never on another model's judgment."
5. **One credit split across a federation's layers.** When two modelled organisations train the same
   people in turn (a federation and its national chapters), their `fb_credit_share`s must not credit more
   than all of one person's later work. Add to Pitfalls: "Where two models' training reaches the same
   people, give the other trainers (courses, other campaigns) their share first, then split the rest half
   and half between the layers; each model weights the shared and unshared people by its own overlap, and
   both write-ups state the split." The PauseAI builds use 0.2 for others, 0.4 per layer for a shared
   person (sum 0.8), 0.8 for an unshared one: PauseAI Global 0.6 (about half its 2025 organisers shared),
   PauseAI UK 0.65 (about a third of its year's organiser-years shared).
6. **Wait before trained people's work acts.** The skeleton's `fb_deaths_averted` and `fb_future_dalys`
   (and the fb term of `future_animal_harm`) count the alumni's work from year 0, while the field work
   waits `*_years_until_effect`. Add two rows to the template's field-building block:
   `fb_years_until_work` (judgment; the PauseAI builds use 1, 0.5-2) and
   `fb_wait_discount = (1 + $discount_rate) ^ -(fb_years_until_work + ai_years_until_effect)` (the area's
   wait for an AI branch), and multiply all three fb terms by `fb_wait_discount`.
7. **The alumni's own misuse share.** `fb_deaths_per_million` and `fb_future_per_million` read the year's
   `ai_misuse_cost_share` through `ai_*_per_million`, so a misuse strand of the year's own work (PauseAI
   UK's Bill amendments, 1%) would carry into years of later work it does not reach. Add to Pitfalls:
   "When the year's misuse share is not the alumni's, add `fb_misuse_share` and write the fb per-million
   rows as the `ai_` formulas with it in place of `ai_misuse_cost_share`." PauseAI UK uses 0 (0–3%).

## Why

Without (1), one organiser trained would count as $250k a year of typical work, overstating a movement's
chapter-building by about 2.8 times. Without (2), a builder either double counts volunteers (a per-own-dollar
multiplier that already reflects their work, and no attribution) or drops them from the rule, and in the
field-building branch the unpaid trainers' share goes to the charity. Without (3), each advocacy build would
type its own protest multiplier. Without (4), staff moved between payrolls count as people the training
produced, and their work-years count again in the employer's own model. Without (5), two models each give
their own layer 80% and credit 1.6 of one career. Without (6), the alumni's identical work escapes the
discount every other wait takes (docs/normalization.md section 2); in the PauseAI Global build it is about −5% (−10% before the other round-1 fixes).

## Questions for the owner

- Is (2) the family's one rule for every per-dollar branch with co-funders? Other catastrophic-risk models
  cut credit for partners' resources (for example an `*_attribution_share_shared` of 0.55 for a campaign
  whose partners work under its banner) without adding those resources to the per-dollar effect. One way
  should hold for all.
- Should field-building alumni whose work acts through governments take `$mobiliser_share` twice
  (normalization.md 2.24, "chains compound")? The template takes it once, family-wide.
- Should an employer's model take 1 − `$mobiliser_share` on the share of its staff-years that a modelled
  trainer counts (normalization.md 2.24)? No model on the site does today.
- `leverage_funging_adj` carries 0.85-1.05 in every model of the family while its explainer says the
  question is asked in the next-dollar figure; a point 1 for the whole family would ask it once.
  The PauseAI models keep the family's range until the owner decides, so the ranges stay comparable.
- `organiser_cost_per_work_year` rests on two organisations' own pay (PauseAI UK's jobs page and Manifund
  budget, PauseAI Global's staff rate). A sector pay survey for campaigners would be a broader anchor; none
  could be read when this was built (CharityJob's salary report refuses automated access; the ONS publishes
  no median for officers of non-governmental organisations).

## The diff

- `references/families/catastrophic-risk.md`, Shared figures table: three rows for
  `organiser_cost_per_work_year`, `grassroots_protest_evidence_adj`, `grassroots_backlash_share`.
- Pitfalls: the sentences in (1), (2), (4) and (5).
- `templates/catastrophic-risk.json`: add `fb_years_until_work` and `fb_wait_discount` after
  `fb_credit_share`; append `* fb_wait_discount` to `fb_deaths_averted`, `fb_future_dalys` and the fb term
  of `future_animal_harm` (6). Optional block for advocacy charities: `fb_volunteer_hours`,
  `fb_trainer_share` and the `fb_attribution_share_shared` formula in (2).
- No other template row changes: the grassroots rows live in the two models (`protest_share`,
  `protest_evidence_adj`, `lobbying_evidence_adj`, `advocacy_evidence_adj`, `volunteer_hours`,
  `volunteer_hour_value`, `volunteer_value`, `resources_per_dollar`, `volunteer_credit_share`,
  `coorganiser_share`, `backlash_harm_share`) and could be copied as an optional block if more grassroots
  charities are built.
