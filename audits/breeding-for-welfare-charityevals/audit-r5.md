# Audit: breeding-for-welfare-charityevals, round 5
Result: 8.392 ced/$ = 0.02226 years of healthy life per 1,000 dollars (range 0.000–0.6290, 86% of draws at or below zero, as audit-model prints them from generated/distributions.json, which is stale for this model); cause median 0.001145 (×19.4). Verdict: fix needed.
Model-sha: 49dfff167f690ff0f2e35842dad3c31accab06877eedd6181494c8a8c65de066
Rules: 0.8.0
Scope: a scoped verification round (round 2 and later), on the model as fixed in 437dfa9f, with the shared I11 changes of 25f85d67 (exploration cost and delay as shared facts, exploration cost in `failure_cost_share`, pick wording) and 0d116b49 (the simulation draws every candidate's inputs). The model has not changed since 437dfa9f; HEAD is f7417de9. It is an idea under I11: explore broiler and laying hen breeders, then pick one. The budget is $1.854M over five years, including `exploration_extra_cost` = `@new_charity.exploration_extra_cost_field` ($60k). At the best guesses:
- broilers: 9.81 ced/$ if picked, weight 0.7;
- laying hens: 5.08 ced/$ if picked, weight 0.3;
- by outcome, 82% broilers and 18% hens.

Simulation: generated/ is stale, and `scripts/summaries.ts` was not run, per the brief. I ran a fresh simulation of the current model and code in scratch (4,000 draws, /tmp/reaudit-breeding-for-welfare-charityevals/calc.ts). It gives:
- 86.3% of draws at zero;
- a mean 1.66× the best guess and a smooth middle 1.13× it;
- the 90th percentile at 3.2× and the 95th at 10.2×, so a page range of about 0–0.23;
- a risk factor of about 0.36 at the default long-shot setting (3), so a figure of about 0.0079 at that setting.

Preflight: pass. Its two lows are generated/distributions.json and usage.json being out of date. Clearing them is the summaries run's job.

Previous round (round 4):
- 1 high, never-started lives: **resolved**.
- 2 medium, broiler parent-stock route: **resolved**. The route is sized and folded in, and its sources are verified, but the fix adds a new medium (finding 1 below).
- 3 medium, breeder fulfilment rate: **resolved**.

The lows: 4, 5, 6, 8, 9 and 11 are fixed. Low 7 (FAOSTAT cited directly) is still open; it was unreachable. Low 10 (beneficiary weights) is still open as an owner action: `scripts/beneficiary-countries.ts` still says "weighted about equally", and the outcome shares are 82:18. Lows do not re-open a round.

Effects below are from the point value 0.02226, each change alone, run through the engine in scratch.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | missing-adjustment | `broiler_parent_hunger_sads_per_broiler` / fact `sad_factors.sads_per_broiler_breeder_hunger_selection`; `broiler_slower_growth_side_effect` | **The parent-stock route's harm to the broilers themselves is not counted.** The new shared fact credits the hunger that dwarf dam lines spare. Its own note says the cost: "broilers from dwarf dams are lighter at slaughter", and the source calls dwarf genotypes "unacceptable for economic reasons in many cases". Lighter broilers mean either the same birds grown a day or two longer to weight, in the most painful end of a fast-growing life, or more birds raised for the same meat. The existing side effect does not cover this. Its best guess of 0 rests on "the same number of birds live a few days longer, which the shared per-bird figure already counts". That holds for the main ask, because the breed-gap figure counts it. It does not hold for the parent-stock part, which is a per-broiler hunger figure with no growth term. Neither `gaps` nor `routes` mentions it.<br>Quick estimate, with the fact's own one-in-ten chance that a commitment includes dwarf dams:<br>• broilers about 3% lighter (my judgment; web search was exhausted this round, so it is not sourced);<br>• × a broiler life of 5.2 2026 SADs ≈ 1.8 in this branch's 2025 SADs;<br>• ≈ 0.1 × 0.03 × 1.8 = 0.0054 SADs per broiler;<br>• that is about 11% of the 0.050 SADs per broiler gain. | Fact note step (3) and (4); de Jong and van Krimpen p. 5 (fetched: "the use of dwarf or other slower growing genotypes is unacceptable for economic reasons in many cases"); row explainer of `broiler_slower_growth_side_effect`. | Add a side-effect row `broiler_dwarf_dam_growth_side_effect` (domain signed, `side_effect: "added"`, kind judgment) inside `broiler_outcome`'s `(1 + …)`:<br>• best −0.1, range −0.25 to 0;<br>• anchor it on a sourced figure for the weight gap between broilers from dwarf and normal dams (e.g. the dwarf-dam literature that de Jong and van Krimpen cite: Jones et al. 2004, Decuypere et al. 2006/2007), times the fact's one-in-ten chance, times a broiler life's SADs, over `broiler_sads_per_animal_year`;<br>• read its extra birds in `broiler_never_started_good` too: add it to the side effect that row reads.<br>Alternatively, net the harm inside the fact's step (4). That needs the fact explainer to say the figure is net of the broilers' extra suffering, and the routes note to say so. Either way, add a sentence to the write-up's "Counting once" or "What isn't modelled". | −4% at −0.05, −8% at −0.10 (→ 0.02044), −11% at −0.14 (edits of the broiler side effect, which enters the same way) |
| 2 | low | presentation | `broiler_slower_growth_side_effect` explainer | The arithmetic is stale. "A few tenths of a per cent more birds is about a 25% loss" was right against the old gain, 0.037. Against the new 0.050 SADs per bird, 0.3% more birds × 1.8 SADs is about 11%; a 25% loss now needs about 0.7% more birds. | Explainer; `broiler_sads_per_animal_year` = 0.05. | Write "about two thirds of a per cent more birds is about a 25% loss", or restate the low end on the new gain. | none |
| 3 | low | normalization | docs/normalization.md line 498 (shared versions table, "Pledges kept"), line 869 | The new shared rate `@sad_factors.commitment_fulfilment_breeder` is in facts and INV-13, but the shared-versions table and the fulfilment paragraph still list only `_cage_free` and `_broiler`. The rule ("every model that credits a breeder's commitment to its breeding goal reads this one rate") is stated only in the fact's explainer. | grep of normalization.md. | Add the `_breeder` rate, 0.3 (0.15–0.77), and its rule to the table row and to line 869 (an owner edit of normalization.md). | none |

## Previous highs and mediums, checked

**R4-1 (high), never-started lives: resolved.**

New rows:
- `hen_cage_free_sads_per_year` 12.6. Verified in the ACE 2026 SADs sheet (CSV export): Cage-free hen, "SADs,12.6,12.6,100%".
- `broiler_life_sads_2026` 5.2. Verified: "Fast growing breed broilers", "SADs,5.2,5.2,100%".
- `hen_never_started_good` and `broiler_never_started_good`. Both are `never_started: true` and sit inside each outcome's `(1 + …)`.

The hen formula is keel-bone-fractures'.

The broiler formula divides by 2026 life SADs inside a 2025-SAD branch. This is correct:
- the share is (pain-free days / life SADs) × pft / (365 × daly_per_sad);
- 2025 SADs carry the 0.347 hen weight, which divides both the bird count and the good, so it cancels;
- the species step then applies the weight once.

Not marking the rows `side_effect: "added"` is the keel model's form, and `$side_effect_weight` reaches them through the side effect they read. INV-2b waivers are in place, and preflight passes.

Checked at never-started 100% and pain-free time 10%:
- hen branch 5.08 → 7.84 (×1.54);
- result 0.02226 → 0.02446 (+9.9%);
- no flip of the pick.

This matches the write-up's "about half to the hen branch and about a tenth to the result".

**R4-2 (medium), parent-stock route: resolved as asked; new medium 1 above.**

The new fact is 0.013 (0.003–0.05) 2025 SADs per broiler. It is added outside the cap in `broiler_sads_per_animal_year` and builds up on the same timing. The 5% side effect was deleted, so the change is counted once.

The chain:
- 0.26 SADs per broiler: 2,000/140 ≈ 14 h and 4,170/140 ≈ 30 h, about 0.4 of the BCC breed change's 33 h and 79 h, × 0.64;
- × 0.5 spared × 0.1 chance ≈ 0.013. The 0.7% by-product is rounded into the 5%.

Sources (fetched):
- WFP's BCC page: "at least 2,000 hours of Disabling pain and 4,170 hours in Hurtful pain as a result of hunger".
- The same page shows that the per-broiler 33 h / 79 h figure excludes breeder hunger. It reports that separately, as 1,800 h disabling averted "per female broiler breeder". So there is no double count with `sads_per_broiler_bcc` or the cap.
- Aviagen Ross 308 PS objectives 2021: "Chicks/female housed at 175 days (25 weeks) 152.2".
- de Jong and van Krimpen: "dwarf hens combine relatively good reproductive fitness with ad libitum feeding"; "approximately 20% in all Europe, but is around 85% in France (EFSA, 2010)"; "unacceptable for economic reasons in many cases".
- Mench 2002 abstract (OpenAlex): "the use of genetic selection to decrease the need for restriction should be further explored".

Route share: 0.21. Checked: 0.82 × 0.013/0.050.

**R4-3 (medium), breeder fulfilment rate: resolved.**

`@sad_factors.commitment_fulfilment_breeder` is 0.3 (0.15–0.77), a judgment anchored on both shared rates. It is read by `broiler_implementation_adj` and `hen_implementation_adj`, so one draw serves both, and it is added to the INV-13 concept list.

The quote is verified in the Springer PDF: "the relative weighting of such traits compared to production values is not publicly available". The tornado now swings it 0.0111–0.0571 (5th driver). The gap line was removed. The docs' table does not list it yet (low 3).

## New rows and shared changes

- **Shared exploration facts.**
  - `exploration_extra_cost` reads `_field`, which is right for candidates that differ by species, with trips to breeders.
  - `exploration_delay` reads the shared 0.25 (0.1–0.75).
  - `failure_cost_share` includes `exploration_extra_cost` (0.327).
  - The explainers match the facts.
- **Pick mechanics** (I11, against welfare-technology-charityevals): unchanged and correct.
  - The weights are `if(b >= h, pa, 1 - pa)` and `if(h > b, pa, 1 - pa)`.
  - The outputs are pick- and outcome-weighted.
  - The canonical rows are averages, for reading only.
  - The branches are never added.
  - The montecarlo change only adds hen inputs to the drawn set; the hen weight is 0.3, not 0, so little moves.
- **Pick wording.** The summary, "The pick", and the `pick_accuracy` and pick-weight explainers say that the figure shown weights the candidates by the best-guess ranking, and that the simulation re-ranks each draw. Nothing calls the figure the per-draw expected value.
- **Write-up numbers against the model.** All of these match:
  - route shares 79/21/1%;
  - "adds about a third to the broiler branch's gain per bird" (0.013/0.037 = 35%);
  - 0.65% a generation;
  - "0.0191 to 0.0223";
  - "about 150 chicks" (the source's 152.2; the fact uses 140 for field flocks).

## keel-bone-fractures-charityevals

It reads `@sad_factors.hen_keel_laying_cycle_years` (range now 0.85–1.1, best 0.96 unchanged), `sads_per_hen_keel_fractured_2026` and `commitment_fulfilment_cage_free`. It does not read the changed `layer_keel_selection_share_per_generation`.

Headline: 0.009113 with today's facts and 0.009113 with the round-4 values (cycle high 1.4, share 0.008). Unchanged. Its row explainer gives no range numbers, so no text is stale.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `hen_cage_free_sads_per_year`, `broiler_life_sads_2026` | https://docs.google.com/spreadsheets/d/14D-LlxdO88dVXyY9FlNJd6oJfX9PCCIJCKavTERTQEU (CSV export) | verified | 12.6 (cage-free hen), 5.2 (fast-growing broiler) |
| fact `sads_per_broiler_breeder_hunger_selection` | https://welfarefootprint.org/?p=5677 | verified | 2,000 h disabling, 4,170 h hurtful; the per-broiler BCC figure is separate from the breeder figure |
| same | https://edepot.wur.nl/217695 | verified | dwarf quote; 20% Europe / 85% France; "unacceptable for economic reasons" |
| same | https://pt-eu.aviagen.com/assets/Tech_Center/Ross_PS/Ross308-ParentStock-PerformanceObjectives-2021-EN.pdf | verified | 152.2 chicks per female housed |
| same, Mench 2002 | https://doi.org/10.1079/WPS20020004 | verified (abstract, OpenAlex) | "genetic selection to decrease the need for restriction should be further explored" |
| fact `commitment_fulfilment_breeder`; Fernyhough quotes | https://doi.org/10.1007/s10806-019-09810-2 | verified (Springer PDF) | "relative weighting … not publicly available"; "some 2–3 billion layer hens"; "detriment of laying performance" |

## Drivers

Top inputs, from the tornado:
1. `$mobiliser_share`, `$win_years_counted`, `$daly_per_sad` and `$missing_data_discount`: shared.
2. `@sad_factors.commitment_fulfilment_breeder`: a judgment between two shared anchors.
3. `broiler_commitment_chance`: a judgment with a reference class.
4. `$chicken_vs_person`: shared.
5. `sads_per_broiler_welfare_selection_per_generation`: a judgment with a chain, audited in rounds 2–3.

What would most improve the model is the dwarf-dam growth cost (finding 1).

Peers: 19.4× the cause median, from reach (1.9e10 broilers a year under one breeder's lines). As in round 4, this is a note, not site text.
