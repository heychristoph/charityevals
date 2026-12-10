### Summary

This is an idea, not a charity: no one runs it yet. Coefficient Giving lists "Oversight of CoT monitorability" among its Tailwind initiatives. A reasoning model writes out a chain of thought before it answers, and AI companies read it with automated monitors to catch a model that is cheating, sabotaging or hiding what it is doing. That only works while the written reasoning shows what the model is really doing, a property called monitorability. The page asks for an independent third party that measures monitorability, tracks whether it degrades and stress-tests the claims companies make about it. This model takes the measurement-and-audit core of that ask as one programme. A small remote team with staff in Europe and the US keeps a public suite of monitorability evaluations and runs it on each new frontier reasoning model. It checks the monitorability claims in each system card and reports on whether the companies monitor chains of thought well in practice. Counting a dollar as part of the new charity's first five years' budget, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per $1,000**, from {{low}} to {{high}} on the model's ranges. The result is mostly uncertainty. It rests on shared forecasts of an AI catastrophe and on a typical AI safety project's effect on that risk, and on how far the companies would keep their models monitorable because an outsider is measuring. No one has measured that. The result is below zero at the best guess: the findings that make monitorable deployments cheaper bring transformative AI earlier by a share of a year ({{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $), which costs more in lost safety work than the measurements gain.

### What the idea is

Coefficient Giving's page says AI labs "increasingly rely on chain-of-thought (CoT) monitoring to measure and guardrail the safety of their AI deployments", but that the property "is not guaranteed". It names what could wear it down:

- training pressure on the chain of thought itself;
- more reinforcement learning;
- models that can do more in a single step without writing it out;
- models that are more aware of being watched.

"Nobody is in charge of noticing if it starts happening", and "the status quo is that AI developers self-report on their model's monitorability, and ship deployments whose safety cases rest on that self-reporting". It asks for "an independent third party that measures monitorability and stress-tests the claims that labs make about it", building on three papers: OpenAI's monitorability suite ([Guan et al., 2025](https://arxiv.org/abs/2512.18311)), Google DeepMind's legibility and coverage measure ([Emmons et al., 2025](https://arxiv.org/abs/2510.23966)) and a test of whether models can control their chains of thought ([Chen et al., 2026](https://arxiv.org/abs/2603.05706)). With strong metrics, the organisation could:

- report on whether labs monitor chains of thought effectively in practice;
- study how training changes affect monitorability;
- build model organisms of "neuralese" (reasoning in hidden vectors rather than words);
- keep a suite of best practices;
- audit each new frontier model's chain of thought for reliability or degradation.

The page was read from a copy, as the site refuses automated fetches. Catalyze Impact's list of founding opportunities in AI safety also draws its ideas from the same page.

**The programme modelled.** The page wants a founder who has published on monitorability, and training experience only for the training studies and model organisms. So this model takes the measurement-and-audit core, the parts the page puts first, and leaves the training research out of the programme and the budget (see What isn't modelled). The new charity is a remote team with staff in Europe and the US, so it can hire from both pools of the few researchers who work on monitorability and work with both the UK AI Security Institute and the US companies. It has two founders and, at full size, about {{row:research_staff}} research staff. It works on the frontier models of OpenAI, Anthropic, Google DeepMind, xAI and Meta, and on the leading open-weight reasoning models, some 15 a year. It:

1. keeps one public suite of monitorability evaluations, starting from OpenAI's open-sourced evaluations and Google DeepMind's autorater, and adds tests of whether a model can hide its reasoning when it has a reason to;
2. runs the suite on each new model. It does this fully on open-weight models, whose whole chain of thought anyone can read, and on closed models through the access the companies grant, since their raw reasoning is not public;
3. publishes a review of the monitorability claims in each system card;
4. reports on whether the companies monitor chains of thought well in practice: what they monitor, whether they train against it, and what they do when monitorability falls;
5. keeps the best-practice suite.

**Who already works on it.**

1. **The companies themselves.** OpenAI has undertaken to report its monitorability suite in every reasoning-model system card and has open-sourced most of it ([April 2026](https://openai.com/safety-alignment/monitorability-evals/)). Its GPT-6 Astra overview reported that "monitorability has decreased relative to GPT‑5.6 Sol" ([September 2026](https://openai.com/index/safety-overview-gpt-6-astra)). Google DeepMind's Gemini 4 Argon safety report rests its case on Argon's reasoning being "sufficiently legible and faithful", as quoted by [Kaufman and Westover](https://www.lesswrong.com/posts/DjfeRMnLdNumtcKbK/gemini-4-safety-reports-don-t-demonstrate-low-loss-of) (November 2026); we did not read the report itself. Anthropic disclosed that it had accidentally trained against the chains of thought of several models ([Mallen and Greenblatt](https://www.lesswrong.com/posts/K8FxfK9GmJfiAhgcT/anthropic-repeatedly-accidentally-trained-against-the-cot), April 2026), and OpenAI disclosed the same for some GPT-5 models ([May 2026](https://openai.com/safety-alignment/accidental-cot-grading/)). This is the self-reporting the page wants checked.
2. **The UK AI Security Institute** ran four outside monitorability evaluations of GPT-6 Astra before release, published in OpenAI's [system card](https://deploymentsafety.openai.com/gpt-6-astra) (section 9.3). They covered reasoning without a chain of thought (a time horizon of 30.9 minutes, against 3.6 for GPT-5.6 Sol), control over the chain of thought (93% against 48%), legibility, and missing reasoning summaries (up to 80% on long cyber tasks). The Institute concluded that Astra "has capabilities that could enable it to evade monitoring". This is already a third-party measurement of monitorability, though for one company and before release.
3. **METR** read the raw chains of thought of most models that Anthropic, Google, Meta and OpenAI shared for its [Frontier Risk Report](https://metr.org/blog/2026-05-19-frontier-risk-report/) (May 2026) and judged their legibility; the report is "designed to be repeated periodically". METR also published early monitorability evaluations ([January 2026](https://metr.org/blog/2026-01-19-early-work-on-monitorability-evaluations/)) and reviewed OpenAI's grading investigation before it was published.
4. **Redwood Research** reviewed OpenAI's grading investigation: it mostly agreed, but found it "absolutely not convincing under the 'assuming the worst' bar" ([Shlegeris, May 2026](https://blog.redwoodresearch.org/p/openai-cot)). **Apollo Research** also saw the draft.
5. **IAPS**, which also researches policy on monitorability, audited three companies' disclosures and found that "no developer reports the full set of indicators". It recommends repeating that audit with deeper access, by embedded evaluators or "an Independent Verification Organization" ([Bearman and Davies, November 2026](https://www.iaps.ai/research/transparency-disclosures-for-chain-of-thought-monitorability)). That is close to this idea, but it is a proposal; no such organisation was found.
6. **AVERI**, the AI Verification and Evaluation Research Institute (founded January 2026), argues for independent audits of frontier companies but does not run them.
7. **Academic groups** publish a stream of one-off benchmarks and papers.

No one yet runs a public suite the same way on every company's releases, open-weight ones included, and reviews every company's claims, and Coefficient Giving still lists the initiative as featured. But the UK AI Security Institute's and METR's work is close and may repeat across companies. So the model counts {{row:ai_counterfactual_adj}} of the work as the charity's own. It also shares the credit with the outside groups by what each spends on the question (our estimates, about $4 million a year in all, against the charity's {{row:later_year_budget}} a year), which gives a share of {{row:ai_attribution_share_shared}}.

**Neighbouring ideas on this site.**

- A frontier lab accountability charity would review all the safety claims in the companies' documents. This charity measures monitorability itself and reviews only the claims about it. Neither runs yet, so nothing is taken out for the other; where they meet, the monitorability claims count here.
- Ideas that would rate models' finished work under expert scrutiny, or test their dispositions and values, do not read the reasoning, so nothing overlaps.
- Independent AI auditors would be engaged by the companies under the new AI laws; this charity works from outside.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates; the route audit of 2026-12-03):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Companies keep monitorability (no training pressure on the chain of thought; weighed in architecture and training choices) | modelled | 19% | the source's own reason; our split of the one uptake judgment |
| Companies stop resting deployments on monitoring that no longer works | modelled | under 1% | inside the same uptake judgment |
| AI security institutes and the EU AI Office use the measurements (model reports, pre-deployment tests) | modelled | under 1% | inside the uptake judgment |
| Other researchers reuse the open suite (METR, academics) | modelled | under 1% | inside the uptake judgment |
| Monitors that guard tool-using deployments against cyber misuse are kept working | modelled | 29% | 1% of the work at the misuse cut carries about half the value |
| Everyday benefits: reward hacking and sloppy work caught in ordinary coding and agent use, and better-informed regulators | in a catch-all | under 1% | about +8%, in the benefits share |
| False reassurance: a 'monitorable' verdict that a developer uses to justify a deployment it should not make | own row | under 1% | {{row:safety_washing_share}}, the shared safety-washing share |
| The public suite becoming a training target: chains of thought legible to its monitors but unfaithful to what the model does | in a catch-all | under 1% | −5%, its own harm share |
| Speed-up: findings that make monitorable deployments cheaper and so sooner | its own row, in healthy years | {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $ | not a share of value |
| What published stress tests and monitorability research teach models and others about evading monitors | in a catch-all | under 1% | −1.5%, in the hazard share |
| Early warning that monitorability is lost triggers coordination (a warning shot) | ruled out | — | the same change as the company and regulator routes |
| Version: the source's training-research arm (training studies, neuralese model organisms) | ruled out | — | no gain per dollar, at a larger budget |
| Staff who go on to other AI-safety jobs | modelled, capped | 23% | the job's counterfactual career uplift only: about 5.5 people employed × 10% of their later field work-years (3% to 25%), valued at this charity's own mix of work, capped at 30% of the result without the route (10% to 50%); uncapped it would be +270% of that. Their later work beyond the uplift is their next employer's model's (staff alumni rule, 9 December 2026) |

**The version modelled.** A measurement and review team, the source's first strand: a public suite run on each new model and reviews of the companies' claims. The source's training-research arm (training studies, model organisms of reasoning in hidden vectors) would be valued alike per dollar at a larger budget for compute and a team that trains models, so it is left to another organisation.

**Counting each change once, and the ceiling.** Companies, security institutes and other researchers all end in the same change, models that stay monitorable and companies that know when they are not, and sit inside one uptake judgment, so it is counted once. The misuse slice is a separate share of the same spending at its own cut. The sum values the charity's own spending at a typical small AI-safety project's cut, scaled down by relevance, uptake, counterfactual and credit, net of three harms: a vanishing share of the risk at stake.

A company that loses monitorability loses one of its few ways to catch a model working against it: sabotaging, scheming, sandbagging its safety evaluations or getting round its controls. The risk is that this happens quietly. A training change, a new architecture or a model more aware of being watched degrades it, and the company's own measurement misses it, plays it down or is never published. Each of these has happened in part. Two companies trained against chains of thought by accident. OpenAI's own monitorability measure first fell in 2026. Critics find the companies' evidence weaker than the companies' conclusions.

An outside team that measures each model on the same public suite and reviews each claim makes a fall visible early and comparable across companies. That gives the companies a reason to keep monitorability, by not training against the chain of thought and by weighing it in architecture and training choices. It also gives them a reason not to rest deployments on monitoring that no longer works. And it gives regulators and the UK AI Security Institute numbers they can use. Models that stay monitorable, and companies that know when they are not, lower the risk of an AI catastrophe a little. The companies make the changes, so they share the credit.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years, the site's shared span for ideas. Year one is {{row:budget_year_1}}: the shared first-year budget of a new charity plus about one research work-year at the shared cost of such work, since the founders are machine-learning researchers. A full-size later year adds two costs to the shared fixed costs: the research staff at the shared yearly cost of such work, and about {{row:compute_per_year}} for model access, compute and human labels. The suite samples each model many times and every trace is read again by monitors. Years two to five grow into that size at the shared rate. That is about {{row:cost_total}} in all.
- **Reach**: the family's reach for field work is the money spent on it. A running new charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average, so the work counts at that share: {{row:ai_work_dollars}}.
- **Effect**: each dollar of the work is valued as a typical small AI safety project's cut in the risk of an AI catastrophe. That cut comes from Rethink Priorities' cross-cause model, without its backfire step (this model counts its own harms in healthy years), on the shared forecasts of the risk (the Existential Risk Persuasion Tournament, the AI slider). Almost all of the work is against AI that doesn't do what its makers intend. A small share, {{row:ai_misuse_cost_share}}, is against misuse: the practice reviews and stress tests cover the monitors that guard tool-using deployments against harmful cyber actions, which OpenAI says protect against "misuse or misalignment". That share takes the typical cut per dollar for work against misuse, which is far larger for catastrophes the world survives. Deaths are valued like every death on the site. The future lost in an extinction counts only where you count lives that never start.
- **Years**: each cut counts for the site's standard years a change counts, starting about {{row:ai_years_until_effect}} years after the gift. That is the average wait until a dollar is spent, about {{row:spend_mean_wait}} years, plus about {{row:eval_effect_lag}} years from a measurement to a change in the next models. Both waits are discounted.
- **Adjustments**:
  - the share of the work that bears on catastrophes, {{row:catastrophe_relevant_share}}, times its uptake by the companies against a typical project, {{row:eval_uptake_adj}};
  - the share no one else would do, {{row:ai_counterfactual_adj}};
  - the charity's share, by resources, among the outside groups doing the same work, {{row:ai_attribution_share_shared}};
  - the mobiliser's share for the companies that change their training and deployment (their own staff count only there);
  - the site's missing-data discount.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event. A running charity reaches {{row:scale_share_if_running}} of the hoped-for scale. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Side effects**:
- **Staff alumni** (the site's staff-alumni rule, decided 9 December 2026): the people the new charity employs ({{row:fb_staff_people}}, from the programme's spending over {{row:staff_work_year_cost}} a staff work-year and about {{row:fb_staff_years_per_person}} years each, times the running scale) who later do AI-safety work elsewhere. Only what the job adds counts: {{row:fb_staff_share_working}} of their later field work-years (3% to 25%; the family credits 20% of the people a training programme places, and staff are mostly hired from the field already), after about {{row:fb_years_until_effect}} years, valued at this charity's own mix of misuse and misalignment work, not the field's typical mix (staff keep their specialisation; the field's mix gave outliers of +1,000% to +3,700%). Their later work beyond that is their next employer's model's. The route is capped at {{row:alumni_cap_share}} of the result without it (10% to 50%): the capped value is {{row:alumni_value}} years of healthy life against {{row:fb_staff_value_uncapped}} uncapped, so at the best guess the cap binds. The cuts that describe the alumni's work apply (evidence, mobiliser's credit, leverage, missing data, success); the counterfactual row does not, since the uplift share already holds it.
  - a net {{row:unmodelled_benefits_adj}} for good outside catastrophes (reward hacking caught in everyday use, better-informed regulators); false reassurance from a "monitorable" verdict is in its own share ({{row:safety_washing_share}});
  - {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years for findings that make monitorable deployments a little cheaper;
  - {{row:safety_washing_share}} for lending credibility to unsafe releases (safety-washing), the shared figure for evaluation work;
  - {{row:hazard_harm_share}} for what published stress tests teach about evading monitors;
  - {{row:goodhart_harm_share}} for the public suite becoming a training target, so that chains of thought look legible to its monitors without staying faithful to what the model does. Training against a chain-of-thought monitor has produced exactly that, reward hacking with the intent hidden ([Baker et al., 2025](https://arxiv.org/abs/2503.11926)).

### What drives the result

- the chance of an AI catastrophe, the typical cut in the risk per dollar and the years a cut counts (shared);
- the mobiliser's share: how much of the good done when the companies change their own training is credited to the charity that prompted it (shared);
- how far the companies keep their models monitorable because of the outside measurement ({{row:eval_uptake_adj}}, from {{low:eval_uptake_adj}} to {{high:eval_uptake_adj}} times a typical project);
- the small share of the work aimed at misuse ({{row:ai_misuse_cost_share}}, from {{low:ai_misuse_cost_share}} to {{high:ai_misuse_cost_share}}), which the result is very sensitive to;
- the share of the work no one else would do, and the charity's share of the credit;
- the share of the work that bears on catastrophes rather than everyday reward hacking.
- the staff-alumni cap ({{row:alumni_cap_share}}, 10% to 50%): uncapped the route would be +270% of the result without it, so at the best guess the result moves with the cap, not with the share of their later work the job adds or the years until they start.

About one draw in five of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **The sign.** The result is below zero at the best guess, in about 62% of draws: the speed-up harm exceeds the good before the staff alumni route, and the sign is set by the capabilities investment per dollar of the work ({{row:capabilities_dollars_per_dollar}}).
- **Access.** The raw chains of thought of closed models are not public. An outside team can measure open-weight models fully, but for OpenAI's, Anthropic's and Google DeepMind's models it depends on access the companies grant, as METR's does, or on re-checking the companies' own numbers. If the companies refuse, the work shrinks to reviews of what they publish.
- **Whether the companies act on it.** The companies say they value monitorability and already measure it. But OpenAI shipped GPT-6 Astra after its own measure fell, and reasoning in fewer words or in hidden vectors may bring capability gains a company will not give up. The range on uptake runs from a third of a typical project to two and a half times.
- **How much others cover.** The UK AI Security Institute already evaluates monitorability before release for at least one company, and METR reads raw chains of thought in a report meant to repeat. If either makes this a standing series across companies, little of this charity's work is its own.
- **The misuse share.** Monitors that read the chain of thought also guard against people misusing a model for cyber attacks. The model counts {{row:ai_misuse_cost_share}} of the work against misuse. Because a typical dollar against misuse cuts far more of the risk of a survivable catastrophe, this small judgment roughly doubles the result against a share of zero, and its range carries much of the model's spread.
- **Whether the measures hold.** Monitorability metrics are new, and the companies' and academics' measures disagree in what they test. A suite that misses a subtle loss could give false reassurance.
- **The shared forecasts.** The chance of an AI catastrophe and a typical project's cut per dollar together span about a hundredfold. They move every catastrophic-risk model alike.

### What isn't modelled

- **The page's training-research arm**: studies of how changes to training affect monitorability, and model organisms of neuralese. These need a team that trains large models and far more compute. They are left out of the programme and the budget, and would need their own model.
- **Everyday benefits and false reassurance**: reward hacking caught in ordinary use, better-informed regulators, in the side-effect share; a "monitorable" verdict used to justify a deployment it should not is in its own share ({{row:safety_washing_share}}).
- **Harms**: what published stress tests and writing about monitoring teach models and others, and the suite becoming a training target that rewards legible but unfaithful reasoning. These are in the harm shares.
- **Overlap with frontier lab accountability**: counted here only, as above.
- **Founders' and funders' alternatives**: what the founders and the money would otherwise have done is not subtracted, as for every charity on the site. The founders' forgone pay counts as part of the cost when credit by share of resources is on.
- **Staff alumni's later work beyond the job's uplift**: counted only for the counterfactual career uplift the job causes, capped (see how the model works); their later work beyond that is their next employer's model's, and the part of the uncapped value above the cap (+270% of the result without the route at the best guess) is left out, which lowers the result.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template plus the idea rows, as the site's other ideas from this page are. The builder did the research, without a separate research subagent. Preflight passes.

An independent audit (audit-cea, idea models) found in round 1:

- one high: the share of the work aimed at misuse was set to zero with no range, although monitors that read the chain of thought also guard against cyber misuse. It is now a ranged judgment, 1% (0 to 5%), anchored on OpenAI's GPT-6 Astra overview.
- one medium: the nearest existing work was understated. The UK AI Security Institute's four outside monitorability evaluations of GPT-6 Astra, and METR's periodic report, are now described from the sources, and the share of the work no one else would do is lower, 30% (15% to 55%).
- seven lows: an out-of-date simulation, a source for the harm share, a page title, why academic groups share the credit, AVERI not named, this section, and an unverified first-year spending figure. Six are fixed; the seventh, the generated simulation summary, is regenerated with the site's summaries.

Together the fixes raised the result by about half, almost all through the misuse share. Round 2, a scoped verification, found both fixed and no new high or medium finding: the model passed.

A later review of the ways the work could do good or harm found one harm missing: the public suite becoming a training target. It is now its own harm share, about -5% (-15% to 0), anchored on Baker et al. (2025). Audit round 3, a scoped verification, found it sound, with no high or medium finding: the model passes.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); the 9 December 2026 staff-alumni verification round was done.

### Sources

- Coefficient Giving, [Tailwind initiatives: Oversight of CoT monitorability](https://coefficientgiving.org/tailwind/initiatives/#oversight-of-cot-monitorability) (2026). The idea; read from a copy, because the site refuses automated fetches.
- Baker et al., [Monitoring Reasoning Models for Misbehavior and the Risks of Promoting Obfuscation](https://arxiv.org/abs/2503.11926) (2025). Training against a chain-of-thought monitor teaches models to hide their intent.
- Korbak et al., [Chain of Thought Monitorability: A New and Fragile Opportunity for AI Safety](https://arxiv.org/abs/2507.11473) (July 2025). The case for monitoring, and for tracking monitorability.
- Guan et al., [Monitoring Monitorability](https://arxiv.org/abs/2512.18311) (2025); Emmons et al., [A Pragmatic Way to Measure Chain-of-Thought Monitorability](https://arxiv.org/abs/2510.23966) (2025); Chen et al., [Reasoning Models Struggle to Control their Chains of Thought](https://arxiv.org/abs/2603.05706) (2026). The methods the page asks the charity to build on.
- OpenAI, [Open Sourcing Monitorability Evaluations](https://openai.com/safety-alignment/monitorability-evals/) (April 2026), [Investigating the consequences of accidentally grading CoT during RL](https://openai.com/safety-alignment/accidental-cot-grading/) (May 2026), [its post on pacing model development with cyber capabilities](https://openai.com/index/pacing-model-development-cyber-capabilities/) (August 2026, section 'Expanding chain-of-thought monitoring') [Safety overview: GPT-6 Astra](https://openai.com/index/safety-overview-gpt-6-astra) and the [GPT-6 Astra system card](https://deploymentsafety.openai.com/gpt-6-astra) (September 2026, sections 9.2.2.2 and 9.3, the UK AI Security Institute's evaluation). Self-reporting, incidents, a reported drop and an outside evaluation.
- Mallen and Greenblatt, [Anthropic repeatedly accidentally trained against the CoT](https://www.lesswrong.com/posts/K8FxfK9GmJfiAhgcT/anthropic-repeatedly-accidentally-trained-against-the-cot) (April 2026); Shlegeris, [A review of "Investigating the consequences of accidentally grading CoT during RL"](https://blog.redwoodresearch.org/p/openai-cot) (May 2026); Kaufman and Westover, [a critique of the Gemini 4 safety reports](https://www.lesswrong.com/posts/DjfeRMnLdNumtcKbK/gemini-4-safety-reports-don-t-demonstrate-low-loss-of) (November 2026). Outside scrutiny so far.
- METR, [Early work on monitorability evaluations](https://metr.org/blog/2026-01-19-early-work-on-monitorability-evaluations/) (January 2026) and [Frontier Risk Report](https://metr.org/blog/2026-05-19-frontier-risk-report/) (May 2026); Bearman and Davies, [Transparency Disclosures for Chain-of-Thought Monitorability](https://www.iaps.ai/research/transparency-disclosures-for-chain-of-thought-monitorability) (IAPS, November 2026). Existing outside work.
- Karger et al. (2023), [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf), and Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public/blob/main/ccm/interventions/intervention_definitions/xrisk_interventions.py). The shared forecasts and the typical cut per dollar.
- Form 990s of Palisade Research (2024; [ProPublica](https://projects.propublica.org/nonprofits/organizations/931591014)), Redwood Research (2024) and METR (2024). The size of young AI safety nonprofits.
