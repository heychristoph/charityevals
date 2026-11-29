# companion-animals: a won-reform path that reads the next-dollar figure

**What.** Let a companion-animals model carry campaign branches (puppy-mill ordinances, dog meat bans,
declawing and fur bans, wildlife and animal-testing laws) as past averages that take the charity's
`@next_dollar.<charity>` figure, while its care branches stay priced per animal.

**Why.** Charities such as the ASPCA and Humane World for Animals (formerly the Humane Society of the
United States) run care (unit cost) and campaigns (past averages of what a year's spending won) from
the same budget. The family allows only `unit_cost` (src/engine/templates.ts: no `altBasis`), and
INV-18 forbids a unit-cost model from reading `marginal_vs_past_average`, so their campaign branches
are counted at the past average, while the same kind of win in a corporate-campaign or
policy-research-meta model is cut to the next dollar's value (about a third to a half). Splitting
the campaigns into a separate model doesn't work either: policy-research-meta with unit `ced` names
its rows `sads_per_dollar`, which a raw pain-day chain (dogs, wild and laboratory animals, no
Ambitious Impact SADs figure) can't honestly fill.

**Diff (sketch).**

- src/engine/templates.ts: `"companion-animals": { altBasis: ["past_average"], ...spec(...)}`, or
  better a per-branch rule: rows `<b>_attribution_share` with `"credit": "win"` must be multiplied by a
  row `<b>_marginal_vs_past_average` reading `@next_dollar.<charity>` (with `published: 1`).
- src/engine/invariants.ts INV-18: a unit-cost model may read the next-dollar figure on the path of
  its `credit: "win"` branches only.
- templates/companion-animals.json and references/families/companion-animals.md: a `pol_` example
  branch with `pol_marginal_vs_past_average`.
- Then humane-society-of-the-united-states-charityevals (branches pm, dm, fur, wl, tst, dc) and
  aspca-charityevals (pol) add the row.
