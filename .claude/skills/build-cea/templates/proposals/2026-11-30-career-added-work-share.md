# Careers: a shared step for work added (displacement)

**What.** The site's career-change step (docs/normalization.md 2.8, src/engine/moved-money.ts
`CAREER_CHANGE_FORMULA`) is forgone pay × years × employer value × share caused × mobiliser's share. It
doesn't ask whether the job would have been filled as well without the person. Under the forgone-pay
valuation a displaced candidate gives up the same pay, so a career change into a job that would have
been filled anyway adds nothing. `animal-movement-growth-charityevals` asks it in its own row
(`jobs_added_share`, 30%, 10% to 70%); `80000-hours-charityevals` doesn't. That is two ways (audit-r1
finding 9 of animal-movement-growth-charityevals).

**Why.** It is a separate question from the share caused (would the person have made the change), and
it applies to every careers model.

**The diff.**

1. facts/meta.json: `career_added_work_share_default` (domain share, a ranged judgment with its anchors:
   job markets capped by funding against roles organisations can't fill), read by models without their
   own figure.
2. policy-research-meta template: a careers row `career_added_work_share = @meta.career_added_work_share_default`,
   and `careers_value = careers_changed * career_change_value * career_added_work_share * careers_missing_data_adj`.
   Keep `CAREER_CHANGE_FORMULA` as it is, so INV-12 still holds word for word.
3. normalization.md 2.8: one sentence on the step; INV-12 requires it on the path of any careers model.
4. 80000-hours-charityevals: its own judgment (AI safety roles are often hard to fill, so higher than
   animal advocacy's junior roles). animal-movement-growth-charityevals: rename `jobs_added_share`.
