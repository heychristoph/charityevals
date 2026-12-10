# Audit: ai-first-animal-incubator-charityevals, round 10 (re-verification of rules sads-v2 and broiler-breeders)
Result: 4.903e-4 uov/$ = 0.009602 years of healthy life per 1,000 dollars (round 9: 0.01086; -11.6%, as the fix intended; range 0.002179 – 0.04264 as the page shows it, 0% of draws at or below zero; x4.8 the animal-welfare median of 0.001988). Composition (in units of value before side effects and the success step): money raised and shifted at the founded charities' value 1,464, the AI-first quality gain 202; side benefits +11% (+183), harms -4% (-67); x the success step 0.819.
Verdict: pass
Model-sha: 78889d5db53499187ca1e57e5ef3a08e92bf3e5a6c7aeae4dba47eb6494c9cb6
Rules: 0.11.1
Scope: round 9's one medium and two lows and the fix commit df130819 (`git diff 38123601..df130819`: `founding_side_benefits` best 0.25 -> 0.11 with its explainer, `value_destinations` explainer, the overlap, infrastructure-only and catch-all notes, route shares and notes, write-up lines 34, 65 and the table). The changed value's reasoning and the numbers the fixer typed checked against `scripts/audit-model.ts` and the engine's rows; preflight run.
Previous round: round 9, finding 1 (medium, `founding_side_benefits` 0.25 anchored on a 2.7 ratio): resolved. Best 0.11, low 0 and high 0.75 kept (as round 9 allowed). Finding 2 (low, 2.7 times and 1.2 to 1.4 times in the explainer and routes): resolved (1.3 times; 0.6 times). Finding 3 (low, write-up 2.7 times, +25%, route shares): resolved (line 96 is a dated history entry, left as round 9 said).

## Checks
- **The value change.** Reasoning: the tooling's +9% in dollars is valued at the animal-welfare portfolio, which is now 8.383e-4 a dollar against 6.627e-4 for the founded charities (`value_destinations`, engine): 1.265 times, so 9% x 1.265 = +11.4% in value; best 0.11 is that. The explainer states both figures (8.4e-4, 6.6e-4), the ratio (1.3), the +11% and the range 0 to +75%; the overlap block's note agrees ("+9% in dollars, about +11% in value ... founding_side_benefits' +11%"). Result moves 0.01086 -> 0.009602 as round 9 computed (x0.884).
- **Route shares** (gross share of the routes' absolute size at the defaults): founded charities' money 1,464 / 1,915 = 76%, quality 202 / 1,915 = 11%, tooling (1,666 x 0.11 = 183) 9.6%, harms (1,666 x 0.04 = 67) 3.5%, which the table gives as 76 / 11 / 9 / 3. The route notes' "about 80%" and "about 11%" of the result: 82% and 11-12% of the net 1,782. Rounded, within the rough-share convention.
- **Quick estimate of the infrastructure-only version**: "about 0.6 times the incubator's value" = round 9's 1.2 to 1.4 scaled by 1.265/2.7 (0.56 to 0.66). Holds.
- **Text left on the old basis**: grep for "2.7", "+25", "25%", "4.7" in the model and write-up: only line 96 (history), an unrelated 25% (Dell'Acqua) and "25% to 40% less time" remain.
- **Sign and plausibility**: positive, x4.8 the cause median, below the 10x line; no draw at or below zero, as for every meta organisation with the success step.
- **Preflight:** passes (no blocking line); lows: generated/distributions.json out of date, and a prose low (`founded_wait_discount` typed "76%" in a sentence), both as on main.

| # | Severity | Category | Row | Finding | Fix | Effect on result |
|---|---|---|---|---|---|---|
| (none open) | | | | | | |

## Sources checked
No source changed in the model; none re-fetched.

## Drivers
mobiliser_share 2.7e-4 – 0.107; missing_data_discount 3.8e-4 – 0.038; daly_per_sad 0.0022 – 0.023; chicken_vs_person 0.0060 – 0.024; founding_counterfactual_share 0.0048 – 0.0154; founding_side_benefits 0.0086 – 0.0153.

Re-stamped (9 Dec 2026), rule reform-speedup: A won reform counts the years it came earlier per kind of reform (facts/reform_speedup.json) in place of the one slider. Mechanical: headline 0.008704 → 0.008735 (+0.37%), 10 rows changed, against the tree before the rule.
