# Policy, research and meta: count careers a research organisation moves through its contracts and workshops

**What.** The family's careers branch (`careers_changed × career_change_value × careers_missing_data_adj`)
is counted only where a charity runs a programme meant to move people into high-impact work (80,000
Hours, Ambitious Impact's research fellowship, animal-senior-talent, animal-talent-placements,
animal-movement-growth). Every research or policy organisation sets `careers_changed` 0, even where people
it pays, trains or convenes later move into its field's work: Rethink Priorities (all three models; "30+
early-career researchers" trained or advised), the Center for Global Development ("its alumni's later
careers ... not counted"), LEEP, LaBRI, Lead Research for Action, CEARCH, CSF, IGN, ARMoR,
animal-welfare-academic-research and foundational-animal-welfare-research (early-career welfare
scientists in the side effects), global-south-intervention-research, ai-animals-field-coordination,
agi-animal-welfare-forecasting and the AI-first think tanks. The animal-welfare idea
wild-animal-welfare-technology would count engineers, data scientists and ecologists it contracts or
meets at its workshops who move into wild animal welfare work.

**Why.** The steelman route audit (2026-12-03) of wild-animal-welfare-technology sized this route at
about 23% of that idea's result (1.5 careers over five years, 0.3 to 5, at the site's career step, with
the one shared success step), and the idea model briefly counted it. Its audit (audit-r4, finding 1)
found that this ranks the idea above the family's running research organisations for a counting rule,
not for its work (impact-routes.md section 3, "One consistent way still wins"). So the idea keeps
`careers_changed` 0 and the route `left-out`, with its size and `pending` this file.
The catastrophic-risk family has the same gap for staff (2026-12-03-catastrophic-risk-staff-alumni.md);
this proposal is its policy-research-meta counterpart, and covers contractors and workshop participants
as well as staff.

**The anchor, and its weakness.** No source counts the careers a research organisation moves by
contracting or convening people. The nearest are self-reports: Rethink Priorities' "30+ early-career
researchers" trained or advised (its own count, with no share who moved or would not have anyway) and
GovAI's alumni survey (about 60% of fellows in AI governance a year on, about a third credited to the
fellowship: 2026-12-03-catastrophic-risk-staff-alumni.md). Both are programmes or staff chosen for the
field; contractors and workshop participants are further from it. So the rate is a judgment, well below
a fellowship's.

**The diff.**

1. `templates/policy-research-meta.json`: two rows and a changed `careers_changed` default.
   - `careers_people_reached` {formula}: people the organisation pays (staff and contractors) or
     convenes (workshops, advisory groups) over the years counted, from its own counts; in an idea model,
     its budget's staff and contract lines over a cost per person-year, × `scale_share_if_running`.
   - `careers_moved_share` {low 0.005, best 0.02, high 0.06}: the share of them who move into the field's
     high-impact work because of it (a judgment from the anchors above, well below GovAI's fellows).
   - `careers_changed = careers_people_reached * careers_moved_share` for every research or policy
     organisation; 0 only for a funder, evaluator or regrantor that pays and convenes no one outside its
     own staff's grant work, with a line saying so.
   - `careers_value` takes the one shared success step in idea models (`× success_adj`), as
     wild-animal-welfare-technology's already does, and the work-added step if
     2026-11-30-career-added-work-share.md is applied first.
2. `references/templates.md`, the Career changes line: "counted for every research or policy
   organisation (people paid or convened × the share moved), not only careers programmes".
3. Apply in one wave to every model of the family listed above (and to any whose explainer says careers
   are 0 because the charity "runs no careers programme"), then re-run `scripts/audit-model.ts` on each.
   Salaries are never also counted as money moved. In wild-animal-welfare-technology, the route
   "Technologists and scientists move into wild animal welfare work ..." becomes `modelled` again with the
   rows, and its 1.5 (0.3 to 5) is restated as people reached × the shared share.

**Sizes found (quick estimates, 2026-12-03).** wild-animal-welfare-technology about +23% of its result.
The running charities were not sized; the share there depends on how much each one's main branch is cut.
