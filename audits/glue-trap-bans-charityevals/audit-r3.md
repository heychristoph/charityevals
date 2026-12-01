# Audit: glue-trap-bans-charityevals, round 3
Result: 0.02039 ced/$ = 2.328e-6 years of healthy life per 1,000 dollars (range -1.147e-8–5.480e-5, 27% of draws at or below zero, as audit-model prints them: the page's); cause median 2.199e-4 (×0.0106). Verdict: pass.
Model-sha: 307cad6e05b464da86be1506afa602e86f6b2ee6e3ceec5888425ac98201e9f2
Rules: 0.5.11
Scope: unchanged from rounds 1 and 2. An idea model (build-idea-cea) of Ambitious Impact's own example: a new California charity that persuades large businesses to switch from glue traps to snap traps, then campaigns for a state ban. Budget about $1.57M over five years. Reach about 0.76M rodents a year. Businesses end 1.2% of use; the ban covers the rest at a 12% chance.
Preflight: pass (no blocking line). The three lows are expected. One is the simulation line: the glue-trap SADs alone swing the result through zero, a net near zero by design. The other two are generated/ not regenerated in this run. `npm run check`: "all models valid"; only generated/browser-models.json is out of date (expected). src/lib/own-source-url.test.ts passes with the new `source.url`. audit-model: one medium (far-below, ×0.0106 the cause median), traced in round 2 to the per-rodent gain and unchanged; one low (spread), which the summary states; no invariant violation.
Previous round: 1 (high, `gaps` entries missing: round 1's finding 4) **resolved**. Lows 2–5 were the builder's: 2, 4 and 5 are fixed; 3 is fixed on the source, with the best guess kept at $50k (see finding 3 below).

Scoped round (audit-cea "Rounds"): round 2's high, the rows and text changed after it, and the result. Effects are from scratch runs of the site's `headline` (scratchpad/glue-trap-bans/audit-scratch/h.mts, scenario r3.json). The point estimate is unchanged from round 2 (2.328e-6). The page's range and its share of draws at or below zero moved slightly, from 26% to 27%. The cause is the rodenticide fact's high end, now 9.6 instead of 9.

Checks of the fixes:
- **R2-1 (high).** The model's `gaps` now has eight entries. Each item that round 2 asked for is there:
  - (a) Hantavirus: left-out, a benefit, "raises the result". The source is SCIL's AB 724 fact sheet with its URL. Round 1 verified the CDC advice ("The CDC recommends avoiding glue traps because of this risk").
  - (b) Children's exposure to extra bait: left-out, "negligible; lowers the result". It cites PubMed 30892957. I fetched the abstract through E-utilities: Feldman et al., Clin Toxicol 2019;57(11):1109–1114. The abstract says "2227 (83.28%) were pediatric … No major clinical effects or deaths occurred in pediatric patients" (NPDS, 2008–2017), as the note states. The note's hedge is left over (finding 2).
  - (c) Wildlife and pets: the entry now names California's 2025 bar on anticoagulants in homes and the DPR letter cited in `ban_poison_share`. It names the pets' risk from bromethalin and cholecalciferol baits.
  - (d) Compliance costs: the entry now quotes Wales, "minimal financial impact in the long term", with the memorandum's URL. Verified in the memorandum (em.txt, page 119): "Glue Traps: It has not been possible to quantify the impact of banning glue traps on businesses and individuals who use them. We expect a glue trap ban will have minimal financial impact in the long term."
  
  Each entry has a sign and a size. The write-up's "What isn't modelled" matches them. Resolved; no effect on the result.
- **R2-2.** The write-up now reads "now 20%, from 30%", and its "How this model was checked" describes round 2 accurately. Fixed.
- **R2-3.** `variable_costs_later_years` now cites the OC Fair packet. I re-read it (dl2/ocfair.pdf). The packet confirms four things:
  - the 2016 contract "at a cost of $60,000 per year", which expired 28 February 2021;
  - the 2023 bids: "Two firms bid the maximum amount of $2,500 per month and one firm bid $2,000 per month";
  - "$5,000 per month" and "$8,000 per month", the City of Alhambra's and ILWU's contracts in California Advocacy LLC's references;
  - "$12,500/month", another bidder's reference.
  
  The arithmetic holds: 2 sessions × 8 months × $5,000–$8,000 = $80,000–$128,000, over 4 years $20,000–$32,000 a year. The value is unchanged ($31k / $50k / $150k). The wording and the choice of the low end of the derived range are a low (finding 3). Fixed on the source.
- **R2-4.** The rodenticide fact's high end is now 9.6, with "4 + 12 × 11.2 / 24 = 9.6". Fixed.
- **R2-5.** (a) `large_business_use_share`'s note cites the memorandum directly (paras 4.44–4.50, note 63). (b) `p_success` names West Hollywood, Ojai and Culver City. "A few more since" is gone from `share_still_in_use`. The write-up adds Ventura and San Francisco with a localnewsmatters link. I fetched that article through a reader proxy, since the site returns 403. It verifies San Francisco: the Commission of Animal Control and Welfare "voted unanimously Thursday to recommend a citywide ban on the sale and use of glue traps" (September 2025). Ventura is not in that article, and Ventura has since adopted a ban (finding 1). Fixed on what it was asked; a new low below.
- **`source.url`.** It is now the model's own page, https://charityevals.org/glue-trap-bans/glue-trap-bans-charityevals, and own-source-url.test.ts passes. Correct.
- **Text.** The result is unchanged, so round 2's checks of the numbers in the summary and write-up still hold: seven eighths, about eighty times, two thirds, three in five, sixteen-fold and seven-fold, 1.3 and 1.6, and over ten-thousand-fold. "About a quarter" still fits 27% of draws. The write-up's added text compares with no other charity.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | write-up "California"; `p_success` and `share_still_in_use` explainers | The write-up says Ventura "moved toward" a ban, but Ventura adopted one. Its council passed a ban on selling and using glue traps in March 2026 (Ordinance 2026-06, adopted 24 March), making it the state's largest city with a ban. The citation for Ventura is also the San Francisco article, which does not mention Ventura. `p_success` and `share_still_in_use` still name three cities. PETA also reports bans in Laguna Beach and Agoura Hills (unchecked press releases). Adding Ventura's 110,000 people keeps the cities "well under 1%" of the state. | KCLU, 30 March 2026, https://www.kclu.org/2026-03-30/ventura-becomes-the-largest-city-in-california-to-ban-glue-traps (fetched): "Ventura is leading the way in California, becoming the state's largest city to outlaw the traps". localnewsmatters (fetched): San Francisco only. | Write-up: "West Hollywood, Ojai, Culver City and [Ventura](KCLU link) (March 2026) have banned the traps, and [San Francisco](localnewsmatters link) has moved toward a ban". In `p_success` and `share_still_in_use`, name the four cities and keep "well under 1% of the state's people". The judged values need not change. | none |
| 2 | low | source | `gaps` "Children's exposure to the extra bait a ban brings" | The note still says "(PubMed 30892957, as summarised by a search; to check against the paper)". This audit has checked the abstract, and it matches. | Abstract (E-utilities efetch, PMID 30892957): "Of these exposures 2227 (83.28%) were pediatric … No major clinical effects or deaths occurred in pediatric patients". | Replace the parenthesis with "(Feldman et al. 2019, Clinical Toxicology 57(11), https://doi.org/10.1080/15563650.2019.1582776)". | none |
| 3 | low | source | `variable_costs_later_years` | (a) The source note says the 2023 bidders "quoted" $5,000–$8,000 a month for active advocacy, and the explainer says "Sacramento firms quote". Those figures are one bidder's current contracts with its reference clients (the City of Alhambra and ILWU), not quotes to OC Fair. (b) The best guess, $50k, takes the low end of the derived $20k–$32k a year. The explainer's reason is that the team's own campaigners partly replace the lobbyist, which is stated and reasonable. The midpoint would give $57k. | OC Fair packet, references section: "City of Alhambra … $5,000 per month"; "International Longshore & Warehouse Union … $8,000 per month". | (a) Write "Sacramento firms charge their current clients $5,000–$8,000 a month for active advocacy". (b) Keep $50k with the stated reason, or use $57k. | $57k: −1.4% (2.296e-6) |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `gaps` compliance costs (Wales) | https://www.gov.wales/sites/default/files/publications/2023-08/agriculture-wales-act-2023-explanatory-memorandum.pdf | verified | "We expect a glue trap ban will have minimal financial impact in the long term" (page 119 of the extracted text) |
| `gaps` children's bait exposure | https://doi.org/10.1080/15563650.2019.1582776 (PMID 30892957) | verified | Abstract via E-utilities (the PubMed page serves a cookie challenge): 2,227 pediatric exposures, "No major clinical effects or deaths" |
| `gaps` hantavirus | https://socialcompassioninlegislation.org/wp-content/uploads/2025/02/AB-724-Fact-Sheet-1.pdf | verified (round 1) | "The CDC recommends avoiding glue traps because of this risk"; the re-fetch timed out this round |
| `gaps` wildlife and pets | https://www.cdpr.ca.gov/cac-letter/chlorophacinone-and-warfarin-restricted-material-status-prohibitions-allowed-uses-and-questions-and-answers/ | verified (round 2) | Residential uses of FGARs and SGARs prohibited from 1 January 2025 |
| `variable_costs_later_years` | https://ocfair.com/wp-content/uploads/2023/09/23_09_Item8D_Legislative_Bid_Proposals.pdf | verified | "$60,000 per year" (2016–2021); bids of $2,500 and $2,000 a month; references at $5,000, $7,000, $8,000 and $12,500 a month (finding 3 on the wording) |
| `@sad_factors.sads_per_rodent_rodenticide_death_2026` | fact note | verified (arithmetic) | 4 + 12 × 11.2 / 24 = 9.6 |
| write-up "California" (San Francisco) | https://localnewsmatters.org/2025/09/16/san-francisco-moves-toward-citywide-ban-on-glue-traps-after-unanimous-commission-vote/ | verified | Direct fetch 403; read through a reader proxy. Commission "voted unanimously … to recommend a citywide ban on the sale and use of glue traps" |
| write-up "California" (Ventura) | https://www.kclu.org/2026-03-30/ventura-becomes-the-largest-city-in-california-to-ban-glue-traps | verified (proposed by this audit) | Ventura "becoming the state's largest city to outlaw the traps" (finding 1) |
| `p_success`, `share_still_in_use` (Culver City) | https://www.peta.org/news/culver-city-glue-trap-ban/ | verified | "Following West Hollywood and Ojai, Culver City is now the third city in the country to pass a full citywide ban" |

## Drivers
The drivers are unchanged from round 2. The top five inputs in the tornado are:
- `@sad_factors.sads_per_rodent_glue_trap_death_2026` (judgment fact; 0.5–8 gives −3.3e-7 to 1.3e-5);
- `$chicken_vs_person` (shared);
- `$mobiliser_share` (shared);
- `$win_years_counted` (shared);
- `glue_traps_per_person` (judgment, Victoria's 2005 count).

Next comes the rodenticide fact, whose high end is now 9.6 (2.8e-7 at that end), then `$daly_per_sad`, `$missing_data_discount`, `p_success`, `@welfare_ranges.other_vs_chicken`, `rodents_per_trap` and `ban_poison_share`. Each judgment names its reference class, and the ranges look like real uncertainty.

Peers (in the audit, never in site text): ×0.0106 the ranked animal-welfare median, as in round 2. The gap is in the effect per rodent: 1.28 SADs spared under a ban and 1.62 under a business's switch, against farm models' 11–30 SADs per animal-year. The evidence supports the gap, so it is a note, not a finding.

Verdict: pass. Round 2's only high, the missing `gaps` entries, is resolved, and no high or medium remains open. The three lows above are the builder's to fix, and none of them moves the result by more than 2%.

Re-stamped (1 Dec 2026): Round 3 lows fixed without changing a value: Ventura's March 2026 ban named and cited, the bait-exposure study cited, the lobbying anchor's wording. Mechanical: headline unchanged, against b8d8426b.
