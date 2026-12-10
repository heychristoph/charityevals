### Summary

This is an idea, not a charity: no one runs it yet. It is the alternative to the open-source branch of the merged AI risk forecasting organisation (ai-risk-forecasting-service): instead of founding an organisation that publishes a free, open-source AI forecaster, fund an existing platform, the Forecasting Research Institute's AIRO or Metaculus, to add the forecaster and its question set to what it already publishes, with a capped free API. The earlier open-source model ruled this out as "not a new charity" though "about the same per dollar"; here it is modelled. It is an **alternative, not additive**: one or the other would be founded, and each model names the other.

The grant pays about {{row:engineer_fte}} engineers at the host, a quarter of a technical lead's time at fair value, compute ({{row:compute_open}} a year), hosting, a third-party evaluation and the host's overhead ({{row:host_overhead_rate}}). Counting a dollar as part of its first five years, about {{row:cost_total}}, the work is valued as a typical AI-risk project's cut in the forecast risk per dollar times how far people act on it ({{row:os_uptake_adj}}, judgment, no anchor) and the share of its effect that free alternatives would not give ({{row:os_counterfactual_adj}}), plus AI safety funders' better-chosen grants, with the shared chance that a new project succeeds: about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}}, so the result is mostly uncertainty. As in the merged model, the funders' part rests on unsourced judgments (how often funders act on a forecast, {{row:funder_act_rate}}; a shared choice gain with no AI-specific anchor, widened to 1% to 40%).

**A conflict of interest, named.** The owner of charityevals, who publishes this model, has built an open-source forecaster himself and is the likely donor of its code. Safeguards: an outside group scores the forecaster the host publishes (independent_eval, a costed row); the code, prompts and data are public; no payment to the owner's companies or to charityevals; the owner's or a lead's time is counted at fair value whatever he is paid; figures are labelled owner's assumption or evidenced below; the model is built critically and independently audited (audit pending).

### What the idea is

The host decides the question set, the distribution and whether the work continues; the grant pays for the engineering, the compute and the host's overhead. The forecaster is the merged organisation's open-source branch: a frontier model in an open retrieval, ensembling and calibration scaffold on a live set of AI-safety questions, recalibrated on resolved questions, entered in public benchmarks, published with a track record and a capped free API. On FutureSearch's Bench to the Future 3 an off-the-shelf Claude Opus 5 scores 0.120 pooled Brier against 0.116 for the best commercial system, so the accuracy is already in the chatbots decision-makers use; what the idea adds is a curated, continuously updated, reproducible and auditable question set and API beside the host's audience.

**Compared with founding the organisation.** Cheaper (no founders, office or briefings team) and with a reach the host already has (AIRO's dashboard is read by policy and funder staff; Metaculus' community), but the host controls it, the owner's track record on these questions is not its own, and the chance the host drops it is only the shared new-project figure (no comparable found). By this model's numbers it comes to about the same per dollar as the open-source branch of the merged organisation, as the earlier model said.

**Who already does this.** AIRO (Forecasting Research Institute, 11 September 2026: a weekly dashboard of a four-model ensemble's forecasts of catastrophe by risk area, conditional on eight policy scenarios; its code is public) and Metaculus' community and bot forecasts are the host's own alternatives. Newer, paid and closed: Metaculus' **Autocast** (public launch 2 December 2026; a plain-English question turned into a resolvable one and an AI forecast with reasoning in minutes, first month free, "comparable to Pro-level forecasters" with no backtest published; [launch notebook](https://www.metaculus.com/notebooks/46909/introducing-autocast/)), **FutureSearch** (about $8 a forecast; public AI-catastrophe forecasts) and **Mantic** ($25M seed, 18 September 2026; won the summer 2026 Metaculus Cup). They give a funder's or policy staff's analyst an AI forecast on any question at once, which lowers what a free, open forecaster adds: {{row:os_gap_adj}} that no free alternative gives, {{row:os_open_value_adj}} of the rest for openness. The funders' route takes the same counterfactual ({{row:fb_counterfactual_adj}}), since this idea adds no conditional forecasts. The shared Autocast cover ({{row:autocast_cover}}) is not applied twice: it cuts only the weight-zero service branches here.

### How the impact would happen

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Users of the platform and the free API use the open forecaster | modelled | about 40% | its own uptake judgment, basis judgment, no anchor |
| AI safety funders act on the forecasts when choosing grants | modelled | about 60% | a different actor and change; the host's largest funder already funds AIRO |
| Reproducibility and auditability | in the open value judgment | | inside os_open_value_adj |
| Open code others fork | in a catch-all | | small |
| Harms: misleading numbers, crowding out human panels, the race, pointing attackers to gaps | in catch-alls | | small |
| Version: found the merged organisation's open-source branch | ruled out here | | the alternative, not additive |
| Version: a grant for the host to run briefings and audits too | ruled out here | | that is the merged organisation's other two products |
| Staff who go on to other AI-safety jobs | left out | — | the later careers of the charity's own staff are not counted (owner decision, as for every charity) |

The funders' grants a forecast improves are counted once, with the same combination rule as the merged model; briefings and audits are not part of this idea, so their branches have zero weight.

### How the model works

- **What a dollar is**: a dollar of the grant over five years, about {{row:cost_total}}: engineers and a lead at fair pay (BLS median {{row:pay_ml_fair}} for an ML year, plus {{row:oncost_factor}} for employer costs), compute and hosting, the host's overhead, and the outside evaluation. The shared fixed costs of a new charity do not apply.
- **What the work is worth**: a typical AI project's cut in the risk per dollar (Rethink Priorities), at the questions' mix of misuse ({{row:ai_misuse_cost_share}}) and misalignment work.
- **Open-source branch**: {{row:os_catastrophe_share}} of the questions bear on catastrophe (judgment, no anchor); uptake {{row:os_uptake_adj}} (judgment, no anchor; the owner's earlier 0.6 is not used, no usage figures exist); {{row:os_unbriefed_share}} of use is not reached by other briefings; {{row:os_counterfactual_adj}} of the effect is new: {{row:os_gap_adj}} that no free alternative gives plus {{row:os_open_value_adj}} of the rest for what only an open, free, reproducible forecaster adds beside what the host already offers.
- **Funders**: {{row:funder_share_bearing}} of AI safety grants (about {{row:funder_grants_per_year}} a year) turn on a question the forecaster covers; the choice gain is {{row:funder_choice_gain}} (shared, no AI-specific anchor); the forecasts realise {{row:funder_gain_realised}} of it: a forecast resolves {{row:funder_resolution}} of a years-ahead question times funders act on it {{row:funder_act_rate}} of the time (**flagged: unsourced; no funder has committed**; Coefficient Giving, the largest funder, funds AIRO and a 2026 request for AI-for-forecasting proposals, a commitment to fund forecasting, not to use it).
- **Success**: the shared chance that a new project succeeds ({{row:success_adj}} after the failure branch); the host's risk of dropping the work is not separately modelled.
- **Side effects**: benefits beyond catastrophe {{row:unmodelled_benefits_adj}}; misleading numbers {{row:misleading_forecast_harm_share}}; crowding out {{row:crowding_out_harm_share}}; the race {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years; attackers {{row:hazard_harm_share}}.
- **Staff alumni.** The later careers of the charity's own staff are not counted (owner decision, as for every charity). Their later work is their next employer's model's.

**Owner's planning assumptions against evidenced figures.** Owner's: that the work is an engineering grant of this size, that the owner's code is the starting point, uptake 0.6 and catastrophe share 70%, both lowered here to the merged model's 0.5 and a host-mix 50% (no source, stated as judgment). Evidenced: ML pay (BLS), the benchmark gap and skill (FutureSearch's leaderboard, a vendor runs it), funders' commitments to forecasting (Coefficient Giving; page 403, to check). Everything else is judgment with a range.

### What drives the result

The funders' route (act rate, share bearing, the shared choice gain), the shared cut per dollar and the AI catastrophe slider, the open forecaster's uptake and share that is new, and the host's willingness to keep it.

### Biggest uncertainties

- Whether funders act on forecasts at all (unsourced; the branch is most of the result).
- Whether anyone acts on a free forecaster (no usage figures for AIRO or Metaculus' AI questions were found).
- What the host does with it: it decides the questions and may drop the work.
- Whether the host keeps it running, open and free ({{row:host_keeps_open_chance}}, 30% to 90%): Metaculus now sells its own paid AI forecaster, Autocast, and AIRO is funded by one funder.
- What AIRO already gives: checked 9 December 2026, AIRO's code is public (the Forecasting Research Institute's repository, MIT licence for the code) and no public API or data download was found; so reproducibility is partly there already, and the open-source value is lowered to {{row:os_open_value_adj}}.

### What isn't modelled

Smaller disasters and benefits beyond the benefits share; the host's own choices; overlap with the merged organisation (an alternative, never netted); forecasts that improve AI forecasters; the later careers of the charity's own staff (not counted, owner decision).

### How this model was checked

Built on 9 December 2026 as the alternative to the open-source branch of the merged AI risk forecasting organisation (the owner's list: "contribute to AIRO/Metaculus" ruled out as "not a new charity" though "about the same per dollar" -> model it), from that model's rows with the founders, briefings, panel and audits at zero and the cost typed as a grant; preflight passes; independent audit pending.

9 December 2026 (after audit round 1): funder act rate its own ({{row:funder_act_rate}}), funders' counterfactual the open forecaster's own, engineer FTE {{row:engineer_fte}}, host_keeps_open_chance added, competitors named, AIRO's openness checked; verification audit pending.

10 December 2026: the later careers of the charity's own staff are not counted (owner decision, as for every charity).

### Sources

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
