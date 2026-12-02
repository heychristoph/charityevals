# Audit: ai-diet-coach-charityevals, round 3
Result: 6.182 ced/$ = 0.0007057 years of healthy life per 1,000 dollars (range 0.000–0.006630, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 0.0002199 (×3.21). Verdict: pass.
Model-sha: ee51b286dcd84ae6b023d0c3a745de703a253d819dcc9ae53eb45c9f427924d0
Rules: 0.5.11
Scope: a scoped verification of commit 020039c5, "ai-diet-coach: fix audit round 2". It covers round 2's two mediums, the changes made for them, and any new high or medium those changes introduced. It also covers the new shared fact `@diet_effects.seafood_net_kg_co2e_per_kg` (source, range, INV-4) and whether good-food-institute-charityevals, which now reads it, is unchanged. The programme is unchanged: the US AI-coached 30-day plant-based challenge, years 2–5 cohorts, `theoretical`.
Preflight: pass (the given preflight-r3 output). Two low lines say generated/distributions.json and generated/usage.json are out of date; run `npx tsx scripts/summaries.ts`. audit-model exits 0. Its lint has one low (the spread), and the summary already says so. No invariant is violated.
Previous round: finding 1 (medium, `fish_meal_kg_co2e` typed): resolved. Finding 2 (medium, `cost_per_registration` anchored on non-US figures): resolved. Finding 3 (low, label) was also made. Finding 4 (low, note) needed nothing.

The result moved from 0.0008996 to 0.0007057 (−21.6%). Round 2's scratch runs predicted −22% for the cost per sign-up at $6.50 and +0.13% for the fish meal: 0.0008996 × (0.0007048 / 0.0008996) × 1.0013 = 0.0007057, which matches to four figures. Nothing else on the path moved.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation (stale text) | `other_meal_kg_co2e` explainer; write-up, "Why the United States" | Two texts are out of date after the change. The explainer still says "fish meals at their own judgment", but the fish meal is now the shared portion times the shared emissions per kg. The write-up still says "so the model needs no new shared figure", but the model now reads one, moved from GFI's model. | Model row text; writeups/ai-diet-coach-charityevals.md line 11. | Explainer: "... fish meals at the shared seafood portion times the shared emissions per kg (`fish_meal_kg_co2e`), weighted by the share that are fish." Write-up: "so the model needs only one more shared figure, seafood's emissions per kg, moved from Good Food Institute's model" (or drop the clause). | 0 |
| 2 | low | presentation (labels) | `seafood_per_meal_kg`, `fish_share_other_meals` | Both labels start "Health:", but both rows now feed the climate figure too, through `fish_meal_kg_co2e` and `other_meal_kg_co2e`. | Formulas of `fish_meal_kg_co2e` and `other_meal_kg_co2e`. | Drop "Health:" from both labels, or say "Health and climate:". | 0 |
| 3 | low | plausibility (place) | `seafood_net_kg_co2e_per_kg` (shared fact, 4, 2–8) as read here | The fact's best guess mixes global farmed and wild fish (FAO: aquaculture 51%). The seafood US eaters buy leans towards farmed shrimp and salmon: Poore and Nemecek put farmed prawns at 26.87 kg CO2e per kg of product, against 13.63 for farmed fish. So a US fish meal is probably above 4. The range up to 8 covers this, and the effect is small. | OWID grapher CSV (below); scratch run with 6 in place of the fact: 0.0007057 → 0.0007131. | None needed now. If a US seafood mix is sourced, add a US variant of the fact, as the site does for dairy (`us_dairy_kg_co2e_per_serving`), and read it here. | +1.0% at 6 |

Checked and found right (no finding):
- **Finding 1's fix**: `fish_meal_kg_co2e` = `seafood_per_meal_kg * seafood_net_kg_co2e_per_kg` = 0.2 × 4 = 0.8 kg CO2e per fish meal. That is the same live-weight portion the health row reads, in the same units (kg CO2e per kg live weight × kg live weight per meal). `other_meal_kg_co2e` = 0.88 × 0.3 + 0.12 × 0.8 = 0.360, as round 2 predicted. The typed {0.5, 0.75, 1} and its unsourced anchor are gone.
- **The new shared fact**: facts/diet_effects.json `seafood_net_kg_co2e_per_kg` {2, 4, 8}, `judgment`, domain positive, labelled per kg live weight. This is GFI's audited row moved unchanged, with its explainer, plus a `source` block. The quote "Fish (farmed),2010,13.63" is in Our World in Data's grapher CSV (fetched today; "Prawns (farmed),2010,26.87" also matches the note). Parker et al. 2018's abstract gives 179 Mt CO2e from fisheries in 2011. Over roughly 80 Mt landed that year, that is about 2.2 kg per kg, so "about 2 per kg landed" holds. The 6–7 per kg live weight (13.6 × a 35–60% edible yield, about half) and the 51/49 weighted mean of about 4.3 check by hand. The explainer names both readers.
- **INV-4**: the old GFI file run against today's facts trips INV-4 high ("literal copy of @diet_effects.seafood_net_kg_co2e_per_kg"). With the GFI row now `@diet_effects.seafood_net_kg_co2e_per_kg`, neither model trips it. No other model has a row typed under that label: a grep of models/ finds only a note in supermarket-plant-protein-ratio-aim pointing to GFI's row, which still exists. src/engine/normalization.test.ts passes, so there is no new violation anywhere.
- **GFI is value-preserving**: the parent commit's GFI file and today's give the same headline (4.157e-4, 3.641 ced/$), the same page range (2.094e-5 – 0.003642) and the same joint ranges, with shared assumptions at their defaults. The own-ranges span moves from 5942× to 5887×, because the range is now a shared fact's. That medium spread line was there before and is not new. The re-stamp line in audits/good-food-institute-charityevals/audit-r6.md is in restamp.ts's format. Its Model-sha f60906d0… equals `audit-receipt.ts good-food-institute-charityevals` today, and GFI's receipt test passes.
- **Finding 2's fix**: `cost_per_registration` {2.65, 6.5, 12}. The cited source is now the MFA post, with round 2's verified quote "about 2-3 times less ($2.65) than for the general population ($5-$8)". The misquote is gone. The best guess is the midpoint of the only US range, and the explainer gives the reasons that roughly cancel (ad prices up, a stronger offer). The low is MFA's lookalike figure. ProVeg's €2.00 and ACE's Mexico, Hindi, Mandarin and Russian figures are labelled non-US references. The write-up's "Why the United States", gaps, "How this model was checked" and sources all say the same. The tornado reads 0.001589 at $2.65 and 0.0003934 at $12, still 4th.
- **Finding 3's label**: done as asked.
- **Write-up check section**: it describes both of round 2's changes and the result's fall of "about a fifth" (−21.6%). It types no headline.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @diet_effects.seafood_net_kg_co2e_per_kg | https://ourworldindata.org/grapher/ghg-per-kg-poore (CSV) | verified | "Fish (farmed),2010,13.63"; "Prawns (farmed),2010,26.87". |
| @diet_effects.seafood_net_kg_co2e_per_kg (note) | https://doi.org/10.1038/s41558-018-0117-x | verified (derived) | Abstract: "a total of 179 million tonnes of CO2-equivalent GHGs" in 2011; about 2.2 kg per kg landed. |
| cost_per_registration | https://forum.effectivealtruism.org/posts/cAS2xLFSjdhJWyRq4 | verified (round 2, via the forum's API) | The quote matches the post body. |

## Drivers
1. `$missing_data_discount`: shared (0.000141–0.00141).
2. `@diet_effects.health_dalys_per_kg_meat`: a shared judgment (0.000313–0.00202).
3. `tail_years`: our judgment (0.000331–0.00165).
4. `cost_per_registration`: our judgment, on MFA's 2016 US figures (0.00159–0.000393).
5. `rel_reduction_3m`: an estimate, verified (0.000300–0.00112).

Peers: 3.2× the median of the ranked animal-welfare models, within 10×. As in round 1, the gap comes from the climate and health bridges.

What would most improve the model: a current, verifiable US cost per sign-up for a free diet challenge (`cost_per_registration`); then a 6–12-month follow-up of a challenge's effect (`tail_years`).

Re-stamped (1 Dec 2026): Round 3's lows fixed: stale wording and labels (wording only). Mechanical: headline unchanged, against 020039c5.

Re-stamped (2 Dec 2026): tail_discount's formula written as a division (same value) so the derivation display reads it back exactly. Mechanical: headline unchanged, against 8df1c77b.
