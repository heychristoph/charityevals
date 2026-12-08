### Summary

This is an idea, not a charity: no one runs it yet. Christoph, who runs charityevals, proposes an independent nonprofit that builds open tools for investigating AI agents. His reason: the investigation tools of evaluation organisations (he names METR and Apollo Research) are made in-house and stay closed, so evaluators outside the organisations already in the field lack them.

**The premise is mostly out of date.** The main tools are open already. The UK AI Security Institute's Inspect (MIT licence) is the framework METR and Apollo Research use; Meridian Labs' Inspect Scout (MIT) analyses agent transcripts from Inspect, LangSmith, Claude Code and other logs; Transluce, a nonprofit, builds Docent (its SDK under Apache-2.0, mostly used through Transluce's hosted instance); Anthropic released Petri, an open auditing agent built on Inspect; Vivaria, METR's earlier platform, is open, and its README recommends Inspect for new projects. The one closed tool found is Apollo's Watcher, a commercial monitoring product for coding agents. What is left is narrower: maintained self-hosted builds for evaluators who cannot send transcripts to a hosted service, investigator agents for long agent runs, and support for evaluators new to the work.

This model fills the idea in, as our version, as a small London nonprofit that builds that remaining part on the open stack and publishes a few investigations of its own. It counts only about {{row:tool_counterfactual_adj}} of the tools' gain as something the existing builders would not provide. Counting a dollar as part of its first five years' budget, about {{row:cost_total}}, the result is about {{result}} years of healthy life per $1,000, from {{low}} to {{high}}, about one draw in five zero (the charity closes). It is mostly uncertainty.

### What the idea is

The idea, as its proposer put it (charityevals' [ideas list](https://charityevals.org/ideas), December 2026, a one-line pitch with no public write-up): evaluation organisations' AI investigation tools, he says, are made in-house (he names METR and Apollo Research) and stay closed, and "an independent non-profit version would give every evaluator ... the same capability."

**What exists, checked.**

1. **Inspect** (UK AI Security Institute; [inspect-ai](https://pypi.org/project/inspect-ai/), MIT licence): an evaluation framework used across the field (Wikipedia names METR and Apollo Research among its adopters), with a transcript viewer and over 200 ready evaluations.
2. **Inspect Scout** (Meridian Labs; [documentation](https://meridianlabs-ai.github.io/inspect_scout), MIT licence): transcript analysis for AI agents, with model-based and pattern scanners for misconfigured environments, refusals and evaluation awareness, reading many log formats.
3. **Docent** (Transluce, a nonprofit; introduced March 2025): summarises, clusters and searches agent transcripts and reruns agents from checkpoints. Its SDK is Apache-2.0; its [documentation](https://docs.transluce.org/self-hosting) says "Self-hosted Docent is not generally supported today", so evaluators who cannot send transcripts out are poorly served.
4. **Petri** (Anthropic, October 2025; Petri 2.0 in 2026): an open auditing agent that probes models across many scenarios, built on Inspect.
5. **Vivaria** (METR's earlier platform): open source, its development winding down; its README recommends Inspect for new projects.
6. **Watcher** (Apollo Research): runtime monitoring for coding agents, commercial and closed; a product for deployers rather than an evaluator's investigation tool.

**The programme modelled (ours).** A small team (two founders, two engineers) in London that builds, on Inspect and Inspect Scout, what is still missing: maintained, security-reviewed self-hosted builds; investigator agents that read long agent runs and flag odd behaviour; replay of runs in sandboxes; and support and workshops for evaluators outside the organisations already in the field (other countries' AI security institutes, academic groups, auditors). About a fifth of its time goes on investigations of its own, to test the tools, published.

**Neighbouring ideas.** The AI incident investigations idea investigates incidents; it would be a user of these tools. Ideas are never netted or compared.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates, the staff route included; without it, the evaluators' route is about three fifths of the total and the charity's own investigations a quarter):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Evaluators outside the AI companies investigate agents faster and better | modelled | 21% | the pitch's own reason; its own branch, the increase only |
| The charity's own investigations, published | modelled | 9% | its own branch, its own findings |
| AI companies' own teams adopt the tools | in a catch-all | 1% | they build in-house |
| A shared format that makes findings comparable | in a catch-all | under 1% | Inspect's log format already does this |
| Skills evaluators gain from support | in a catch-all | under 1% | in the benefits share |
| Tools that outlive the five years | in a catch-all | under 1% | unmaintained tools decay |
| Harm: tools that help agent builders make more capable agents | in a catch-all | 2% | −6%: investigation tools are debugging tools |
| Harm: false assurance from investigations that find nothing | in a catch-all | under 1% | −2% |
| Harm: investigator agents pointed at jailbreaks | in a catch-all | under 1% | −1.2% |
| Version: an investigation service | ruled out | — | a different idea |
| Version: only packaging existing tools | ruled out | — | a narrower part of the one modelled |
| Opening evaluation organisations' closed tools | ruled out | — | the premise does not hold for the main tools |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | about 64% | about +210% by the template proposal's recipe; no charity model of an AI-safety organisation counts it yet |

**Counting each change once, and the ceiling.** The evaluators' route counts only the increase in what their work achieves over the open tools they would use anyway, never the work itself, and only the share done with the charity's tools; the charity's own investigations count only its own findings. The sum is a small share of a small field's yearly spending on evaluations.

An evaluator who can search a thousand transcripts for an agent that quietly disabled its monitoring, or find a broken environment that made a model look weaker than it is, gets more from the same budget; its findings reach AI companies and governments as before. The tools can also do harm: the same tools help agent builders debug and improve their agents, and an investigation that finds nothing can be read as a clean bill of health.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one is the shared first-year budget; later years the shared fixed costs plus about {{row:variable_costs_later_years}} a year for two engineers at London pay, model costs for the investigator agents, security review, workshops and hosting, growing into full size: about {{row:cost_total}} in all.
- **Evaluators' more productive work**: evaluation of frontier AI outside the AI companies costs about {{row:eval_spending_per_year}} a year (government AI security institutes, nonprofit and academic evaluators; our judgment, $100M to $600M); about {{row:eval_investigation_share}} of it is investigating what agents did; the charity's tools make that work about {{row:tool_productivity_gain}} more productive than the open tools that exist; that is a gain of {{row:fb_work_dollars}} of typical AI safety work over the years served if everyone used them, and about {{row:tool_adoption_share}} of the work is done with them. Of that, {{row:tool_counterfactual_adj}} is what the existing builders would not provide anyway. The work is valued at the field's mix of misuse and misalignment work ({{row:eval_misuse_share}} misuse, the shared figure).
- **Its own investigations**: about {{row:catastrophe_relevant_share}} of the budget's value, at {{row:research_uptake_adj}} of a typical project's uptake, {{row:ai_counterfactual_adj}} of it new, each dollar at the site's one figure for a typical AI project's cut in the risk (Rethink Priorities' cross-cause model), with the shared forecasts of AI catastrophe.
- **Years**: each year's cut counts for the site's standard years, from about {{row:ai_years_until_effect}} years after the gift, discounted.
- **Credit**: the charity's share of the resources behind its tools, its own budget against unpaid contributors' time ({{row:ai_attribution_share_shared}}), times the mobiliser's share for the evaluators whose work it is; and the site's missing-data discount.
- **Success**: the shared chance that a new organisation succeeds: it keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event (unmaintained tools decay within months); a running charity reaches {{row:scale_share_if_running}} of the hoped-for reach on average. The success step is {{row:success_adj}}.
- **Side effects**: benefits not modelled add {{row:unmodelled_benefits_adj}}; help to agent builders takes {{row:speedup_harm_share}}, false assurance {{row:false_assurance_harm_share}} and misuse of investigator agents {{row:hazard_harm_share}}.

### What drives the result

- the shared cut in the risk per dollar of a typical AI project, above all against misuse, and the AI catastrophe slider;
- the mobiliser's share, the years a cut counts and the missing-data discount (shared);
- how much the existing open tools' builders would provide anyway;
- how much of evaluators' work uses the charity's tools, and how much more it achieves with them;
- how much is spent on evaluations outside the AI companies.

About one draw in five of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **How much is left to build.** Inspect Scout, Docent and Petri improve fast and are open; if their builders ship self-hosting and investigator agents themselves, little is left. The idea's premise of closed tools does not hold for the main ones.
- **Adoption.** A new tool competes with the ones evaluators already use; most of the gain needs evaluators outside the organisations already in the field, whose number and budgets are uncertain.
- **The harm to the race.** Agent-investigation tools are also agent-debugging tools; how much they help capability work is unmeasured.
- **The value of a typical project.** Rethink Priorities' typical projects and the forecasts of AI catastrophe are shared figures whose ranges run ten times either way.

### What isn't modelled

- **How evaluations change decisions.** Evaluators' extra output is valued as typical AI safety work, the charity's investigations as a share of a typical project's effect; no chain to a decision changed is modelled.
- **AI companies' adoption, a shared format, evaluators' skills and tools that outlive the five years** are counted only in the share for benefits not modelled.
- **Overlap with the incident investigations idea**, which would use these tools; ideas are never netted.
- **Founders' and funders' alternatives.** Not subtracted, as for every charity on the site; the founders' forgone pay is counted as part of the cost when credit by share of resources is on.
- **Staff who go on to other AI-safety jobs.** About +210% by the family's pending recipe; left out until the family counts it.

### How this model was checked

Built with the site's idea recipe on the catastrophic-risk template, the same skeleton and idea rows as the other AI-risk idea models, and checked by the mechanical preflight. The builder checked the licences of the existing tools on their package pages (Inspect, Inspect Scout and Inspect Viz: MIT; Docent's SDK: Apache-2.0) and Docent's self-hosting note. **Not yet independently audited**: the independent audit round could not be run in the build session, so this model awaits one before it is relied on. The UK institute's 2026 funding is taken from search summaries of press reports, to check against the page.

### Sources

- charityevals, [Ideas](https://charityevals.org/ideas): the owner's AI safety project ideas (December 2026).
- UK AI Security Institute, [Inspect](https://pypi.org/project/inspect-ai/) (MIT licence).
- Meridian Labs, [Inspect Scout](https://meridianlabs-ai.github.io/inspect_scout) (MIT licence).
- Transluce, [Docent self-hosting](https://docs.transluce.org/self-hosting) and its SDK on [PyPI](https://pypi.org/project/docent/) (Apache-2.0).
- Anthropic, [Petri](https://alignment.anthropic.com/2025/petri) (October 2025).
- METR, [Vivaria](https://vivaria.metr.org/).
- Apollo Research, [Watcher](https://www.apolloresearch.ai/product/).
- [UK government sets out US$800mil of AI security funding](https://www.nst.com.my/amp/business/economy/2026/10/1563082/uk-government-sets-out-us800mil-ai-security-funding) (October 2026).
- AI Security Institute, [Research Engineer, Societal Impacts](https://builtinlondon.uk/job/research-engineer-societal-impacts/8732555) (job advert).
- Rethink Priorities' cross-cause model and the Existential Risk Persuasion Tournament, through the site's shared figures.
