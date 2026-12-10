# rights-advocacy: multi-issue organisations and stock-building harms

**What.** Two recipes for references/families/rights-advocacy.md, found building the ACLU Foundation
(models/global-health/aclu-charityevals.json).

1. **A multi-issue organisation whose accounts split by function** (legal, public education, affiliate
   support), not by issue: judged issue shares anchored on the year's donor-restricted releases and pro bono
   work by project (the only issue splits most US accounts give), each issue on the wins chain from its own
   named wins of the year (people covered × gain × years × the charity's share of co-counsel), its other
   wins as a positive `unmodelled_benefits_adj` share. Never one branch at other branches' rate.
2. **A blocked rule that would have denied a status to each year's births or arrivals** (birthright
   citizenship, a registration rule): the harm is a growing stock, cohorts accumulating until the change
   comes anyway after `@reform_speedup.<kind>` years. Child-years per yearly cohort, mid-year births,
   discounted: `(pv_annuity_due(1, r, N) - N * (1 + r) ^ (0 - N)) / (1 - 1 / (1 + r)) - 0.5 * pv_annuity_due(1, r, N)`
   with r = `$discount_rate`, N = `years_of_impact` (an increasing annuity less half a level one); never a
   level annuity, which undercounts a stock by about half at N = 5.

**Why.** Without (1) builders of large rights organisations tend to value unmodelled issues at other branches' rate (rejected in audit, Convention 12). Without (2) a stock-building
harm is valued as a flow.

**Diff** (references/families/rights-advocacy.md, after "## Pitfalls"):

```diff
+## Multi-issue organisations
+
+- Issue shares from the year's donor-restricted releases by project (ranged judgments: restricted gifts
+  follow donors, and unrestricted-only programmes don't appear), each issue on its chain where a field
+  figure exists.
+- Each issue on the wins chain from its own named wins of the year; its other wins as a positive
+  `unmodelled_benefits_adj` share; never one branch at other branches' rate.
+- A blocked rule that would deny a status to each year's births or arrivals builds a stock: count
+  child-years per cohort with the increasing annuity `(pv_annuity_due(1, r, N) - N*(1+r)^(-N)) /
+  (1 - 1/(1+r)) - 0.5*pv_annuity_due(1, r, N)`, N = `years_of_impact`.
```

Also applied in this build (not a template change): the decarceration field's figures moved from the
Brennan Center model's rows into facts/incarceration.json (`us_decline_people_per_year`,
`us_decline_policy_share`, `us_decline_advocacy_share`, `reform_field_funding_2019`,
`reform_field_spending_vs_2019`, `decarceration_crime_share`, `decarceration_rollback_share`), same values,
Brennan re-stamped; Prison Policy Initiative's `dec_*` rows (a different window and quantity) still type
their own and could read the same facts after a scoped re-audit.
