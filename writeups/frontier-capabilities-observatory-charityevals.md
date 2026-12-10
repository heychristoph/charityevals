### Summary

This is an idea, not a charity: no one runs it yet. Coefficient Giving lists a "frontier capabilities observatory" among its Tailwind initiatives: an organisation that gives decision-makers "clear demonstrations of what frontier AI models can do". This model fills it in, as our version of the programme built from the source's own examples, as a new charity in Washington of about six to eight people. For each new frontier model it runs high-compute elicitation (the model given very large inference budgets on cyber-offence and autonomous-agent tasks) and "now vs. then" comparisons against the models of six months to two years before, and it turns the results into memos and briefings for congressional staff, executive agencies and allied governments on short turnarounds. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} in 90% of the simulation's draws, so the result is mostly uncertainty. Each dollar is valued as a typical project's cut in the forecast risk of an AI catastrophe, and almost every number is a judgment: no study measures what a capability demonstration changes.

### What the idea is

Coefficient Giving's page describes the problem as "a gap between what technical experts know and what key decision-makers understand about the state of AI and where it might be headed", and asks for "organizations that can identify and explain the capabilities and risks key decision-makers need to understand about new frontier models", producing "briefings and memos tailored to different audiences on short turnarounds" ([Tailwind initiatives](https://coefficientgiving.org/tailwind/initiatives/#frontier-capabilities-observatory); the site blocks automated reading, so the quotes are from the page's text as retrieved on 1 December 2026). It names three kinds of work:

- **High-compute elicitation**: show what today's models can do with very large inference budgets. The UK AI Security Institute found that success on cyber tasks keeps rising as the token budget grows, about the same gain for each doubling, and that some tasks were solved only at 50 million tokens, at about $10 a run ([AISI, March 2026](https://www.aisi.gov.uk/blog/evidence-for-inference-scaling-in-ai-cyber-tasks-increased-evaluation-budgets-reveal-higher-success-rates)). Because the price of a given capability falls 9 to 900 times a year ([Epoch AI](https://epoch.ai/data-insights/llm-inference-price-trends)), what a model does today at great expense previews what ordinary users, and attackers, will soon do cheaply: the "adaptation buffer" in which defences can be built ([Helen Toner](https://helentoner.substack.com/i/160088218/adaptation-buffers-an-opportunity-for-defensive-measures-and-building-resilience)).
- **"Now vs. then" demonstrations**: today's best models against those of six months, one year or two years ago on the same tasks, to show the rate of progress.
- **Demonstrations of misbehaviour**: models recognising that they are being evaluated, cheating on tasks or otherwise acting against instructions.

**The programme modelled.** The source names kinds of work, not one programme, so this model fills it in as ours: a team in Washington that, for each of about six frontier releases a year, runs the first two kinds of work on cyber-offence tasks, autonomous agents and AI research and development, and turns them into briefings within weeks of release. Two founders (a research engineer and a policy communicator) spend the first year building the pipeline and giving the first briefings; by full size the team adds about {{row:research_staff}} research engineers and briefers. Demonstrations of misbehaviour are counted only where they surface in its own runs. It does no biological demonstrations: those are a separate initiative on the same page ("Biological uplift demos", a standing AI-bio demo team), and the observatory leaves them to it.

**Who already does parts of it.** No organisation runs this programme as a whole, but several do parts:

1. the US Center for AI Standards and Innovation (CAISI, at NIST in Washington) publishes a cyber-capability assessment of notable new models, with how far each is behind the US frontier ("about four months" for GLM-5.3, [September 2026](https://www.nist.gov/news-events/news/2026/09/caisis-assessment-zais-glm-53-cyber-capabilities)), has published a joint assessment with the UK AI Security Institute, and tests models before release under agreements with several AI companies: it briefs the same officials the observatory would;
2. the UK AI Security Institute runs high-compute elicitation itself, as a government body that briefs its own government;
3. METR published how long a task AI agents can do on their own, model by model, a "now vs. then" series for loss of control ([its time-horizon page](https://metr.org/time-horizons/), no longer updated since September 2026), and publishes a Frontier Risk Report;
4. Epoch AI's Benchmarking Hub and Capabilities Index track progress across models;
5. Palisade Research, a Berkeley nonprofit with a full-time presence in Washington, builds demonstrations of control-relevant and cyber capabilities (models hacking a chess game, resisting shutdown, competing in hacking contests); about half of its 2025 results were cyber, which it says "policymakers frequently ask about", and it has "briefed dozens of policymakers" ([December 2025](https://www.lesswrong.com/posts/7Jr7matwXHj2Chugw/help-keep-ai-under-human-control-palisade-research-2026));
6. CivAI gives live demonstrations to officials and civil society, "100+ briefings", mostly on fraud, deepfakes and elections ([about](https://civai.org/about));
7. AI Digest (Sage) builds interactive explainers of current capabilities;
8. Irregular and the AI companies' own teams run cyber evaluations, for the companies.

The model counts only what the observatory would add to them (below): for the cyber work, which is the most crowded part, that is speed (briefings within weeks of each release), publishing for Congress and the public rather than for one agency, and inference budgets larger than government evaluators use. It also keeps a boundary with the neighbouring ideas on the same page: reviewing the companies' own safety claims is "frontier lab accountability", synthesising published evidence on the risks is "state of AI risk", investigating incidents is "AI incident investigations", research into models' dangerous propensities is the misalignment red team's and misleadingness evaluations', and independent safety audits of the AI companies under Illinois' Artificial Intelligence Safety Measures Act or the EU's General-Purpose AI Code of Practice are the "independent AI auditors" idea's; the observatory tests released models for decision-makers. The observatory's work is its own new demonstrations of capability, so none of those is counted here.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates; the route audit of 2026-12-03):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Officials who see high-budget cyber-offence results fund and require defences before the capability spreads | modelled | 66% | the source's own aim; most of the value, at the misuse cut |
| Now-vs-then and agent and AI R&D results inform loss-of-control decisions | modelled | 1% | about 2% of the value, at the misalignment cut |
| Staff who go on to other AI-safety jobs | modelled | 23% | counted by the site's rule for staff alumni: only the extra field work the job causes ({{row:fb_staff_share_working}} of their later work-years, 3% to 25%), at this model's own mix of work and capped at {{row:alumni_cap_share}} of the result without it; adds about 30% |
| Developers pressed to test and secure before release | ruled out | 0 | the same change as the officials' route |
| Funders put money into defences (philanthropic and public cyber-defence programmes) | ruled out | 0 | the same change as the officials' route |
| Rules on access to the most capable models, export controls (a named measure) | left out | 2% | +3% by the family's calibration, no anchored chance |
| Good of the work below catastrophic scale (everyday harms, ordinary cyberattacks, jobs) | in a catch-all | 7% | +10%, already in the benefits share |
| Harm: showing how fast capabilities move feeds the race | in a catch-all | 7% | counted in healthy years (speedup_dalys), {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work |
| Harm: published cyber success rates show attackers what to try | in a catch-all | 3% | -4%, in the hazard share |
| Version: add biological uplift demonstrations | ruled out | — | a separate initiative |
| Version: misbehaviour demonstrations as a programme of their own | ruled out | — | about a thirtieth as much per dollar |

**The version modelled.** High-budget cyber-offence and agent results for officials, the source's core; biological demonstrations are a separate initiative and misbehaviour demonstrations, as a programme of their own, do far less per dollar.

**Counting each change once, and the ceiling.** Developers pressed to test and funders paying for defences end in the same change as officials funding and requiring defences, so they are not counted again. The cyber and loss-of-control parts split the spending. Every route values the charity's own spending at a typical small AI-safety project's cut of the same mix, scaled down by evidence, counterfactual and credit, plus the catch-alls, so the sum stays below what the same money would buy at a typical project.

Officials who see what a model can do with a large budget today, and how much better it is than last year's, can act before the capability spreads: fund and require defences against AI-enabled cyberattacks, set rules on access to the most capable models, and press developers to test and secure them before release. That shortens the time in which a capability is available to attackers before defences are in place, and makes decisions about loss of control rest on what models can actually do. The observatory does none of this itself; officials and companies act, so they share the credit. It can also do harm: showing how fast and how far capabilities go can feed the race and the investment behind it as well as caution, and published results show attackers what to try.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of a new charity; later years the shared fixed costs (the director, operations, office and travel) plus the research and briefing staff at the shared cost of a year of such work ({{row:research_staff}} people) and about {{row:compute_per_year}} a year of compute, growing into full size at the shared rate. That is about {{row:cost_total}} in all.
- **Effect**: every dollar of AI work is valued at a typical small AI-safety project's cut in the forecast risk of an AI catastrophe per dollar (Rethink Priorities' cross-cause model; the chances from the Existential Risk Persuasion Tournament's experts, the AI one your slider). The work on cyber offence, {{row:ai_misuse_spend_share}} of the spending and {{row:ai_misuse_cost_share}} of the work counted, takes Rethink's preset for work against misuse, and the rest its preset for work against misalignment. A catastrophe the world survives counts as deaths, valued like every death; the future lost in one humanity doesn't survive counts only with the setting for lives that never start (0% by default).
- **How far a typical project's effect applies**: {{row:catastrophe_relevant_share}} of the work bears on catastrophic risk (the rest is everyday work and harms below catastrophic scale), at {{row:research_uptake_adj}} times a typical project's uptake for each unit of work, our judgment from young demonstration organisations' briefings and citations.
- **Years**: a cut in the risk counts for the site's standard years, from about {{row:ai_years_until_effect}} years after the gift (the wait until the money is spent, about {{row:spending_mid_year}} years, plus about a year from a demonstration to its effect), discounted.
- **Adjustments**: the share of the work no one else would do now, judged for each part and weighted by its share of the value: {{row:ai_misuse_counterfactual_adj}} for the cyber work, the part the result rests on and the most crowded, and {{row:ai_misalignment_counterfactual_adj}} for the autonomy and progress work, so {{row:ai_counterfactual_adj}} in all; the observatory's share of the resources behind its own demonstrations ({{row:ai_attribution_share_shared}}; it builds on others' task suites), times the mobiliser's share for the officials and companies who act; the site's missing-data discount, since nothing is measured yet.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event, because an observatory that closes stops its demonstrations and briefings; a running one reaches {{row:scale_share_if_running}} of the hoped-for reach on average, since some stay small. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}. About one draw in five of the simulation is zero: the new charity closes.
- **Harms and other good**: the race and the information the demonstrations give attackers take {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years and {{row:hazard_harm_share}} of the value; safety-washing takes {{row:safety_washing_share}}; good below catastrophic scale adds {{row:unmodelled_benefits_adj}}.

**Staff who move on.** The people the new charity employs (about {{row:fb_staff_people}} over the five years, from programme spending over the full cost of a year of the team's work) may later do AI-safety work elsewhere. Only the extra field work the job causes beyond what they would do anyway is counted ({{row:fb_staff_share_working}} of their later work-years, 3% to 25%, below the share a fellowship's alumni show, because staff are hired from the field), after a wait of about {{row:fb_years_until_effect}} years, and valued at this model's own mix of misuse and misalignment work, not the field's: staff keep their specialisation, and the field's mix would make misalignment alumni worth many times their own work. The rest of their later work is their next employer's, counted in that employer's model. The route is capped at {{row:alumni_cap_share}} of the value of the model's other routes (10% to 50%): the owner's decision of 9 December 2026 is to count staff alumni only at a small cap.

### What drives the result

- the chance of an AI catastrophe, the typical cut per dollar against misuse, the mobiliser's share and the years a cut counts (shared);
- the share of the work on cyber misuse: for catastrophes the world survives, Rethink's typical project against misuse cuts deaths far more per dollar than its typical project against misalignment, so the cyber work, a quarter of the spending, gives almost all of the result;
- how much decision-makers act on what they are shown;
- how much of the cyber work the US and UK government evaluators and Palisade Research would show decision-makers anyway.

The staff alumni route adds about 30% to the result (0.756 to 1.005 years of healthy life per $1,000); the cap binds at the defaults, so its size is set by the cap ({{row:alumni_cap_share}}, 10% to 50%) more than by the uplift share.

### Biggest uncertainties

- **Whether a demonstration changes anything.** No study measures what a capability demonstration does to decisions or to the risk. Survey experiments find that information about AI shifts people's attitudes for days at least ([Margalit and Raviv, 2026](https://doi.org/10.1017/s0007123425101282)) and that a brief risk frame may not ([Gugushvili and Lennert, 2026](https://doi.org/10.1007/s00146-026-03136-0)), but both are about the public, not officials. The source names a gap rather than a tested way to close it, so the uptake judgment's range is wide (0.4 to 1.2 times a typical project's) and the result carries the site's missing-data discount.
- **The mix of the work.** Whether the observatory spends more of its effort on cyber offence or on autonomy and general progress moves the result more than three times across the range, because the shared cuts per dollar for misuse and misalignment differ so much.
- **What others would do.** CAISI and the UK AI Security Institute already publish cyber assessments of new models, and with Palisade Research and METR they could grow into much of this work in the next five years; or a new observatory could become the reference the source hopes for.
- **Its own harms.** Demonstrations that impress can speed the race as well as caution.

### What isn't modelled

- Biological uplift demonstrations: left to their own initiative (no spending here).
- **Staff who go on to other AI-safety jobs** are counted only for the extra field work the job causes; the rest of their later work is credited to their next employers' models, not here.
- Rules on access to the most capable models and export controls informed by the results (about +3%, no anchored chance): left out.
- The good of the work below catastrophic scale (ordinary cyberattacks, fraud, jobs) and of the work that doesn't bear on catastrophic risk: carried only by a 10% share for benefits not modelled.
- How a demonstration changes decisions: a stand-in, the typical project's cut per dollar times a judged uptake, for the whole result.
- Demonstrations of misbehaviour: counted only where they surface in the observatory's own runs; dedicated research into propensities is other initiatives' work.

### How this model was checked

Built with the site's idea recipe on the catastrophic-risk template and checked by the mechanical preflight, then audited independently. A steelman route audit (2026-12-03) listed every route again from the source and the lenses and found nothing else to add; the routes table above records each, with staff who go on to other jobs left out pending a family rule.

- **Round 1** (1 high, 2 medium, 6 low). High: the counterfactual missed the US government's own evaluator, CAISI, which publishes cyber assessments of new models, and applied one share to all the work although the cyber work carries the result; it is now judged for each part and weighted by value, the cyber part lower. Medium: the uptake judgment's best guess had been lowered for thin evidence and its ends restated the chance of staying small, both counted elsewhere, so it is now a typical project's; the observatory's share of the credit had counted Palisade Research and CivAI again after the counterfactual, so they are now only there. Lows: Palisade's cyber share corrected to about half, CivAI's pay total corrected, the harm anchors named, the boundary with the independent AI auditors idea stated, and the unused branches filed as the template says.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); verification audit pending.

### Sources

- Coefficient Giving, [Tailwind initiatives: Frontier capabilities observatory](https://coefficientgiving.org/tailwind/initiatives/#frontier-capabilities-observatory) (the page's text as retrieved on 1 December 2026; to check against the page).
- UK AI Security Institute, [Evidence for inference scaling in AI cyber tasks](https://www.aisi.gov.uk/blog/evidence-for-inference-scaling-in-ai-cyber-tasks-increased-evaluation-budgets-reveal-higher-success-rates) (March 2026).
- Epoch AI, [LLM inference price trends](https://epoch.ai/data-insights/llm-inference-price-trends) (March 2025).
- Helen Toner, [Nonproliferation is the wrong approach to AI misuse](https://helentoner.substack.com/i/160088218/adaptation-buffers-an-opportunity-for-defensive-measures-and-building-resilience) (Rising Tide, April 2025).
- Palisade Research, [Form 990s for 2023 and 2024](https://projects.propublica.org/nonprofits/organizations/931591014) and its [2026 fundraiser](https://www.lesswrong.com/posts/7Jr7matwXHj2Chugw/help-keep-ai-under-human-control-palisade-research-2026) (December 2025).
- CivAI, [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/934182617) and [about](https://civai.org/about).
- AI Digest, [about](https://theaidigest.org/about).
- METR, [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864).
- Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public), x-risk presets; Karger et al., [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf) (2023).
- Margalit and Raviv, [The Politics of Using AI in Policy Implementation](https://doi.org/10.1017/s0007123425101282) (British Journal of Political Science, 2026); Gugushvili and Lennert, [Framing artificial intelligence](https://doi.org/10.1007/s00146-026-03136-0) (AI & Society, 2026).
