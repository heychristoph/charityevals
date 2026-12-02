### Summary

This is an idea, not a charity: no one runs it yet. Coefficient Giving lists a "frontier capabilities observatory" among its Tailwind initiatives: an organisation that gives decision-makers "clear demonstrations of what frontier AI models can do". This model fills it in, as our version of the programme built from the source's own examples, as a new charity in Washington of about six to eight people. For each new frontier model it runs high-compute elicitation (the model given very large inference budgets on cyber-offence and autonomous-agent tasks) and "now vs. then" comparisons against the models of six months to two years before, and it turns the results into memos and briefings for congressional staff, executive agencies and allied governments on short turnarounds. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} in 90% of the simulation's draws, so the result is mostly uncertainty. Each dollar is valued as a typical project's cut in the forecast risk of an AI catastrophe, and almost every number is a judgment: no study measures what a capability demonstration changes.

### What the idea is

Coefficient Giving's page describes the problem as "a gap between what technical experts know and what key decision-makers understand about the state of AI and where it might be headed", and asks for "organizations that can identify and explain the capabilities and risks key decision-makers need to understand about new frontier models", producing "briefings and memos tailored to different audiences on short turnarounds" ([Tailwind initiatives](https://coefficientgiving.org/tailwind/initiatives/#frontier-capabilities-observatory); the site blocks automated reading, so the quotes are from the page's text as retrieved on 1 December 2026). It names three kinds of work:

- **High-compute elicitation**: show what today's models can do with very large inference budgets. The UK AI Security Institute found that success on cyber tasks keeps rising as the token budget grows, about the same gain for each doubling, and that some tasks were solved only at 50 million tokens, at about $10 a run ([AISI, March 2026](https://www.aisi.gov.uk/blog/evidence-for-inference-scaling-in-ai-cyber-tasks-increased-evaluation-budgets-reveal-higher-success-rates)). Because the price of a given capability falls 9 to 900 times a year ([Epoch AI](https://epoch.ai/data-insights/llm-inference-price-trends)), what a model does today at great expense previews what ordinary users, and attackers, will soon do cheaply: the "adaptation buffer" in which defences can be built ([Helen Toner](https://helentoner.substack.com/i/160088218/adaptation-buffers-an-opportunity-for-defensive-measures-and-building-resilience)).
- **"Now vs. then" demonstrations**: today's best models against those of six months, one year or two years ago on the same tasks, to show the rate of progress.
- **Demonstrations of misbehaviour**: models recognising that they are being evaluated, cheating on tasks or otherwise acting against instructions.

**The programme modelled.** The source names kinds of work, not one programme, so this model fills it in as ours: a team in Washington that, for each of about six frontier releases a year, runs the first two kinds of work on cyber-offence tasks, autonomous agents and AI research and development, and turns them into briefings within weeks of release. Two founders (a research engineer and a policy communicator) spend the first year building the pipeline and giving the first briefings; by full size the team adds about {{row:research_staff}} research engineers and briefers. Demonstrations of misbehaviour are counted only where they surface in its own runs. It does no biological demonstrations: those are a separate initiative on the same page ("Biological uplift demos", a standing AI-bio demo team), and the observatory leaves them to it.

**Who already does parts of it.** No organisation runs this programme as a whole, but several do parts:

1. the UK AI Security Institute runs high-compute elicitation itself, as a government body that briefs its own government;
2. METR measures how long a task AI agents can do on their own, model by model, a "now vs. then" series for loss of control, and publishes a Frontier Risk Report;
3. Epoch AI's Benchmarking Hub and Capabilities Index track progress across models;
4. Palisade Research, a Berkeley nonprofit with a Washington presence, builds demonstrations of control-relevant and cyber capabilities (models hacking a chess game, resisting shutdown, competing in hacking contests) and says it has "briefed dozens of policymakers" ([December 2025](https://www.lesswrong.com/posts/7Jr7matwXHj2Chugw/help-keep-ai-under-human-control-palisade-research-2026));
5. CivAI gives live demonstrations to officials and civil society, "100+ briefings", mostly on fraud, deepfakes and elections ([about](https://civai.org/about));
6. AI Digest (Sage) builds interactive explainers of current capabilities;
7. Irregular and the AI companies' own teams run cyber evaluations, for the companies.

The model counts only what the observatory would add to them (below). It also keeps a boundary with the neighbouring ideas on the same page: reviewing the companies' own safety claims is "frontier lab accountability", synthesising published evidence on the risks is "state of AI risk", investigating incidents is "AI incident investigations", and research into models' dangerous propensities is the misalignment red team's and misleadingness evaluations'. The observatory's work is its own new demonstrations of capability, so none of those is counted here.

### How the impact would happen

Officials who see what a model can do with a large budget today, and how much better it is than last year's, can act before the capability spreads: fund and require defences against AI-enabled cyberattacks, set rules on access to the most capable models, and press developers to test and secure them before release. That shortens the time in which a capability is available to attackers before defences are in place, and makes decisions about loss of control rest on what models can actually do. The observatory does none of this itself; officials and companies act, so they share the credit. It can also do harm: showing how fast and how far capabilities go can feed the race and the investment behind it as well as caution, and published results show attackers what to try.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of a new charity; later years the shared fixed costs (the director, operations, office and travel) plus the research and briefing staff at the shared cost of a year of such work ({{row:research_staff}} people) and about {{row:compute_per_year}} a year of compute, growing into full size at the shared rate. That is about {{row:cost_total}} in all.
- **Effect**: every dollar of AI work is valued at a typical small AI-safety project's cut in the forecast risk of an AI catastrophe per dollar (Rethink Priorities' cross-cause model; the chances from the Existential Risk Persuasion Tournament's experts, the AI one your slider). The work on cyber offence, {{row:ai_misuse_spend_share}} of the spending and {{row:ai_misuse_cost_share}} of the work counted, takes Rethink's preset for work against misuse, and the rest its preset for work against misalignment. A catastrophe the world survives counts as deaths, valued like every death; the future lost in one humanity doesn't survive counts only with the setting for lives that never start (0% by default).
- **How far a typical project's effect applies**: {{row:catastrophe_relevant_share}} of the work bears on catastrophic risk (the rest is everyday work and harms below catastrophic scale), at {{row:research_uptake_adj}} of a typical project's uptake, our judgment from young demonstration organisations' briefings and citations.
- **Years**: a cut in the risk counts for the site's standard years, from about {{row:ai_years_until_effect}} years after the gift (the wait until the money is spent, about {{row:spending_mid_year}} years, plus about a year from a demonstration to its effect), discounted.
- **Adjustments**: the share of the work no one else would do now ({{row:ai_counterfactual_adj}}); the observatory's share of the resources behind it ({{row:ai_attribution_share_shared}}; it builds on others' task suites), times the mobiliser's share for the officials and companies who act; the site's missing-data discount, since nothing is measured yet.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event, because an observatory that closes stops its demonstrations and briefings; a running one reaches {{row:scale_share_if_running}} of the hoped-for reach on average, since some stay small. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}. About one draw in five of the simulation is zero: the new charity closes.
- **Harms and other good**: the race and the information the demonstrations give attackers take {{row:speedup_harm_share}} and {{row:hazard_harm_share}} of the value; good below catastrophic scale adds {{row:unmodelled_benefits_adj}}.

### What drives the result

- the chance of an AI catastrophe, the typical cut per dollar against misuse, the mobiliser's share and the years a cut counts (shared);
- the share of the work on cyber misuse: for catastrophes the world survives, Rethink's typical project against misuse cuts deaths far more per dollar than its typical project against misalignment, so the cyber work gives most of the result;
- how much decision-makers act on what they are shown;
- how much of it others would show anyway.

### Biggest uncertainties

- **Whether a demonstration changes anything.** No study measures what a capability demonstration does to decisions or to the risk. Survey experiments find that information about AI shifts people's attitudes for days at least ([Margalit and Raviv, 2026](https://doi.org/10.1017/s0007123425101282)) and that a brief risk frame may not ([Gugushvili and Lennert, 2026](https://doi.org/10.1007/s00146-026-03136-0)), but both are about the public, not officials. The source names a gap rather than a tested way to close it, so the uptake judgment spans about six times.
- **The mix of the work.** Whether the observatory spends more of its effort on cyber offence or on autonomy and general progress moves the result by about four times across the range, because the shared cuts per dollar for misuse and misalignment differ so much.
- **What others would do.** The UK AI Security Institute, Palisade Research and METR could grow into much of this work in the next five years; or a new observatory could become the reference the source hopes for.
- **Its own harms.** Demonstrations that impress can speed the race as well as caution.

### What isn't modelled

- Biological uplift demonstrations: left to their own initiative (no spending here).
- The good of the work below catastrophic scale (ordinary cyberattacks, fraud, jobs) and of the work that doesn't bear on catastrophic risk: carried only by a 10% share for benefits not modelled.
- How a demonstration changes decisions: a stand-in, the typical project's cut per dollar times a judged uptake, for the whole result.
- Demonstrations of misbehaviour: counted only where they surface in the observatory's own runs; dedicated research into propensities is other initiatives' work.

### How this model was checked

Built with the site's idea recipe on the catastrophic-risk template and checked by the mechanical preflight. The independent audit rounds are recorded here once they are done.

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
