# Audit: threat-modeling-institute-charityevals, round 7 (scoped verification of fix A after round 6)
Result: 3.493e-4 daly/$ = 0.3493 years of healthy life per 1,000 dollars (range 0.000–3.096, 20% of draws at or below zero, as audit-model prints them); cause median 0.2477 (×1.41). Verdict: fix needed.
Model-sha: 61dd82480963776d2d3b0c997c3c1f1b485aacc021b79c4ec7f856a09aabb8a8
Rules: 0.10.1
Scope: unchanged (in-house threat models of seven threats plus a clearing house, five-year budget about 2.65M USD, no accounts exist); only round 6's findings and the changes made for them.
Preflight: 1 blocking line (finding 1, introduced by the shared-fact move for the two benchmark ideas, not by fix A), plus the stale generated/distributions.json low (expected).
Previous round (round 6): finding 1 (medium, ai_draft_share and ai_draft_quality) resolved; 2 (low) resolved; 3 (low) resolved as far as possible (see sources); 4 (low) resolved; 5 (low) resolved; 6 (low) resolved except the compute scaling, which the fixer declined. No earlier high or medium is open; one new high.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | ai_effect_lag | Blocking preflight line: the row (1 year, 0.5-3, "Years from the work to its effect on the risk") has the id of the new shared fact @ai_work_benchmark.ai_effect_lag (1.5, 0.5-3, "AI: years from a demonstration to its effect on the risk"), created when the two benchmark ideas' rows moved to facts/ai_work_benchmark.json. The quantities differ (a threat model's path to company safety frameworks and evaluators, about a year, against a benchmark demonstration's path to its audience), so the figure should stay; the id match is a false positive that needs the waiver with its reason, or a rename. The model is read by nothing from that fact. | `npx tsx scripts/preflight.ts threat-modeling-institute-charityevals`: "high shared-fact ai_effect_lag ... has the id of @ai_work_benchmark.ai_effect_lag"; fact's label as quoted | Add to "shared-fact" in src/engine/normalization-waivers.json: "threat-modeling-institute-charityevals ai_effect_lag = @ai_work_benchmark.ai_effect_lag": "a different programme: a threat model's years to reach companies' safety frameworks and government evaluators (1 year, EU Code of Practice cadence), not a benchmark demonstration's years to its effect (1.5)". (Or rename the row threat_effect_lag; the model's formula reads it only through ai_years_until_effect.) | none (reading 1.5 instead would lower the result about 1-2%) |

## Round 6 findings, one by one
1. Medium, AI-drafted delivery (resolved). ai_draft_share is now 30% (10-80%) and ai_draft_quality 65% (40-100%), exactly the fix; both explainers carry the METR randomised trial (arXiv 2507.09089, 19% slower) and the Kwa et al. trend (arXiv 2503.14499) as a reference class and say nothing measures threat models. The summary, gap ("this delivery is our version, not the source's") and route note, and write-up row (line 93: "ours, not the source's; judgment anchored on a reference class") now say the delivery is ours. delivery_output_adj and the route text read tokens. Result fell 0.4107 to 0.3493 (-15% with finding 2), as the scratch run predicted (-11% and -5%).
2. Retargeting (resolved). unmodelled_benefits_adj best 0.24 (0.03-1.0), the explainer computes about +14% (+0.1% to +110%), and the gap, route (share 0.12), write-up (line 37) quote the same +14% (+0.1% to +110%).
3. CLTR salary sources: the three URLs now point to the Wayback snapshot of 23 Jun 2024. I could not open it through the proxy (connection reset), so it is unverified from here; it is the fix I asked for.
4. Competitors (resolved): FMF's cyber brief (21 Sep) and Jailbreak Rating Framework (Nov), METR's second report, the UK AISI team and the "Open Problems in AI Risk Modeling" paper are in the explainers and the write-up (line 20), no value change.
5. Alumni's future years (resolved). fb_staff_future_per_million is now `never_started`; the new row alumni_animal_harm (`side_effect: added`, formula mirrors future_animal_harm for the alumni's years, times $lives_added and the animal DALYs per person-year) sits inside alumni_dalys_uncapped, so it passes through the same field-building adjustments and the cap, and is not in the main branches' sum: no double count, no stale total. The alumni rule is intact: own full cost of a work-year, 10% uplift only, wait discounted, own mix, cap alumni_cap_share (shared fact, 10-50%) binds, 23% of the result.
6. Prose (resolved except compute): "30%" now a token; 60%/80%/17%/2.4 FTE tokens in gap and route. agent_compute_per_year is still a fixed judgment row, not scaled with ai_draft_share: the fixer's stated reason (a judgment, 10k-150k, about 1% of the budget) holds, low.

## Checks of what the fixes touched
- Stale typed numbers: none found for the changed rows (searched model text and write-up for 60%, 80%, 17%, +20%, +30%, 160%; the "30%" and "+30%" left refer to the alumni cap and the in-house retarget band). The alumni route note's "Uncapped it would be about 106% of the rest" is still right (the draft change scales both).
- MECE with siblings: the sibling "state of AI risk" overlap stays a stated left-out gap; nothing new counted twice.
- Result as the page shows it: 0.35 (0.000-3.10), 20% at or below zero, ×1.41 the cause median: nothing odd.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ai_draft_share | arxiv.org/abs/2507.09089 (METR RCT), arxiv.org/abs/2503.14499 | not re-fetched this round; both are cited with the numbers the explainer gives (19% slower; 16 developers), consistent with round 6's search | low |
| CLTR salaries | web.archive.org/web/20240623013109/... | unreachable through the proxy (connection reset) | unchanged from round 6 |

## Drivers
ai_catastrophe_chance (shared judgment), misuse catastrophe cut per $1M (shared, Rethink Priorities), mobiliser_share, win_years_counted, missing_data_discount; own: research_uptake_adj, cf_clearing_misuse. One step to pass: finding 1's waiver.
