# Catastrophic risk: count only the work alumni add over whoever else would have filled their roles

**What.** The family's field-building branch values the alumni's later work as
`fb_people × fb_share_working × pv_annuity_due(1, $discount_rate, @catastrophe.field_work_years) ×
@catastrophe.cost_per_work_year` (`fb_work_dollars`). It asks whether the person would have reached the
field anyway (`fb_share_working`). It also asks whether another programme would have trained them
(`fb_counterfactual_adj`). It never asks whether the roles they later fill would have been filled as
well without them, by someone else doing much of the same work. That is displacement, the question the
careers proposal (2026-11-30-career-added-work-share.md) adds to the policy-research-meta career-change
step. That proposal names no catastrophic-risk row or model, so this file covers the family.

**Why.** It is a separate question from `fb_share_working`, which asks about the person, and from
`fb_counterfactual_adj`, which asks about substitute programmes. Every field-building model of the
family leaves it out, so adding it to one model alone would rank that model below the others for a
counting rule, not for its work (impact-routes.md section 3, "one consistent way"). The audit of
horizon-institute-for-public-service-charityevals (rounds 1 and 2, 2026-12-03) found it. There it is
about −21% of the result: the alumni stream × 0.7, in a scratch run, 1.128 → 0.895. The other models move
by the alumni stream's share of their value × (1 − the default).

**Where it applies.** The alumni stream only: `fb_work_dollars`, the work after the programme in jobs
others pay for. Two streams don't take it:
- Work during the programme, such as Horizon's `fb_placement_dollars` or MATS's `fb_research_dollars`.
  Its value share is already net of what would have happened anyway (for Horizon, the work the host
  office would have done; for MATS, the research the scholars would have done anyway).
- The proposed staff-alumni stream (2026-12-03-catastrophic-risk-staff-alumni.md). If that is applied,
  its `fb_staff_work_dollars` should take the same row, since staff also move into roles others would
  fill.

**The default.** It shares the careers default, `@meta.career_added_work_share_default`. That fact is
added by the 2026-11-30 careers proposal: a ranged judgment anchored on job markets capped by funding
against roles organisations can't fill. If this proposal is applied first, add that fact here with the
careers proposal's anchors. A model differs from the default only with a named reason. Two examples:
roles Horizon places into are often added posts that the host office does not pay for, which would mean
more added work; junior research roles at well-funded labs, filled from deep applicant pools, would mean
less.

**The diff.**

1. `templates/catastrophic-risk.json`: one row and two formulas.
   - New row after `fb_credit_share`: `fb_added_work_share`, section effect, format percent,
     `"formula": "@meta.career_added_work_share_default"`. Label: "Field-building: share of the alumni's
     later work that whoever else would have filled their roles would not have done". Explainer: "The
     shared careers figure (displacement). Replace it with a ranged judgment only for a named reason
     about the roles the alumni fill. It applies to the alumni stream only, not to work done during the
     programme."
   - `fb_deaths_averted`, `fb_future_dalys` and the fb term of `future_animal_harm`: replace
     `fb_work_dollars / 1e6 * fb_credit_share` with
     `fb_work_dollars / 1e6 * fb_credit_share * fb_added_work_share`.
   - `fb_counterfactual_adj` explainer: add "displacement in later roles is fb_added_work_share, not
     here".
2. `src/engine/templates.ts`: keep it in step. Run `scripts/gen-templates.py`, then
   `npx vitest run src/engine/templates.test.ts src/engine/lint.test.ts`.
3. `references/families/catastrophic-risk.md`: in the chain, write
   `fb_people × fb_share_working × field_work_years × cost_per_work_year × fb_added_work_share`, and add
   one line under Pitfalls: "three questions, three rows".
4. The models it touches: every catastrophic-risk model with a field-building branch. Each gets the
   row, and its own formulas change in the same way. Where a model adds terms to these formulas (a
   placement or research stream), the factor goes on the `fb_work_dollars` term only.
   - center-for-ai-safety-charityevals
   - council-on-strategic-risks-charityevals
   - govai-charityevals
   - horizon-institute-for-public-service-charityevals: drop the route "Displacing the people who would
     otherwise have filled the roles" (left out, `pending` this file) and its gaps entry.
   - institute-for-ai-policy-and-strategy-charityevals
   - johns-hopkins-center-for-health-security-charityevals
   - mats-charityevals
   - ploughshares-fund-charityevals
   - sentinel-bio-charityevals
   - Every other catastrophic-risk model (34 at 2026-12-03, `fb_people` 0) carries the template's
     field-building rows, which src/engine/templates.ts requires, so each takes the new row too, with no
     effect on its result.

   Check each model's `fb_counterfactual_adj` explainer. Where it nets displacement (none does at
   2026-12-03), move that reasoning to the new row.
5. After applying: `npx tsx scripts/rule-change.ts <rule-id> --apply <script>`, then one scoped
   verification for each model above whose result moves.
