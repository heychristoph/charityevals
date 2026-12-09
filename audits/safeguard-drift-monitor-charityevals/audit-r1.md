# Audit: safeguard-drift-monitor-charityevals, round 1
Result: 3.919e-4 daly/$ = 0.392 years of healthy life per 1,000 dollars (range 0.000–5.176, 19% of draws at or below zero, as audit-model prints them); cause median 0.360 (×1.09). Verdict: fix needed.
Model-sha: 8cf82b8cb329b8f1cf72b0ebb8a6f5a1747530e8731ffb1fcb83a31c6eb97c92
Rules: 0.10.1
Scope: an idea (theoretical, no accounts): the misuse-only version of the owner's continual-learning idea: a US team of about 2.0 people plus agents testing hosted systems' misuse safeguards and test fine-tunes; five-year budget about $2.1M. No charity runs it (search found no outside-run equivalent; see competitor scan). Family catastrophic-risk with the idea rows.
Preflight: 1 blocking line (INV-14 hazard_harm_share, finding 1); low: generated/distributions.json out of date (run scripts/summaries.ts).
Previous round: none (new model). The claim "about 7x continual-learning-evals" re-checked: 0.392 / 0.0534 = 7.3 on current files; it holds at best guesses and rests on the work split and the shared misuse cut, as the write-up says.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | high | normalization | hazard_harm_share | Blocking preflight line INV-14: -0.04 is typed into 5 models with no shared fact behind it (this one, ai-character-evaluator, ai-research-work-benchmark, frontier-capabilities-observatory, state-of-ai-risk-report). The rework raised it from -0.025 to -0.04 as a monitor-specific judgment, but the same figure is also in other models' rows. | `npx tsx scripts/preflight.ts safeguard-drift-monitor-charityevals` exit 1; audit-model finding [HIGH] INV-14 | Add one shared fact for the evaluation family's information-hazard share (best -0.04, range -0.10 to 0, anchor: Qi et al. 2023 and the models' routes) and read it with `@` in all five models; or, if this idea's figure is meant to differ, type a value with its own named anchor and not -0.04. A waiver is not a checked false positive here. | none at the best guess (-4% stays); clears the block |
| 2 | medium | missing-route | ai_misuse_counterfactual_adj (0.25, 0.15–0.45), eval_uptake_adj (0.9, 0.25–2.5) | Competitor scan, Sep–Dec 2026: the counterfactual and uptake reasons name only OpenAI/Azure per-fine-tune checks, Anthropic's postmortem promise and AISI/CAISI testing. They ignore newer provider-side and evaluator-side work: (a) Anthropic's "Strengthening our safeguards with frontier automated red-teaming" (12 Nov 2026): its automated system Anvil finds stronger jailbreaks than all human red-teamers in its bug bounty, now used to vet safeguards before deployment, and says outsiders see far weaker attacks in real traffic; (b) Anthropic's RSP update of 19 Oct 2026 marking internal red-teaming complete (search result, not fetched); (c) reports (CNBC, 18 Sep 2026, not fetchable: 403) that OpenAI is finalising contracts with third-party safety assessors and that the AI Evaluator Forum's "Minimum Conditions for Embedding Evaluators" letter (18 Sep 2026, 200+ signatories) asks for privileged-access embedded evaluators, which an API-only outside monitor is not; (d) UK AISI's universal jailbreak on pre-release GPT-6.2 Astra with half the queries (VentureBeat, via search; not fetched): safeguard regression testing before release is already done by an institute with access; (e) open-source scheduled-prompt drift tools (DriftWatch, undated) and provider-side activation probes (arXiv 2611.37857, 27 Nov 2026). Together they point at the providers' in-house automation and embedded evaluators doing most of this with better access, which the 0.25 share and an uptake equal to a typical project (0.9) do not price. The write-up's own evidence (no committed user; the comparable that works has in-depth access; the one that fails was taken in-house) sits below 0.9. | https://safeguards.anthropic.com/2026/automated-red-teaming/ (fetched, dated 12 Nov 2026); write-up "Biggest uncertainties" | Add these to the write-up's "Is it true that nobody does this?" list and to the sources of both rows. Set ai_misuse_counterfactual_adj best 0.2 (0.1–0.4) and eval_uptake_adj best 0.6 (0.15–2.5), reasons: Anvil-class in-house automation and embedded evaluators with privileged access make an API-only monitor's reports less likely to be the first sign and less likely to be acted on. State the counterfactual of the sibling (continual-learning-evals-charityevals) is kept in step (alternatives read the same judgments). | about -45% (0.25→0.2 is -20%, 0.9→0.6 is -33%): about 0.21; the sibling moves the same, so the 7x holds |
| 3 | medium | missing-adjustment | routes, gaps (everyday misuse harms) | The model counts half of the tests as bearing on catastrophes (catastrophe_relevant_share 0.5) and says the other half measure everyday harms, but it gives that half no value and no route or gap names it. Safeguards that hold also prevent non-catastrophic misuse harm (fraud and scams, abuse material, ordinary cyber crime). The "Everyday regressions caught" gap covers answer quality, not these. | routes and gaps lists; write-up "Biggest uncertainties" | Add a route and a gap "Everyday misuse harms prevented by safeguards that hold" decided left-out (the template has no smaller-harm branch), with a quick estimate (the same chain at a typical misuse-harm cost per dollar; expected to be a few percent of the result against the catastrophic path) and the sign (raises the result). If the quick estimate comes out over 10%, model it in the smaller-catastrophe rows (ai_smaller_*, now 0). | raises the result by an estimated 2–5%; unsized until the quick estimate is made |

Low findings (the builder's to fix, do not re-open the round):
- salary_fair's anchor (BLS $140,300) could not be fetched here (403 from scripts/fetch.sh); add an archived copy or a second source (the figure was not verified). Range 140k–250k is wide enough that the result barely moves (cost sets the wait and failure share only).
- misuse_learning_deployed_share (0.8, 0.6–0.95): its quote (Microsoft's fine-tuning safety evaluation) says providers already check fine-tunes; it does not support the number, which is a judgment without an anchor. Name a reference class or move the source to the counterfactual row.
- Budget reference class (I2): only Palisade's 990 is cited; add a second comparable early budget. The result moves little with cost (the model values the work at a typical dollar's cut).
- generated/distributions.json is stale: run `npx tsx scripts/summaries.ts` so the prose {{low}}/{{high}} check passes.
- The write-up says "independent audit pending": update to this round when closed.

## Routes (own list, from the source pitch and the lenses)
| Route | Estimate | Status |
|---|---|---|
| Providers patch updates and fine-tuning paths after reports (misuse cut) | about 90% of the value | modelled |
| AISI/CAISI add post-release re-testing | about 1% | modelled inside uptake |
| Re-testing written into rules | about +5% | gap, left out (small) |
| Other evaluators reuse tests and the map of what breaks | about +4% | catch-all, ok |
| Information value | about +3% | catch-all, ok |
| Everyday misuse harms prevented | about +2–5% (unsized) | missed: finding 3 |
| Embedded-evaluator route: the same monitor sold to or embedded at providers (privileged access) | would raise uptake, lower independence | not considered; mention under finding 2 as a version the source allows (low weight) |
| False assurance, Goodhart, speed-up, attack recipes (harms) | -4%, -2%, -0.5%, -4% | catch-all/typed, searched as much as gains; ok |
| Version: continual-learning idea; open-weight hub screening; per-fine-tune gates only | | ruled out with reasons that hold |
| Staff alumni | 23% (cap binds) | modelled by the family rule |
No route of a fifth or more is left out or in a catch-all; no two routes count the same change (provider and institute routes share one uptake judgment).

## Staff alumni (family rule of 9 Dec 2026)
Applied correctly: fb_staff_people comes from the model's own staff work-years (programme spending over the staff work-year cost, 2.5 years each) times the running scale; share working reads the shared 10% (3–25%), wait 4 years (shared), valued at this model's own mix (ai_deaths_per_million, 90% misuse), cap `@catastrophe.alumni_cap_share` 30%; the counterfactual row is correctly left out and evidence, mobiliser credit, leverage, missing data and success are applied (alumni_adj). The cap binds (uncapped +352%), so the route is exactly 30% of the result without it (23% of the total); no double cut and no double count with the model's own work (different work-years; later work beyond the uplift is the next employer's). One note: at a binding cap the result moves only with the cap, as the write-up says.

## Conflict of interest and in-kind costs
The owner's ideas are marked as planning assumptions in the write-up's table; ranges contain the other side (agent_share 0.4–0.95 includes mostly manual; counterfactual 0.15–0.45; uptake 0.25–2.5). The one best guess that favours the idea is uptake 0.9 (finding 2). Founders' time is costed at fair pay (lead 1 FTE + engineer year 1), agents, GPU, queries, labelling, admin all counted; salary_sacrifice reads the shared staff-pay gap; no donated licences are assumed (list prices used). Owner time spent as founder on the idea is covered by lead_fte at $175k.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| gpu_price | lambda.com/pricing | verified | H100 SXM $4.69 per GPU-hour |
| agent_cost_per_agent_year, queries_per_year | platform.claude.com/docs/en/about-claude/pricing | verified (price) | Sonnet 5.5 $2 / $10 per MTok; the work-year cost and query volumes are judgments |
| agent_share (METR) | metr.org/blog/2025-03-19-... | verified | "doubling approximately every 7 months for the last 6 years" |
| ai_misuse_counterfactual_adj | community.openai.com/t/.../1362213 | verified | "Error while running moderation eval refusals_v3" (Oct 2025) |
| misuse_learning_deployed_share | learn.microsoft.com .../fine-tuning-safety-evaluation | verified, does not support the number | "extra evaluation steps ... fine-tuned models" |
| hazard_harm_share, ai_misuse_cost_share | arxiv.org/abs/2310.03693 | verified | title and paper; no figure for the share |
| write-up claim on AISI | aisi.gov.uk/blog/5-key-findings-... | verified | universal jailbreaks in every system; "40x increase in time required ... between two models released only six months apart" |
| salary_fair | bls.gov OOH page | unreachable | 403; ask for an archived copy |
| competitor scan (finding 2) | safeguards.anthropic.com/2026/automated-red-teaming/ | verified | 12 Nov 2026; CNBC pieces (403) and VentureBeat taken from search results only |

## Drivers
1. ai_catastrophe_chance (shared forecast, 0.004–0.5 swing 0.030–3.92) and the shared misuse cut per million (0.044–3.87): shared placeholders; most of the range.
2. mobiliser_share (0.065–1.31) and win_years_counted (0.085–1.20): shared sliders.
3. eval_uptake_adj (judgment, no anchor; 0.109–1.09): the best improvement to the model is a reference class for outside-monitor uptake (finding 2).
4. ai_misuse_counterfactual_adj (0.235–0.705): judgment on the providers' own work; update for the 2026 developments.
5. catastrophe_relevant_share (0.235–0.627): judgment, no anchor.
Peers: 1.09× the cause median (0.360); no gap to chase. Sanity: a result of 0.39 with a 19% chance of zero, range spanning over 1000× on its own ranges; the page states uncertainty, and nothing odd traced beyond findings 1–3.
