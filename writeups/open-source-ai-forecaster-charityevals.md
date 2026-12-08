### Summary

This is an idea, not a charity: no one runs it yet. Christoph, who runs charityevals, proposes a free, calibrated, public AI forecaster for AI-safety questions. His reason: on FutureSearch's Bench to the Future 3, an off-the-shelf Claude Opus 5 scores within about 0.004 Brier of the best commercial system, so top-tier foresight could be put in decision-makers' hands at near-zero cost.

**A conflict of interest, named.** The proposer is considering building this forecaster himself, and he runs the site that publishes this model. The model is built by the site's own rules and shared figures and independently audited (round 1): the existing free forecasts are counted against the idea, its harms are searched as hard as its gains, and every judgment has a range.

The benchmark result that motivates the idea also cuts against it. If a frontier model is nearly as accurate as the best commercial system, the officials, AI companies and funders who matter already have most of that accuracy in the chatbots they use, and the Forecasting Research Institute's AIRO already publishes free AI forecasts of AI catastrophe. What a new forecaster adds is a curated, continuously updated question set with a calibrated public track record, free answers to anyone's questions and open code. The model counts about {{row:ai_counterfactual_adj}} of the forecasts' effect as new.

Counting a dollar as part of the new charity's first five years' budget, about {{row:cost_total}}, the forecasts are valued as a share of a typical AI-risk project's effect per dollar, plus AI safety funders' better-informed grants, with the shared chance that a new organisation succeeds: about {{result}} years of healthy life per $1,000, from {{low}} to {{high}}. About one draw in five is zero, when the charity closes. The result is mostly uncertainty.

### What the idea is

The idea, as its proposer put it (summarised in charityevals' idea list, inventory/ideas-2026-11.md, December 2026; not yet on the [Ideas page](https://charityevals.org/ideas); a one-line pitch with no public write-up): "On BTF-3, off-the-shelf Opus 5 is within 0.004 of the best commercial system. A free, calibrated, public forecaster for AI-safety questions puts top-tier foresight in decision makers' hands at near-zero cost."

**The benchmark, checked.** FutureSearch's [Bench to the Future 3](https://evals.futuresearch.ai/) (evaluated June to August 2026) has 2,386 resolved questions (2,015 binary, 371 numeric), each researched against a frozen web corpus. FutureSearch's best entry, an ensemble of its agent's runs that includes an Opus 5 run, scores 0.116 pooled (0.112 on binary questions); Claude Opus 5 at its highest effort scores 0.120 (0.116 binary). The pitch's 0.004 is the binary gap; the pooled gap is about 0.005, and FutureSearch reports it as statistically significant. "Off-the-shelf" means the model is unchanged, but it runs inside a research harness with retrieval. The benchmark is run by a vendor of forecasts. Two caveats from FutureSearch's own page: Claude Opus 5 has the latest training cutoff on the board (May 2026), and while FutureSearch found no leakage of resolutions, "a fresher cutoff may still be worth something"; and the best entry synthesises agent runs that include Claude Opus 5, so the 0.004 is not a gap between independent systems.

**The programme modelled (our specification of the proposer's pitch).** The pitch is one line (free, calibrated, public, AI-safety questions); the design below is ours. A small nonprofit working remotely: two founders and an engineer run a frontier model in an open-source retrieval, ensembling and calibration scaffold on about 300 live AI-safety questions (capabilities and timelines, incidents, policies and AI companies' decisions, including conditional questions), re-forecast weekly, recalibrated on resolved questions, entered in public benchmarks to show its accuracy, and published free with a track record and an API that answers users' own questions within a cap. A part-time partnerships lead sends a weekly digest to policymakers', security institutes', AI companies' and funders' staff, and collects the decisions in play that conditional questions are then written for and sent to those deciding them. There is no human panel and no briefing service: briefings and a panel are what the separate forecasting-service idea adds, at several times the cost, and a free forecaster's case is that its numbers cost nothing to read.

**Who does something close.** Several free sources of AI-risk forecasts exist, and they are the baseline decision-makers would have anyway:

1. The Forecasting Research Institute's **AIRO**, launched in September 2026: an ensemble of four frontier models' forecasts of AI catastrophe by risk area, conditional on capability (and, in its white paper, preliminary policy scenarios), published free.
2. **Metaculus** community and bot forecasts on AI questions; **Polymarket** and **Manifold** markets; the institute's **LEAP** expert panel.
3. **FutureSearch** sells forecasts on any question for about $8 each; the frontier models themselves, with search, give nearly the same accuracy to anyone who asks.
4. AI companies and security institutes forecast in-house with better access than any public tool.

**Neighbouring ideas.** The AI risk forecasting service idea is a paid, briefed service with a superforecaster panel; this one is free, open and unbriefed. The forecaster auditor idea would score this forecaster if both ran. Ideas are never netted against each other or compared.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates, the staff route included; without it, the decision-makers' routes are about a fifth of the total and the funders' about three fifths):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Policymakers' staff consult free calibrated forecasts | modelled | 7% | the pitch's own reason; our split of the one uptake judgment |
| AI companies' policy teams use the forecasts | modelled | 4% | inside the same uptake judgment |
| AI security institutes use them to choose what to test | modelled | 3% | inside the uptake judgment |
| Journalists and other organisations cite the numbers | modelled | 3% | inside the uptake judgment |
| AI safety funders use the forecasts when choosing grants | modelled | 44% | a different actor and change; its own branch |
| Forecasts on harms below catastrophe and on benefits | in a catch-all | 3% | in the benefits share |
| Open code others reuse | in a catch-all | 1% | Metaculus already publishes a bot template |
| Cheaper forecasts for small organisations and the public | in a catch-all | under 1% | in the benefits share |
| Information value: whether such forecasts are any use | in a catch-all | 1% | in the benefits share |
| Harm: misleading forecasts with no human check | in a catch-all | 4% | −6% |
| Harm: displacing human panels and markets | in a catch-all | 1% | −2% |
| Harm: capability forecasts and open code feeding the race | in a catch-all | 1% | −1.5% |
| Harm: free answers to misuse questions | in a catch-all | under 1% | −0.5% |
| Version: a paid, briefed service with a panel | ruled out | — | another idea's version, modelled separately |
| Version: a general-purpose forecaster | ruled out | — | less bears on catastrophe; already sold |
| Version: open code only | ruled out | — | a smaller version of the one modelled |
| Version: light outreach only (read when someone looks it up) | ruled out | — | about $100,000 a year cheaper but read less; by a quick estimate a tenth to a third less good per dollar |
| Version: give the scaffold and questions to AIRO or Metaculus | ruled out | — | cheaper, but the host sets the questions and the distribution; not a new charity, about the same per dollar |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | about 26% | about +45% by the template proposal's recipe; no charity model of an AI-safety organisation counts it yet |

**The version modelled.** Ours, within the proposer's pitch: free, open and on AI-safety questions, with targeted distribution (a weekly digest and conditional questions sent to those deciding them), because that is read more for little extra cost and the funders' route grows with it. A briefed service with a panel would be read more still, but it is another idea.

**Counting each change once, and the ceiling.** Officials, AI companies, security institutes and journalists end in one change, AI decisions made with better numbers, and sit inside one uptake judgment. The funders' route counts only the better choice of grants, valued at the field's own mix of work. The sum values the charity's spending at a fraction of a typical project's effect plus a small gain on a small share of funders' grants: a vanishing share of the risk and of the money at stake.

Decision-makers who look up a calibrated number with a public track record before deciding weigh their options a little better, and funders choose grants a little better. Those who act carry the change out, so they share the credit. It can also do harm: a precise-looking number with no human check can mislead, a forecaster that reads the open web can be steered by planted content, and a free AI tool can draw attention and funding from human forecasters whose long-horizon judgment may be better.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one is the shared first-year budget; later years the shared fixed costs (mostly the two founders' pay) plus about {{row:variable_costs_later_years}} a year for a second engineer at London pay (the AI Security Institute's advert: most offers between £65,000 and £145,000), weekly ensemble runs on about 300 questions, a capped allowance for users' questions, hosting and a part-time partnerships lead for the digest and the questions on decisions in play, growing into full size: about {{row:cost_total}} in all. "Near-zero cost" holds per forecast, not for the organisation: people cost more than compute.
- **What the work is worth**: each dollar is valued at the site's one figure for a typical project's cut in the risk of an AI catastrophe per $1 million (Rethink Priorities' cross-cause model), at the field's mix of misuse work ({{row:ai_misuse_cost_share}}, the shared figure) and misalignment work, with the shared forecasts of AI catastrophe (the slider).
- **The forecaster against a typical project**: about {{row:catastrophe_relevant_share}} of the forecasts' value bears on catastrophe, and that part is acted on {{row:research_uptake_adj}} times as much as a typical project's work, together {{row:ai_evidence_adj}}: published numbers with a digest and questions written for live decisions but no briefings, in a field where forecasting's record in decisions is weak. That the users who matter have their own forecasters and models is counted once, in what others would provide anyway.
- **What others would do anyway**: AIRO, Metaculus, markets, FutureSearch and the frontier chatbots are the baseline; the forecaster adds {{row:ai_counterfactual_adj}} beyond them.
- **Funders' better-informed grants**: AI safety funders give about {{row:funder_grants_per_year}} a year (the shared figure); about {{row:funder_share_bearing}} of those grants turn on a question the forecaster covers, knowing the answer would make them about {{row:funder_choice_gain}} better (shared, the full value of knowing, no AI-specific anchor), and the forecaster realises {{row:funder_gain_realised}} of that gain: funders act on a forecast they did not commission only sometimes (about 15% to 20% of the time), and a calibrated forecast resolves only part of the question (a skill of about 0.54 on the benchmark's short-horizon questions against an uninformed forecast, shaded to about 0.45 for the years-ahead questions grants turn on). Over the years it runs, the full gain is {{row:fb_work_dollars}} of typical AI safety work, valued at the field's mix.
- **Years**: each year's cut counts for the site's standard years, from about {{row:ai_years_until_effect}} years after the gift, discounted.
- **Credit**: the charity's share of the resources behind its forecasts, its own budget against unpaid contributors' time ({{row:ai_attribution_share_shared}}), times the mobiliser's share for those who act on them; and the site's missing-data discount.
- **Success**: the shared chance that a new organisation succeeds, in two parts: the charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event, since forecasts that stop being updated are soon stale; a running charity reaches {{row:scale_share_if_running}} of the hoped-for reach on average. The success step is {{row:success_adj}}.
- **Side effects**: benefits not modelled add {{row:unmodelled_benefits_adj}}; misleading forecasts take {{row:misleading_forecast_harm_share}}, displacing human forecasting {{row:crowding_out_harm_share}}, feeding the race {{row:speedup_harm_share}} and misuse questions {{row:hazard_harm_share}}.

### What drives the result

- the shared cut in the risk per dollar of a typical AI project, above all against misuse, and the AI catastrophe slider;
- the mobiliser's share, the years a cut counts and the missing-data discount (shared);
- how much the free forecasts that already exist, and the chatbots themselves, leave to add;
- how far decision-makers act on a free published forecast;
- the funders' route: the shared choice gain and the share of it the forecaster realises.

About one draw in five of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **Whether a free forecaster adds much.** The benchmark gap the idea rests on is small because frontier models are already good; that also means AIRO and the chatbots give most of the accuracy for free. The case for the new charity is the question set, the calibration and the track record, not access.
- **Whether anyone acts on it.** Without briefings, the forecasts reach decisions through a digest and questions sent to those deciding, or when someone looks them up; forecasting's record of changing decisions is thin.
- **Accuracy where it matters.** No benchmark resolves the long-horizon catastrophe questions; Bench to the Future 3 measures questions that resolve within months.
- **The value of a typical project.** Rethink Priorities' typical projects and the forecasts of AI catastrophe are shared figures whose ranges run ten times either way.

### What isn't modelled

- **How decisions change.** No chain from a forecast to a decision changed is modelled; the forecasts are valued as a share of a typical project's effect per dollar.
- **Benefits outside AI catastrophe, code reuse, users' own questions and information value** are counted only in the share for benefits not modelled.
- **Overlap with neighbouring ideas.** If the paid forecasting service or the auditor ran, they would serve or score the same forecasts; ideas are never netted.
- **Founders' and funders' alternatives.** Not subtracted, as for every charity on the site; the founders' forgone pay is counted as part of the cost when credit by share of resources is on.
- **Staff who go on to other AI-safety jobs.** About +45% by the family's pending recipe; left out until the family counts it.

### How this model was checked

Built with the site's idea recipe on the catastrophic-risk template, the same skeleton and idea rows as the other AI-risk idea models, and checked by the mechanical preflight. The builder fetched the benchmark leaderboard and confirmed the pitch's figures (0.116 against 0.120 pooled, 0.112 against 0.116 binary).

- **Round 1** (an independent audit, given the conflict of interest; 5 medium, 8 low). Two cuts were counted twice: the uptake judgment also netted the in-house forecasting that the counterfactual already nets (uptake is now judged only on how far a published number reaches a decision, 0.6), and the funders' realised share and the shared choice gain both shaded for partial knowledge (the shared figure is now the full value of knowing, re-anchored on the value-of-information runs' figures for a grant whose choice turns on the question, and the realised share alone carries the shortfall). A version the pitch allows, free forecasts with targeted distribution, was missing; it does more good per dollar than light outreach and is now the version modelled (a part-time partnerships lead, about $100,000 a year). The design is now named as ours, not the proposer's; the summary says the result is mostly uncertainty and what the funders' gain is before; the funders' misuse share is re-anchored on coded 2025 grants (8%); the benchmark's caveats, AIRO's wording, a second cost anchor (QURI's accounts) and the engineer's on-costs (28%) were added or corrected. Together these raised the result about threefold, mostly through the shared choice gain.
- **Round 2** (an independent scoped check; 1 medium, 2 low). Medium: the funders' realised share rested on "two thirds of the way to knowing" on the benchmark, a figure the benchmark does not publish; it is now derived from the benchmark's own scores (a skill of about 0.54 against an uninformed forecast, shaded to 0.45 for the years-ahead questions grants turn on), 12% to 8% (3% to 30%), which lowers the funders' branch by a third and the result by about a quarter. Lows: the light-outreach version's gap restated on the model's own numbers (about a tenth more per dollar for distribution), and the pitch quoted in full in both places, citing the idea list until the Ideas page carries it.

### Sources

- charityevals, [Ideas](https://charityevals.org/ideas): the owner's AI safety project ideas (December 2026).
- FutureSearch, [FutureSearch Evals: Bench to the Future 3](https://evals.futuresearch.ai/) (evaluated June to August 2026).
- Forecasting Research Institute, [AIRO launch post](https://www.lesswrong.com/posts/sxsFWAbWHWt9bxbo2/airo-automated-forecasts-of-catastrophic-risks) and [white paper](https://forecastingresearch.org/pdf/airo-working-paper.pdf) (September 2026); [LLMs Are Closing the Gap on Human Superforecasters](https://forecastingresearch.substack.com/p/llms-are-closing-the-gap-on-human) (29 January 2026).
- Metaculus, [FutureEval Spring Results](https://www.lesswrong.com/posts/wZBbDqzfBjYG58CxK/futureeval-spring-results-pros-beat-bots-but-the-gap-is) (2026).
- Scott Alexander, [The AI Superforecasters Are Here](https://www.astralcodexten.com/p/the-ai-superforecasters-are-here) (2 July 2026).
- [Forecasting is Way Overrated, and We Should Stop Funding It](https://ea.greaterwrong.com/posts/zmbfZjK54xF4oGjSB/forecasting-is-way-overrated-and-we-should-stop-funding-it) (2026) and James Newport, [Why Forecasting Fails Decision Makers](https://www.lesswrong.com/posts/KrN8er2mALEJa83vw/why-forecasting-fails-decision-makers) (2026).
- Manifund, [AI Safety Funder Bulletin](https://manifund.org/ais-funder-bulletin) (1 November 2026).
- Quantified Uncertainty Research Institute, [Form 990s](https://projects.propublica.org/nonprofits/organizations/843847921) (2021 to 2024): a small forecasting-software nonprofit's costs.
- AI Security Institute, [Research Engineer, Societal Impacts](https://builtinlondon.uk/job/research-engineer-societal-impacts/8732555) (job advert).
- Rethink Priorities' cross-cause model and the Existential Risk Persuasion Tournament, through the site's shared figures.
