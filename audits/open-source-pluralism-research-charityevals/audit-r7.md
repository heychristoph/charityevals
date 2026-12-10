# Audit: open-source-pluralism-research-charityevals, round 7 (scoped verification of round 6's fixes)
Result: 3.608e-5 daly/$ = 0.03608 years of healthy life per 1,000 dollars (range -0.006845 to 0.5784, 30% of draws at or below zero, as audit-model prints them); cause median 0.3010 (x0.120). Verdict: pass.
Verdict: pass
Model-sha: 8a80c57aa3d1550ad7246aa4733b1cea6ba4b5fa7f9d7e8436b3c52de3e95f53
Rules: 0.10.1
Scope: as round 6 (neutral oversight study, idea model); only round 6's highs and mediums and what the fixes touched.
Preflight: pass (lows: swings past zero on research_uptake_adj and proliferation_push_share, stored simulation out of date, all expected).
Previous round: N1 (high) resolved: INV-4 waiver for catastrophe_relevant_share is in normalization-waivers.json with the right reason; preflight clean (the fixer's two extra waivers for compute_per_year are moot: the benchmark fact file was deleted today and no reference is left). N2 (medium) resolved: new row `proliferation_take_back` = -proliferation_harm_share / (1 + unmodelled_benefits_adj + speedup_harm_share + hazard_harm_share + jailbreak_hazard_share) reads live 0.3470 (harm share -0.3326), which matches the route's share 0.35 and the "about a third" in the note; the write-up's table, summary-adjacent text and sign bullet use {{row:proliferation_take_back}}; the alumni table is 23% (live 37.37 of 161.93 = 0.231, route 0.231); "three draws in ten" agrees with 30%; the alumni sentence now names only the missing-data step and the mobiliser's share (matches alumni_adj = missing_data_adj x mobiliser_share = 0.15).

Checks. The ruled-out advocacy version now says only "lower", with no typed result. I checked it by scratch run (push 1.5%, proliferation uptake 1, racing -3%, multi-agent hazard -2.5%, dominance as +10% in the benefits share, research uptake unchanged at 0.5): 0.025 to 0.031 against 0.036, so "lower" holds on the reading that the harm's own uptake stays at 1; only if the advocacy version also halved that uptake would it come out higher (0.039-0.045), which the text does not say. Staff-alumni rule intact (cap binds, applied once, own mix, no double cut).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | presentation | write-up line 74 | Types "About 28% of the simulation's draws are zero or below"; audit-model and the page show 30% (the route text and sign bullet say three draws in ten). | audit-model | Say "About three draws in ten" or "30%". | none |
| L2 | low | presentation | write-up lines 72, 91 | Types "+344% of the result without the route" for the uncapped alumni value; it is not a live token and I could not tie it to a row, so it can drift. | write-up | Replace with a token or drop the figure ("several times"). | none |
| L3 | low | presentation | generated/distributions.json | Stored simulation out of date. | preflight | Run summaries.ts. | range only |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| proliferation_push_share | ntia.gov NTIA open-weights report | not re-fetched | unchanged since round 6 |

## Drivers
research_uptake_adj (judgment, no anchor, stated), proliferation_push_share (anchored), ai_catastrophe_chance, the shared misuse cut, mobiliser_share, win_years_counted.

Re-stamped (10 Dec 2026), rule reform-speedup: Merge of main into the reform-speedup branch: the model reads @reform_speedup for its kind instead of the removed win_years_counted slider. Mechanical: headline unchanged, 1 row changed, against 61efceb0.
