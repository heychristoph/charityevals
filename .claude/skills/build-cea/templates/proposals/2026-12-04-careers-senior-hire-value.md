# Careers: a hire's value beyond the pay given up

**What.** The site's career-change step (docs/normalization.md 2.8, src/engine/moved-money.ts
`CAREER_CHANGE_FORMULA`) values a career change as the pay the person gives up, for the years they stay,
at the employer's average result per dollar, times the share caused and the mobiliser's share. It cannot
tell a better hire from a worse one, so a programme that fills an organisation's hardest roles (senior
managers, leaders) is valued like one that fills any role at the same pay cut.

**Why.** Organisations in Animal Advocacy Careers' bottleneck surveys (2021) said they would rather have
an excellent candidate for their hardest roles than a donation of half the role's salary; a senior hire
from a food company may also bring knowledge campaigns use. `animal-senior-talent-charityevals` leaves this
route out (its `routes` and `gaps`, about a tenth of the result by a rough estimate, possibly more) because
no other careers model counts it, and counting it in one model alone would rank that model up for a
counting rule, not for its work.

**The diff (proposed).**

1. facts/meta.json: `career_hire_quality_premium_default` (a ranged judgment, about 0 for ordinary roles),
   with anchors from organisations' stated willingness to pay for top candidates by role level.
2. policy-research-meta template: an optional careers row `career_hire_quality_premium` (default the fact;
   a model of senior or hard-to-fill roles may set its own, sourced), and
   `careers_value = careers_changed * career_change_value * (1 + career_hire_quality_premium) * ...`.
   Keep `CAREER_CHANGE_FORMULA` as it is, so INV-12 still holds word for word.
3. normalization.md 2.8: one sentence; every careers model (80000-hours-charityevals,
   animal-movement-growth-charityevals, animal-talent-placements-charityevals,
   animal-senior-talent-charityevals) reads it.
