# Audit: island-conservation-charityevals, round 3
Result: 1.443e-5 daly/$ = 0.01443 years of healthy life per 1,000 dollars (range 3.60e-4–0.130, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 0.00182 (×7.9). Verdict: fix needed.
Model-sha: 81b7d2d52122d242adbe18b64c23eeaf07f65277dc5915554a8a1bc739fd9a6b
Rules: 0.19.2
Scope: unchanged from rounds 1–2. All programme spending is set against the twelve eradications of 2021–2025: $10,409,854 in 2025, at the five-year average in 2025 dollars ($8.92M a year; $11.15M with overhead). The model is a `past_average`.
Preflight: pass. The two low "generated" lines only say summaries are not regenerated. audit-model raises no lint or invariant finding.
Previous round:
- 1 (medium, "use" judged, not built): **the method is resolved, but the number is not.** "Use" is now built as asked: held species-equivalents per $1M of the pipeline, divided by the window's. I re-checked the arithmetic:
  - window (0.736 × 0.55 + 0.0565 × 0.75) / $44.6M = 0.0100 per $1M;
  - pipeline 0.276 raw, 0.207 held, over $36.4M = 0.0057 per $1M;
  - use 0.567;
  - the fact is 0.8 × 0.55 × 1.0 = 0.44.

  Both sides use the bare 100-year chances, with no horizon factor, so they are consistent. The low end below 2.10's band has its reason stated. The write-up bullet is rewritten. However, 87% of the pipeline's count is one project, and the next dollar does not buy it (new finding 1).
- Lows 2–4 of round 2 (cap, counterfactual reference class, write-up): addressed. `sp_chance_*` = min(p₁₀₀, 1/H). `counterfactual_adj` is anchored on DIISE. The write-up gives round 2's results. Lows are not re-opened.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | source | facts `@next_dollar.island_conservation` ("use" 0.55) | **The best guess counts in full a project that was paid for and scheduled before the next dollar arrives.** Alto Velo gives 0.18 of the pipeline's 0.207 held species-equivalents; without it, use is 0.075. Five things weigh against counting it in full. (a) The eradication's field season was planned for May–June 2026. (b) It is paid for by a Critical Ecosystem Partnership Fund (CEPF) grant to American Bird Conservancy ($477,376, June 2024–December 2026). (c) The project is "led by the American Bird Conservancy (ABC), SOH Conservation, and Island Conservation", in that order, so Island Conservation is a co-lead with a smaller share of the credit than the 0.4 the window's own operations carry. (d) The fact charges it the full $2.9M of a window islet as if Island Conservation ran it. (e) A dollar given now, the fact being dated 2026-12-11, pays for 2027 and later work. The note admits the CEPF point only in the low end, so the best guess is the most favourable case, not a best guess. | Alto Velo page (verified): "led by the American Bird Conservancy (ABC), SOH Conservation, and Island Conservation, with support from … the Critical Ecosystem Partnership Fund". CEPF grantee page (search summary): ABC, $477,376, June 2024–December 2026, "152 hectares … two Critically Endangered reptile species". The partners' pages (search summary) give "30 to 40 days in May and June 2026"; I found no report that it is done. The fact's own note says: "it also covers Alto Velo's operation being paid for by the CEPF grant before the next dollar arrives". | Weight Alto Velo's 0.18 by w, the chance that its eradication (or a repeat after failure) is still to be paid from Island Conservation's own funds in 2027 or later. Judge w at 0.25 (0.1–0.5) from the May–June 2026 field season, the grant ending in December 2026 and a quarter chance of failure (pac_success 0.75). Also set Alto Velo's credit at Island Conservation's share of the three leads against the window's 0.4. Use ⅓ ÷ 0.4 unless ABC's or CEPF's papers give the split. Its cost then becomes Island Conservation's share of it: say "not public" and keep $2.9M × w. Restate the pipeline's horizon as 2027–2029, and add any project of 2027 or later that is named publicly. Recompute use. It comes out at about 0.2 (0.08–0.5). Then the fact is 0.8 × 0.2 × 1.0 ≈ 0.16 (0.05–0.5). Rewrite the note's "nearly all of it is Alto Velo" paragraph, the fact's explainer, the model's `marginal_vs_past_average` explainer, the summary, and the write-up's next-dollar and uncertainty bullets to match. | 1:1. With w 0.25 and credit ⅓/0.4: use ≈ 0.19 → 0.0050 (−65%). With Alto Velo left out: 0.0020 (−86%). If the 2026 operation slipped into 2027 unfunded (w 1, credit only): use ≈ 0.49 → 0.0127 (−12%). |
| 2 | low | presentation | write-up "How this model was checked" | It says "A third round, checking these changes, is pending". | writeups/island-conservation-charityevals.md line 116. | After the fix, give this round's finding and its fix. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| @next_dollar.island_conservation (IKI cost, species) | https://www.islandconservation.org/wp-content/uploads/2025/11/Annex-2-Project_Description.pdf | verified | "IKI funding Up to 19,032,875.79 euros"; implementation 2026.01.01–2032.12.31; "Rat eradication will be conducted on 52 islands and islets in the Ngerukewid & Ngemelis Island Clusters"; Apolima; "Tofua Island and three surrounding islets"; Alofi; reintroductions of the Federico nut cycad, the Mao, the Tongan Megapode and the Shy Ground-Dove; "58 islands" |
| @next_dollar.island_conservation (Alto Velo species) | https://www.islandconservation.org/restoring-alto-velo-island-reviving-a-critical-island-ocean-connection/ | verified (species); see finding 1 (lead) | "the 1.02 km2 … island is home to several endemic species, including the Critically Endangered Alto Velo Curlytail and Alto Velo Anole"; "feral cats and black rats"; "led by the American Bird Conservancy (ABC), SOH Conservation, and Island Conservation" |
| @next_dollar.island_conservation (Alto Velo funding, timing) | https://www.cepf.net/grants/grantee-projects/removal-alien-invasive-species-habitat-restoration-isla-alto-velo-dominican | reachable via search summary only | Grantee ABC, $477,376, June 2024–December 2026. The partners' field season of May–June 2026 is also from a search summary (seakeepers.org returned 404 and canari.org 429 to fetch.sh). Finding 1 rests on the IC page plus the fact's own note, so it stands without these. |
| @next_dollar.island_conservation (islet cost anchor) | https://www.cbd.int/doc/lifeweb/Ecuador/images/FeasibilityAnalysis.pdf | verified | Budget table, pp. 47–48: "SUBTOTAL PROGRAM EXPENSE … 8,738,901" |
| counterfactual_adj (DIISE anchor) | DIISE feature service | not re-checked | low in round 2; not re-opened |

## Drivers
Top five (tornado):
1. `$species_existence_value`: the reader's value, 1:1.
2. `$missing_data_discount`: the shared slider.
3. `@next_dollar.island_conservation`: the money is verified. "Use" is now built, but it rests on Alto Velo (finding 1).
4. `@nature.extinction_change_lasting_vs_100y`: a shared judgment anchored on Mooers et al. 2008.
5. `flo_invert_risk_removed`: a judgment anchored on Chiba 2010 and McCreless et al. 2016.

Next come `attribution_share_shared`, `counterfactual_adj`, `flo_success` and the shared 100-year chances.

The round-2 fixes moved the result 0.0131 → 0.0144. Finding 1's fix would take it to about 0.005. After that fix, the model would gain most from Floreana's confirmation of rodent-free status and from a published budget for any 2027+ operation.
