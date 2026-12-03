# Audit: ai-diet-coach-charityevals, round 4
Result: 8.296 ced/$ = 9.471e-4 years of healthy life per 1,000 dollars (range 0.000–0.008633, 20% of draws at or below zero, as audit-model prints them: the page's); cause median 1.617e-4 (×5.856). Verdict: fix needed.
Model-sha: 2ec6d16e233cb8bbecf759c8bc25d02dfed32c0e3cdf72d96855b1bdb03c27d0
Rules: 0.7.1
Scope: the owner's idea (inventory/ideas-2026-11.md line 91: "A Challenge 22-style AI mentor helps people who sign up cut animal products, at near-zero cost per person"; owner, no public write-up). Unchanged own branch (US, ad-recruited, years 2–5 cohorts). This round audits the route audit's changes (diff against HEAD): a new partner branch (16 rows: Veganuary's sign-ups × English-speaking share × adoption chance × opt-in, the coach's added persistence only, its own counterfactual and credit, coaching and integration costs in the later years' variable costs), `organic_per_paid` 0.3 → 0.2 (partner newsletters taken out), `credited_meals` now the sum of both branches, `routes`, `gaps`, summary, story and write-up.
Preflight: pass (no blocking line). Output:
```
low routes routes "Harm from a wrong or unsafe answer, and reputational harm": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "Ads seen as automated or manipulative, and backfire": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low routes routes "The built-in randomised evaluation informs other challenges' design": no share: give the route's share of the total from its quick estimate (.claude/skills/build-cea/references/impact-routes.md section 2)
low generated generated/distributions.json: ai-diet-coach-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 3 passed with no open high or medium.

Result path: HEAD 7.057e-4 → 9.471e-4 (+34%). Partner credited meals are 637,231 of 1,554,508 (41%, as the route note says); removing the branch and its costs gives 6.545e-4 (the own branch alone, after organic_per_paid fell to 0.2).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | normalization (simulation, 2.18) | partner_adoption_chance | "Chance a challenge offers the coach to its sign-ups in the years counted" is a one-off event (a partner agrees or not), not a share of many, but it is drawn as a smooth share. normalization.md: a row that is "the chance one event happens at all … is marked `single_event`". As it stands the page's range and chance of no good understate how much of the partner branch is all-or-nothing. It is not a second success step (it is the branch's own uptake, not "may not get going"), so it stays. | Row has no `single_event`; partner branch is 41% of credited meals. | Add `"single_event": true` to partner_adoption_chance (its range {0.1, 0.5, 0.9} stays). | best guess unchanged; the page range widens and more draws sit near the own branch alone |
| 2 | medium | missing-route (the easy version) | routes "Version: other languages and lower-cost countries" | The route note's own quick estimate puts a Portuguese/Spanish version at ×1.5 to 3 of the modelled US version, and it is ruled out because "no anchor for cost per registration or effect" and "it would be its own model". Thin evidence is the missing-data discount and a wide range, never a reason to drop a route or a better version (impact-routes.md sections 1.3 and 3); the owner's row names no country. My own quick estimate for Brazil agrees on the direction: registrations at roughly a third of the US cost (×3 reach), the climate value per meal about twice the US's with Brazilian beef's land-use carbon (×1.5 on the 86% of value that is climate and health), evidence transfer about ×0.6: about ×2.7. | Route note; ai-plant-based-menus-charityevals reads the Brazilian beef climate figures already; ACE notes cited in cost_per_registration's explainer record lower ad costs outside the US. | Either re-place the idea in Brazil (Portuguese), reading cost_per_registration from a dated Brazilian ad-cost source and the Brazilian beef climate rows the plant-based-menus model reads, with evidence_adj lowered for the transfer; or keep the US and put the owner's decision for the US (with its date) in the write-up's "The version modelled" paragraph and the route note. | the builder's ×1.5 to 3 if re-placed; 0 if the owner decides the US |
| 3 | low | presentation | write-up "How this model was checked" | The route-audit sentence was spliced into the middle of round 1's list: "… all made: A steelman route audit (2026-12-03) …", so the bullets after it now read as the route audit's changes. | writeups/ai-diet-coach-charityevals.md line 90. | End round 1's sentence with "all made:" followed by its bullets, and put the route-audit sentence after the round 3 paragraph. | 0 |
| 4 | low | routes | three harm and field routes | No share (preflight lows). | preflight | Give each a share from a quick estimate (the unsafe-answer harm about −1%; ad backlash about −1%; evaluation informing others about +2%), or say "unsized" in `share`'s place as the schema allows. | 0 |
| 5 | low | source | partner_signups | Veganuary's 2023 count is the latest official sign-up figure the row cites; the explainer says interest has dipped since but names no later figure. | Veganuary page, fetched today. | Cite a later year's official count if Veganuary published one, else say 2023 is the latest published. | within the range |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| partner_signups | https://veganuary.com/en-us/record-number-of-people-worldwide-participate-in-veganuary-2023/ | verified | "with 706,695 people officially signing up from nearly every country in the world and in all 50 US states" |
| partner_optin_share | https://doi.org/10.1038/s44168-024-00192-4 | verified | "Out of 2745 registrations, 1606 were eligible and received the baseline survey"; the randomised sample is 1213 (44% of registrations), as the explainer says |
| partner_uplift_share | same | verified | "VC-I reduced APC by 17.3%, and VC-S by 15.5% … at the endline"; "One and 3 months after the intervention, the effect of VC-I disappeared"; VC-S 12.7% and 11.3% |
| partner_reachable_share, partner_adoption_chance, partner_integration_cost, partner_counterfactual_adj, partner_attribution_share_shared | none | judgment, no anchor | Stated as such; ranges wide. |

## Routes
My list, from the owner's row (AI mentor for people who sign up, near-zero cost per person, Challenge 22-style; PETA's outreach as the baseline) and the lenses, before reading `routes`:

| Route (my list) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Own sign-ups (ads) cut animal products: animals, climate, health | the own branch, about 0.65e-3 per $1,000 | modelled | modelled |
| Existing challenges' sign-ups get the coach (Veganuary, Challenge 22, ProVeg): the "near-zero cost" version | +30% to +50% | modelled (partner branch) | modelled; overlap handled (organic sign-ups cut, added persistence only) |
| Household members eat the participant's cooking | +10% to +20% | left-out (+15%) | gap, reason holds (no anchor, under a fifth) |
| Friends who join | in organic_per_paid | modelled | modelled |
| Evaluation informs other challenges' design (information value) | a few percent | left-out | gap |
| Companies: more plant-based demand | the same meals (production response) | ruled-out | same change |
| Harms: unsafe nutrition answer, ad backlash, substitution to chicken or fish | small; substitution is in the meal mix | left-out / in chain | gaps; give shares (finding 4) |
| Crowding out a partner's human mentors (Challenge 22) | inside partner_uplift_share's low end | in the row | modelled through the range |
| Version: other languages and cheaper ad markets | ×1.5 to ×3 | ruled-out for lack of anchors | missed easy version (finding 2) |

Counted twice: own and partner participants are different people (organic_per_paid cut by the partner newsletters' third), and partner meals count only the coach's added persistence; one count of meals feeds three outcomes. No double count found. The partner branch shares the one success step (partner_total_adj reads success_adj; reach × scale_share_if_running). Harms got a lighter search than gains (finding 4).

## Drivers
missing_data_discount (slider), @diet_effects.health_dalys_per_kg_meat (shared), tail_years (judgment), rel_reduction_3m (the trial), ai_coach_vs_trial_app (judgment). The partner branch's own rows do not reach the top 12; partner_adoption_chance would move most once drawn as a single event. What would most improve the model: a partner's letter of interest (sets the adoption chance) and the coach's own pilot effect.
