# Audit: misleadingness-evaluations-charityevals, round 4
Result: 1.466e-5 daly/$ = 0.01466 years of healthy life per 1,000 dollars (range 0.000–0.1404, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 1.468 (×0.009986). Verdict: pass.
Model-sha: 531a393d6a2533f642de03ed5202101115fe7dde53f27ac671759ceaeefab210
Rules: 0.7.1
Scope: a scoped verification of round 3's two mediums and the changes made for them (model as committed in feab0bed; write-up as of 2026-12-03 10:56). Programme unchanged: expert ratings of frontier models' finished AI-safety work at increasing review time, plus a public collection of cases; $5.2M over five years, all AI misalignment work. The source page returns 403 to scripts; read from the write-up's quotes and inventory/ideas-2026-11.md line 150.
Preflight: pass (no blocking line). Output:
```
low generated generated/distributions.json: misleadingness-evaluations-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
audit-model: one medium, "far-below" (0.00999× the cause median), traced in round 2 (all misalignment work, no misuse share; METR, Redwood and MIRI sit at the same level): explained, not a finding.

Previous round:
- Round 3 finding 1 (medium, the outside researchers' route sized at +18% against the branch before the mobiliser's share and on the whole field): **resolved**. `unmodelled_benefits_adj` is {0, 0.45, 1.0}; the explainer and the route note now take the field's about 600 technical FTE (McAleese 2025) × $250k = $150M × 30% × 5% × 10% × 4 years ≈ $0.9M, × 0.5 × 0.35 × the mobiliser's share ≈ $0.047M, against the company branch after the same share (≈ $0.14M): +33% (+10% to +90%). Net 10 − 3 + 33 + 5 = +45%, as stated. The route is a catch-all at share 0.017, under a fifth. Result 0.01306 → 0.01466 (+12%), as round 3's scratch run predicted.
- Round 3 finding 2 (medium, the write-up naming other ideas' models): **resolved**. The peer-mention preflight line is gone; the boundary is now said in the model's own terms ("This model counts truth-seeking on finished research work only; …"), in the write-up and as a `gaps` entry.
- Round 3 low 3 (funders' route overlap): fixed (an `overlap` note).

No new high or medium introduced by the changes.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | write-up "Counting each change once, and the ceiling" | "the researchers' route itself is a few percent of the AI-assisted work of a field of about 600 technical researchers": the route's $0.9M over four years against about $180M of AI-assisted work ($150M × 30% × 4) is about 0.5%, not a few percent. | route note arithmetic | Say "about half a percent". | 0 |
| 2 | low | routes / presentation | routes "Staff who go on to other AI-safety jobs"; write-up | As in the secret-loyalties model, the left-out alumni route was re-sized after round 3 at the field's typical mix (10% misuse, no source) to +1,300% (share 0.915), against +50% to +75% at the model's cut in round 3's list; it moves no number, but the write-up calls it "the largest missed route" and prints +1,300%. | routes note; write-up lines 35 and 95 | Anchor the field's misuse share in the family proposal, or print both figures ("+120% at this charity's mix, up to +1,300% at the field's"); say "left out pending a family rule", not "missed". | 0 |
| 3 | low | presentation | write-up "How this model was checked" | The route audit's changes and round 3's findings and fixes (the researchers' route re-sized, the boundary paragraph) are not recorded. | write-up lines 102–110 | Add a sentence on round 3 and its two mediums, resolved, and the result's rise of about a tenth. | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| unmodelled_benefits_adj (field size) | https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025 | verified in round 3 | "approximately 600 FTEs working on technical AI safety and 500 FTEs working on non-technical AI safety (1100 in total)": the 600 is now used. |
| unmodelled_benefits_adj (30%, 5%, 10%) | none | judgment, no anchor | Stated as such; range +10% to +90%. |
| idea source | https://coefficientgiving.org/tailwind/initiatives/ | unreachable | 403 to scripts. |

## Routes
Round 3's list stands (made from the source before reading `routes`). The researchers' calibration route, mis-sized in round 3, is now +33% (+10% to +90%) on the technical field after the mobiliser's share: status changed to "catch-all, sized". Funders' route has its overlap note. Every other route keeps round 3's status (company route modelled; governments +5% and everyday honesty +10% in the catch-all; journalists ruled out as a cause of the company route; alumni left out pending the family proposal; harms −3%, −5%, −2%, −0.5%; two versions ruled out). Counted twice: none (researchers' own checking only, never the models' improvement). The catch-alls stay under a fifth each.

## Drivers
ai_catastrophe_chance (slider), @catastrophe.ai_extinction_cut_per_million (shared), mobiliser_share (slider), win_years_counted (slider), missing_data_discount (slider); own judgments eval_uptake_adj, ai_attribution_share_shared, ai_counterfactual_adj, and unmodelled_benefits_adj (#11, 0 to +100%: 0.00986–0.02052).
