# Audit: ai-plant-based-menus-charityevals, round 4
Result: 3.287 ced/$ = 3.752e-4 years of healthy life per 1,000 dollars (range 0.000–0.003925, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 1.617e-4 (×2.320). Verdict: pass.
Model-sha: 648e023881aab7d7319a956e6ae02702643de2782650d2f62b72e2bc49b946d9
Rules: 0.7.1
Scope: the owner's idea (inventory/ideas-2026-11.md line 88: "AI redesigns institutions' menus to plant-based defaults, costs recipes and checks nutrition rules, reaching the long tail of schools and hospitals"; owner, no public write-up), placed in Brazil's municipal school networks; unchanged programme and budget ($1.61M over five years). This round audits the route audit's changes (diff against HEAD): two new catch-all shares on `credited_meals` (`other_institutions_share` 10%: state networks, hospitals, universities, kitchens; `tools_for_others_share` 8%: other programmes using the open tools), the municipal-savings route left out at 0 for want of a cost comparison, `routes`, `gaps` and the write-up.
Preflight: pass (no blocking line). Output:
```
low routes routes "A federal or state procurement rule built on the costed menus": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "Children's habits and home spillover": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "Reputational harm from an AI error or from outreach seen as automated or astroturfed": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low generated generated/distributions.json: ai-plant-based-menus-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
audit-model: one medium, "spread" (270,681×), waived for the reason rounds 1–3 gave: the summary and write-up say the result is mostly uncertainty.
Previous round: round 3 passed with no open high or medium.

Result path: round 3's 3.180e-4 → 3.752e-4 (+18%, the two shares: × 1.18).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | double-counting (credit) | tools_for_others_share | The quick estimate already halves the credit ("the charity takes half the credit for those"), and the share then multiplies credited_meals, which carries total_adj with attribution_share_shared 0.8 for the charity's co-advocates in its own networks. Others' networks get both cuts (0.5 × 0.8). | credited_meals formula; canonical rows (attribution_share_shared 0.8). | State the share before the 0.8 (0.08 / 0.8 = 0.10) or drop the 0.5 from the explainer's arithmetic and say total_adj carries the credit. | about +1.7% |
| 2 | low | source | tools_for_others_share | The source URL https://hsi.org/?p=88774 now redirects to the Humane World for Animals home page, so the Sobral figure isn't on the cited page. The article exists at its new address (2.3 million meals a year, about 35,000 pupils, 20% of animal ingredients replaced). | scripts/fetch.sh today: 200 from humaneworld.org/en (home page). | Cite https://www.humaneworld.org/en/news/new-initiative-sobral-adds-plant-based-ingredients-more-23-million-meals-year with a quote. | 0 |
| 3 | low | routes | routes "A federal or state procurement rule" | No share and no best guess: "a 0.1% chance would add about 7%, a 1% chance about 70%". The upper figure would be well over a fifth, so the route needs a best guess to show it is under one. | Route note; preflight low. | Give the best guess (0.1%, about +7%, share about 0.05) with the 1% as the high end in `gaps`; the route stays left out. | 0 |
| 4 | low | presentation | write-up "How this model was checked" | "Two rounds of independent audit … so far": round 3 passed too. | Write-up, last paragraph. | "Three rounds of independent audit; round 3 passed." | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| tools_for_others_share (Sobral) | https://hsi.org/?p=88774 | unsupported at that URL (redirect) | Moved; content found at humaneworld.org (finding 2). |
| tools_for_others_share (Salvador 10 million meals) | (named in the explainer, no URL) | verified elsewhere | Reported by Green Queen and the NYC Food Policy Center; add a URL. |
| other_institutions_share (5% to 10% chance a state network adopts; half the meals per pupil) | none | judgment, no anchor | Stated as such; consistent with the municipal share_adopting rate (27 state networks). |
| idea source | owner's row, inventory line 88 | read | No public page. |

## Routes
My list, from the owner's row (AI redesigns institutions' menus to plant-based defaults, costs recipes, checks nutrition rules; schools and hospitals; the long tail) and the lenses, before reading `routes`:

| Route (my list) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Municipal networks serve plant-based days: animals, climate (Brazilian beef's land use), pupils' health | the main chain | modelled | modelled |
| State networks, hospitals, universities, community kitchens (the owner names hospitals) | +10% to +15% | catch-all 10% | catch-all, under a fifth |
| Other programmes (SVB, Humane World, Mercy For Animals) use the open tools | +5% to +10% | catch-all 8% | catch-all (finding 1) |
| Municipal budgets save money (payer saving, 2.21) | 0 on the one costed comparison | left-out at 0 | reason holds (no saving found) |
| Federal (PNAE) or state rule built on the costed menus | +7% at a 0.1% chance; a long tail | left-out | gap; give the best guess (finding 3) |
| Children's habits and home spillover | either sign | left-out | gap |
| Harms: backlash (the 2018 paediatric society criticism), AI nutrition errors, compensation at home | small; compensation in chain | gap / in chain | gaps |
| Version: US or UK hospitals and universities | lower (no land-use carbon, staffed programmes exist) | ruled-out | reason holds |

Counted twice: other programmes' networks are outside the charity's own (their work in its networks is in counterfactual_adj); the institutions share counts networks the chain doesn't. One credit cut too many (finding 1, the other way). Harms got a search, unsized.

## Drivers
share_adopting (judgment), mobiliser_share, win_years_counted, missing_data_discount (sliders), adopter_size_vs_average (judgment). The new shares don't reach the top 12.

Re-stamped (3 Dec 2026): Value-preserving lows and route-note updates (staff-alumni sizes redone); headline unchanged. Mechanical: headline unchanged, against HEAD.
