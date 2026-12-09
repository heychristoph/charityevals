# Audit: compassion-in-world-farming-charityevals, round 3 (scoped verification of rules sads-v2 and broiler-breeders)
Result: 0.004745 years of healthy life per 1,000 dollars (0.8019 ced/$; main 0.002407: sads-v2 0.003428 (+42%), broiler-breeders 0.004745 (+38%); range 0.001513 – 0.01782 as the page shows it, 0% of draws at or below zero; the median of the ranked animal-welfare models 0.001494, this model ×3.18). Composition at the defaults, from the rows: new Better and European Chicken Commitments 64% of the gross outcome, Chinese award winners' caged hens 28%, accountability on the tracked stock 2%, Chinese broilers 0.6%, less the extra emissions of slower-growing birds and cage-free hens (-5.4% of the net result).
Verdict: fail
Model-sha: fd133aebafd3a0fe93bbf222358cf2a7845a967a5d5400b3b6dbdb93ad7de0bb
Rules: 0.11.1
Scope: Food Business programme, year to March 2026. Rules sads-v2 (0.11.0) and broiler-breeders (0.11.1). The model file and the write-up are unchanged since round 2 (git diff 6ca6ece6..HEAD is empty): the shared broiler and hen facts and `$chicken_vs_person` moved. Scoped to the move, to text and judgments anchored on the old figures, and to the preflight.
Previous round (r2): pass.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| 1 | medium | text | write-up, corporate-model paragraph (`writeups/compassion-in-world-farming-charityevals.md`, line 25) | Types the result's composition from the old figures: "the Chinese award winners' caged hens carry about half the result" and "The extra emissions take off about a tenth". The hen figure barely moved while the broiler figures rose (2025-SADs branch about 1.7x, with the breeders' hunger +19% more), so the hens are now 28% of the gross outcome (25% of the net result) and the extra emissions take off 5.4%. | Replace "carry about half the result" with "carry about a quarter of the result" and "The extra emissions take off about a tenth." with "The extra emissions take off about a twentieth." | none |
| 2 | low | text | se_extra_birds_share explainer | Types the broiler figures the rules changed: "about 1.9 of the 2.5 SADs in a conventional broiler's life, lives.sads_per_broiler, less the 0.64 the standard spares". `lives.sads_per_broiler` is now 2.413 and the full standard spares 0.76 (with the breeders' hunger). | Replace with "about 1.7 of the 2.4 SADs in a conventional broiler's life, lives.sads_per_broiler, less the 0.76 the standard spares"; "a few percent more birds cost about 10% of the gain" still holds (5% x 1.65 / 0.76 = 11%). | none |
| 3 | low | text | bcc_sads_per_chicken explainer | "(2025 SADs; mostly the slower-growing breed)" omits that the shared figure now includes the parent stock's chronic hunger (broiler-breeders rule, about 0.27 of the 0.76). | Append "It includes the breeder hens' chronic hunger a slower-growing breed spares (about 0.8 days a broiler on the 2026 basis, Welfare Footprint)." | none |

## Checks
- **The move is the rules', and goes the way they say.** The broiler branches (new commitments 64%, accountability and Chinese broilers) read `sads_per_broiler_bcc` (0.64 → 0.4867 on v2 → 0.7607 with the breeders) and `sads_per_broiler_space_only` (scaled with it), stored on the 2025 basis and so about 2.2x higher through `$chicken_vs_person`; the Chinese caged hens read `sads_per_hen_year_cage_to_aviary` (17.49 → 7.841 on the 2024 basis, x2.23 = 1.0x), the cage-free hen figure that barely moves. Working back: before the rules the broilers were about 60% of the result, 1.70 x 0.6 + 0.4 = 1.42 = 0.003428 / 0.002407 (sads-v2); after the breeders, the broiler share of the sads-v2 result was 68%, 1.56 x 0.68 + 0.32 = 1.38 = 0.004745 / 0.003428. Both match.
- **No judgment anchored on an old shared figure** beyond the text findings above. `bcc_attribution_share_shared`, the counterfactuals and the shares of China's birds that are hens rest on company counts and the charity's reports. The pledges-kept rates are the shared 0.2 and 0.77 (unchanged by these rules).
- **Sign and plausibility.** Positive; ×3.18 the median of the ranked animal-welfare models, in the range of the other chicken-commitment models (The Humane League's OWA grants 0.0050, Mercy For Animals 0.0078).
- **Preflight:** passes (no blocking line). Low: `generated/distributions.json` out of date.

## Sources checked
No source changed in the model. The shared broiler facts' sources (Welfare Footprint, broilers chapter 6; ACE's 2026 SADs summary) were checked by the rules' own round.

## Drivers
Tornado (years of healthy life per $1,000, low – high): mobiliser_share 7.9e-4 – 0.0158; win_years_counted 0.0010 – 0.0145; daly_per_sad 9.3e-4 – 0.0116; missing_data_discount 9.5e-4 – 0.0095; chicken_vs_person 0.0029 – 0.0123; @sad_factors.commitment_fulfilment_broiler 0.0026 – 0.0082; @sad_factors.sads_per_broiler_bcc 0.0033 – 0.0075.
