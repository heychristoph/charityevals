# Audit: ai-first-health-platform-benchmarking-charityevals, round 5
Result: 0.07562 uov/$ = 1.481 years of healthy life per 1,000 dollars (range 0.000–9.884, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3333 (×4.44). Verdict: fix needed.
Model-sha: 76df27eea7260c87639cf7377920ff86fbf62bfe891c41f9f27fa819e99bea96
Rules: 0.7.1
Scope: a scoped verification (round 5) of round 4's high, the donor shift sized as a share of the reforms in a catch-all, and of the change made for it. The change was diffed against the round-3 model (sha 154f9b90…, /home/user/wt-pr76). Twelve `ds_` rows were added and `ue_donor_shift` was removed. `outcome_total` now adds the branch: `(downstream_value * total_adj + ds_downstream_value * ds_total_adj) * (1 + unmodelled_benefits_adj)`. `gaps`, `routes`, the summary and the write-up were updated. No existing row's value, formula, kind or label changed, so the steelman raised no parameter (principle 2). The idea and its version are unchanged: Coefficient Giving's incubation RFP sub-bullet. That page returns 403 to scripts; its text is taken from round 4.
Preflight: pass (no blocking line). Output:
```
# ai-first-health-platform-benchmarking-charityevals
low generated generated/distributions.json: ai-first-health-platform-benchmarking-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round (r4):
- #1 (high, donor shift in a catch-all): **resolved**. `ue_donor_shift` is gone and the route is its own branch:
  - reach: contributions × the share moved (0.2%) × the chance of uptake (0.3) × `scale_share_if_running`;
  - value: (Global Fund and Gavi value − a government-valued platform's value) × the share of the gap a move by rank captures (0.6);
  - credit: 25% (10–60%) among those informing donors × `mobiliser_share`;
  - steps: the shared success and missing-data steps over `discounted_years`;
  - overlap notes on both modelled routes.

  The result moves 1.192 → 1.481 (+24%); round 4 predicted +21% at a 0.25 credit share. The branch is 32% of the modelled value (69,900 of 215,200 uov before side effects), so the summary's "about half as much again" is right (0.48).
- #2 (low, unsourced contributions and MAR figure): resolved. `ds_share_shifted` cites DFID's 2011 statement (verified below), and the contributions read the sourced platform spending rows.
- #3 (low, stale simulation): still a preflight low.

**The relabel ("Gain per dollar of contributions redirected between platforms") is right in substance, not a label changed only to get past INV-12.** The rule that governs is normalization.md 2.20, the policy-research-meta recipe "Aid or public money won or kept" (templates.md). It is not 2.8's moved-money rows.
- **What the money is.** These are donor governments' aid contributions to multilateral platforms, and their use is known at both ends.
- **What 2.20 says.** "A dollar of aid or public money a model's work wins, keeps, displaces or improves is valued at what that aid does per dollar. Where its use is known, that use's figure: … GiveWell's `@givewell_shared.cf_value_*` (Gavi pledges …)".
- **What 2.24 adds.** Its deferred note says "Redirected public money is netted for money moved (2.8), aid (2.20) and climate (2.23)", so aid redirected is netted under 2.20. 2.24 also puts the donors under the mobiliser's share ("redirected money, which earns only the gain V − V_before").
- **What the branch does.** It values the money at the destination's use less the origin's (`cf_value_global_fund`/`cf_value_gavi` against `cf_value_government`, the values the reform branch already uses), at the gain only, with `mobiliser_share` once in `ds_attribution_share`. Two precedents do the same: ai-first-aid-think-and-do-tank's `redirect_gain_per_dollar` (destination − origin) and Save the Children's advocacy (Gavi pledges at `cf_value_gavi` less the aid displaced).
- **Why 2.8 does not fit.** 2.8 is scoped to "meta charities … [that] move money … to charities". Its rows fix the destination at GiveWell's top charities (`value_global_health` or an own split of charities, `isDestinationMix`) and the origin at GiveDirectly. Neither end can be a platform. Forced onto those rows, a platform dollar moved would be worth 1.028 − 0.0296 = 0.999 uov, against the 0.083 the branch gives. That is 12 times more, for money that never reaches AMF and never leaves GiveDirectly.

So the label keeps INV-12 from forcing the wrong rows on a 2.20 branch. What is wrong is the citation: the row's explainer still says "normalization.md 2.8: money all shifted" (#3). INV-12 decides scope by label words only: "contributions shifted" would trip it, while "contributions moved" and "aid redirected" don't. That is a gap in the check, for the owner (#6).

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization (simulation, 2.18) | `ds_p_success` | **The chance that the benchmark is taken up by donors is the chance of one event, but it is drawn as a smooth share.** Labelled "Chance the benchmark gains the standing with donors that moving pledges needs", it describes one event: donors' capitals come to cite the ranking, as the Aid Transparency Index did, or they don't. It is not a share of many donors or pledges; that share is `ds_share_shifted`. normalization.md 2.18 marks such a chance `single_event`. The precedent is `p_shift_high_innovation` (alt-protein-scale-up-funding-aim r1 #5, high). | Row has no `single_event`. normalization.md 2.18 "Single events". | Add `"single_event": true` to `ds_p_success`. It needs no `with` key: it is not the closing in `organisation_success`, and the reforms' `p_success` is a share of recommendations. | Headline unchanged (1.481). The page's range 0.000–9.884 becomes 0.000–12.46, with 19% of draws at or below zero either way (scratch run). |
| 2 | medium | presentation (story) | `story.steps` | **The story folds the contributions-moved branch into "years of healthy life per dollar reformed".** The fourth step multiplies by `result / (1000 * units_affected_per_year * p_success * implementation_adj / cost_total)`. Its text is "for the gain in what that dollar does over the years a reform counts". But `result` now carries the donor branch too: 32% of the modelled value, a channel the summary names. Per reformed dollar, the story shows 1.48 times what the reforms give. docs/story.md: "Where several channels add up … split the last total with `+` ops, one per channel the reader would name, each a share of `result`". | `outcome_total` formula; branch values 145,300 and 69,900 uov after adjustments. | Let rf = `downstream_value * total_adj / (downstream_value * total_adj + ds_downstream_value * ds_total_adj)` (0.675 at the defaults). Make step 4's op `× {result * rf / (1000 * units_affected_per_year * p_success * implementation_adj / cost_total)}`. Then add a total `result * rf\|y` ("years of healthy life from the reforms adopted"), an op `+ {result * (1 - rf)\|y}` ("from donors' contributions moved toward better-ranked platforms") and the total `result\|y`. Add the question `ds_share_shifted`: "What share of donors' contributions would a ranking move between platforms?" It is the 8th swing and the 5th of the model's own inputs, and it can replace `organisation_success`, a shared figure outside the top 12. | none |
| 3 | low | normalization (wording) | `ds_value_per_unit_year` explainer | It cites "normalization.md 2.8: money all shifted". The valuation is 2.20's (aid redirected between known uses), with 2.24's credit (above). Citing 2.8 says the row follows the rule whose check (INV-12) it does not meet. | Explainer text. | Replace it with: "Aid redirected between platforms whose use is known counts for each use's figure, the destination's less the origin's, each before any reform (normalization.md 2.20; 2.24: redirected public money earns only the gain, the donors mobilised under the mobiliser's share), as ai-first-aid-think-and-do-tank's redirect does; not 2.8's rows, which value charity donations at GiveWell's top charities against GiveDirectly." | none |
| 4 | low | presentation | `routes`, `gaps`, write-up | The small routes' sizes disagree with each other. Other uses: route share 0.055 and write-up "about 6%", against the gap's "about 9% of the total" and the model's 21,500 of 223,800 uov (9.6%). PEPFAR: the route note says "+3%", the gap says 2%, and the write-up says "about 1%" in the table and "+2%" in the text. | Rows as quoted. | Compute every route's share in one scheme (absolute size over the sum of all routes' absolute sizes at the defaults: reforms 0.56, contributions moved 0.27, other uses 0.08, misuse 0.05, PEPFAR 0.03, AI errors 0.02) and use those figures in `routes`, `gaps` and both places in the write-up. | none |
| 5 | low | presentation | `ds_p_success` label, write-up "Success" | "Gains the standing" reads as the charity's own success, which `scale_share_if_running` already carries; the write-up calls that "of the hoped-for standing". By build-idea-cea I4, the row is a separate uptake event, like a policy branch's `p_success`, and the value holds as that. | Labels as quoted. | Relabel it "Chance donors use the ranking in their replenishment decisions, given a running benchmark". In the write-up's Success bullet, write "of the hoped-for reach". | none |
| 6 | low | structure (owner note) | src/engine/invariants.ts `inv12` | INV-12 picks moved-money models by label words (`MOVED_MONEY`). A 2.20 branch whose label said "contributions shifted" would be forced onto 2.8's rows (×12 here), while a true 2.8 branch labelled "contributions moved" escapes the check. | Regex tested on the labels: "Gain per dollar of contributions shifted…" matches; "…redirected…", "Donors' contributions moved…" and "Gain per dollar of aid redirected" don't. | Owner: exempt from INV-12 any row whose value reads `@givewell_shared.cf_value_*` or `@aid_value.*` on both sides of a difference (2.20, aid redirected). Then add "contributions", "pledges" and "aid" to `MOVED_MONEY`'s nouns, so scope rests on meaning, not wording. | none |
| 7 | low | presentation | generated data | Stale simulation (preflight low). | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `ds_share_shifted` (anchor) | https://www.gov.uk/government/speeches/statement-by-the-secretary-of-state-for-international-development-the-bilateral-and-multilateral-aid-reviews | verified | "DFID will stop voluntary core funding to UN HABITAT, the International Labour Organisation and the UN International Strategy for Disaster Reduction. This will allow over £50m of aid money, to be redirected immediately to better-performing agencies." The 0.2% itself is a judgment and is said to have no anchor. |
| `ds_contributions_per_year` explainer | https://www.theglobalfund.org/en/news/2026/2026-02-18-global-fund-board-welcomes-final-eighth-replenishment-outcome/ | verified | "Final Eighth Replenishment Outcome of US$12.64 Billion". The row reads `platform_spending_per_year`, whose parts earlier rounds verified. |
| `ds_better_value_per_dollar`, `ds_worse_value_per_dollar` | shared facts (`@givewell_shared.cf_value_*` × the shared multipliers) | shared | 0.1964 and 0.0587 uov, the same values the reform branch reads. |
| `ds_p_success`, `ds_rank_tracks_value`, `ds_attribution_share_shared` | none | judgments, anchors named | p 0.3: the ATI's rise (Honig and Weaver 2019, verified in round 1). Rank tracking 0.6 is below round 4's 0.8. Credit 0.25: $0.64M against about $2M of co-informers, the share round 4 asked for. |

## Routes
My list was made in round 4 from the RFP sub-bullet and the lenses, before reading `routes`. It was re-checked here against the branch as built:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Platform boards and secretariats adopt recommended reforms | 145,300 uov, about 56% of all routes | branch | modelled |
| Donors shift replenishment pledges toward better-ranked platforms | 69,900 uov, about 27% | branch (`ds_`) | modelled (r4 #1 resolved) |
| Bilateral donors, recipient governments and researchers use the open data | +10% | catch-all | catch-all, under a fifth |
| Bilateral programmes (PEPFAR, PMI) copy reforms | +3% | left out | left out (size disagrees, #4) |
| Version: IDA's and the banks' non-health lending | +4% | ruled out | ruled out; the reason holds |
| Harm: donors cite a low rank to cut aid; platforms chase scored indicators | −6% | modelled | modelled |
| Harm: AI coding errors cost credibility | −2% | left out | left out |
| Harm: a shift that follows a rank which doesn't track value | in `ds_rank_tracks_value` (0.6) | in the sizing | modelled |

**Counted once.** Moved contributions are valued at the destination's value before any reform. The reform branch values improvement on the platforms' own spending, and a donor's cut is the misuse harm, never the shift. Both modelled routes carry this as `overlap`.

**Steelman inflation.** None: no existing row changed. The new judgments are at or below round 4's sizing.

**Harms.** Same search as round 4. The cut-instead-of-shift harm stays in `ranking_misuse_side_effect` and applies to both branches.

**Ceiling.** The expected $6.3M a year moved is 0.04% of the $15bn, small beside a single Global Fund replenishment ($12.64bn).

**Write-up and summary against the model.** The figures match: "about half as much again" (0.48), and route shares 60/29 for the two branches, in the same ratio. The new "Contributions moved (second branch)" bullet describes the rows as built. There is no comparison with other charities. Lows #4 and #5 apply.

Peers: ×4.44 of the cause median (×3.58 in round 4).

## Drivers
1. `mobiliser_share` (shared slider): 0.25–4.94.
2. `win_years_counted` (shared slider): 0.32–4.52.
3. `missing_data_discount` (shared slider): 0.30–2.96.
4. `p_success` 10% (2–30%), judgment (rounds 1–2): 0.68–3.48.
5. `improvement_per_reformed_dollar` 10% (3–30%), judgment with three anchors (round 1): 0.78–3.48.

The new branch's `ds_share_shifted` (8th, 1.12–2.93) and `ds_attribution_share_shared` (10th, 1.19–2.16) are judgments. A record of how the UK's 2011 and 2016 Multilateral Aid Reviews moved its replenishment pledges, as a share of its multilateral contributions, would anchor the first.
