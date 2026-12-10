### Summary

This is an idea, not a charity: no one runs it yet. A new, independent nonprofit whose one product is a free, open-source **forecasting skill** that anyone can drop into Claude or another AI agent. The skill helps the user turn a pending decision into forecastable questions (the outcome under each option, as in FutureSearch's decision forecasts, and conditional questions), forecasts them on the user's own model in minutes for cents, logs and scores every forecast, and publishes its calibration and track record, checked by an outside evaluator. A curated set of AI-risk questions gives base rates. It is not hosted by an existing platform and it is not a branch of the merged AI risk forecasting service: it is an alternative to that service's open-source branch, never summed with it.

The team is a full-time lead, about {{row:engineer_fte}} engineers and {{row:analyst_fte}} of a question designer who works with funders' grant staff and policy teams. Counting a dollar as part of its first five years' budget, about {{row:cost_total}}, the work is valued as a typical AI-risk project's cut in the forecast risk per dollar times how far people act on the forecasts ({{row:os_uptake_adj}} of a typical project) and the share free alternatives would not give ({{row:os_counterfactual_adj}}), plus AI safety funders' better-chosen grants, with the shared chance that a new organisation succeeds: about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}}, so the result is mostly uncertainty.

**A conflict of interest, named.** The owner of charityevals, who publishes this model, has built an open-source forecaster and is the likely founder or donor of its code. Safeguards: an outside group scores the skill's forecasts (independent_eval, a costed row); the code, prompts and data are public; no payment to the owner's companies or to charityevals; the lead's time is counted at fair pay whatever is paid; figures are labelled owner's assumption or evidenced below; the model is independently audited.

### What the idea is

**The product.** A skill (a folder of instructions and code an agent loads when it is relevant; versions for Claude skills, MCP and other agents) that does four things:

1. **Question formulation.** From "should we fund this, pass this, ship this?" it writes resolvable questions: the outcome under each option (a decision forecast), conditional questions, and the base-rate questions underneath.
2. **Forecasting.** Retrieval, base rates, several model runs, aggregation and calibration, on the user's own model and key, so a forecast costs cents to a few dollars and takes minutes.
3. **Track record.** Every forecast is logged and later scored; the skill's calibration on public benchmarks (ForecastBench, Bench to the Future) and on its own AI-risk questions is published and checked by an outside evaluator.
4. **AI-risk question set.** A curated, current set of forecasts on AI-risk questions that the skill reads as base rates and anyone can cite.

**The organisation.** A small new nonprofit of its own, working remotely: a full-time lead, an engineer and half a question designer who sits with funders' grant staff, AI security institutes and policy teams to turn their pending decisions into questions the skill handles well, and to check what they do with the answers. No free API (users run it on their own model), no briefings, no superforecaster panel, no audits of others.

**Why a new organisation and not a platform.** The earlier version of this idea funded an existing platform (the Forecasting Research Institute's AIRO or Metaculus) to host the forecaster; the owner ruled that out on 10 December 2026: a host decides the questions and the distribution, may drop the work, and Metaculus now sells a competing paid forecaster. The hosted model's result was about 0.13 years per $1,000, on a cheaper budget and a host's audience.

**Who already does this.** Frontier chatbots forecast nearly as well as the best systems on their own (Bench to the Future 3: Claude Opus 5 at 0.120 pooled Brier against 0.116 for the best ensemble). FutureSearch sells decision and conditional forecasts ($0.15 to $2 a question); Metaculus' Autocast (2 December 2026) and Mantic ($25M, September 2026) sell AI forecasts; AIRO publishes free AI-catastrophe forecasts conditional on policies; and an open-source forecasting plugin for Claude Code with Brier scoring already exists (forecast-scaffold, one developer's project). So most of what the skill does is available, and only {{row:os_counterfactual_adj}} of its effect is counted as new: {{row:os_gap_adj}} that no free alternative gives, plus {{row:os_open_value_adj}} of the rest for a maintained, outside-evaluated, decision-first skill with an AI-risk question set.

### Why forecasting has rarely changed decisions, and what the skill changes

About $100M of effective-altruist money has gone to forecasting, and a 2026 critique could cite no decision it had demonstrably changed (Abramovitch). The Forecasting Research Institute's reply names influence (AI companies' capability-scaling policies, briefings to the Congressional Budget Office and the US Center for AI Standards and Innovation, a funder's request for proposals partly inspired by its tournament) but no counted decisions. A practitioner reports over 150 engagements cancelled because accurate forecasts were not used. The US intelligence community's prediction market ended, and corporate prediction markets have a meagre record. The reasons given, from that debate (Newport 2026), the corporate record (Samotsvety 2021; Hanson) and the experiments:

| Why forecasts go unused | What the skill does | Row |
|---|---|---|
| The questions are not the ones decision-makers face; forecasters optimise resolution criteria and scores | Starts from the user's own pending choice and writes the questions with them | lift_question |
| Forecasts are not tied to an action | Decision forecasts: the outcome under each option, so the number is about the choice | lift_question |
| Numbers from an unknown source are not trusted | Calibration and a scored public track record, checked by an outside evaluator | lift_trust |
| Panels answer in weeks, after the decision | A forecast in minutes, for cents, inside the agent already in use | lift_timing |
| Nobody is accountable for ignoring a forecast; clearance strips numbers out; forecasts threaten those whose judgment they score | Nothing: no lift is credited | left in uptake_record_adj |

The model takes forecasting's record as the base, {{row:uptake_record_adj}} of a typical AI-risk project's effect for a published forecast, and multiplies three lifts: questions from the user's decision ({{row:lift_question}}, 1 to 3), trust from a track record ({{row:lift_trust}}, 1 to 1.6: AI-risk questions resolve over years, so a five-year record is mostly on short-horizon questions) and timing ({{row:lift_timing}}, 1 to 2). The product, {{row:os_uptake_adj}}, is capped at {{row:os_uptake_cap}}, because the lifts overlap (a forecast on one's own pending choice is also timely) and the reasons in the last row remain. Funders get the same lifts on their own record ({{row:funder_act_record}}, capped at {{row:funder_act_cap}}).

What evidence there is: national security professionals given numeric probabilities backed risky actions less and sought more information (Friedman, Lerner and Zeckhauser 2017, survey experiments), so a number on the decision at hand does change choices. FutureSearch's authors say decision forecasts suit grantmaking (one decider, a decision this cycle), and warn that a conditional forecast is correlation, not the effect of the choice. No study measures any of the three lifts for AI forecasts, and no funder has committed to use them: every lift is a judgment with a range that starts at no lift.

**What would test it.** The cheapest evidence is a pilot: three to five grantmakers or policy analysts using the skill on live decisions for a grant cycle, with a record of which forecasts changed a choice. That would replace the lifts' judgments with a measured rate.

### How the impact would happen

| Route | Decision | Rough share | Why |
|---|---|---|---|
| AI safety funders' grant staff run the skill on pending grant decisions | modelled | about 40% | a grant decision is the case decision forecasts fit best; flagged, no funder committed |
| Policy and AI security institute analysts, AI companies' policy teams, researchers and journalists run it on their own questions | modelled | about 37% | uptake from the record times the lifts, capped |
| Ambient use: a forecast asked for decisions that never got one | inside the timing lift | | counted once, in the branches above |
| Reproducibility and auditability | in the open value judgment | | inside os_open_value_adj |
| Open code others fork | in a catch-all | | small; open alternatives exist |
| The skill used on decisions outside AI risk | in a catch-all | | unmodelled_benefits_adj |
| Harms: misleading numbers, a quick forecast replacing deliberation, crowding out human panels, the race, pointing attackers to gaps | in catch-alls | | small |
| Version: fund an existing platform to host the forecaster | ruled out | | owner decision, 10 December 2026: it should be a new, independent organisation |
| Version: the skill as one product of the merged forecasting service | ruled out here | | the merged service is its own model; an alternative, not additive |
| Staff who go on to other AI-safety jobs | modelled, capped | 23% | the job's counterfactual career uplift only: about {{row:fb_staff_people}} people employed × 10% of their later field work-years (3% to 25%), valued at this charity's own mix of work, capped at 30% of the result without the route (10% to 50%). Their later work beyond the uplift is their next employer's model's (staff alumni rule, 9 December 2026) |

A funder's grant improved by a forecast is counted once, on the funders' route; the users' route counts only the share of use outside funders' grants ({{row:os_unbriefed_share}}). Briefings and audits are not part of this idea, so the merged model's branches for them have zero weight here.

### How the model works

- **What a dollar is**: a dollar of the new organisation's budget over five years, about {{row:cost_total}}: the lead, the engineer and the question designer at fair pay (BLS median {{row:pay_ml_fair}} for an ML year, plus {{row:oncost_factor}} for employer costs), the skill's own compute ({{row:compute_open}} a year), the organisation's legal, accounting and hosting ({{row:hosting_legal_admin}}), and the outside evaluation. No host overhead.
- **What the work is worth**: a typical AI project's cut in the risk per dollar (Rethink Priorities), at the questions' mix of misuse ({{row:ai_misuse_cost_share}}) and misalignment work.
- **The skill's users**: {{row:os_catastrophe_share}} of the skill's use bears on AI catastrophe (a general skill is used on many other questions; those are in the benefits share); uptake {{row:os_uptake_adj}}, as above; {{row:os_unbriefed_share}} of use is outside funders' grant decisions; {{row:os_counterfactual_adj}} of the effect is new.
- **Funders**: {{row:funder_share_bearing}} of AI safety grants (about {{row:funder_grants_per_year}} a year) turn on an outcome a forecast can inform (higher than a fixed question set's, because the skill forecasts the grantmaker's own questions); the choice gain is {{row:funder_choice_gain}} (shared, no AI-specific anchor); the forecasts realise {{row:funder_gain_realised}} of it: a forecast resolves {{row:funder_resolution}} of a question, funders act on it {{row:funder_act_rate}} of the time when they run it, and their staff run it on {{row:funder_reach_share}} of the grants it bears on (**flagged: unsourced; no funder has committed**).
- **Success**: the shared chance that a new organisation succeeds ({{row:success_adj}} after the failure branch).
- **Side effects**: benefits beyond catastrophe, including the skill used outside AI risk, {{row:unmodelled_benefits_adj}}; misleading numbers {{row:misleading_forecast_harm_share}}; crowding out {{row:crowding_out_harm_share}}; the race {{row:speedup_harm_share}}; attackers {{row:hazard_harm_share}}.
- **Staff alumni** (the site's staff-alumni rule, decided 9 December 2026): the people the new charity employs ({{row:fb_staff_people}}) who later do AI-safety work elsewhere; only what the job adds counts ({{row:fb_staff_share_working}} of their later field work-years), capped at {{row:alumni_cap_share}} of the result without it: {{row:alumni_value}} years of healthy life against {{row:fb_staff_value_uncapped}} uncapped, so at the best guess the cap binds.

**Owner's planning assumptions against evidenced figures.** Owner's: that the organisation is independent and its product is the skill; that the skill fixes question formulation, trust and timing (taken as lifts with ranges starting at no lift, not as given). Evidenced: ML pay (BLS), the benchmark gap (FutureSearch's leaderboard), the prices of AI forecasts (FutureSearch), the existence of free alternatives (AIRO, forecast-scaffold), forecasting's record (the 2026 debate), and that numeric probabilities change officials' choices in experiments (Friedman, Lerner and Zeckhauser). Everything else is judgment with a range.

### What drives the result

The shared cut per dollar and the AI catastrophe slider; the share of the effect that free alternatives do not give ({{row:os_open_value_adj}}, {{row:os_gap_adj}}); the funders' choice gain and record; the question lift; forecasting's record.

- the staff-alumni cap ({{row:alumni_cap_share}}, 10% to 50%): at the best guess the result moves with the cap.

### Biggest uncertainties

- Whether anyone acts on the forecasts: forecasting's record is weak and no study measures the lifts. A pilot with a few grantmakers would measure it.
- Whether funders' grant staff install and use the skill ({{row:funder_reach_share}}) and act on it.
- How much the skill adds over a frontier chatbot asked the same question, and over paid decision forecasts.
- How much of a general skill's use bears on AI catastrophe ({{row:os_catastrophe_share}}).

### What isn't modelled

Smaller disasters and benefits beyond the benefits share; the skill's use outside AI risk (in the benefits share); overlap with the merged organisation (an alternative, never netted); forecasts that improve AI forecasters; staff alumni's later work beyond the job's uplift (their next employer's model's); the reasons forecasts go unused that the skill does not touch (left in the record, no lift).

### How this model was checked

10 December 2026: rebuilt from the earlier hosted model (open-forecasting-contributions, retired) as a new, independent organisation whose one product is the skill, on the owner's direction; the uptake judgment split into forecasting's record and three lifts (question, trust, timing) with a cap, and the funders' act rate likewise, with a new reach share; costs retyped for an organisation of its own (no host overhead, own legal and hosting, a full-time lead, half a question designer, the skill's own compute). Preflight; independent audit (audit-cea), rounds in audits/ai-forecasting-skill-charityevals/.

### Sources

- Jeffrey Friedman, Jennifer Lerner and Richard Zeckhauser, [Behavioral Consequences of Probabilistic Precision: Experimental Evidence from National Security Professionals](https://sites.dartmouth.edu/friedman/files/2014/06/Friedman-Lerner-Zeckhauser-IO-2017.pdf) (International Organization 71(4), 2017): numeric probabilities change officials' choices; the anchor for the question lift.
- FutureSearch, [Forecast a choice](https://futuresearch.ai/docs/forecast-a-choice/), [Forecast conditional scenarios](https://futuresearch.ai/docs/forecast-conditional-scenarios/) and [Decision forecasts](https://futuresearch.ai/blog/decision-forecasts): decision forecasts, their caveats, and prices of $0.15 to $2 a question.
- edisonymy, [forecast-scaffold](https://github.com/edisonymy/forecast-scaffold): an open-source forecasting plugin for Claude Code with Brier scoring, a free alternative.
- Samotsvety, [Prediction Markets in the Corporate Setting](https://samotsvety.org/blog/2021/12/31/prediction-markets-in-the-corporate-setting/) (31 December 2021); Marginal Revolution, [Why don't more businesses use prediction markets?](https://marginalrevolution.com/marginalrevolution/2006/03/why_dont_busine.html) (2006): why companies dropped prediction markets.
- Forethought (William MacAskill and Fin Moorhouse), [Concrete Projects in AGI Preparedness](https://www.forethought.org/research/concrete-projects-in-agi-preparedness) (26 March 2026); [LessWrong linkpost](https://www.lesswrong.com/posts/8qJP3inekNPQWifiP/concrete-projects-to-prepare-for-superintelligence) (27 March 2026): the idea.
- Abaluck, Karger, Merrill, Tetlock, Vivalt and Williams, [Automated Forecasts of Catastrophic Risks](https://forecastingresearch.org/pdf/airo-working-paper.pdf) (Forecasting Research Institute, September 2026); Nick Merrill, [AIRO: Automated forecasts of catastrophic risks](https://www.lesswrong.com/posts/sxsFWAbWHWt9bxbo2/airo-automated-forecasts-of-catastrophic-risks) (11 September 2026).
- Forecasting Research Institute, [Forecasting Major Risks from AI](https://forecastingresearch.substack.com/p/forecasting-major-risks-from-ai) (LEAP Wave 9, 30 June 2026) and [AI Experts Largely Agree on Which Policies Most Reduce Catastrophic AI Risk](https://forecastingresearch.substack.com/p/ai-risk-policy-forecasts) (LEAP Wave 12, 5 October 2026); Karger et al., [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf) (2023).
- Metaculus and the Future of Life Institute, [AI Risk and Policy Forecasts from the AI Pathways Workshop](https://www.lesswrong.com/posts/eK9SwXrSY4s7p2RgY/ai-risk-and-policy-forecasts-from-metaculus-and-fli-s-ai) (May 2023); MIT AI Risk Initiative, [Prioritizing the risks from AI](https://airisk.mit.edu/priorities) (2026); Leiss and Smith, [Published p(doom) estimates](https://www.sfu.ca/~smith/pdoom_interactive_standalone.html).
- Marcus Abramovitch, [Forecasting is Way Overrated, and We Should Stop Funding It](https://ea.greaterwrong.com/posts/zmbfZjK54xF4oGjSB/forecasting-is-way-overrated-and-we-should-stop-funding-it) (EA Forum, 25 April 2026) and the Forecasting Research Institute's reply; James Newport, [Why Forecasting Fails Decision Makers](https://www.lesswrong.com/posts/KrN8er2mALEJa83vw/why-forecasting-fails-decision-makers) (27 April 2026): forecasting's record in decisions. LongTermWiki, [Swift Centre](https://www.longtermwiki.com/knowledge-base/organizations/epistemic-orgs/swift-centre).
- School for Moral Ambition, [Policy Expert, AI in Europe](https://www.moralambition.org/jobs/policy-expert-ai-in-europe) and [Program Assistant, AI in Europe](https://www.moralambition.org/jobs/program-assistant-ai-in-europe) (2026): AI policy pay in Brussels; Halogion, [Superforecaster posting](https://app.joinhandshake.com/jobs/10483597/share_preview): superforecasters' rates. Forecasting Research Institute, [Form 990s](https://projects.propublica.org/nonprofits/organizations/920693558): a comparable organisation's spending. Form 990s for 2024 of the Center for AI Safety, FAR.AI, METR, Redwood Research and MATS: the programme share.
- Manifund, [AI Safety Funder Bulletin](https://manifund.org/ais-funder-bulletin) (last updated 1 November 2026); Pierre Chuzeville, [AI safety philanthropic capital: inflow model](https://forum.effectivealtruism.org/posts/KDEB63r4uzEGyyusi/ai-safety-philanthropic-capital-inflow-model) (15 July 2026): AI safety funders' grants.
- FutureSearch, [Bench to the Future 3 leaderboard](https://evals.futuresearch.ai/) (2,386 questions; the best system's Brier score 0.116): how much of a question a forecast resolves, for the funders' route.
- Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public/blob/main/ccm/interventions/intervention_definitions/xrisk_interventions.py): the shared cut per dollar.
- charityevals, [Ideas](https://charityevals.org/ideas): the owner's AI safety project ideas (December 2026).
- FutureSearch, [FutureSearch Evals: Bench to the Future 3](https://evals.futuresearch.ai/) (evaluated June to August 2026).
- Forecasting Research Institute, [AIRO launch post](https://www.lesswrong.com/posts/sxsFWAbWHWt9bxbo2/airo-automated-forecasts-of-catastrophic-risks) and [white paper](https://forecastingresearch.org/pdf/airo-working-paper.pdf) (September 2026); [LLMs Are Closing the Gap on Human Superforecasters](https://forecastingresearch.substack.com/p/llms-are-closing-the-gap-on-human) (29 January 2026).
- Metaculus, [FutureEval Spring Results](https://www.lesswrong.com/posts/wZBbDqzfBjYG58CxK/futureeval-spring-results-pros-beat-bots-but-the-gap-is) (2026).
- Scott Alexander, [The AI Superforecasters Are Here](https://www.astralcodexten.com/p/the-ai-superforecasters-are-here) (2 July 2026).
- [Forecasting is Way Overrated, and We Should Stop Funding It](https://ea.greaterwrong.com/posts/zmbfZjK54xF4oGjSB/forecasting-is-way-overrated-and-we-should-stop-funding-it) (2026) and James Newport, [Why Forecasting Fails Decision Makers](https://www.lesswrong.com/posts/KrN8er2mALEJa83vw/why-forecasting-fails-decision-makers) (2026).
- Quantified Uncertainty Research Institute, [Form 990s](https://projects.propublica.org/nonprofits/organizations/843847921) (2021 to 2024): a small forecasting-software nonprofit's costs.
- AI Security Institute, [Research Engineer, Societal Impacts](https://builtinlondon.uk/job/research-engineer-societal-impacts/8732555) (job advert).
- Rethink Priorities' cross-cause model and the Existential Risk Persuasion Tournament, through the site's shared figures.
- Forecasting Research Institute, [ForecastBench](https://www.forecastbench.org/) and [LLMs Are Closing the Gap on Human Superforecasters](https://forecastingresearch.substack.com/p/llms-are-closing-the-gap-on-human).
- Metaculus, [FutureEval Spring Results: Pros Beat Bots, but the Gap Is Nearly Gone](https://www.lesswrong.com/posts/wZBbDqzfBjYG58CxK/futureeval-spring-results-pros-beat-bots-but-the-gap-is) (2026).
- Yang et al., [LLM-as-a-Prophet: Prophet Arena](https://arxiv.org/abs/2510.17638).
- Reuters via The Star, [AI startup Mantic raises $25 million for superhuman forecasting](https://www.thestar.com.my/tech/tech-news/2026/09/18/ai-startup-mantic-raises-25-million-for-superhuman-forecasting) (18 September 2026).
- Coefficient Giving's 2025 Navigating Transformative AI grants, through the [Longterm Wiki's copy](https://www.longtermwiki.com/organizations/coefficient-giving/divisions/navigating-transformative-ai) of its grants database, and the Survival and Flourishing Fund's [2025 recommendations](https://survivalandflourishing.fund/2025/recommendations): the funders' misuse share.
- Metaculus, [Autocast: an AI forecaster](https://metaculus.substack.com/p/autocast-ai-forecaster) and [Introducing Autocast](https://www.metaculus.com/notebooks/46909/introducing-autocast/) (13 November and 2 December 2026); FutureSearch, [AI catastrophic risk incident forecasts](https://futuresearch.ai/app/p/a/forecast-ai-catastrophic-risk-incidents); Forecasting Research Institute, [AIRO repository](https://github.com/forecastingresearch/airo) (MIT licence for the code; no public API found; checked 9 December 2026).
- Coefficient Giving, [Forecasting Fund](https://coefficientgiving.org/funds/forecasting/) and its 2026 request for proposals 'AI for Forecasting and Sound Reasoning' (up to about $10M; the page returned 403 to us, read through search summaries: to check against the page): the only named funder commitment found, to fund forecasting.
- U.S. Bureau of Labor Statistics, [computer and information research scientists](https://www.bls.gov/ooh/computer-and-information-technology/computer-and-information-research-scientists.htm): $140,300 median pay, May 2025, the fair value of an ML founder's or engineer's year (to check against the page).
- Halogion, [Superforecaster posting](https://app.joinhandshake.com/jobs/10483597/share_preview): $140 to $245 an hour.
