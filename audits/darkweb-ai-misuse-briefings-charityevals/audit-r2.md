# Audit: darkweb-ai-misuse-briefings-charityevals, round 2
Result: 5.827e-5 daly/$ = 0.05827 years of healthy life per 1,000 dollars (range 0.000–0.6635, 22% of draws at or below zero, as audit-model prints them). Verdict: fix needed.
Verdict: fix needed
Model-sha: f2eaea88011b25f21fe6bb59b62b5a02e036bea022936883ea5a4798076816f6
Rules: 0.10.1
Scope: scoped verification of round 1's fixes (idea model, alternative to the public series; scope unchanged).
Preflight: pass (no blocking line); lows: stale generated files, prose-typed fb_staff_years_per_person.
Previous round: r1 high 1 and 2 (employer_cost_load): resolved (preflight clean). r1 medium 3 (competitors): resolved in text (Flashpoint, Sekoia, Google GTIG Sept 2026 report via secondary coverage instead of the unfound Nov report, plus Flare, ThreatDown, GreyNoise; count about eleven) and misuse_counterfactual 0.12 to 0.09 (0.03–0.3), as asked. r1 medium 4 (detection_uptake_adj): resolved (0.65 to 0.6, the irrelevant quote removed, explainer says there is no anchor).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | double-counting / consistency | open_weight_counterfactual (0.09, 0.03–0.25) | The sibling public version's open_weight_counterfactual was just lowered 0.12 to 0.07 (r5 of the public model), so this variant's 0.09 is now above the public one, against its own explainer ("restricted briefings to AI security institutes, which run such evaluations themselves, duplicate more than a public series would", "the public version: 12%", now stale). Alternatives read the same judgments, ordered as their reasoning says. | both models' rows; scratch run with 0.05 (0.02–0.2): 0.0583 to 0.0481 | Set best 0.05 (0.02 to 0.2), change "(the public version: 12%)" to "(the public version: 7%)", and the route note's "a counterfactual of 12% against 20%" to "5% against 20%". | -17% (0.0583 to 0.0481) |
| 2 | medium | presentation | alumni note, write-up line 112, route "Alternative version: the owner's public open series" | Typed results stale: "0.0584 to 0.0759" (model now 0.0583, 0.0448 without alumni); the alternative route says the public version is "about 0.087 against this variant's 0.058 (half again as much)" with share 0.49; now 0.100 against 0.058 (about 1.7 times); share about 0.71 (re-compute after finding 1). | model JSON; write-up line 112 | Remove the typed figures from the alumni note and write-up; rewrite the route note with the current pair and set the share to match (public/briefings - 1). | none on the result |
| 3 | low | presentation | prose | fb_staff_years_per_person typed "2.5"; generated files stale; r1 lows 6 and 7 (owner_run_share, hazard anchor) left, fine. | preflight | As r1. | none |

## Sources checked
detection_uptake_adj's source removed (no number to check). Added competitor items read from the explainers only; Flashpoint, Sekoia and the Flare and GreyNoise items were fetched by the r1/r5 auditors; the Google GTIG item is secondary (stated in the text). Not re-fetched.

## Alumni and owner conflict
Unchanged and correct as r1. Best guesses are still below the public version's.

## Drivers
As r1; most improving: an anchor for detection_uptake_adj (none exists) and the ordering of the two counterfactuals.
