# Audit: wild-animal-welfare-technology-charityevals, round 5
Result: 1.856e-7 uov/$ = 3.635e-6 years of healthy life per 1,000 dollars (range 4.383e-7 – 2.267e-5, 0% of draws at or below zero, as audit-model prints them: the page's); cause median 1.937e-4 (×0.019). Verdict: pass.
Model-sha: 77f8c64c528a8e62a003c3dc0150aea0e1bf28052fa362c7d425e46c99620f37
Rules: 0.7.1
Scope: a scoped verification round on the strongest model (the fixes touch a branch worth a fifth of the result and the main catch-all): round 4's high and medium, the changes made for them, and any new high or medium those changes introduced. Changed since round 4: careers_changed is now the formula 0, with its explainer pointing to a pending template proposal (.claude/skills/build-cea/templates/proposals/2026-12-03-research-org-careers-moved.md); the careers route is `left-out` with share 0.21 and `pending`; research_side_effects went from +20% (−10% to +60%) to +5% (−20% to +40%), its explainer rebuilt; there are new routes for conservation monitoring (left out), new money (catch-all) and a direct-pilot version (ruled out); gaps, summary and write-up. The spending-changed branch, budget and success step are unchanged and not re-audited.
Preflight: pass (no blocking line). Output:
```
low generated generated/distributions.json: wild-animal-welfare-technology-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round:
- 1 (high, careers counted in one model of the family alone): **resolved**. careers_changed is 0 and careers_value is 0. The route is left out with its size (about a fifth) and `pending` the proposal. The proposal exists, names the family's models, the rows to add (careers_people_reached × careers_moved_share), the anchor and its weakness, and the one wave in which to apply it. The summary no longer mentions careers. The write-up's route table, "The version chosen" and "Careers" say the same.
- 2 (medium, research_side_effects raised by a route outside the years counted): **resolved**. Conservation monitoring is now left out "after the years counted (I1)", with a quick estimate under 1%, on the same rule as the ruled-out camera-trap version. New money is a stated quick estimate valued as moved money: $350,000 ($100,000 to $1 million) × share_changed's 10% × counterfactual_adj's 60% ≈ $21,000, +14% of the spending changed (about $155,000). Pilots add +1% and harms −10%, for a net of +5% (−20% to +40%), as round 4 proposed. Valuing a new dollar's gain at a shifted dollar's is a stated, cautious choice, not an inflation.

The result is back to round 4's computed value with both fixes (5.260e-6 → 3.635e-6, ×0.69). At the defaults moved_value is all of it. The one shared money-moved success step (no zero draws) is the right I4 form and is used once.

No high or medium finding.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | presentation | careers route, proposal | The route's share is 0.21 and the write-up says "about a fifth"; the proposal says "about 23%". | routes; proposal "Sizes found". | Use one figure (21%, the share at the current result) in all three places. | None |

## Sources checked
No new sourced numbers. The changed rows are a judgment (research_side_effects: the Wildlife Technology Fund named as the reference class, as in round 3) and a formula (careers_changed 0). The proposal file was read in full.

## Routes
My list from round 4 (made from the source page, "Prepare a path for wild animal welfare technology", and the lenses before reading `routes`), with the statuses now:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| The roadmap changes how funders and groups spend WAW money | the main route | modelled | modelled |
| Datasets, tools and metrics for conservation and welfare monitoring | <1% within the years counted | left-out (I1) | **resolved** (round 4 finding 2) |
| Technology map → interventions piloted sooner | after year 5 | ruled out (I1) | holds |
| Datasets and benchmarks for frontier labs | after year 5 | left-out | holds |
| New money drawn into the field | +14% of the spending changed | catch-all, stated estimate | **resolved** |
| Engineers and ecologists move into WAW | ~21% if counted | left-out, pending proposal | **resolved** (round 4 finding 1) |
| Wildlife agencies adopt welfare-led tools | after year 5 | left-out | holds |
| Existing incubator teams' and the Wildlife Technology Fund's work | in counterfactual_adj | inside | holds (I8) |
| Harm: ecological side effects, backlash, drone disturbance | ~−10% | catch-all | holds |
| Harm: crowding out other WAW work | inside the spending-changed valuation | inside | holds |
| Versions: roadmap, camera-trap scoring, a direct pilot | roadmap chosen | two ruled out with quick estimates | holds (round 4 low 3 done) |

Counted twice: no. The new money in the catch-all is new dollars, kept apart from informed_money (others' existing spending), and careers are 0. Steelman inflation: none now. Both raises from the steelman were undone, each with a reason that holds. Harms got the same search (−10% kept).

## Drivers
1. $mobiliser_share, 2. $missing_data_discount, 3. $chicken_vs_person, 4. $win_years_counted, 5. $daly_per_sad (all shared). Then share_changed and share_informed (judgments), waw_spending, evidence_adj, counterfactual_adj, the shared fixed costs.
audit-model's far-below medium (×0.019 of the cause's median) traces, as in round 4, to the spending changed: about $155,000 of an $8M field's money, valued at the improvement only. It is a money-moved idea in a small field, not a wrong row.
What would most improve the model: a count of funders' decisions changed by a comparable roadmap (for example Wild Animal Initiative's research agenda) to anchor share_informed and share_changed.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (Eurostat figure cited, ×0.998; wording). Mechanical: headline unchanged, against HEAD~1.
