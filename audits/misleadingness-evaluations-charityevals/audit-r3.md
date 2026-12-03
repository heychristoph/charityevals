# Audit: misleadingness-evaluations-charityevals, round 3
Result: 1.306e-5 daly/$ = 0.01306 years of healthy life per 1,000 dollars (range 0.000–0.1270, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 1.468 (×0.008897). Verdict: fix needed.
Model-sha: 3c2f0e1171b3a7530feeb8500c60b9194da9659476420bbae82e85a1a99eb5ae
Rules: 0.7.1
Scope: unchanged programme (expert ratings of frontier models' finished AI-safety work at increasing review time, plus a public collection of cases; $5.2M over five years, all AI misalignment work). This round audits the route audit's changes (diff against HEAD): `unmodelled_benefits_adj` {−0.05, 0.07, 0.3} → {0, 0.30, 0.8} (outside researchers' calibration +18%, governments' use +5%), `speedup_harm_share` −5% → −7% (a good score used to hand safety research to AIs sooner), `routes`, `gaps` and the write-up. The source page (coefficientgiving.org/tailwind/initiatives/) returns 403 to scripts (checked today); read from the write-up's quotes and inventory/ideas-2026-11.md line 150.
Preflight: pass (no blocking line). Output:
```
medium peer-mention write-up: names AI character evaluator (idea)'s model or result ("AI character evaluator would measure models'"): site text never compares with other charities, their models or results; say it in this model's own terms (the evidence, the rule or the shared figure it reads), and name another organisation only as the source of a figure
low generated generated/distributions.json: misleadingness-evaluations-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
audit-model: one medium, "far-below" (0.0089× the cause median). Round 2 traced it (all misalignment work, no misuse share; METR, Redwood and MIRI sit at the same level), so it is explained, not a finding.
Previous round: round 2 passed with no open high or medium.

Result path: round 2's 0.0108 → 0.01306 (+21%), from the benefits and harm shares ((1 + 0.30 − 0.07 − 0.005) / (1 + 0.07 − 0.05 − 0.005) = 1.21).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | units / missing-route sizing | unmodelled_benefits_adj (outside researchers' calibration, "+18%") | The route's own arithmetic gives about +61%, not +18%. The route value takes the mobiliser's share ($1.65M × 0.5 × 0.35 × 0.3 = $0.087M of typical work), but the "+18%" divides it by the company branch *before* the mobiliser's share ($3.62M × 0.75 × 1 × 0.5 × 0.35 = $0.476M); with the share on both sides, as the branch actually counts it (ai_attribution_share 0.105), the branch is $0.143M and the route 61% of it. Separately, the 1,100 FTE (McAleese 2025) is the whole field, about 600 technical and 500 non-technical, lab safety teams included, while the route is about technical researchers outside the companies checking AI-produced safety work. On the technical 600 the corrected route is about +33%. | Engine values: ai_work_dollars 3,624,310; catastrophe_relevant_share 0.75; eval_uptake_adj 1; ai_counterfactual_adj 0.5; ai_attribution_share 0.105. McAleese, AI Safety Field Growth Analysis 2025: about 600 technical and 500 non-technical FTEs (1,100 in total). | Recompute the route against the branch after the mobiliser's share, on the technical FTE (about 600, McAleese 2025): about +33% (+10% to +90%). Set unmodelled_benefits_adj to about {0, 0.45, 1.0} with the explainer and the gap note restated (+33% for the route), the route's share in `routes` re-sized (about 0.13 of the total, still a catch-all under a fifth), and the write-up's "+18%" and "a few percent of a $275M-a-year field" sentences updated. If the whole 1,100 is kept, the route is +61% and about a fifth of the total, so it needs its own branch (a multiplier on others' work: field FTE × cost_per_work_year × AI-assisted share × misled share × avoided share × counterfactual × credit). | 0.01306 → 0.01466 (+12%) on the technical FTE; → 0.01764 (+35%) on the whole field |
| 2 | medium | presentation | write-up "Neighbouring ideas on this site", "Gaps" | Preflight's peer-mention line: the write-up names other ideas' models (the AI character evaluator, AI incident investigations, frontier lab accountability) to draw boundaries. Site text never compares with other charities or their models. The text predates this round, but the check now fires. | Preflight output above; write-up lines 26 and 98. | Say the boundary in this model's own terms: "This model counts truth-seeking on finished research work only; models' general dispositions, incidents after deployment and companies' own safety claims are not counted here." Drop the paragraph's other model names and the gap bullet "The AI character evaluator". | 0 |
| 3 | low | routes | routes "Funders move money between safety agendas" | +2% left out with no anchor: fine, but its overlap with the researchers' route (both end in safety work redirected) is not stated. | Route notes. | Add an `overlap` note: funders' money moved counts the money once; researchers' own checking is the other route's. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| unmodelled_benefits_adj (field size) | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 (via facts/catastrophe.json cost_per_work_year) | verified, with a scope mismatch | "approximately 600 FTEs working on technical AI safety and 500 FTEs working on non-technical AI safety (1100 in total)"; the route is about technical researchers outside companies (finding 1). |
| unmodelled_benefits_adj (30% AI-assisted, 5% misled, 10% avoided; governments +5%) | none | judgment, no anchor | Stated as such. |
| speedup_harm_share (−2% early hand-off) | none | judgment, no anchor | Stated as such. |
| idea source | https://coefficientgiving.org/tailwind/initiatives/ | unreachable | 403 to scripts; inventory line 150 and the write-up's quotes used. |

## Routes
My list, from the source (paid experts rate models' outputs at increasing checking time, especially on AI-safety research; a public collection of real cases; so that companies train models to be more truth-seeking) and the lenses, before reading `routes`:

| Route (my list) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Companies change training so models mislead less on hard-to-check safety work | the AI branch | modelled | modelled |
| Outside researchers calibrate their trust in AI-produced safety work | +30% to +60% at the model's own factors | catch-all at +18% | mis-sized (finding 1) |
| Governments: AISI tests adopt the method; procurement "truth-seeking" principle | +5% | catch-all | catch-all |
| Journalists and the public press companies with the case collection | a cause of the company route | ruled-out | reason holds |
| Funders retarget safety money | +2% | left-out | gap (finding 3) |
| Everyday honesty for users | +10% | catch-all | catch-all |
| Staff who go on to other AI-safety jobs | +50% to +75% at the model's cut | left-out, pending the family proposal | allowed by "one consistent way" |
| Harms: training to the test (subtler deception), capabilities sped up by more reliable models, early hand-off of safety research, published tasks teaching models | −10% to −15% | −3%, −5%, −2%, −0.5% | catch-alls; harms searched as gains were |
| Versions: everyday tasks only; the case collection alone | lower | ruled-out | reasons hold |

Counted twice: the researchers' route counts only their own checking, never the models' improvement (the company route's). No double count found.

## Drivers
ai_catastrophe_chance (slider), @catastrophe.ai_extinction_cut_per_million (shared), mobiliser_share (slider), win_years_counted (slider), missing_data_discount (slider); own judgments eval_uptake_adj, ai_attribution_share_shared, ai_counterfactual_adj, and now unmodelled_benefits_adj (#11, moving to about #8 after finding 1).
