# Audit: wild-animal-welfare-technology-charityevals, round 4
Result: 2.686e-7 uov/$ = 5.260e-6 years of healthy life per 1,000 dollars (range 8.468e-7 – 2.827e-5, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×0.031). Verdict: fix needed.
Model-sha: 455dd4a4e600214448376564a7e60046d090be014b2a53977aca11848b03078e
Rules: 0.7.1
Scope: a full audit of what the steelman route audit changed (working tree against HEAD cbffbb50). careers_changed went from 0 to 1.5 (0.3–5), with careers_value now × success_adj and the career rows' explainers rewritten. research_side_effects went from +5% (−20% to +40%) to +20% (−10% to +60%), its explainer now listing routes. Also new: `routes`, `gaps`, summary and write-up. No rows were added or removed. The spending-changed branch (informed_money), budget and success step are unchanged since round 3 and not re-audited. The programme is still the source's own example (the roadmap).
Preflight: pass (no blocking line). Output:
```
low generated generated/distributions.json: wild-animal-welfare-technology-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 3 passed with no open high or medium.

The result moved from 3.635e-6 to 5.260e-6 (×1.45). At the defaults, moved_value is 0.367 uov (the spending changed, ×1.2 for the catch-all) and careers_value 0.0977 uov (21% of the result). The shared money-moved success step (no zero draws) is the right I4 form for this idea and is used once.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | careers_changed (routes "Technologists and scientists move into wild animal welfare work") | Careers of people the charity pays or meets at workshops are a route the family's other research organisations don't count. CGD ("its alumni's later careers ... not counted"), LEEP, LaBRI, CEARCH, CSF, IGN, ARMoR and the others take careers_changed 0 unless the charity runs a careers programme (80,000 Hours, AIM's fellowships, the talent ideas). Adding it to one idea alone ranks it above them for a counting rule, which impact-routes.md section 3 ("One consistent way still wins") forbids. That section's fix is the route left-out with its size and `pending`. The value, 1.5 careers, is also a judgment "with no anchor". | careers_changed across policy-research-meta models (scan of models/); impact-routes.md §3. | Set careers_changed back to 0. Keep the route left-out with its size (about 21% of the result) and `pending` naming a template proposal (build-cea step 3) that the family count careers moved by a research organisation's contracts and workshops. Say so in the write-up, and take "and move about {{row:careers_changed}} technologists" out of the summary. | ×0.79 (5.260e-6 → 4.154e-6, scratch run) |
| 2 | medium | double-counting | research_side_effects | The steelman raised the catch-all from +5% to +20%, half of it (+15%) for "conservation monitoring groups adding welfare measures ... a few projects (no anchor)". The model rules out the version "an AI welfare-scoring model for camera-trap networks" because "its value still runs through later interventions after the years counted". Welfare data gathered by conservation monitoring is the same mechanism, so by the model's own reasoning its value falls after the five years (I1). The +15% for new money drawn in has the same weakness ("no anchor", $25,000–100,000 assumed). | routes[3] and routes "Version: build an AI welfare-scoring model..."; row explainer. | Value the conservation-monitoring part on the same rule as the ruled-out version: 0 within the years counted, the route left-out "after the years counted". Keep the new-money part only with a stated quick estimate valued as moved money (new dollars × the destination's value over the funders' alternative). Best guess about +5%, the range as before. | ×0.90 for research_side_effects 0.05 alone (5.260e-6 → 4.741e-6); with finding 1, 3.635e-6 (×0.69) |
| 3 | low | routes | routes | The versions considered are only the camera-trap scoring model. The source's own interventions allow a direct pilot (urban wildlife fertility control, drone-delivered vaccines). | impact-routes.md §1.3. | Add one direct-pilot version as ruled out with its quick estimate (small within five years). | None |

## Sources checked
No new sourced numbers. The changed rows are judgments (careers_changed, research_side_effects), and the shared career rows read facts/meta.json as before.

## Routes
My list, written from the source page ("Prepare a path for wild animal welfare technology") and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| The roadmap changes how funders and groups spend WAW money | the main route (~58%) | modelled | modelled |
| Datasets, tools and metrics for field researchers (conservation and welfare monitoring) | value after the years counted | catch-all +15% | **inconsistent** (finding 2) |
| Technology map → interventions (euthanasia, drone vaccines) piloted sooner | after year 5 | ruled out (I1) | holds |
| Datasets, benchmarks and training environments for frontier labs; narrow open models | after year 5 | left-out | holds |
| New money drawn into the field (technology funders) | unanchored | catch-all +15% | finding 2 (state the estimate) |
| People and talent: engineers and ecologists move into WAW | ~21% if counted | modelled | **counting rule breached** (finding 1) |
| Wildlife agencies adopt welfare-led tools | after year 5 | left-out | holds |
| Existing incubator teams' work ("several ... already started") | in counterfactual_adj | inside | holds (I8) |
| Harm: ecological side effects, backlash with ecologists, misuse of drones | ~−10% | catch-all | holds |
| Harm: crowding out other WAW work | inside the spending-changed valuation | inside | holds |
| Versions: roadmap (source's), camera-trap scoring, a direct pilot | roadmap chosen | one version ruled out | low 3 |

Counted twice: careers and informed_money are kept apart (salaries not in informed_money), as the overlap note says. Steelman inflation: yes, in two places. A family-wide route was added to one model (finding 1), and the catch-all was raised by a route the model's own I1 reasoning puts outside the years counted (finding 2). Harms got the same search (−10% kept).

## Drivers
1. $mobiliser_share, 2. $missing_data_discount, 3. $chicken_vs_person, 4. $win_years_counted, 5. $daly_per_sad (shared). Then share_changed and share_informed (judgments), waw_spending, the shared fixed costs, counterfactual_adj and evidence_adj.
The gap to the cause's median (×0.031) traces to the spending changed: about $155,000 of an $8M field's money, valued at the improvement only. It is a money-moved idea in a small field, not a finding.
What would most improve the model: a count of funders' decisions changed by a comparable roadmap (for example Wild Animal Initiative's research agenda) to anchor share_informed and share_changed.
