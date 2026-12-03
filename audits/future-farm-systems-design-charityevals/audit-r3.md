# Audit: future-farm-systems-design-charityevals, round 3
Result: 0.06519 ced/$ = 7.442e-6 years of healthy life per 1,000 dollars (range 0.000 – 1.652e-4, 74% of draws at or below zero, as audit-model prints them: the page's); cause median 1.676e-4 (×0.044). Verdict: pass.
Model-sha: bf5a3c8ed023f0a7c4ed1d862895e51c7baf5f38b68d49451b11f04bbf5b7c36
Rules: 0.7.1
Scope: a full audit of what the steelman route audit changed (working tree against HEAD cbffbb50). New: a barn-design branch, in which the same makers make a drier house design the default for the new houses they build (barn_* rows, in 2026 SADs at the shared footpad figure, with its own ced_chicken_2026 species row). Also new: an overlap cut on the alarm branch (alarm_wet_litter_share, barn_camera_share, alarm_overlap_cut), a catch-all `unmodelled_benefits_adj` (+15%), the intensification side effect now on both branches, `routes`, `gaps`, summary, story and write-up. The alarm branch, budget, success step and shared alarm figure are unchanged since round 2 and not re-audited. The programme is still ours. The barn design comes from the source's own first sentence ("Barns and software designed in the next few years may set conditions for animals for decades").
Preflight: pass (no blocking line). Output:
```
low generated generated/distributions.json: future-farm-systems-design-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
low generated generated/usage.json: out of date for @sad_factors.sads_per_severe_footpad_lesion_averted, @aim_sads.chicken_2026: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 2 passed with no open high or medium.

The result moved from 1.826e-6 to 7.442e-6 (×4.1). At the defaults, the barn branch is 70,397 SADs (2026), giving 0.0468 ced/$ (72% of the result). The alarm branch is 9,611 SADs (2025), giving 0.0184 ced/$. The catch-all adds 15%. Each branch goes through its own SAD version's species step (2025 alarm SADs ×2.88 to chicken pain days, 2026 ×1), which is right.

Barn reach: 7.86 bn European broilers × 12% (4% a year built new, averaged over the five win years as (years + 1)/2, houses built later left out) × 25% (the committing makers) × 1.5 (outside Europe) × 50% (not already dry) × 0.70 (scale). Per bird: 0.3 × 0.17 × 2.1 = 0.107 SADs. Credit: 0.15 attribution × 0.18 delivered (shared broiler fulfilment 0.3 × farmers keeping the default 0.6) × 12% chance × success × missing data. The arithmetic is checked and the years are consistent with I1 (only houses built in the win years count). The overlap with the alarm branch is counted once (alarm_overlap_cut, tiny because both commitments must happen), and the shared success step is used once.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | missing-route | routes; intensification_side_effect | A harm specific to the barn branch is not named. Under the EU Broiler Directive (2007/43/EC), farms may stock up to 39 or 42 kg/m² if they meet indoor-climate conditions (ammonia, CO2, humidity, temperature). A drier, better-ventilated default house makes the derogation easier to reach, so more birds per house. Kyvsgaard et al. (2013) find stocking density only weakly tied to footpad scores, so the harm runs through other welfare costs of density. Quick estimate: under a tenth of the barn branch. | Directive 2007/43/EC Art. 3 and Annex II; Kyvsgaard 2013 abstract (verified). | Name the mechanism in intensification_side_effect's explainer and in the harm route, with its quick estimate, and widen the row's low end if the estimate warrants it. | About −5% at most |
| 2 | low | source | write-up, Barn design bullet; barn_relative_fall | "Denmark's whole scheme removed about 60%" is linked to Kyvsgaard et al. 2013, whose abstract says "a dramatic decline in flock lesion scores between the years 2002 and 2005" but gives no 60%. The 60% is Lassen and Nielsen 2012's (cited for denmark_relative_fall in the sibling footpad models). | Kyvsgaard 2013 abstract (Europe PMC, fetched 2026-12-03). | Cite Lassen and Nielsen 2012 for the 60%, keep Kyvsgaard for wet litter as the cause. | None |
| 3 | low | sensitivity | barn_relative_fall, barn_share_not_yet_compliant, barn_farmer_takeup, barn_new_house_share_per_year | Four new judgments say "no anchor" or rest on loose ones (ranks 11 and below in the tornado). | Row explainers. | barn_new_house_share_per_year: the 20–40-year house life is the anchor (2.5–5%); say so. barn_relative_fall: anchor on a trial of floor heating or litter-drying ventilation and footpad lesions. barn_share_not_yet_compliant: anchor on the makers' share of sales marketed as welfare houses. | None at the best guesses |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| barn_relative_fall | https://doi.org/10.3382/ps.2012-02433 | verified | The quote is in the abstract ("flock lesion scores increased when the litter quality was evaluated as poor..."). It gives no 60% (low 2). |
| barn_baseline_severe_share | https://doi.org/10.3382/ps.2012-02156 | verified | "26.1% and 38.4% had mild or severe lesions"; 386 flocks, 8 slaughterhouses. |
| intensification_side_effect | https://doi.org/10.3389/fvets.2022.889623 | unchanged | Verified in round 1. |

## Routes
My list, written from the source page ("Influence designers of future farm systems") and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Makers put welfare targets and alarms in AI-run systems; farmers act | ~23% | modelled | modelled |
| Barns designed now set conditions for decades: drier default house design | ~58% | modelled | modelled |
| Avoid Tuyttens' twelve PLF harms by design | small, unanchored | left-out | holds |
| Mapping helps other groups (AI Animals Observatory, Myrias) target their work | ~2% | catch-all | holds (multiplier, increase only) |
| Message tests: what the movement learns | ~1.5% | catch-all | holds |
| Assurance schemes require the design or alarms | second cause of the same change | ruled out (inside the chances) | holds |
| Leaderboards and scorecards; trade press | inside the commitment chances | inside | holds |
| Simulator experiments that show design gaps | inside the campaign | inside | holds |
| EU or national validation of PLF adds welfare outcomes | ~6% (reproduces: 4× units × 3% × 0.1 ≈ half the alarm route) | catch-all | holds |
| Same makers' pig and layer systems | ~6% (reproduces roughly from 5M pigs × 0.15 SADs) | catch-all | holds |
| Lock-in beyond the years counted | the shared slider | ruled out | holds (the site's one rule) |
| Harm: welfare-washing, larger less-staffed houses | −5% (−30% to 0) | modelled side effect | holds |
| Harm: drier houses qualify for higher stocking density | under −5% | not named | low 1 |
| Harm: cheaper production, more birds | ~−1% | catch-all | holds |
| Versions: pig barns, fish-farm systems, global makers | fish: other makers; outside Europe counted (outside_europe_ratio) | ruled out / inside | holds |

Counted twice: no (alarm_overlap_cut). Ceiling: 92M and 123M birds a year before the chances, against 7.9bn European broilers: plausible. Steelman inflation: none. The barn chance (12%) sits below the alarms' anchored 15%; the delivered share takes the shared fulfilment rate and a farmer take-up; the alarm rows are unchanged.

## Drivers
1. $chicken_vs_person, 2. $win_years_counted, 3. $mobiliser_share, 4. $daly_per_sad, 5. $missing_data_discount (all shared). Then engaged_vendor_share (judgment on the market's structure, round 2), the shared footpad figure, barn_commitment_chance (judgment anchored on the alarms' chance), the shared broiler fulfilment rate, attribution_share_shared, barn_relative_fall (low 3).
The gap to the cause's median (×0.044) traces to a small effect per bird (0.03 and 0.107 SADs), stacked chances (15% and 12%) and small delivered shares (0.09 and 0.18). The far-below medium is explained, not a finding. The spread low is said in the summary.
What would most improve the model: a measured effect of floor heating or litter-drying design on severe footpad lesions, and the makers' sales of new broiler houses a year.

Re-stamped (3 Dec 2026): Value-preserving lows of the passing round fixed (citations, route names, dated figures); headline as the round printed it. Mechanical: headline unchanged, against HEAD.

Re-stamped (3 Dec 2026): Zero-total guard on the species and credit shares (a reader's 0% evidence adjustment gave 0/0); no value changes at any non-zero setting. Mechanical: headline unchanged, against HEAD~1.

Re-stamped (3 Dec 2026): 0/0 guard on the alarm overlap (Codex review); no value changes. Mechanical: headline unchanged, against d2fea8fb.
