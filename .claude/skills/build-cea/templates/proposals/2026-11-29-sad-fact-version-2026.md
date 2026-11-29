# Proposal: register the 2026-basis SADs facts in SAD_FACT_VERSION

**What.** Add the new facts/sad_factors.json figures on the 2026 basis (intensity-weighted days, no species
weight) to `SAD_FACT_VERSION` in src/engine/templates.ts, so the lint checks that every `ced_*` row
downstream of them divides by `@aim_sads.<s>_2026`:

```ts
  "sad_factors.sads_per_lab_rodent_2026": "2026",
  "sad_factors.sads_per_lab_covered_animal_year_2026": "2026",
  "sad_factors.sads_per_lab_primate_year_2026": "2026",
  "sad_factors.sads_per_fur_animal_not_farmed_2026": "2026",
  "sad_factors.sads_per_fibre_skin_animal_2026": "2026",
```

**Why.** PETA's policy and corporate models (2026-11-29) read them, following corporate-campaign's rule that a
missing SADs figure goes into facts/sad_factors.json; without the entries the version check silently skips
them. The models already use the 2026 template (`@aim_sads.other_2026`, `dog_2026`, `pig_2026`). Also
`production_response_milk` (0.56) could be read by every dairy path (GFI's dairy meals still take 0.76; a
result change there, so a rule change, not done in this build).
