# Audit: darkweb-ai-misuse-monitoring-charityevals, round 6
Result: 1.000e-4 daly/$ = 0.1000 years of healthy life per 1,000 dollars (range 0.000–1.384, 20% of draws at or below zero, as audit-model prints them). Verdict: fix needed.
Verdict: fix needed
Model-sha: b8e6ba4adbf02f4debbd113b85eaa3e0308c5e8829c02f7540cb8fba086bc6d6
Rules: 0.10.1
Scope: scoped verification of round 5's fixes (idea model, no accounts; scope unchanged).
Preflight: pass (no blocking line); lows: stale generated files, prose-typed fb_staff_years_per_person.
Previous round: r5 high 1 (employer_cost_load literal copy): resolved (formula @forecasting_org.oncost_factor; the five stale employer waivers removed; no INV-4 or shared-fact line). r5 medium 2 (competitors; open_weight_counterfactual): resolved in the two counterfactual explainers (Flare, ThreatDown, GreyNoise added, count about eleven, "None tracks over time" gone, 0.12 to 0.07 (0.03-0.2); result 0.1132 to 0.1000 as computed in r5 (-11.6%)). r5 medium 3 (manual_work_fte): resolved (KELA quote dropped, plain judgment, reference class of the owner's earlier plan stated in the fact; no public analyst headcount exists).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | presentation | alumni route note and write-up line 112; route "Alternative version: confidential briefings" | Typed results now stale after the fix. (a) "0.0871 to 0.113 years of healthy life per $1,000" (alumni note in the model and writeups/...monitoring-charityevals.md line 112); the model is now 0.1000 (0.0769 without alumni). (b) The briefings route note says the confidential variant is "about 0.058 against this version's 0.087 (a third less)", and its share is 0.33; the pair is now 0.058 against 0.100 (about 42% less), so the share should be 0.42 (and the sibling's moves too, finding below). | model JSON; write-up line 112; audit-model Bottom line 0.1000 | Delete the typed figures: "the route adds about 30% to the result" with no numbers (or tokens), and in the briefings route note write "about 0.058 against this version's 0.100 (about 40% less)", share 0.42. | none on the result; a donor reads two wrong figures |
| 2 | low | presentation | route "Version: track the openly distributed uncensored..." | Note says "a counterfactual of 12% against 20%"; open_weight_counterfactual is now 7%. | route note | Write "7% against 20%". | none |
| 3 | low | presentation | prose | fb_staff_years_per_person typed "2.5"; generated files stale. | preflight lows | Use {{row:...}}; run npx tsx scripts/summaries.ts. | none |

## Sources checked
Facts added by the fixes were read in the explainers only; r5 fetched Flare and GreyNoise (verified) and the ThreatDown figure came from secondary coverage with the vendor's August blog verified, as the fixer states. Not re-fetched.

## Staff alumni
Unchanged since r5 and correct (uplift only, capped, own mix); no new problem.

## Drivers
As r5: ai_catastrophe_chance and the shared misuse cut, the shared sliders, catastrophe_relevant_share, detection_uptake_adj and misuse_counterfactual, then automation_efficiency through manual_work_fte (now with a stated reference class). Open items are text only.
