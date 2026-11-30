# Idea rows: later_years_scale_share as a shared fact

**What.** Move the idea row `later_years_scale_share` (build-idea-cea references/idea-rows.json; 0.8,
from 0.6 to 1, anchored on Ambitious Impact's CEA template of its 2026 idea reports, Main CEA!B21:B22) into
facts/new_charity.json as `later_years_scale_share`, and make the idea row a formula reading it:

```diff
   {
     "id": "later_years_scale_share",
-    "domain": "share",
     "section": "cost",
     "label": "Average size of years 2 to 5 against the full-size budget",
     "format": "percent",
-    "value": { "low": 0.6, "best": 0.8, "high": 1 },
-    "kind": "judgment",
-    "source": { ... },
+    "formula": "@new_charity.later_years_scale_share",
     "explainer": "The shared ramp-up of a new charity's budget (facts: new_charity.later_years_scale_share) ..."
   }
```

Then `juvenile-fish-welfare-charityevals` and `breeding-for-welfare-charityevals` (and any later idea) read
it; the pilot is re-stamped (no value moves).

**Why.** Preflight on breeding-for-welfare-charityevals (2026-11-29) reports a medium `shared-fact`
finding: the same typed judgment (0.8) in two idea models. It is the same quantity in every idea (how fast
a new charity grows into its full budget), "unless the idea's write-up plans otherwise", so it belongs in
facts/ like the other new-charity figures, not typed per model. Not changed on the idea branch because the
pilot model is audited and passed: editing it there would move its audit fingerprint, and other idea
branches built at the same time carry the same row.
