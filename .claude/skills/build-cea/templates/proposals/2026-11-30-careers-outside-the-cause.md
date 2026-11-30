# Careers placed outside the cause's charities: what stands in for forgone pay

**What.** policy-research-meta's career step (`career_change_value`, docs/normalization.md 2.8) values a
career change as the pay the person gives up, at the new employer's result per dollar. A programme that
places people in jobs outside the cause's charities (a ministry, a food company, an investor), paid in full
by the employer, gives up no pay, yet the cause gains the part of their work that serves it. Proposal: say
in templates.md (policy-research-meta, "Career changes") and in the template's `career_forgone_pay`
explainer:

```diff
- - **Career changes**: `careers_changed × career_change_value × careers_missing_data_adj`.
+ - **Career changes**: `careers_changed × career_change_value × careers_missing_data_adj`. A job outside
+   the cause's charities, paid by its employer: `career_forgone_pay` is the cause's part of the work in
+   dollars of the cause's charities' work (pay × share of the work for the cause beyond the role's other
+   likely holder × its value against a charity dollar, each a ranged judgment), at `moved_dollar_value`
+   = the cause's live figure; the employer and the person are mobilised (the step's mobiliser's share).
```

**Why.** animal-talent-placements-charityevals (build-idea-cea, 2026-11-30) needed it: read literally,
the step values such placements at nothing. The formula stays word for word (INV-12); only what its
first factor means for such jobs is written down, so the next model of placements in government or
industry (any cause) values them the same way.

**Also (idea rows).** `later_years_scale_share` (0.8, 0.6–1) is typed in every idea model from
idea-rows.json, so the preflight's shared-fact check pairs each new idea with the pilot. Make it a fact,
`@new_charity.later_years_scale_share`, read by idea-rows.json and the pilot (value-preserving, restamp).
