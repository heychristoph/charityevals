# Audit: animal-simulation-data-charityevals, round 4
Result: 3.114 ced/$ = 3.555e-4 years of healthy life per 1,000 dollars (range 0.000 – 0.009869, 83% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×2.1). Verdict: pass.
Model-sha: 293831fea0bcedd7511ff0989a46d5d1691d09cb719968f8b80f9cc5e06d3b84
Rules: 0.7.1
Scope: a full audit of what the steelman route audit changed (working tree against HEAD cbffbb50). New: other_markets_harm_vs_us (other markets' deaths and injuries per collision as a multiple of the US rate, 0.5, 0.25–1.5), folded into deaths_per_collision and injuries_per_collision. Also new: a catch-all `unmodelled_benefits_adj` (+15%, 0–30%) on the people's value only, mostly swerve crashes, net of a dual-use harm. Plus `routes`, `gaps` and the write-up. The collision chain, repair costs, budget and success step are unchanged since round 3 and not re-audited. The version is the source's own example (animasim's deer on a highway).
Preflight: pass (no blocking line). Output:
```
low simulation covered_share: alone at 0.00300..0.150 it moves the result ×0.100 / ×5.00: a calendar year drawn, a remainder of large figures or a net near zero?
low generated generated/distributions.json: animal-simulation-data-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @death_ages.road_injury_share_under5_usa, @death_ages.road_injury_share_5_14_usa, @death_ages.road_injury_share_15_49_usa, …: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
The covered_share low is a wide judgment range, not a remainder (unchanged since round 3).
Previous round: round 3 passed with no open high or medium.

The result moved from 3.419e-4 to 3.555e-4 (×1.04). The new multiple lowers the other markets' deaths and injuries (the US rate applied unchanged was too high, as the explainer argues), and the swerve share raises the people's value. The weighted average formula, (1 + r × m) / (1 + r), is right. The catch-all applies to the people's value only, at the side-effects weight like that value.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | unmodelled_benefits_adj | The swerve anchor uses AAA's older 300 deaths (2017). The AAA Foundation's 2026 study gives 277 deaths a year for 2020–2024 (353,800 police-reported crashes, 49,725 injuries) against IIHS's 210, about a third more rather than two fifths. 0.32 × just under half the people's value is about 14%, so 15% still holds. | AAA Foundation, Crashes Involving Animals: Prevalence and Characteristics (April 2026), search summary. | Cite the 2026 study (277 deaths a year) as the anchor. | ≈0 |
| 2 | low | comparability | routes "Version: livestock digital twins and farm robots designed for welfare" | The note sizes the version by another idea model's result ("future-farm-systems-design's idea is valued far below this one"). A route is sized by its own quick estimate, and site text never compares with other models. | routes note. | Replace with the version's own quick estimate (farm robots in use within five years × SADs per animal changed). | None |
| 3 | low | source | other_markets_harm_vs_us | The explainer mixes years and counts: 264,000 insured collisions (GDV, "last year") in one sentence and "about 282,000" against Destatis's 2023 injury crashes in the next. | GDV via web.de (fetched); Destatis table (fetched). | Use one year's GDV count with the same year's Destatis figure and say which year. | None |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| other_markets_harm_vs_us | https://www.destatis.de/EN/Themes/Society-Environment/Traffic-Accidents/Tables/general-causes-of-accidents-involving-personal-injury.html | verified | "Wild animals on the carriageway 2,549 2,412 2,351 2,268". |
| other_markets_harm_vs_us | https://web.de/magazine/auto/rekordhoch-deutschland-tag-passieren-720-wildunfaelle-32675770 | verified | "Insgesamt 264.000 solcher Unfälle"; "durchschnittlich ist es sogar ein Dutzend Unfalltote". |
| us_animal_collision_deaths | https://www.iihs.org/topics/fatality-statistics/detail/collisions-with-fixed-objects-and-animals | quote unchanged | 210 in 2024 (verified in round 1). |
| unmodelled_benefits_adj (anchor) | AAA Foundation | updated figure found | Low 1. |

## Routes
My list, written from the source page ("Build high-fidelity animal simulation models") and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Developers (braking, AV) use the data: fewer animal collisions, animals' pain | ~0.5% | modelled | modelled |
| The same collisions: people's deaths, injuries, repairs | ~86% | modelled | modelled (one change, two units) |
| Swerve crashes averted | ~13% | catch-all | holds (low 1) |
| Crash-test bodies and braking rules add animal scenarios | same change | ruled out (inside p_success) | holds |
| Robot mowers (hedgehogs), farm machinery (fawns), drones | under 1% each | left-out | holds |
| General-purpose robots and robot foundation models learn about animals | after year 5 | left-out | holds |
| Welfare-featured livestock digital twins | ~0.4% | version ruled out | holds (low 2 on the wording) |
| Companies pay for or commission data | funding, not a route | ruled out | holds |
| Harm: braking for animals causes rear-end crashes | netted in collision_reduction | ruled out (inside) | holds |
| Harm: better animal models for culling or pest robots | ~−1% | catch-all | holds |
| Harm: data used to optimise intensive farming | not this repository's data (roads) | not listed | holds |
| The struck deer's later life | sign unknown (2.25) | left-out, share 0 | holds |

Counted twice: no. One collision is valued once for the animal and once for the people, and the swerve crashes are crashes without a collision, so a different change. Steelman inflation: none. The only parameter added lowers the people's value outside the US, and the swerve share sits at its anchor. Harms got the same search.

## Drivers
1. $side_effect_weight (shared), 2. covered_share (judgment), 3. collision_reduction (judgment), 4. $mobiliser_share, 5. $win_years_counted (shared). Then $missing_data_discount, p_success, attribution_share_shared, counterfactual_adj.
The result is ×2.1 the cause's median, within 10×. The spread low is said in the summary.
What would most improve the model: a measured effect of animal scenarios in AEB testing on deer-strike rates (covered_share and collision_reduction).

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (citations, route names, dated figures); headline as the round printed it. Mechanical: headline unchanged, against HEAD.
