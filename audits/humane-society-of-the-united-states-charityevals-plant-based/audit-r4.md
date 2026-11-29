# Audit: humane-society-of-the-united-states-charityevals-plant-based, round 4
Result: 13.74 ced/$ = 1.568e-3 years of healthy life per 1,000 dollars (range 1.436e-4 – 9.890e-3, 1% of draws at or below zero, as audit-model prints them: the page's); cause median 1.517e-4 (×10.3). Verdict: pass (no open high or medium).
Model-sha: 70b8de58d47bd78f79df8eb04b88f68ba045908a5f7983a08c4a9c52cd61dc3b
Rules: 0.5.1
Scope: unchanged from rounds 1 to 3 (2025 plant-based food service work; $3,296,556 × 1.448 = $4.77m; 160.6m US and 2.3m foreign meals a year). Scoped verification of round 3's medium and the changes made for it (`git diff d3be6f5b ef163549`), no full re-audit.
Preflight: pass (run in this round on ef163549: no blocking line; the two generated/ lows remain, cleared by `npx tsx scripts/summaries.ts`).
Previous round: #1 (medium, write-up misstated the result's composition) resolved.

| # | Previous | Status | Evidence |
|---|---|---|---|
| 1 | medium, the charity write-up said the plant-based result was "most of it from the greenhouse gases … then the eaters' health and the animals" | resolved | Paragraph 1 of writeups/humane-society-of-the-united-states-charityevals.md now reads "most of it from the eaters' health and the greenhouse gases of the meat no longer produced, a small part from the animals", the wording round 3 proposed. It matches the composition at the defaults (eaters' health 6.84 of 13.74 ced/$, 50%; tonnes 6.17, 45%; animals 0.72, 5%), which the changes leave as they were: the model's sha and result are unchanged (1.568e-3). No comparison with other charities or a median (the lint's `comparison` code). |

Round 3's lows, both addressed by the builder (not reopened, recorded for the history):
- #2 (audit history): the "checked" paragraph now describes round 2 (plant-based: 3 medium, 1 low; main and farm: pass, 3 low) and round 3. Accurate against audit-r2 and audit-r3.
- #3 (`@diet.meat_health_lag_years` anchor): the explainer in facts/diet.json now splits the burden between type 2 diabetes and heart disease (GBD 2021: 6.1 million DALYs of diabetes from processed meat) and colorectal and breast cancers (2.41 million DALYs of breast cancer from red meat), the figures round 3 checked in PMC12518099. Only the explainer changed: the value stays {2, 8, 15}, so the plant-based and GFI results are unchanged, and the GFI model's receipt (r5) still matches its model.

New findings from the changes: none.

Receipts of the related models, checked against `npx tsx scripts/audit-receipt.ts <id>` on ef163549:

| Model | Latest receipt | Model-sha in receipt | Matches |
|---|---|---|---|
| humane-society-of-the-united-states-charityevals | audit-r2 | 4ecae2a0…3af3146 | yes |
| humane-society-of-the-united-states-charityevals-farm-animals | audit-r2 | 525c9134…ac24f44 | yes |
| aspca-charityevals | audit-r6 | 589aebe9…1a33c57 | yes |
| aspca-charityevals-farm-animals | audit-r5 | f2dd659d…5995a23 | yes |
| dogs-trust-charityevals | audit-r5 | f804676a…c33a331 | yes |
| dogs-trust-charityevals-rabies | audit-r3 | d0c78fe4…b3c4 | yes |
| good-food-institute-charityevals | audit-r5 | 0ee05487…0f8f26d | yes |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `@diet.meat_health_lag_years` (explainer figures) | Europe PMC, PMC12518099 | verified in round 3 | 6.1 million DALYs of T2DM from processed meat, GBD 2021; not re-fetched, the numbers are as round 3 quoted them |

## Drivers
Unchanged from round 3 (no value changed): `$mobiliser_share` (2.61e-4 – 5.23e-3), `$win_years_counted` (3.39e-4 – 4.79e-3), `$missing_data_discount` (3.14e-4 – 3.14e-3), `health_dalys_per_kg_meat` (judgment, 5.27e-4 – 4.95e-3), `@next_dollar.humane_society_of_the_united_states` (estimate, 6.18e-4 – 2.95e-3). The ×10.3 gap to the cause median comes from the tonnes and health bridges the rules require, as round 3 found. What would most improve the model: a sample of the 2025 commitments with the meals each serves and what they replace.
