# Audit: ai-adoption-benchmark-charityevals, round 1
Result: 3.123e-6 daly/$ = 0.0031 years of healthy life per 1,000 dollars (range 0.000–0.028, 19% of draws at or below zero, as audit-model prints them: the page's); cause median 0.596 (×0.005). Verdict: fix needed.
Model-sha: 307956561337de929a6c3b92d2b6fe8bfdc7f9899d9ea831b862641f5855b929
Rules: 0.9.0
Scope: an idea (theoretical, no runs) from the site's owner, with no public write-up: our version is a consented, paid research panel whose recorded work becomes graded tasks, run twice a year on frontier agents, published as an index for AI-risk decision-makers and labour policymakers. Five years' budget, about $5.0M. The owner's company (DoneThat) holds records of this kind: checked that the model names the conflict, does not buy the company's records, and counts commercial publication as counterfactual.
Preflight: passes (one medium on lab_effect_lag's anchor, fixed before this round; a peer-mention in the write-up, fixed before this round).
Previous round: none.
Auditor: the building agent itself, in a separate pass after the build (no subagent tool was available in this run; the audit is therefore not independent, and the orchestrator may want a fresh-context re-audit).

## Routes (own list before reading `routes`)
- AI-risk decision-makers informed of the pace of automation (the pitch's first aim): modelled.
- Labour ministries prepare earlier (the pitch's second aim): modelled.
- Legislators and the public, alarmed by measured job losses, back AI regulation (or the reverse, complacency): **missed** (finding 1).
- Labs and evaluators use the tasks; funders time grants: ruled out as the same change as the first route, holds.
- Workers, firms, media, precedent for consented data: catch-all, holds.
- Staff alumni: left out pending the family proposal, holds (the family rule).
- Harms: speed-up of automation (dataset as a target and training data), privacy, information for attackers: catch-alls, hold.
- Versions: licensing a product's records (ruled out, conflict and consent), survey panel (weaker), AI-research-only (drops the pitch's labour aim): hold.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | medium | missing-route | routes, gaps | The route by which a measured labour-market signal moves legislators and the public on AI regulation (the labour concern is among the main sources of political will on AI) is not listed. It ends in AI catastrophe risk lowered by another actor than route 1's audience, and can cut either way (support for rules, or a race framed as jobs). | impact-routes.md lens "public and media", "governments". Quick estimate: +10% of the modelled AI route (−5% to +40%), well under the left-out alumni route. | Add it to `routes` as left-out with its size and sign, and a `gaps` entry; mention it in the write-up's route table. | 0 (left out) |
| 2 | medium | source | research_uptake_adj | The quote cited from Kwa et al. ("the length of tasks that AI agents can complete has been exponentially increasing") is not in the abstract as fetched; the abstract's finding is that the 50% time horizon has doubled about every seven months since 2019. research_uptake_adj is sixth in the tornado. | arxiv.org/abs/2503.14499 fetched 2026-12-08. | Replace the quote with a `page` note giving the abstract's finding. | 0 |
| 3 | medium | plausibility | panel_costs_per_year | Recordings of real work hold employers' confidential data; an employee cannot consent for the employer, so a consented panel needs employer agreements or self-employed participants, which raises the cost per participant and narrows who can join. $250 a participant is low for weeks of recorded work under such terms. | build-idea-cea I2 (variable costs that can pay for what is assumed). | Raise to $300,000 (100,000 to 900,000), name employer agreements and freelancers, and state the narrowing in the explainer and write-up. | ~0 (value scales with the AI-work budget) |
| 4 | low | presentation | lab_policy_dollars_per_dollar | The explainer's worked example ("a few hundred million dollars a year for about a million and a half dollars of this work") doesn't match the model (about $500,000 a year of labour work × 200 = about $100M a year). | model values | Correct the arithmetic. | 0 |
| 5 | low | source | lab_policy_dollars_per_dollar | The OECD indicator page returns 403 to automated fetches; the "1% to 2% of GDP" figure is unsupported as cited. | fetch 2026-12-08 | Drop the figure and the source from the row (a judgment with no reference class says so). | 0 |
| 6 | low | comparability | (result) | 0.005× the cause's median. Traced: the AI branch is all misalignment work (Rethink Priorities' misalignment preset cuts survivable catastrophes about 450 times less per dollar than its misuse one), times uptake 0.6, relevance 0.55 and counterfactual 0.3; the catastrophic-risk models near the median carry misuse or policy work. The rule, not an error. | audit-model | None (a note). | 0 |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| ai_misalignment_counterfactual_adj | https://arxiv.org/abs/2510.04374 | verified | GDPval: 44 occupations, majority of BLS work activities. |
| research_uptake_adj | https://arxiv.org/abs/2503.14499 | mismatch | see finding 2. |
| lab_evidence_adj | https://arxiv.org/abs/2507.09089 | verified | "allowing AI actually increases completion time by 19%". |
| lab_policy_dollars_per_dollar | OECD indicator | unreachable | finding 5. |
| compute_per_year | AISI inference-scaling post | verified (as read for the observatory model, same quote) | |

## Drivers
1. $ai_catastrophe_chance (shared slider); 2. @catastrophe.ai_extinction_cut_per_million (shared); 3. mobiliser_share (shared); 4. win_years_counted (shared); 5. research_uptake_adj and ai_misalignment_counterfactual_adj (judgments, each about ×2.7 across their ranges). The model's own judgments that matter are the uptake of a measure of everyday work and how much companies would publish anyway; a survey of AI-security-institute staff on what measures they use would most improve it.
