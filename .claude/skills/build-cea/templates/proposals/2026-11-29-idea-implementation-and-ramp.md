# Two lint gaps an idea model of a chicken technology hits (from welfare-technology-charityevals)

## 1. `implementation_adj` for a chicken change that is not a cage-free or broiler pledge

**What.** corporate-campaign's shared read `implementation_adj → @sad_factors.commitment_fulfilment_`
(src/engine/templates.ts) exempts only fish, pig and shrimp models (`noSharedRate` in src/engine/lint.ts).
A chicken change that is not a pledge of either kind (in-ovo sexing adopted by a hatchery, stunning, a
breeding change) has no shared record of pledges kept, yet the lint asks for one (medium).

**Why.** The two shared rates are Chicken Watch's and ChickenTrack's records of cage-free and Better Chicken
Commitment pledges; applying them to a hatchery's switch to in-ovo sexing would be a figure for another
quantity. The rule's own reason ("only pig, fish and shrimp pledges, with no shared record, may use a
judgment") covers this case in spirit.

**Diff (lint.ts, `noSharedRate`).** Exempt a ranged judgment also when the model's `sads_per_animal_year`
reads none of the pledge-tracked SAD facts:

```ts
const pledgeTracked = ["sad_factors.sads_per_hen_year_", "sad_factors.sads_per_broiler_"];
const tracked = [...upstream(m, "sads_per_animal_year")].some((id) =>
  (m.byId.get(id)?.factDeps ?? []).some((f) => pledgeTracked.some((p) => f.startsWith(p))));
return family === "corporate-campaign" && row === "implementation_adj" && r?.kind === "judgment" && hasRange(r.value)
  && ((species.length > 0 && species.every((s) => ["fish", "pig", "shrimp"].includes(s))) || !tracked);
```

with a lint.test.ts case (an idea on the corporate-campaign skeleton reading
`@sad_factors.sads_per_male_chick_cull_averted` and a ranged judgment passes; one reading
`sads_per_hen_year_cage_to_aviary` still fails).

## 2. `later_years_scale_share` typed in every idea model

**What.** idea-rows.json types `later_years_scale_share` as a judgment, 80% (60%–100%). With a second idea
model the shared-fact check flags the pair (medium): "one figure belongs in a shared fact".

**Why.** It is the same default for every idea (how fast a new charity grows into its full budget, anchored
on Ambitious Impact's template), so it is a shared figure.

**Diff.** Add `later_years_scale_share` to facts/new_charity.json (value, range and source as idea-rows.json
has them), make the idea row `"formula": "@new_charity.later_years_scale_share"` (an idea whose write-up plans
otherwise keeps a typed, sourced input), and repoint juvenile-fish-welfare-charityevals and
welfare-technology-charityevals at it (value-preserving; re-stamp their audits).
