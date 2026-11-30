# Idea rows: later_years_scale_share as a shared fact

**What.** Move the idea row `later_years_scale_share` (idea-rows.json: a typed judgment, 0.8 from 0.6 to 1,
sourced to Ambitious Impact's CEA template, Main CEA!B21:B22) into facts/new_charity.json as
`later_years_scale_share`, and make the idea row read it:

```diff
 {
   "id": "later_years_scale_share",
-  "domain": "share",
   "section": "cost",
   "label": "Average size of years 2 to 5 against the full-size budget",
   "format": "percent",
-  "value": { "low": 0.6, "best": 0.8, "high": 1 },
-  "kind": "judgment",
-  "source": { ... },
+  "formula": "@new_charity.later_years_scale_share",
   "explainer": "The shared ramp of a new charity into its full budget (facts: new_charity.later_years_scale_share); an idea whose own write-up plans another ramp types its own, sourced."
 }
```

then re-point `juvenile-fish-welfare-charityevals` and `global-south-intervention-research-charityevals`
(both type 0.8, 0.6–1) at the fact and restamp the pilot's audit (`scripts/restamp.ts`; no result moves).

**Why.** Preflight on the second idea model flags it (medium `shared-fact`): the same figure is typed in
two models. Every idea copies the row unchanged, so each new idea adds another pair. Not done in the
idea's branch because re-pointing the pilot changes its file under a passed audit (Model-sha), and a
fact read by one model while the other types it would make the pilot fail INV-4.
