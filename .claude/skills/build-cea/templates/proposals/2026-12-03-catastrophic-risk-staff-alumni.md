> Withdrawn 2026-12-10 (owner): staff alumni are not counted for any charity (docs/normalization.md, rule no-staff-alumni).

Status: adopted 2026-12-09 with own-mix valuation and cap (owner decision: "count them only at a small cap").
Changes from the text below, which is kept for its reasoning: (1) alumni are valued at the charity's OWN mix
of areas and misuse split, not the field's (`field_ai_misuse_share` is not added; the field mix produced the
+1,000% to +3,700% outliers); (2) the route is capped: `alumni_value = min(uncapped, alumni_cap_share ×
the model's value before the route)`, `alumni_cap_share` 0.3 (0.1 to 0.5, judgment), expected size +10% to
+50%; (3) the uplift share `fb_staff_share_working` stays 0.10 (0.03 to 0.25) and is the counterfactual
uplift only; the later work itself is credited to the next employer's model; (4) only the missing-data
step and `mobiliser_share` (the later employers pay for the work, as for fellows; INV-22) are applied to the
alumni's value, the charity's evidence, counterfactual and attribution steps describe its own work
(counterfactual is already the uplift); (5) the row ids are in
templates/catastrophic-risk.json (`fb_staff_*`, `fb_years_until_effect`, `fb_wait_discount`,
`alumni_value_uncapped`, `alumni_cap_share`, `alumni_value`, `alumni_share`, `outcome_before_alumni`;
`outcome_total` now adds the capped value). Applied on 9 December 2026 to the running research and
policy organisations; the idea models follow in their own reworks.

# Catastrophic risk: count staff who go on to other AI-safety jobs, in every research organisation's model

**What.** The family's field-building branch (`fb_people × fb_share_working × field_work_years ×
cost_per_work_year`) counts only people a charity trains in a programme meant for it (fellowships,
courses: MATS, GovAI, IAPS, CAIS, Ploughshares, the Council on Strategic Risks, Johns Hopkins, Sentinel
Bio). No model counts the organisation's own **staff** who later do AI-safety or biosecurity work
elsewhere (a frontier lab's safety team, an AI security institute, another evaluator). Every charity
model of a research organisation sets `fb_people` 0: METR, Redwood Research, Epoch AI, MIRI, FAR.AI,
the Centre for Long-Term Resilience, SecureBio, Blueprint Biosecurity, IBBIS, the Federation of American
Scientists and the nuclear groups. So do the ten Tailwind idea models (ai-character-evaluator,
misleadingness-evaluations, secret-loyalties-investigations, rogue-incident-detection,
ai-incident-investigations, threat-modeling-institute, frontier-capabilities-observatory,
frontier-lab-accountability, independent-ai-auditors, state-of-ai-risk-report).

**Why.** The steelman route audit of the Tailwind ideas (2026-12-03) found this a missed route in all
ten. Sized with the two corrections of audit round 3 (people from the full cost of a work-year; alumni
valued at the field's typical mix of work, below), it is +7% to +1,800% of each result (sizes below). It
is large because the field-work branch takes evidence × counterfactual × attribution (0.09 to 0.34
before the mobiliser's share) and the field-building branch doesn't, and because Rethink Priorities'
typical misuse project cuts survivable catastrophes about 450 times more per dollar than its
misalignment one: valued at the field's 10% of misuse work, alumni of an all-misalignment charity are
worth about ten times a dollar of its own work. So the route outweighs the modelled result in the three
ideas whose work is all misalignment (character evaluator, misleadingness, secret loyalties), and would
in the running misalignment organisations too (METR, Redwood Research, MIRI); in the ideas whose value
is mostly misuse it is small (+7% to +22%). Adding it to the ideas alone would rank them above the running research organisations for a
counting rule, not for their work (impact-routes.md section 3, "one consistent way"). So each idea keeps
the route `left-out`, with its size, and `pending` this file.

**The anchor, and its weakness.** GovAI Annual Report 2025, pp. 11–12
(https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf): "about 60% of our alumni have settled into a
longer-term role in AI governance a year after their fellowship ended"; GovAI's alumni survey credits the
fellowship with about a third of their later impact, which govai-charityevals uses as
`fb_share_working` 0.17. Weaknesses, all of which point lower for staff:
- it is a **fellowship**'s alumni, selected from 18,000 applicants for 81 places to launch careers, not
  staff of a research nonprofit, most of whom are hired from the field already and would work in it
  anyway;
- the third is self-reported by the alumni, with response bias;
- no source measures what a job at a small research nonprofit adds to a person's later work against
  their other options. The share for staff is therefore a judgment, set well below GovAI's: 0.10
  (0.03 to 0.25).

**The diff.**

1. `templates/catastrophic-risk.json`: three rows and one changed formula.
   - `fb_staff_years_per_person` {low 1.5, best 2.5, high 4}: the average years a person spends inside
     the counted span (a judgment; staff turnover at small nonprofits, about 2 to 4 years).
   - `fb_staff_people = program_expenses / @catastrophe.cost_per_work_year / fb_staff_years_per_person`
     (× `scale_share_if_running` in an idea model): the people employed over the span. No staff-pay
     share: `cost_per_work_year` is the full cost of a work-year in the field (the field's spending over
     its full-time researchers), so programme spending over it is already the work-years employed;
     taking the staff-pay share as well would cut it twice (audit round 3).
   - `fb_staff_share_working` {low 0.03, best 0.10, high 0.25}: the share of their later field work-years
     the job adds (the anchor above).
   - `fb_years_until_effect` {low 2, best 4, high 7} and `fb_wait_discount = (1 + $discount_rate) ^ -fb_years_until_effect`:
     alumni leave years after the gift; the current fb rows have no wait (also right for fellows, who
     start a year or so later: 1 there).
   - `fb_staff_work_dollars = fb_staff_people * fb_staff_share_working * pv_annuity_due(1, $discount_rate, fb_work_years) * @catastrophe.cost_per_work_year * fb_wait_discount`
     (a stream of its own; `fb_work_dollars` stays the fellows' and keeps no wait, or 1 year).
   - `fb_staff_deaths_per_million` and `fb_staff_future_per_million`: the template's
     `ai_deaths_per_million` and `ai_future_per_million` formulas with `@catastrophe.field_ai_misuse_share`
     in place of `ai_misuse_cost_share`. Alumni go to other employers (labs' safety teams, AI security
     institutes, other evaluators), so their later work is valued at the field's typical mix of misuse
     and misalignment work, not the charity's own (audit round 3). Fellows keep the charity's own mix
     where a model already counts them (MATS, GovAI), since their programmes choose the area.
   - `fb_deaths_averted = (fb_work_dollars * fb_deaths_per_million + fb_staff_work_dollars * fb_staff_deaths_per_million) / 1e6 * fb_credit_share * pv_annuity_due(1, $discount_rate, years_of_impact)`,
     and `fb_future_dalys` the same with the future rows.
   - `fb_cost_share` stays as it is: training on the job is a by-product, no spending is split off.
     `fb_share_working` and `fb_staff_share_working` are net gains, so no separate harm for talent
     drawn away from other organisations.
2. `facts/catastrophe.json`: a new shared figure, `field_ai_misuse_share` {low 0.03, best 0.10, high 0.25}
   (share, judgment): of the AI-safety field's work, the share aimed at misuse in the family's sense.
   Anchor: MATS's scholars by mentor track, the field's largest training programme and so the nearest
   measure of where the field's people work (Winter 2024-25, https://www.lesswrong.com/posts/LvswJts75fnpdjAEj/mats-mentor-selection:
   oversight and control 31%, interpretability 23%, evaluations 22%, agency 13%, governance 10%), with
   about half of evaluations aimed at misuse: about 10%, as mats-charityevals judges. Cross-check: the
   site's running AI-safety organisations range from 0 (METR, Redwood Research, MIRI) and 3% (Epoch AI)
   to 20% to 28% (GovAI, IAPS, the Centre for Long-Term Resilience, the Center for AI Safety, FAR.AI),
   so 3% to 25%. The result of every model counting staff alumni moves almost in proportion to it where
   the charity's own work is misalignment.
3. `families/catastrophic-risk.md`, the chain's field-building line: "people trained (fellows, scholars)
   and staff who go on (`fb_staff_people`, every research or policy organisation; 0 only for a funder or
   regrantor, whose staff do no field work)".
4. Apply to every model above in one wave, then re-run `scripts/audit-model.ts` on each. Models that
   already count fellows add their staff separately (different people). In the ten idea models, the
   route `Staff who go on to other AI-safety jobs` becomes `modelled` with the rows; in
   independent-ai-auditors and ai-incident-investigations, the 3% their catch-all held for assessors
   and staff (taken out on 2026-12-03 so the route is counted nowhere yet) is replaced by the branch.

**Sizes found (quick estimates at each idea's current values, redone 2026-12-03 after audit round 3:
people = programme spending ÷ $250k ÷ 2.5 years × the running scale; 10% of later work-years added; a
four-year wait; valued at the field's 10% misuse share; in brackets the work-years added and the
misuse share both at their low or both at their high ends, then the size at the charity's own mix).**
ai-character-evaluator +1,800% (+200% to +11,000%; own mix +170%), misleadingness-evaluations +1,300%
(+140% to +7,400%; +120%), secret-loyalties-investigations +570% (+63% to +3,400%; +54%),
rogue-incident-detection +66% (+7% to +390%; +66%), ai-incident-investigations +61% (+7% to +360%; +61%),
threat-modeling-institute +59% (+6% to +350%; +89%), frontier-capabilities-observatory +22% (+2% to
+130%; +67%), frontier-lab-accountability +18% (+2% to +110%; +58%), independent-ai-auditors +15% (+2% to
+91%; +42%), state-of-ai-risk-report +7% (+1% to +42%; +54%). The first round's sizes (+25% to +103%)
took the staff-pay share (×0.6) and the charity's own mix. The running charities were not sized; at the
field's mix the share is largest where the charity's own work is all misalignment.

**Six more idea models wait on it** (PR 76, sized 2026-12-03 the same way, with each model's `routes` entry
`pending` this file): oversight-of-cot-monitorability +1,400% (+150% to +8,300%), robot-ai-safety-evaluations
+430% (+47% to +2,500%), government-ai-watchdog +390% (+43% to +2,300%), reliability-tracker +280% (+31% to
+1,650%), ai-company-ratings-agency +110% (+12% to +650%), ai-risk-forecasting-service +43% (+5% to +250%;
its field-building rows already hold a funders' informed-money branch, so the staff stream goes beside it).
