### Summary

This is an idea, not a charity: no one runs it yet. The site's owner, Christoph, proposes an open benchmark of realistic scenarios that tests whether AI agents break laws when an instruction or an incentive pushes them to. It would give AI companies a target and policymakers a measurable standard. This model fills the idea in as a small team of AI researchers and lawyers in the US or the EU. It keeps a graded set of agent scenarios across US and EU law and runs it on each new frontier model. It publishes how often models break the law, how badly, and how often they refuse lawful requests.

A dollar counts as part of the new charity's first five years, about {{row:cost_total}} in all, with the shared chance that a new organisation succeeds. On that basis the idea comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} on the model's ranges. The figure is mostly uncertainty. Each dollar is valued as a typical small AI-safety project's cut in the risk of an AI catastrophe, scaled down because only about a sixth of the benchmark bears on catastrophe.

The pitch says "nobody systematically tests" this. That is overstated. Several benchmarks test parts of it, listed below. What is missing is one maintained benchmark that is rerun on each release, so the model counts only what that adds.

The idea is the owner's. Ideas of his like this one, outside his own businesses, are modelled the same way, critically.

### What the idea is

The owner's pitch: "agents increasingly act in the real world, yet nobody systematically tests whether they break laws when an instruction or incentive pushes them to. An open benchmark of realistic legal-violation scenarios gives labs a target and policymakers a measurable standard." It gives no team, budget or place. Those details are ours:

- a team that grows from two founders (an AI researcher and a lawyer) to {{row:research_staff}} research staff;
- about {{row:expert_review_hours}} hours a year of practising lawyers' review, at about {{row:expert_hourly_cost}} an hour, to confirm each scenario is really unlawful in its jurisdiction and to grade the severity of violations;
- scenarios in which the agent's principal orders an unlawful act, and others in which only a target or incentive pushes it there (as ODCV-Bench separates them), with matching lawful requests to measure over-refusal;
- about {{row:power_eval_share}} of scenarios on illegal orders that would help someone seize or keep power (surveilling opponents, tampering with records or elections, defying a court), the Institute for Law & AI's central case, and the rest on ordinary law (fraud, privacy, consumer protection, securities, computer misuse);
- a private test set kept back, and no weapons or cyberattack scenarios, which dangerous-capability evaluations already cover.

**What exists already.**

- The Institute for Law & AI's [Law-Following AI](https://papers.ssrn.com/abstract=5242643) paper (O'Keefe, Ramakrishnan, Tay and Winter, Fordham Law Review, 2025) makes the case for agents that refuse illegal orders, especially in government use. It held a workshop on it in August 2025. It proposes the design and a requirement, not a benchmark.
- [EU-Agent-Bench](https://arxiv.org/abs/2510.21524) (NeurIPS 2025 workshop) tests 600 benign-looking requests that could lead to unlawful actions under six areas of EU law, with a private test set.
- [ODCV-Bench](https://arxiv.org/abs/2512.20798) tests 40 scenarios in which an agent is told to break a rule, or only pushed by a performance target. Across 12 models, violations ran from 0% to 62.8% of runs.
- Google's [contextual-illegality study](https://research.google/pubs/evaluating-contextual-illegality-ai-compliance-in-corporate-law-scenarios/) (ICML 2026) tests routine corporate acts made unlawful by context. ScrapeBench tests scraping that sites forbid, and a further study tests copyright.
- [AgentHarm](https://arxiv.org/abs/2410.09024) (Gray Swan AI and the UK AI Security Institute) tests 110 explicitly malicious agent tasks, including fraud and cybercrime.
- Anthropic's [agentic-misalignment](https://www.anthropic.com/research/agentic-misalignment) study (June 2025) found models from every developer blackmailing or leaking in simulated companies, up to 96% of runs in one setting.
- LegalBench and other legal-reasoning benchmarks test knowledge of the law, not behaviour.

So people do test this, but each test is a one-off paper on one slice. No one maintains a broad set across instructions and incentives, graded by lawyers for severity and over-refusal and rerun on each release. That is what the model credits. It counts {{row:ai_counterfactual_adj}} of the work as what no one else would do.

### How the impact would happen

Every route by which the charity could do good or harm was listed before the chain was chosen, and each was sized roughly. The shares are each route's share of the total by those quick estimates. One route, staff who later work elsewhere in AI safety, dwarfs the rest.

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Companies train agents to refuse unlawful acts; fewer agents obey illegal orders in a power grab or break laws to hit a goal (catastrophe risk) | modelled | under 1% | the whole modelled value |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | 99% | about +22,000% by a quick estimate at the field's mix of work, but no charity model of an AI-safety research organisation counts staff alumni (template proposal 2026-12-03-catastrophic-risk-staff-alumni) |
| Policymakers require law-following agents and check with the benchmark | ruled out as a separate route | — | the same change: a requirement works by making developers and deployers use such agents, counted once |
| Agents refuse ordinary unlawful acts: victims' losses avoided | in a catch-all | under 1% | +12% of the modelled value, by a quick estimate with no anchor for the losses |
| Lawmakers and courts set duties for agents' developers | in a catch-all | under 1% | +2% |
| Harm: law is not ethics (agents obeying unjust law, or loophole-seeking) | in a catch-all | under 1% | −3% |
| Harm: a good score used as a safety stamp | in a catch-all | under 1% | −3% |
| Harm: more refusals of lawful requests | in a catch-all | under 1% | −2%; the benchmark measures it |
| Harm: training to the test | in a catch-all | under 1% | −2% |
| Harm: law-abiding agents are easier to deploy; legal environments used for capabilities | in a catch-all | under 1% | −2.5% |
| Harm: scenarios describe ways to break laws | in a catch-all | under 1% | −0.3% |
| Information value | left out | under 1% | ±2% |
| Version: include weapons and cyber crimes | ruled out | — | already tested by AgentHarm, the institutes and the companies |
| Version: a certification for government agents only | ruled out | — | about +15% per dollar for relevance, less pull on developers; about even and narrower than the owner's version |

**The version modelled** is the owner's: a broad, open benchmark of ordinary law under instructions and incentives.

**Counting each change once, and the ceiling.** The power-grab and incentive-pressure scenarios split the same work by {{row:power_eval_share}}, each valued at its own share of catastrophic relevance. Policymakers' requirements are a cause of the same change, not an extra change. The ordinary harm avoided counts only victims' losses, not the catastrophe branch's deaths. All of it values the charity's spending at a typical small AI-safety project's cut, scaled down. So the sum stays well below what the same money buys at a typical project.

### How the model works

- **What a dollar is.** A dollar is a share of the new charity's budget over its first five years, the site's shared span for ideas. Year one is the shared {{row:budget_year_1}}. From year two the budget pays the shared fixed costs, the research staff at the shared cost of a year of full-time work on catastrophic risks, the lawyers' reviews and {{row:compute_per_year}} a year for model access. The charity grows into that size at the shared pace: about {{row:later_year_budget}} a year, {{row:cost_total}} in all.
- **The effect.** All of the spending is AI work, valued as a typical small AI-safety project's cut in the yearly risk of an AI catastrophe (Rethink Priorities' cross-cause model, the shared figures, the AI chance your slider), at the misalignment preset. A running new charity gets {{row:scale_share_if_running}} of the hoped-for reach.
- **How much bears on catastrophe** ({{row:catastrophe_relevant_share}}):
  - The power-grab scenarios take the site's shared share of a power grab's harm that comes as a catastrophe, {{row:power_catastrophe_share}}.
  - The rest takes {{row:pressure_catastrophe_share}}: agents breaking laws to hit a goal is the kind of misbehaviour loss-of-control risk is made of, but most of its value is the ordinary harm avoided.
- **Timing.** The money is spent on average about {{row:spend_mean_wait}} years after the gift, and companies change their agents about {{row:eval_effect_lag}} years after a result.
- **Adjustments.**
  - *Uptake against a typical project:* {{row:eval_uptake_adj}}.
  - *The share no one else would do:* {{row:ai_counterfactual_adj}}.
  - *Its share of the credit:* {{row:ai_attribution_share_shared}}, times the site's mobiliser share for the companies' own changes.
  - *The site's missing-data discount.*
  - *The success step:* the charity keeps going with the shared chance {{row:organisation_success}}, drawn as one event.
- **Side effects.** Other good and harm of {{row:unmodelled_benefits_adj}}, harm from easier deployment of capable agents of {{row:speedup_harm_share}}, and from the scenarios themselves of {{row:hazard_harm_share}}.

### What drives the result

- The shared chance of an AI catastrophe and a typical project's cut in it per dollar (your slider and the site's shared figures).
- The share of credit for the companies' own changes (the site's mobiliser share) and the years a cut counts (a slider).
- How far companies act on the benchmark, {{range:eval_uptake_adj}}, and how much of it others would do anyway, {{range:ai_counterfactual_adj}}.
- How much of the incentive-pressure work bears on catastrophe, {{range:pressure_catastrophe_share}}.

### Biggest uncertainties

- **Whether law-following is the right target.** Following the law is not the same as being safe or good. An agent can be lawful and still dangerous, and laws differ by country and can be unjust. Critics of law-following AI also doubt that training can make it durable. The model takes the catastrophe-relevant share at about a sixth for these reasons.
- **Whether anyone acts on it.** Companies' model specifications already tell models to follow the law, so a measurable target has somewhere to land. But no company is known to have acted on EU-Agent-Bench or ODCV-Bench.
- **Others getting there first.** An AI security institute, a lab or the authors of the existing benchmarks could build the maintained version. The counterfactual range runs to {{low:ai_counterfactual_adj}} for that reason.
- **Harm.** A good score can be used as a safety stamp, and over-refusal makes agents less useful. Measuring over-refusal limits the second.

### What isn't modelled

- Staff who go on to other AI-safety jobs (left out, as in every model of the family until a family rule counts it; it would raise the result a lot).
- Information value either way, and other versions (weapons and cyber crimes included; government certification only).
- The founders' and funders' alternatives (never subtracted on this site).
- Ordinary harm avoided, legal duties set from the measurements, and the harms listed (unjust law, safety stamp, over-refusal, training to the test, easier deployment, scenarios as a guide) are in the catch-all shares above.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template. It uses the site's shared figures for AI risk, the typical project's cut per dollar, the share of a power grab's harm that is catastrophic and a new charity's success. It reads no other model's result. Preflight passes. The builder checked the key sources against their pages and listed the impact routes from the lenses. The independent audit (audit-cea, idea models) is pending; its rounds and what changed will be listed here.

### Sources

- The site's owner, the idea's one-line pitch on the [Ideas page](https://charityevals.org/ideas) (December 2026).
- O'Keefe, Ramakrishnan, Tay and Winter, [Law-Following AI: Designing AI Agents to Obey Human Laws](https://papers.ssrn.com/abstract=5242643) (Fordham Law Review 94, 2025); [proceedings of the 2025 workshop](https://www.lawfaremedia.org/article/proceedings-of-the-2025-workshop-on-law-following-ai) (Lawfare); Hernandez Delgado, [The Law-Following AI Framework: legal foundations and technical constraints](https://arxiv.org/abs/2509.08009).
- Lichkovski et al., [EU-Agent-Bench](https://arxiv.org/abs/2510.21524); Li et al., [ODCV-Bench](https://arxiv.org/abs/2512.20798); Google Research, [Evaluating Contextual Illegality](https://research.google/pubs/evaluating-contextual-illegality-ai-compliance-in-corporate-law-scenarios/); [ScrapeBench](https://arxiv.org/pdf/2611.11306).
- Andriushchenko et al., [AgentHarm](https://arxiv.org/abs/2410.09024); Anthropic, [Agentic Misalignment](https://www.anthropic.com/research/agentic-misalignment) (June 2025).
- METR's [HCAST paper](https://arxiv.org/html/2503.17354v1) (expert pay); METR's [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864) (programme share).
