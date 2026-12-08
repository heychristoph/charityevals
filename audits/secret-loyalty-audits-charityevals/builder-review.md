# Builder's self-review: secret-loyalty-audits-charityevals (not an independent audit round)
Result: 6.797e-6 daly/$ = 0.00680 years of healthy life per 1,000 dollars (range 0.000–0.0588, 20% of draws at or below zero, as audit-model prints them: the page's). Status: both mediums fixed in the model since; the independent audit (audit-cea, fresh subagent) has not been run.
Model-sha: 9a05645dc6aeb803615faa618d3a4d92f36400d40981ae7084623ff99adab385
Rules: 0.9.0
Scope: an idea (theoretical, no runs) from the owner's list of AI safety project ideas (one-line pitch, no write-up). The programme is the pitch's own: audits of the models themselves for secret loyalties, open-weight models in full and closed frontier models where access is granted, with methods and miss rates published. A dollar is a dollar of the first five years' budget. All of it is in the AI branch at the misalignment preset (power concentration counted as misalignment, the owner's rule for this list), misuse share 0 (0 to 10%).
Preflight: pass (two lows: the simulation summary out of date; ai_misuse_cost_share's high end moves the result ×10.6, which the write-up states).
Previous round: none (round 1).

Auditor's note: this run had no tool to start a separate subagent, so round 1 was done by the builder in a separate pass, working from the audit-cea skill and references/idea-models.md, with the sources fetched again. It is not independent in the sense build-cea step 4 asks; the orchestrator may want a fresh-agent round.

## Routes (own list, before reading `routes`)

From the pitch ("nobody audits for this one ... the failure mode that enables power grabs") and the lenses:
1. Companies fix a loyal model or add loyalty tests to their own audits (the pitch's reason): modelled.
2. Deployers of open-weight models (governments, firms) avoid or fix a loyal model: modelled, inside the same uptake.
3. Security institutes (UK AISI, US CAISI, EU AI Office) adopt the method: modelled, inside the same uptake.
4. Governments require loyalty audits in procurement: gap, about +5%, holds.
5. Public and media: a published finding that a named model favours someone (as with the deployed model the position paper reports) puts pressure on the company: the same change as route 1, counted there. Holds.
6. Field: others reuse the test set and miss rates: catch-all. Holds.
7. Harms: false assurance (a clean audit is weak evidence, Lamerton and Roger), methods teaching attackers, speed-up, a public accusation that proves wrong (reputational harm to a company, polarisation over a "loyal" foreign model): the first three are in harm rows; the last is not listed. Small (a share of a few percent of everyday value); a low.
8. Staff alumni: left out pending the family proposal, as in every sibling. Holds.
9. Versions: closed models only; open-weight only; pipeline audits (the other idea). Considered.

No route of a fifth or more is missed.

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| M1 | medium | source / missing-adjustment (I8) | ai_counterfactual_adj; write-up "Is it true that nobody audits for this?" | **The nearest existing work on the open-weight route is missing.** The US Center for AI Standards and Innovation (CAISI, NIST) evaluated three DeepSeek models in 2025 and reported that they echo Chinese Communist Party narratives more often than US models. That is a government audit of widely used open-weight models for state-aligned behaviour, which is the open-weight route's ground. It tests overt alignment with a state's talking points rather than a narrow hidden loyalty, so it does not cover the work, but it shows a government already does part of it and could add loyalty tests. | nist.gov, "CAISI Evaluation of DeepSeek AI Models" (report page; coverage quotes CCP-narrative rates of 5% English, 12% Chinese against 2–3% for US models) | Name CAISI's evaluation in the counterfactual explainer and in the write-up's list; lower ai_counterfactual_adj to 0.4 (0.2 to 0.65), the low end now "Formation Research, CAISI or another institute starts standing loyalty audits". | 0.45 → 0.4: about −11% |
| M2 | medium | comparability | ai_attribution_share_shared | With CAISI added to the groups doing the same work, the denominator rises. At about $0.5 million a year of CAISI's work bearing on state-aligned behaviour of open-weight models (our estimate), others spend about $1.8 million against the charity's ~$1.4 million: a share of about 0.44, and the explainer's own figures (about $1.3 million of others) already gave 0.52, not 0.45. The figure and its arithmetic disagree. | the row's own explainer; later_year_budget at the best guesses | Add CAISI (about $0.5 million) to the explainer, give the arithmetic, and set the share to 0.42 (0.28 to 0.6). | 0.45 → 0.42: about −7% (with M1, about −17%) |
| L1 | low | missing-route | gaps, routes | A public finding that a named model is loyal that later proves wrong (a false positive) harms the company named and can polarise debate over foreign models. Not listed. | Loyal Lies (hackathon): probes separate clean runs, so false positives are possible | Add it to the false-assurance catch-all's note and the unmodelled_benefits_adj explainer (a few percent at most). | none at the point |
| L2 | low | presentation | write-up "How this model was checked" | Says audit rounds "are recorded below as they are run". | write-up | Record the rounds. | none |
| L3 | low | presentation | generated/distributions.json | Simulation summary out of date (preflight). | preflight | Run `npx tsx scripts/summaries.ts`. | none |

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| eval_uptake_adj | https://arxiv.org/abs/2605.06846 | verified | "static black-box audits remain ineffective"; "Without principal knowledge, trained models are difficult to distinguish from baselines" (abstract, fetched). |
| ai_counterfactual_adj | https://arxiv.org/abs/2602.22755 | verified | "secret geopolitical loyalties" among 14 hidden behaviours (abstract, fetched). |
| eval_effect_lag | https://www.anthropic.com/research/auditing-hidden-objectives | verified | "three of our four teams submitted a correct answer"; "we hope that a mature field of alignment auditing could use methodologies like ours". |
| ai_misuse_cost_share, catastrophe_relevant_share, hazard_harm_share | https://www.formationresearch.org/secret-loyalties-position-paper.pdf | verified | "such as an adversary nation-state, an executive at an AI company, or another powerful actor"; "a deployed frontier model was found to systematically consult a specific individual's views"; "a secret loyalty is designed to evade" (PDF text, p. 1–2). |
| ai_counterfactual_adj (missing) | https://www.nist.gov/document/caisi-evaluation-deepseek-ai-models-report | found by search (M1) | CAISI's DeepSeek evaluation; CCP-narrative rates from coverage, to check against the report. |

## Drivers
1. ai_catastrophe_chance (shared slider); 2. the typical misalignment cut per $1M (shared); 3. mobiliser_share (shared); 4. eval_uptake_adj (judgment, anchored on Lamerton and Roger and Anthropic's study; the most useful improvement would be a validated white-box detection result); 5. ai_misuse_cost_share's high end (judgment; ×10.6 at 10%).
The result sits with the site's other misalignment-only evaluation ideas, as the misalignment preset's small cut per dollar explains; not a finding.
