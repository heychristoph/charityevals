# Audit: breeding-for-welfare-charityevals, round 4
Result: 7.196 ced/$ = 0.01909 years of healthy life per 1,000 dollars (range 0.000–0.6447, 88% of draws at or below zero, as audit-model prints them: the page's); cause median 0.001122 (×17.0). Verdict: fix needed.
Model-sha: 20215eb02c5f8d75d4367394fb5ae07c6126abeee773636ecbc3c3191ea39989
Rules: 0.8.0
Scope: this is a full round on the rebuilt model (aecc8cd6, then cc081f93, which moved `pick_accuracy` to the shared `@new_charity.pick_accuracy`; the working tree is the same as HEAD). The model is an idea under I11, "explore, then pick". It covers the new charity's first five years: $1.854M in all, which includes `exploration_extra_cost` of $60k. The founders explore two candidates and pick one:
- broiler breeders: the committing group's fast-growing lines, 17.9e9 birds a year after `scale_share_if_running`. `ced_broiler_if_picked` is 7.606.
- layer breeders: bone and keel health, 1.76e9 hen-years a year. `ced_hen_if_picked` is 6.240.

At the best guesses broilers are first (weight 0.7) and hens second (0.3). Pigs, salmon and tilapia, and shrimp disease resistance were sized and set aside. Ablation-free shrimp broodstock is ruled out because Shrimp Welfare Project runs it (verified). There are no accounts: it is an idea.

The source: AIM's post (fetched) does not name the idea. It recommends "frontier problems rather than fully-scoped solutions" and a "funded three-month exploration phase", so a version of our own is allowed, and the write-up names the model as ours. No charity asks the breeders for a breeding-goal commitment. Web search on 2026-12-04 found only BCC/ECC asks to buyers, the RSPCA's breed assessments, the FFAR and Open Philanthropy keel research, and Stronger Flocks' keel scoring.

Simulation figures: the range and the zero share above come from generated/distributions.json, which is stale for this rebuilt model (preflight low; `scripts/summaries.ts` was not run here). This is not a finding. A fresh simulation in scratch (4,000 draws) gives:
- 86.8% of draws at zero;
- a mean 1.54× the best guess and a smooth middle 1.03× it;
- a page range of about 0–0.19;
- at the default long-shot setting (3), a risk factor of about 0.32, so the page figure is about 0.0060. The stored distribution gives about 0.0073.

Preflight: pass. The two lows (distributions.json and usage.json out of date) are the summaries run's to clear.

Previous round: rounds 1–3 audited the earlier broilers-only model. Round 3 passed with no open high or medium. The broiler chain it checked is unchanged in the rebuild:
- `sads_per_broiler_welfare_selection_per_generation` is still 0.0037 (0.001–0.02);
- `broiler_welfare_selection_buildup_generations` is still 10 (5–20);
- `broiler_welfare_selection_max_share` is still 0.17 (0.05–0.5);
- the build-up `discounted_years` form is the same;
- `broiler_commitment_chance` is still 10% (3–25%).

Round 3's lows 1, 2 and 4 are still open: they are the builder's.

Effects: each change alone, in a scratch copy or as an edit through the engine (`compute`/`headline`), from the point value 0.01909.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | missing-adjustment | `hen_fewer_eggs_side_effect`, `broiler_slower_growth_side_effect` (no `never_started` row) | **Each branch's side effect changes the number of animals raised, but the lives that start are not a row.** Hen side effect: −5% (−30% to +5%), "slightly more hens are kept for the same eggs". Broiler side effect, low end: "more birds are raised for the same meat". Both are changes in the count of lives, so normalization.md 2.25 ("Count, not identity") applies: the good of those lives belongs in a row marked `never_started` (with `side_effect: "added"`), read by the branch outcome. The sister model keel-bone-fractures-charityevals has this row for the same hen side effect (`never_started_good`), and welfare-technology has it on its in-ovo branch. `gaps` does not mention it. The effect is zero at the defaults and in every preset (`$pain_free_time_good` is 0), but it moves the result, and can flip the pick, as soon as a reader counts pain-free time. | normalization.md 2.25 and INV-25; keel-bone-fractures-charityevals rows `cage_free_hen_sads_per_year` and `never_started_good`; audit-cea §2 ("never-started lives' good `never_started` (2.25) … high if `gaps` omits it"). | Copy keel-bone-fractures' two rows into the hen branch:<br>• `hen_cage_free_sads_per_year`: 12.6, the SADs per extra hen-year the side effect assumes, sourced as in the keel model;<br>• `hen_never_started_good` = `-hen_fewer_eggs_side_effect / hen_cage_free_sads_per_year * $pain_free_time_good / (365 * $daly_per_sad) * (@lives.lifespan_days_laying_hen / hen_laying_years_per_hen - hen_cage_free_sads_per_year)`, marked `never_started: true` and `side_effect: "added"`, added inside `hen_outcome`'s `(1 + …)`.<br>Add the same pair to the broiler branch on `broiler_slower_growth_side_effect`, with the broiler's lifespan and per-bird SADs (`@lives`, the shared broiler figure). Then state in the side-effect explainers what each extra animal's suffering is taken as. | 0 at the defaults and in every preset. At lives that never start 100% and pain-free time 10%: hen branch ×1.52 (6.24 → 9.63 ced/$), hens picked first, result +25% (→ 0.0239). At 100%/100%: ×4.2 (→ 0.0805). Scratch copy run through the engine. |
| 2 | medium | missing-route | broiler branch: parent flocks' hunger | **A stronger version of the broiler ask is not considered: breeding the parent stock to need less feed restriction.** The model counts the breeders' hunger only as a by-product of less weight on growth: `broiler_parent_hunger_side_effect`, 5% of the broiler branch, about 0.7% of the parent hunger per broiler. A breeder can also be asked to change its female lines directly, for example dwarf dam lines, which keep reproductive fitness with little restriction (Mench 2002; de Jong and Guémené 2011 call dwarf hens a short-term alternative). That is "breeding for welfare" in the source's own words. The pain is large. Welfare Footprint gives at least 2,000 h disabling and 4,170 h hurtful per female breeder (verified in round 3). That is about 14 h and 29 h per broiler, roughly 0.26 SADs (2025) per broiler at the model's own conversion, against the main gain of 0.037 at full build-up. So the main gain is matched by sparing about 14% of that hunger. A quick estimate: an expected 2–10% of hunger spared over commitments won (dwarf dams cost the breeder AI handling and a few per cent of broiler growth, so the chance is lower) is 0.14–0.7× the broiler branch. That would raise the result by about +10% to +50%. The routes table has no row for it and `gaps` does not give a reason. | WFP broiler page (quote verified round 3); model rows `broiler_parent_hunger_side_effect`, `broiler_sads_per_animal_year`; Mench (2002) WPSJ 58: 23–29 (doi 10.1079/WPS20020004) and de Jong and Guémené (2011), WPSJ, on dwarf breeders, found by web search, not fetched. | Size it before deciding.<br>• Add a route for parent-stock genetics, either as part of the broiler ask or as a third candidate.<br>• Give it a new shared fact (I7): `sads_per_broiler_breeder_hunger_selection` or "share of broiler breeder hunger spared at full build-up", a ranged judgment anchored on the WFP hours and the dwarf-dam literature, with its own commitment chance if it is a separate candidate.<br>• If it is part of the broiler ask, replace `broiler_parent_hunger_side_effect` by it, so the change is counted once.<br>• If it is ruled out, write the reason in `routes` and `gaps`: for example, a sized expected effect under 10% of the broiler branch, or dwarf dams judged not credible for one of the two breeders. |  +10% to +50% at a quick estimate (wide; not run as a branch) |
| 3 | medium | normalization | `hen_implementation_adj` (and `broiler_implementation_adj`) | **A breeder's commitment reads a fulfilment rate made for another kind of commitment, and the choice decides which candidate is picked.** Both branches read `@sad_factors.commitment_fulfilment_broiler` (0.3, 0.15–0.5), the rate for food companies' BCC pledges. For laying hens, the site's shared rate for hen commitments is `commitment_fulfilment_cage_free` (0.77), and keel-bone-fractures-charityevals reads it for a scheme's keel-fracture limit, calling it "the site's one rate for hen commitments". The model's reason for one rate across species holds: a breeder's internal goal is self-reported and costly against a rival. But nothing in normalization.md or facts says that a breeding-goal commitment takes the broiler rate, and the range (0.15–0.5) leaves out the other anchor. At 0.77 the hen branch is ×2.57, hens are picked first, and the result is ×1.87. | normalization.md line 498 (two shared rates, one per pledge type); keel model `implementation_adj`; this model's gap "The laying hen branch's fulfilment rate". | Add one shared fact for this new kind of change (I7): `@sad_factors.commitment_fulfilment_breeder`, "share of breeding companies' commitments to their breeding goal that are carried out", a judgment at 0.3 anchored on both shared rates and the reasons already in the explainer, with the range 0.15–0.77 (the broiler low to the cage-free North American figure). Read it in both branches, so one draw serves both and the pick sees no artificial gap. Note the rule in the fact's explainer. | 0 at the best guess. The wider range lifts the simulated mean, and the tornado swing grows to about ×0.6–×1.9. |
| 4 | low | presentation | `exploration_delay` | The best guess is 0.5 years (0.25–1). The source cited says the exploration is a "funded three-month exploration phase", and the reference model (welfare-technology) uses 0.25 (0.1–0.75). | AIM post, fetched. | Set it to 0.25 (0.15–0.75), quoting "a new funded three-month exploration phase after the core program", or say why this exploration (two species' breeders) needs twice AIM's phase. | +1.0% (→ 0.01928) |
| 5 | low | source | fact `layer_keel_selection_share_per_generation` | The note leans on Bishop et al. 2000 "as a search summary … to check against the page". Verified here through OpenAlex's abstract: "Humerus fracture incidence differed by a factor of 6 between the lines in the last generation" (3 generations of divergent selection; index heritability 0.40). The note's "about a third less fracture per generation in each direction" rounds up: √6 over three generations is about 26% a generation each way. | OpenAlex abstract of doi 10.1080/00071660086376. Duenk 2025 quote verified (PMC12664023, discussion and conclusion; genetic CV about 33%). | Replace "a search summary, to check" with "verified (abstract)", and "about a third" with "about a quarter (√6 over three generations)". Either restate the substantial commitment as about 1.5–2.6% a generation and the expected value as about 0.65%, or say why the extra size is kept. Do the same for `layer_keel_selection_max_share`'s Bishop and Casey-Trott "to check" notes. | Expected 0.8% → 0.65%: hen branch ×0.81, result −5% |
| 6 | low | source | `hen_engaged_breeder_share`, `hen_commitment_chance`, `hen_fewer_eggs_side_effect`, fact `layer_keel_selection_max_share` (Fernyhough et al. 2019) | The quotes could not be checked. Springer, the RVC repository and SciSpace refused or returned nothing (403 or empty). A search summary of the abstract confirms "more than 7 billion laying hens" and that the hens laying commercially outside China come mostly from two European-based companies (Hendrix Genetics and one other). | Fetch attempts on 2026-12-04. | Add an archived copy (web.archive.org of the Springer PDF) or the NTNU/Unibe repository PDF to each source, and re-check the "2–3 billion" quote. | none at best |
| 7 | low | source | `hen_world_hens` | The source is a forum comment quoting FAO (verified: "FAO says there were 8.44 billion laying hens alive globally in 2023"), a secondary source for a reach input. | ea.greaterwrong.com comment, fetched through WebFetch. | Cite FAOSTAT QCL directly (item "Hen eggs in shell, fresh", element "Laying", World, 2023) and keep the forum comment as a second source. | none |
| 8 | low | missing-route | hen branch: injurious pecking; dual-purpose layer breeds | The pecking route is "not sized from an anchor". Welfare Footprint counts injurious pecking among the largest pains of cage-free hens, but breeders already use group selection against it, so the extra is likely a few per cent of the hen branch, about 1% of the result. Dual-purpose breeds (which avoid the cull of male chicks) are another breeding-for-welfare version, absent from `routes` and `gaps`. In-ovo sexing (welfare-technology) covers the same harm. | Model `routes`/`gaps`. | Size the pecking route from WFP's hours for cage-free hens times an expected extra response. Add one `gaps` line on dual-purpose breeds, with the reason (welfare-technology's in-ovo branch counts the same harm; the males are reared, which costs as much as it spares). | about +1% |
| 9 | low | structure | `failure_cost_share` | A charity that closes has spent the exploration's extra cost in year one, but the numerator leaves `exploration_extra_cost` out. The welfare-technology reference does the same. | Formula. | `(budget_year_1 + exploration_extra_cost + (@new_charity.closing_years - 1) * later_year_budget) / total_expenses`, in both explore-then-pick models. | −0.1% |
| 10 | low | presentation | `beneficiaries_note`; write-up "large for a small charity" | The note says the two candidates are "weighted about equally as the pick isn't known". By outcome the result is 74% broilers and 26% hens. "The result is large for a small charity" reads as a comparison. | Rows `ced_chicken`, `ced_chicken_2026`. | Weight the beneficiary countries about 3:1 broilers to hens, or say why equal weighting was kept. Write "The result rests on a breeder's commitment reaching every bird of its lines …" without "large for a small charity". | none |
| 11 | low | sensitivity | `broiler_commitment_chance`, `hen_commitment_chance` (`single_event: {with: "breeder_commits"}`) | Drawing the two commitment chances as one event mostly stops the per-draw ranking from seeing a commitment the exploration could not know. Only in the band between the two drawn chances does one branch commit alone and take the 0.7 weight. Size in a scratch Monte Carlo with the model's split log-normals: +4% with the branches' other inputs fixed, +2–3% with them varying. Drawn as independent events it would be +13–20%. This fits I11's accepted "few per cent". | `/tmp/audit-breeding-for-welfare-charityevals/leak.py` (scratch). | Add one clause to the write-up's "The pick" paragraph: drawing the two commitments as one event keeps the lean from the commitment itself to a few per cent. | +2–4% in the simulation, none at best |

## Routes

My list was written before reading `routes`. It covers the source's title, the impact-routes lenses (harms included) and versions of the programme.

| Route / version | Quick estimate (vs result) | Status |
|---|---|---|
| Broiler breeders weigh leg, heart and livability more in mainstream lines | 74% of the result (weight 0.7) | modelled |
| Layer breeders weigh bone and keel health more | 26% (weight 0.3); first if the fulfilment rate is the cage-free one (finding 3) | modelled |
| Broiler parent-stock genetics needing less feed restriction (dwarf dams, lower appetite) | +10% to +50% | missed: finding 2 |
| Parent-flock hunger eased by less growth selection | about 4% | modelled (side effect) |
| More animals for the same product (harm) | hens −5% of branch; broilers 0 (−25% to +10%) | modelled; the good of the lives that start is missing (finding 1) |
| Lives that start or never start (2.25) | 0 at defaults; +25% to ×4 at a reader's settings | missed: finding 1 |
| Selection against injurious pecking (hens) | about 1% | gap, unsized (finding 8) |
| Rival breeder, national breeders, regulators follow | a twentieth | gap (high end of breeder share); the reason holds |
| A sounder fast line slows BCC uptake (harm) | a few per cent, either sign | gap; the reason holds |
| Pig breeders (piglet survival, sow longevity, legs) | about 1/6–1/10 of the broiler branch; my check: 1.5e9 × 30% × about 1 ced | gap; the reason holds (never picked at that size). "PIC 30%" is still marked "to check" |
| Turkeys (fast growth, legs) | 0.5e9 birds a year: under a tenth | absent; immaterial (could be one line in `gaps`) |
| Salmon and tilapia; shrimp disease resistance | under 1/100 | gap; the reason holds |
| Ablation-free shrimp broodstock | n/a | ruled out: Shrimp Welfare Project runs it (verified: retailers' ESA-free commitments listed) |
| Dual-purpose layer breeds | small, overlaps in-ovo | absent (finding 8) |
| Flock data reused by others | about 1% | gap |

Candidate check (the owner's steelman question):
- Both modelled candidates are the strongest credible programmes of their species. Nobody runs either.
- Laying hens is the right second candidate: within a fifth of broilers at the best guesses.
- The one clearly stronger version missing is the parent-stock ask (finding 2).
- No candidate is a programme a charity already runs.

Inflation check:
- No parameter is raised past its anchor to steelman the idea.
- The new hen facts are best guesses with stated chains. One step rounds up (finding 5, −5%).
- `hen_commitment_chance` 12% over broilers' 10% has stated reasons.
- `hen_attribution_share_shared` (45%) is below the broiler figure, for named co-pressers.

## Pick mechanics (against welfare-technology-charityevals)

Implemented as I11 and the reference model have it:
- one budget, with `exploration_extra_cost` in `total_expenses`;
- `exploration_delay` in each branch's wait discount;
- one success step (`success_adj`, `organisation_success` as a single event, `scale_share_if_running` on each branch's reach);
- `ced_broiler_if_picked` and `ced_hen_if_picked` on the shared species step with each SAD version (2025 broiler, 2026 keel);
- `pick_accuracy` = `@new_charity.pick_accuracy`;
- the two-branch weights `if(b >= h, pa, 1 - pa)` and `if(h > b, pa, 1 - pa)`, with ties going to the first branch;
- outputs `sads_chicken` and `sads_chicken_2026`, each `if(outcome_total > 0, … × pick_weight × outcome / outcome_total, 0)`;
- canonical rows that are pick-and-outcome-weighted averages, for reading only.

The branches are never added. One deviation is shared with the reference (finding 9). One feature is new here, the joint commitment event, and it is sound (finding 11).

## Keel model change (keel-bone-fractures-charityevals)

`laying_years_per_hen` changed from a typed estimate, 0.96 (0.85–1.4), to `@sad_factors.hen_keel_laying_cycle_years`. The new fact has the same value, range, kind, domain and source:
- WFP ch. 3, p. 14, verified: "5,600 hours, considering an average cycle of 70 weeks, the onset of lay at 20 weeks, and 16 active hours per day" (50 weeks = 0.96 y).

Headline: 0.009113 before the change (the parent commit's file run through the engine) and 0.009113 after. Unchanged, as the commit says.

The explainer was updated. No finding on this change.

One shared low for the fact's range: at the high end (1.4 y, moulted 90-week flocks) the cycle's pain stays three fractures, so pain per year falls. Fractures accumulate with age, so that end understates. Fix: restate the high end as "a longer cycle with proportionally more fractures, per year about the same" and narrow it to 0.85–1.1, or scale the pain figure with cycle length. Effect: none at best.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `broiler_world_chickens_per_year` | https://ourworldindata.org/grapher/animals-slaughtered-for-meat | verified | CSV: World 2024 chicken 78,533,920,000 |
| `hen_world_hens` | ea.greaterwrong.com comment MD75iLH6CprXqcGBX | verified (secondary) | "FAO says there were 8.44 billion laying hens alive globally in 2023" (finding 7) |
| `hen_engaged_breeder_share`, `hen_commitment_chance`, `hen_fewer_eggs_side_effect`, `layer_keel_selection_max_share` | https://doi.org/10.1007/s10806-019-09810-2 | unreachable | Springer, RVC and SciSpace refused. A search summary of the abstract supports two companies outside China and more than 7 billion hens (finding 6) |
| fact `layer_keel_selection_share_per_generation` | https://doi.org/10.1016/j.psj.2025.106067 | verified | Full text (PMC12664023): "supporting the feasibility of selection for reduced KBF susceptibility within commercial breeding programs"; h² 0.08 / 0.22 (abstract) |
| same, Bishop et al. 2000 | https://doi.org/10.1080/00071660086376 | verified (abstract) | "Humerus fracture incidence differed by a factor of 6 between the lines in the last generation"; h² of index 0.40 (finding 5) |
| `hen_fractured_share` | https://doi.org/10.1371/journal.pone.0256105 | verified | "In flocks from non-caged systems, fracture prevalence in the range 53%-100%"; enriched cages 50–98% |
| `hen_laying_years_per_hen` / fact `hen_keel_laying_cycle_years`; fact `sads_per_hen_keel_fractured_2026` | https://welfarefootprint.org/publications/laying-hens-ch03.pdf | verified | 159 [143–334] h disabling, 2,248 h hurtful, 1,812 h annoying for three fractures; 5,600 h cycle (70 weeks, onset 20, 16 h a day) |
| `hen_years_until_effect`, `hen_attribution_share_shared` | https://www.ucdavis.edu/news/improving-layer-hen-welfare-better-bone-health | verified | "improving genetic selection to promote resistance to keel bone fractures"; Hy-Line and Open Philanthropy matching; "nearly $7 million" |
| `exploration_extra_cost`, `exploration_delay`, fact `pick_accuracy` | https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal | verified | "frontier problems rather than fully-scoped solutions … a new funded three-month exploration phase" (finding 4) |
| routes: ablation-free broodstock | https://www.shrimpwelfareproject.org/eyestalk-ablation-free | verified | SWP page lists retailers' ESA-free commitments (Tesco, M&S, Waitrose, Sainsbury's, Co-op, …) |
| broiler chain (per-generation, build-up, cap, ASPCA, Goga and Roberts, Aviagen 2023, WFP broilers) | (round 3's URLs) | verified in rounds 1–3 | values unchanged in the rebuild |

## Drivers

Top inputs, from the tornado:
1. `$mobiliser_share`: shared.
2. `$win_years_counted`: shared.
3. `$daly_per_sad` and `$chicken_vs_person`: shared.
4. `$missing_data_discount`: shared.
5. `sads_per_broiler_welfare_selection_per_generation`: judgment with a five-step chain anchored on Aviagen 2023 and Kapell 2012. Swing 0.013–0.047.
6. Then, all judgments with reference classes:
   - `commitment_fulfilment_broiler` (finding 3);
   - `layer_keel_selection_share_per_generation` (Bishop 2000, Duenk 2025);
   - `broiler_commitment_chance` (two reference classes);
   - `broiler_engaged_breeder_share` (Goga and Roberts);
   - `hen_commitment_chance`.

What would most improve the model:
1. Size the parent-stock version (finding 2).
2. Make the breeder fulfilment rate one shared, ranged fact (finding 3).
3. The never-started rows, a quick fix (finding 1).

Peers: the model is at 17× the cause median. The closest same-family ideas are keel-bone-fractures 0.0091, supermarket-plant-protein-ratio 0.023 and insect-farming-lmics 0.027.

The row behind the gap is reach. The broiler branch counts 1.8e10 birds a year under one breeder group's lines. That is about 8× the largest reach among corporate-campaign peers (juvenile-fish 2.3e9), with a small per-animal gain (0.037 SADs a bird) and a small total adjustment (0.0024).

The reach is sourced (FAOSTAT; the duopoly verified in round 1) and the per-bird gain was audited in rounds 2–3. No fix: a note, never site text.

## Builder's response

Result, best guesses (`npx tsx scripts/headlines.ts`): **0.01913 → 0.02226 years of healthy life per 1,000 dollars** (7.21 → 8.39 chicken-equivalent pain days per dollar). The run in this round's header (0.01909) is from before the I11 commit that made the exploration cost and delay shared facts. If picked: broilers 7.62 → 9.81, laying hens 6.25 → 5.08. Pick weights are unchanged: broilers 0.7, hens 0.3. By outcome the result is now 82% broilers and 18% hens (it was 74/26).

| # | Severity | Status | What was done | Effect alone |
|---|---|---|---|---|
| 1 | high | fixed | Hen branch: `hen_cage_free_sads_per_year` (12.6, ACE 2026 SADs sheet, re-fetched as CSV) and `hen_never_started_good`, keel-bone-fractures' formula. Broiler branch: `broiler_life_sads_2026` (5.2, the same sheet's "Fast growing breed broilers", a whole life; fetched) and `broiler_never_started_good` on `broiler_slower_growth_side_effect`. Both rows are `never_started: true` and sit inside each outcome's `(1 + …)`. They are not marked `side_effect: "added"`: the engine refuses a side-effect row computed from another side effect (src/engine/model.ts), and `$side_effect_weight` already reaches them through the side effect they read, as in keel-bone-fractures. The broiler row avoids the 2025 hen weight, which INV-3 allows only in `ced_*` rows: the share is the side effect times the ratio of a bird's pain-free days to its days of pain, so the SAD version cancels. INV-2b waivers were added for `$daly_per_sad`, worded as the keel and welfare-technology waivers. The side-effect explainers now state each extra animal's suffering. | 0 at the defaults. At never-started 100% and pain-free time 10%: hen branch ×1.52, result +9.9% |
| 2 | medium | fixed (folded into the broiler ask) | New shared fact `@sad_factors.sads_per_broiler_breeder_hunger_selection`: 0.013 SADs per broiler (0.003 to 0.05), 2025 SADs, the expected size over commitments won. Its chain: WFP hours (re-fetched: "at least 2,000 hours of Disabling pain" and "4,170 hours in Hurtful pain") ÷ about 140 broilers per parent hen (Aviagen Ross 308 PS objectives 2021: 152.2 chicks per hen housed, fetched) ≈ 0.26 SADs per broiler; × about half spared where a commitment includes dwarf dams (de Jong and van Krimpen, WUR edepot 217695, fetched: "dwarf hens combine relatively good reproductive fitness with ad libitum feeding"; "unacceptable for economic reasons in many cases"; Mench 2002, abstract verified through OpenAlex); × about 1 in 10 commitments including it; plus the old by-product. Read as `broiler_parent_hunger_sads_per_broiler`, added to `broiler_sads_per_animal_year`, so it builds up on the same timing. `broiler_parent_hunger_side_effect` (5%) is deleted, so nothing counts twice. Routes: its own modelled row (share 0.21). | broiler branch ×1.29 (0.037 → 0.050 SADs per bird, less the 5% side effect) |
| 3 | medium | fixed | New shared fact `@sad_factors.commitment_fulfilment_breeder`: 0.3 (0.15–0.77), anchored on both shared rates and the reasons already in the explainers, with the rule in its explainer. Both branches read it, and so does the INV-13 concept list (src/engine/invariants.ts). The gap line on the hen branch's rate was removed. | 0 at the best guess; wider simulated spread |
| 4 | low | fixed upstream | `exploration_delay` now reads `@new_charity.exploration_delay` (the I11 commit). | (in the before figure) |
| 5 | low | fixed | Fact `layer_keel_selection_share_per_generation`: Bishop is now "abstract verified", with the quote. "About a third" is now about a quarter: √6 each way over three generations is 1.35 a generation, 26%. The substantial commitment is now 1.3–2.6% a generation, and the value 0.65% (0.2–2.6%), down from 0.8% (0.2–3%). `layer_keel_selection_max_share`: Bishop and Casey-Trott 2017 (doi 10.3382/ps/pex026, 41.6% vs 60.3%) are now abstract-verified. keel-bone-fractures-charityevals does not read either fact. Keel fact's high end (`hen_keel_laying_cycle_years`): narrowed to 0.85–1.1 and restated as you proposed. This changes only keel-bone-fractures' range, not its best guess. | hen branch ×0.81 |
| 6 | low | fixed | Fernyhough et al. 2019: the Springer PDF loads directly (link.springer.com/content/pdf/…). Every quote in this model is verified there ("2–3 billion"; "vast majority … outside China"; Yukou "more than half of the market"; "relative weighting … not publicly available"; "detriment of laying performance"), and the notes say so. | none |
| 7 | low | not fixed (unreachable) | FAOSTAT's data service refused (521 / authorization) and the OWID laying-hens chart returns 404. The forum citation stays as the source. The note now adds Fernyhough's "between 6.1 billion … and 7.6 billion (FAOSTAT 2018)" as a second, verified source. | none |
| 8 | low | fixed | Pecking is sized in routes and gaps from WFP *Quantifying Pain in Laying Hens* ch. 4 and 8 (fetched): 53 h disabling for a hen dying of an infected vent wound, in only 0.15–0.8% of cage-free hens; most pecking pain is hurtful or annoying. Breeders already use group selection, and heritability is about 0.1, so about 1% of the result. The routes table did not get WFP's per-hen pecking totals, which are only in figures. A dual-purpose line was added to routes and gaps (Fernyhough: "likely to reduce the productivity either of eggs, of meat or of both"), and so were turkeys (OWID CSV: 504 million in 2024). | ~+1% (not counted) |
| 9 | low | fixed upstream | `failure_cost_share` includes `exploration_extra_cost` (the I11 commit). | (in the before figure) |
| 10 | low | write-up fixed; beneficiaries owner action | "Large for a small charity" now reads "The result rests on a breeder's commitment reaching every bird of its lines …". The country split and its note live in scripts/beneficiary-countries.ts, which this round may not edit; the model mirrors it. Needed: weight the two species about 82:18 broilers to hens (the outcome shares at the defaults), not equally, and change the note to match. | none |
| 11 | low | fixed | The write-up's "The pick" now explains the joint commitment event and the few-per-cent lean. | none |

Other changes:
- Pick wording (I11 as updated). The `pick_accuracy` and pick-weight explainers and the write-up's summary and "The pick" say that the figure shown weights the candidates as the best guesses rank them (broilers 0.7, hens 0.3), and that the simulation re-ranks in each draw, so its average also counts what the exploration learns. Nothing calls the figure "the expected value of exploring and then picking" any more.
- Peer finding (audit-model `far-above`, 19.8× the cause median, 17.0× before). It is the reach: one breeder's lines are 1.9e10 animals a year, while the gain per animal is small and the total adjustment is 0.0024. As your Drivers section says, the reach is sourced and the per-bird gain is audited. The rise this round is the parent stock (sized above). Nothing is put in site text.
- Not done (outside this worktree's remit): inventory/ideas-2026-11.md's row should name the round-4 audit and its fixes, the new facts (`commitment_fulfilment_breeder`, `sads_per_broiler_breeder_hunger_selection`) and the parent-stock part of the ask, and drop "aviagen.com … could not be fetched". generated/ needs `npx tsx scripts/summaries.ts`.

Checks:
- preflight: passes. The two lows are generated/ being out of date.
- audit-model: the far-above medium only, the same as before.
- `npx vitest run src/engine/lint.test.ts`: passes.
- `normalization.test.ts`: one INV-4 failure, the same with and without this round's changes. Four unrelated models' `gift_to_grant_years` (0.25 or 0.75) equal the new `@new_charity.exploration_delay`, which came from the I11 commit. It needs waivers there.
- `npx tsc --noEmit`: clean.
