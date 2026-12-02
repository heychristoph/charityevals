# Count, or rule out, the extra animals a market leakage implies (corporate-campaign, diet-change)

**What.** Every model with a market leakage on a switch between welfare tiers does one of two things, the same way. One: it counts the extra higher-welfare animals the leakage implies, with their remaining suffering and whole-animal emissions through the tonnes bridge. Two: the site rules that a switch between tiers raises no extra animals, and the leakage's explainer says so.

**Why.** A leakage row (`@sad_factors.cage_crate_market_leakage_share`, about −10%; or `-(1 - @sad_factors.production_response)`, about −24% for chicken) says some of the caged or conventional animals not bought are still raised for other buyers. The higher-welfare animals bought instead are all raised, so each switch adds that share of extra animals. Today the leakage removes only the welfare gain lost. Those animals' remaining suffering and emissions count nowhere.

In ai-readable-animal-data-charityevals (audit round 2, N1), about 0.24 extra chickens per switch at about 6 kg CO2e each take the result from +2.5e-6 to about −3e-5 years per $1,000, or about −3.3e-5 with their remaining suffering at `@lives.sads_per_broiler`. Even 5% extra birds turn it negative. Counting it in one model only would set that model apart from its peers, so the model leaves it out and lists it in `gaps`.

The other view: feed, housing and other inputs are shared across tiers, so conventional supply may fall nearly one for one with the higher-welfare animals bought, and few extra animals are raised. Then the leakage would mean only the slower fall in conventional supply, and its size would need a source for tier switches rather than for demand.

**Models affected.** Readers of `cage_crate_market_leakage_share`: cage-free-outreach-asia-aim, a corporate-campaign charity's three charityevals models (corporate campaigns, other programmes, OWA grants), animal-policy-international-charityevals, aspca-charityevals-farm-animals, humane-society-of-the-united-states-charityevals-farm-animals, ai-readable-animal-data-charityevals (eggs). Also ai-readable-animal-data's `se_chk_leakage_share` (chicken).

**The recipe (if counted).**
- A row of extra animals: credited animals × (1 + any channel share) × (−leakage).
- Their emissions: extra hen-years × a whole hen-year's emissions, and extra broilers × a whole bird's emissions (new shared facts in facts/climate.json, about 6 kg CO2e a US broiler). Subtract them in `tco2e_total` (side_effect added).
- Their suffering: extra animals × the shared SADs per higher-welfare animal-year or bird, subtracted from the outcome.
- Lands as a rule change: scripts/rule-change.ts, a docs/normalization.md 2.16 note and a log in inventory/rule-changes/.
