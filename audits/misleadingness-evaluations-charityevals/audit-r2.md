# Audit: misleadingness-evaluations-charityevals, round 2
Result: 1.082e-5 daly/$ = 0.0108 years of healthy life per 1,000 dollars (range 0.000–0.1015, 18% of draws at or below zero, as audit-model prints them: the page's); cause median 1.897 (×0.0057).
Verdict: pass
Model-sha: d0aecbeee7e290888bab7bf4b57dd90ad2e4c03258c9a7592ee66c16bebd5f18
Rules: 0.5.11
Scope: unchanged from round 1. An idea (theoretical, no runs): expert ratings of frontier models' finished work on AI-safety tasks at increasing review time, plus a public collection of real-world cases, as one new US charity. A dollar is a dollar of the first five years' budget (about $5.2M). All of it is AI misalignment work.
Preflight: pass (one low: the simulation in generated/ is out of date in the committed tree; a fresh, uncommitted run is in the worktree)
Previous round: H1 resolved; M1 resolved. Round 1's lows L1–L8 are fixed or explained in the rows (not re-opened).

Round 2 is a scoped verification of fix commit 2860f808: round 1's high and medium, the rows those fixes changed, and anything the fixes broke.

Checks that passed (no finding):
- **H1, resolved.** ai_attribution_share_shared is now a split by resources among outside co-advocates only. The AI companies and their own alignment staff are out of the share and stay under mobiliser_share, as normalization.md 2.24 requires. ai_attribution_share = ai_attribution_share_shared × mobiliser_share, tagged `"credit": "research"`.
  - The arithmetic holds. Apollo 5 × 1/5 = 1.0. METR 12 × 1/20 = 0.6. Transluce about 0.4: $1.7M in a part year (exempt from June 2024) and growing, a sixth. Palisade 1.51 × 1/5 = 0.3. MASK upkeep 0.1. That sums to $2.4M. The charity's later-year budget is $1.27M, so 1.27 / (1.27 + 2.4) = 0.35.
  - The range matches its stated ends. If the others spend twice as much, the share is 1.27 / 6.07 = 0.21. If they spend half as much, it is 1.27 / 2.47 = 0.51, against a stated 0.55.
- **Spend figures:**
  - Palisade: verified. ProPublica API, EIN 93-1591014, 2024 total functional expenses $1,508,831.
  - METR: about $12M a year, consistent with metr-charityevals and the siblings ($8.23M in May–December 2024).
  - Transluce: the number matches a filing (L1).
  - Apollo: the size is unsourced, but its staff count is supported (L2).
- **M1, resolved.** ai_counterfactual_adj is now 0.5 (0.3–0.8). It names METR first: the source's own picture of the measurement is Kinniment's (owner's copy of the Tailwind page, line 95, verified). It also names UK AISI, Apollo, Palisade, Transluce, MASK, the companies' own checks and OverclaimBench, and judges the overlap of each. "None measures ..." is replaced. The low end is now named work (METR or AISI runs the measurement in the years counted), which also fixes round 1's L5. The METR Frontier Risk Report quote was verified in round 1.
- **No double cut.** METR and the others appear both in the counterfactual and in the credit denominator, but for different questions. The counterfactual asks whether they would do this charity's work. The credit share asks how they divide the outcome they press for together. Neither cut includes the adopter.
- **Nothing broken by the fixes:**
  - The summary and write-up now describe both rows correctly ({{row:…}} templating, "about $2.4 million a year in all").
  - "Together the fixes lowered the result by about half" is accurate: 0.0223 to 0.0108, −51%.
  - The zero rows (ai_smaller_*, ai_misuse_cost_share) are now `observed` 0 with a source. GovAI and Redwood file theirs the same way.
  - The owner rule holds: misuse share 0, no power-concentration content.
  - The checked section records round 1 without comparing with peers.
- **Plausibility.** The result is ×0.0057 of the cause median, down from ×0.0117. The cause is the same as in round 1: misuse share 0 takes Rethink Priorities' misalignment preset (owner rule). The stricter credit (0.105 against 0.24 for METR) and the counterfactual (0.5 against 0.65) explain the rest of the gap to METR (0.0239) and Redwood (0.0253). Both are supported by the evidence above. A note, not a finding.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| L1 | low | source | ai_attribution_share_shared | **Transluce's spend still carries a builder's to-do.** The explainer has "(Form 990 total expenses, search summary, to check against the return)". The figure does match a filing. Clarity AI Research Inc (San Francisco, exempt since June 2024) filed a 2024 return with total functional expenses of $1,695,493 and revenue of $6,909,526. A third-party profile (siviq.co) identifies that filing as Transluce's. The legal-name link wasn't confirmed: ProPublica's PDF of the return returns 403. | ProPublica API, organizations/993262331.json; https://siviq.co/nonprofits/organizations/993262331/clarity-ai-research-inc | Replace the to-do with "Form 990 for 2024 filed as Clarity AI Research Inc, EIN 99-3262331: total functional expenses $1,695,493 (ProPublica)". Add "the legal name per a third-party profile" unless the return's website line confirms it. | none (the number matches). Leaving Transluce out entirely would give 0.39 (+12%). |
| L2 | low | source | ai_attribution_share_shared | **Apollo's $5M a year, the largest piece of the $2.4M, is unsourced.** "About 20 staff" is supported: LongTermWiki puts the team at about 20 researchers. Apollo became a public benefit corporation in January 2026 after a seed round, so it files no 990. | https://www.longtermwiki.com/knowledge-base/organizations/safety-orgs/apollo-research; https://www.apolloresearch.ai/blog/apollo-research-is-becoming-a-pbc/ | Cite the staff count and say the $5M is 20 staff × about $250k a year (pay plus compute), our estimate. | none at the best guess. At $10M the share would be 0.27 (−22%), inside the row's range. |
| L3 | low | presentation | ai_counterfactual_adj; write-up "Who already works on it" | **"METR-linked work" overstates the link.** "Benchmarking Real Work" (LessWrong, 16 May 2026) is by kaivu, leni, rohuang and zef, not METR. It cites METR's notes and HCAST, and it thanks Kinniment for comments. | https://www.lesswrong.com/posts/NbDjD47u6WmthgiDC/benchmarking-real-work | Say "outside work on grading fuzzy tasks by human review, discussed with Kinniment". | none (METR's overlap rests on Kinniment's own depiction, which stands). |
| L4 | low | source | ai_counterfactual_adj; write-up item 2 | **UK AISI's deception and sandbagging testing has no link.** | model explainer; write-up | Link an AISI publication on sandbagging or deception evaluations, or its pre-deployment testing reports. | none |
| L5 | low | presentation | generated/distributions.json | The simulation is out of date in the committed tree (preflight). The worktree's fresh run isn't committed. | preflight | Commit the regenerated files with the merge. | none on the point result |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ai_attribution_share_shared (Palisade) | https://projects.propublica.org/nonprofits/api/v2/organizations/931591014.json | verified | 2024 totfuncexpns 1,508,831 |
| ai_attribution_share_shared (Transluce) | ProPublica API, organizations/993262331.json; siviq.co profile | verified number, name link third-party (L1) | Clarity AI Research Inc, 2024: expenses $1,695,493 |
| ai_attribution_share_shared (Apollo) | longtermwiki.com Apollo Research; apolloresearch.ai PBC post | staff supported, spend unsourced (L2) | about 20 researchers; PBC and seed round in January 2026 |
| ai_attribution_share_shared (METR) | metr-charityevals (Form 990, 2024) | consistent | $8.23M in eight months |
| ai_counterfactual_adj (Kinniment) | scratchpad/pages/cg-tailwind-initiatives.md line 95 | verified | "as depicted by Megan Kinniment" |
| ai_counterfactual_adj (Benchmarking Real Work) | https://www.lesswrong.com/posts/NbDjD47u6WmthgiDC/benchmarking-real-work | verified, wording (L3) | not METR's own; thanks Kinniment |
| ai_counterfactual_adj (METR Frontier Risk Report) | https://metr.org/blog/2026-05-19-frontier-risk-report/ | verified in round 1 | quote unchanged |
| eval_uptake_adj (Grok 4) | https://data.x.ai/2025-08-20-grok-4-model-card.pdf | verified in round 1 | now cited, Table 2 |

## Drivers
The drivers are unchanged from round 1:
1. ai_catastrophe_chance (shared slider)
2. @catastrophe.ai_extinction_cut_per_million (shared, Rethink Priorities)
3. mobiliser_share (shared slider)
4. win_years_counted (shared slider)
5. missing_data_discount (shared)

The next three:
6. eval_uptake_adj, a judgment with a five-case reference class.
7. ai_attribution_share_shared, 0.0062–0.0170. It is a by-resources judgment now, with Palisade sourced.
8. ai_counterfactual_adj, 0.0065–0.0173. It is a named-work judgment now.

What would most improve the model:
- sourced sizes for Apollo and Transluce (L1, L2);
- a case where a company changed its training after an outside honesty evaluation and said so, to anchor eval_uptake_adj.

Joint low–high on the model's own ranges: 0.00041–0.112.

Re-stamped (2 Dec 2026): Round-2 lows L1-L4 fixed: sources for Transluce's and Apollo's spending, UK AISI links, wording on Benchmarking Real Work; text only, no value moves. Mechanical: headline unchanged, against 2860f808.
