# Audit: ai-first-health-platform-benchmarking-charityevals, round 4
Result: 0.06086 uov/$ = 1.192 years of healthy life per 1,000 dollars (range 0.000–10.13, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.3333 (×3.58). Verdict: fix needed.
Model-sha: 69859de06063a60cae0e4039226152e3fd8e586dd3fed1609d575c354b88cdb5
Rules: 0.7.1
Scope: an idea with no accounts: our AI-first, London-based version of the Coefficient Giving incubation RFP sub-bullet "a 'benchmarking' org that rank-orders the ~20 big global health platforms (Global Fund, Gavi, IDA, MDBs, etc.) on their ability to spend money cost-effectively, and tells each what it would need to do to score higher". The RFP page returns HTTP 403 to scripts; the idea's text was taken from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote. This round fully audits what changed after the steelman route audit (diffed against the round-3 model, sha 154f9b90…, kept in /home/user/wt-pr76): one new row, `ue_donor_shift` (+20%, donors shifting pledges toward better-ranked platforms, formerly a left-out gap), added to `unmodelled_benefits_adj`; a `routes` list (7); summary, gaps and write-up updated. Every other row is as round 3 passed it.
Preflight: pass (no blocking line). Output:
```
# ai-first-health-platform-benchmarking-charityevals
low generated generated/distributions.json: ai-first-health-platform-benchmarking-charityevals's simulation is out of date: run npx tsx scripts/summaries.ts
passes (no blocking problem)
```
Previous round: round 3 (rule income-wellbeing-anchor) passed with no high or medium; rounds 1-2 resolved theirs. Result moves 0.9997 → 1.192 (+19%): `unmodelled_benefits_adj` 0.04 → 0.24.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization / missing-route | `ue_donor_shift` | **Money shifted between platforms is sized as a share of the reform branch, so it takes the reform branch's credit and delivery instead of the site's shifted-money rule, and it is a fifth or more of the total once valued that way.** As a share in `unmodelled_benefits_adj` it is multiplied by `total_adj` (0.0103), which holds the charity's 10% share among the reform co-advocates (CGD, ONE, R4D, ODI) and the reforms' 75% `implementation_adj`. Shifted money is valued one way (normalization.md 2.8: `mobiliser_share × (V − V_before)`, donors mobilised), and the model's own counterfactual explainer says "no one else ranks the platforms on cost-effectiveness", so the ranking's share among those informing donors is above the reforms' 10%. The $9M a year also leaves out the running charity's scale (`scale_share_if_running` 0.697) that the reform branch's reach carries. | `outcome_total` = `downstream_value * total_adj * (1 + unmodelled_benefits_adj)`; `total_adj` = 1 × 1 × 0.03 × 0.75 × 0.919 × 0.5. Worked: $15bn × 0.2% × 30% × 0.697 = $6.27M a year × 0.08 uov a dollar (the explainer's 0.1 gap less its fifth for a rank not tracking value) × 0.3 mobiliser × A × 0.919 × 0.5 × 3.88 discounted years. With A = 0.25 (the charity's $0.64M a year against about $2M of CGD's and others' work on multilateral effectiveness; MOPAN is the donors' own network, under the mobiliser's share): 67,100 uov against the reforms' 145,300 after adjustments, 31% of the total. With A = 0.1 (as for reforms) 15%; with A = 1, 64%. | Model the route as its own branch with the family's shifted-money rows: `money_shifted = donor_contributions × share_shifted × p_benchmark_standing × scale_share_if_running`, `shifted_dollar_value = mobiliser_share × (V_better − V_worse)` from the model's own platform values (`@givewell_shared.cf_value_global_fund`, `cf_value_government` with their multipliers) × a rank-tracks-value share (0.8, judgment), a new `donor_shift_attribution_share` (judgment 0.25, 0.1 to 0.6, naming CGD's multilateral work as the co-informer), the shared success step and `missing_data_adj`, over `discounted_years`; an `overlap` note on both modelled routes (money at the destination's value before reform, as now). Remove `ue_donor_shift` from `unmodelled_benefits_adj`, update the summary's "about a fifth on top" and the routes table. | +21% at A = 0.25 (1.19 → 1.44); −1% at A = 0.1; ×2.3 at A = 1 |
| 2 | low | presentation | `ue_donor_shift` explainer | "Donors' contributions to the about twenty platforms are of the order of their spending, about $15 billion a year" is unsourced, and the UK 2011 Multilateral Aid Review figure ("over £50 million" redirected) has no source on the row. | Row has no `source`. | Cite the platforms' contribution figures (the Global Fund's and Gavi's pledge tables, IDA21's replenishment) and the UK MAR 2011 (DFID, March 2011). | none |
| 3 | low | presentation | generated data | Stale simulation (preflight low). | Preflight. | Run `npx tsx scripts/summaries.ts` at merge. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `ue_donor_shift` | none given | judgment, no anchor for the share shifted (said so) | Arithmetic checked: $15bn × 0.2% × 0.3 = $9M × 0.1 uov = 0.9M uov a year against the reforms' 3.16bn × 0.01145 × 0.1 = 3.62M uov a year before adjustments: 25%, as the explainer says; see #1 for what follows from it. |
| Idea | https://coefficientgiving.org/funds/effective-giving-and-careers/request-for-proposals-incubation/#program-team-ideas | unreachable (403) | Text from inventory/ideas-2026-11.md lines 113-131 and the write-up's quote of the sub-bullet. |

## Routes
My list, made from the RFP sub-bullet and the lenses before reading `routes`:

| Route (your list, made before reading the model's) | Quick estimate | In the model? | Status |
|---|---|---|---|
| Platform boards and secretariats adopt recommended reforms ("tells each what it would need to do to score higher") | the main branch | branch | modelled |
| Donors shift replenishment pledges toward better-ranked platforms ("rank-orders") | $6.3M a year shifted × 0.08 gain, at the shifted-money credit: about a third of the total | catch-all +20% | wrongly a catch-all (#1, high) |
| Bilateral donors, recipient governments and researchers use the open data | +10% | catch-all | catch-all |
| Bilateral programmes (PEPFAR, PMI) copy reforms | +3% | left out | left-out |
| Version: IDA's and the banks' non-health lending | +4% | ruled out | ruled out; reason holds |
| Harm: donors cite a low rank to cut aid; platforms chase scored indicators | −6% | modelled | modelled |
| Harm: AI coding errors cost credibility | −2% | left out | left-out |
| Harm: a donor shift that follows a rank which doesn't track value | inside the shift's rank-tracks-value share | in the sizing | modelled as a haircut |

Counted once: shifted money is valued at its destination's value before any reform, and a donor's cut is the misuse harm, never the shift, as the overlap note says; this holds in the branch #1 asks for. The steelman did not raise any existing parameter; the new route's 0.2% and 30% are below-anchor guesses. The problem is the credit it inherits, not inflation.

Write-up and summary against the model: "donors moving pledges toward better-ranked platforms add about a fifth on top" matches the model as it stands; it changes with #1. No comparison with other charities.

Peers: ×3.58 of the cause median.

## Drivers
1. `mobiliser_share` (shared slider).
2. `p_success` 10% (2–30%), judgment (rounds 1-2).
3. `win_years_counted` (shared slider).
4. `missing_data_discount` (shared slider).
5. `improvement_per_reformed_dollar` 10% (3–30%), judgment with three anchors (round 1).
After #1, the new branch's share shifted (0.2%) and its credit share would join the drivers; any record of how a published ranking moved replenishment pledges (the UK MAR 2011 and its 2016 successor's funding decisions) would anchor the first.
