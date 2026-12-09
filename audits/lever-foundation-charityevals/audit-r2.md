# Audit: lever-foundation-charityevals, round 2
Result: 8.992 ced/$ = 0.02385 years of healthy life per 1,000 dollars (range 0.004024–0.1316, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001225 (×19.5). Verdict: pass.
Model-sha: fb762d3288d1f7c1997747c43378286acdea0f62525b1c124beb786a9af1ea7d
Rules: 0.9.1
Scope: Round 2, scoped verification: round 1's three highs and four mediums, the changes made for them (builder's list, commit fe0aceae), and any new high or medium those changes introduced. Cost is now 45% (shared fact, 30–70%) of Form 990 Part III line 4a ($852,000), plus overhead, plus a judged 10% (0–50%) for spending outside the return (Lever China): $427,100. Charity record lines $383,400 + $443,342 + $140,580 = $967,322, matching the accounts (2.17 holds).
Preflight: pass. One low, known: generated/distributions.json is out of date (regenerated at merge).
Previous round: audit-r1.md (3 high, 4 medium, 4 low).

## Round 1 highs and mediums

| r1 # | Severity | Row | Status | What was checked |
|---|---|---|---|---|
| 1 | high | egg_hens_per_pledge | resolved | Now 5,000 / 20,000 / 80,000, lognormal. It is built from the site's numbered reference class, ACE's 2026 Sinergia sheet (3,413 small, 42,384 national; the same cells and figures as ai-pledge-accountability-charityevals `hens_per_pledge`). The arithmetic is in the explainer: 0.3 × 42,400 + 0.7 × 3,400 = 15,100, pulled to about 20,000 by a few very large chains. Lever's chain mix (3 in 10 national-size) is a stated judgment, and the range covers 5,000 (Sinergia-like) to 80,000. This is the r1 fix's suggested best guess. |
| 2 | high | egg_counterfactual_adj, prod_counterfactual_adj | resolved | egg_counterfactual_adj = 1, with a Convention 5 / Convention 2 explainer. The named groups (Sinergia, AFFA, HSI, OWA, GFP) are now only in egg_attribution_share_shared (0.6, 0.35–0.85, by region). prod_counterfactual_adj (0.4) now asks what Lever's help adds beyond buyers' pledges and the market, and says that later years go in `$win_years_counted` and co-helpers in credit. This matches the r1 fix, and it now agrees with the plant-based model. |
| 3 | high | asia_fulfilment_vs_shared, egg_implementation_adj | resolved | The regional row is deleted, and egg_implementation_adj = `@sad_factors.commitment_fulfilment_cage_free` (0.77). The Asian evidence is a note pointing to the shared fact. No other reference is left in models, facts or write-ups (grep). The summary, story questions, section explainer and write-up are updated. |
| 4 | medium | corp_producer_spend, cost_total | resolved (best guess) | New judged row outside_return_share, 0 / 0.1 / 0.5, in cost_total in both Lever models. It is sourced to Schedule L ($68,000 to Lever Advisers LLC "to execute its programs in China"), and its explainer states the reasoning and the range ends. Counting Lever China's own spending as cost (not as another group in the credit share) is consistent: egg_attribution_share_shared names only outside groups, so nothing is counted twice. Lever's answer would settle it. That is a request, not an open finding. |
| 5 | medium | @lever_foundation.cage_free_share_of_corporate | resolved | Changed to 0.45 (0.3–0.7) in facts/lever_foundation.json. Both anchors are stated (2023 return 33%, 2025 policy count 56%), and the move of startup work to the Irish grant (Schedule F) explains why 2024 sits above 2023. The charity record lines follow (383,400 = 0.45 × 852,000; 443,342 = 0.55 × 0.7 × 852,000 + 115,322; 140,580; sum 967,322). |
| 6 | medium | prod_hens_cumulative, prod_years | resolved | Now a judgment of hens in shifts decided by end-2024: 150,000 / 1,000,000 / 3,500,000, lognormal, with Lever's 3–4M as the high end and ten times the producer page's 15,000 as the low end. The named first phases are listed (Huat Lai 200k, Sundaily Guangyuan 300k, WMU 200k, Kasemchai ~356k). prod_years is 4 (3–6). The producer page was re-fetched this round: "thousand hens moved into cage-free systems", WMU "scaling from 200,000 to 500,000 hens by 2027", Kasemchai "100 million cage-free eggs" are present. The EA Forum post still returns HTTP 429, but the row no longer rests on it alone (its figure is the high end). |
| 7 | medium | (result), plausibility | resolved (explained) | audit-model still prints far-above, ×19.5 (was ×55.9). Traced against cage-free-outreach-asia-charityevals (ced 0.97/$ against 8.99): cost_total 4.3e5 against 1.67e6 (×3.9), animals_per_year 1.25e6 against 8.9e5 (×1.4), total_adj 0.057 against 0.032 (×1.8, no counterfactual cut there either, and the same shared fulfilment). The remaining gap is Lever's low cost per pledge: about $7,700 per egg policy ($383,400 for ~50). That is consistent with Lever's own counts (about 60 cage-free and 108 policies in all in 2025 on a company line under $1M), and the result carries the missing-data discount for those counts. No row is wrong. As r1 asked, this is recorded here, not in site text. |

## New findings (from the round 1 changes)

No new high or medium. The changes keep one count of hens across the two branches (egg_followup_adj still reads prod_counterfactual_adj). Every shared row the template reads is still read. The new cost row feeds cost_total, the canonical row.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | prod_hens_cumulative | The explainer says the named first phases were "most decided by 2024". But the Kasemchai plan (April 2026) and the WMU scale-up (September 2026) are dated news of 2026 on Lever's producer page. Only Huat Lai and Sundaily are clearly earlier. If only those two were decided by end-2024, the stock is nearer 500,000. | leverfoundation.org/producer-partnerships (fetched 2026-12-08). | Date each named shift from its first announcement in the source note. If Kasemchai and WMU were decided after 2024, lower the best guess to about 600,000 (range unchanged). | Producer branch is ~12% of the hens' gain: about −5%. |
| 2 | low | presentation | resources, write-up Sources | ACE's Sinergia sheet is now the source of the third-largest driver (egg_hens_per_pledge), but it is not in `resources` or in the write-up's Sources list. | Model `resources`; writeups/lever-foundation-charityevals.md. | Add "ACE, Sinergia Animal cost-effectiveness sheet (2026)" to both. | 0% |
| 3 | low | source | egg_new_pledges, @next_dollar.lever_foundation | The EA Forum post (Lever's 60 commitments; "funding-constrained", $0.5–0.8M) still could not be fetched (HTTP 429, second round). Both rows are judgments or estimates that say so. | — | Attach an archived copy when one can be made. | 0% |
| 4 | low | presentation | routes | The aquaculture route's `share` is 0.1, while the gap note says "about a sixth" of the line (0.55 × 0.3 = 16.5%). | Model `routes`, `gaps`. | Set the route's share to about 0.16, or say what the share is of. | 0% |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| prod_hens_cumulative | leverfoundation.org/producer-partnerships | verified | "thousand hens moved into cage-free systems"; Huat Lai and Sundaily "tear out their battery cages" (May 2026 article); Kasemchai "100 million cage-free eggs a year" (April 2026); WMU "from 200,000 to 500,000 hens by 2027" (September 2026). |
| prod_hens_cumulative, egg_new_pledges, @next_dollar.lever_foundation | forum.effectivealtruism.org/posts/yBBmb9J2uYyx8zjuv | unreachable | HTTP 429 again. |
| egg_hens_per_pledge | ACE Sinergia sheet (as read by ai-pledge-accountability-charityevals `hens_per_pledge`) | consistent | Same cells and figures (3,413; 42,384; 281 eggs a hen) as the site's existing reading. |

## Drivers
1. `mobiliser_share`, `win_years_counted`, `daly_per_sad` (shared).
2. egg_hens_per_pledge: now anchored on a numbered class. A 2024 list of Lever's pledges with company sizes would still improve the model most.
3. `missing_data_discount`, `chicken_vs_person` (shared).
4. `@next_dollar.lever_foundation` (0.45, 0.2–0.76).
5. egg_new_pledges, then the shared cage-free share and fulfilment rate.

Re-stamped (8 Dec 2026), rule ecosystem-earth-systems: Rules 0.10.0 merged from main: the tonne conversion's tipping factor and species term (bridge rows only, via the rule scripts). Mechanical: headline 0.02385 → 0.02382 (−0.15%), 2 rows changed, against ee632aa4.
