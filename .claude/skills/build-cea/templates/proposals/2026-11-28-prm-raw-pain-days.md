# Proposal: a raw pain-day path for animal campaigns without a SADs figure (policy-research-meta and corporate-campaign)

**What.** Let policy-research-meta models in `ced` name their per-dollar rows `pain_days_per_dollar` /
`pain_days_per_donor_dollar` (as companion-animals does) when the days are counted directly in each animal,
and give corporate-campaign the same raw path for company commitments on species with no Ambitious Impact
SADs figure (fur-farmed mink and foxes, exotic-skin reptiles and ostriches, angora rabbits, glue-trapped
rodents, laboratory animals).

**Why.** PETA's campaigns (peta-charityevals, 2026-11-28) win company and government commitments for
laboratory, fur-farmed, trapped and captive wild animals. corporate-campaign requires `sads_per_animal_year`
to read `@sad_factors.sads_per_*` (high severity) and the shared fulfilment rates, none of which exists for
these changes, so the model went to policy-research-meta. There `perDollarIds` forces `sads_per_dollar` /
`sads_per_donor_dollar`, and INV-3's "days built from SADs" check matches the word "sads" in those ids, so
the raw species template (`pain_days_<s> * @welfare_ranges.<s>_vs_chicken`) trips it: a waiver
(`INV-3 peta-charityevals ced_other rp switch`) records the false positive.

**The diff.**

- `src/engine/templates.ts` `perDollarIds`: for `policy-research-meta` with unit `ced`, accept
  `pain_days_per_dollar` / `pain_days_per_donor_dollar` when the model's `output.native.unit` is
  `pain days` (keep `sads_*` otherwise).
- `src/engine/invariants.ts` INV-3 "rp switch": skip rows whose upstream SAD-looking id is the family's
  per-dollar row when `output.native.unit` is `pain days` (or, after the rename above, nothing to skip).
- `references/families/corporate-campaign.md`: a section "Species with no SADs figure": reach in animals
  (or animal-years) per year, `pain_days_per_animal` a ranged judgment on Ambitious Impact's pain scale,
  pledges kept a ranged judgment (no shared record), the species step's raw template; and in
  templates.ts make the `sads_per_animal_year` read optional when the model declares a raw species.
- Then drop the waiver and rename peta-charityevals' `sads_per_dollar` / `sads_per_donor_dollar`.
