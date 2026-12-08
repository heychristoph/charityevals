### Summary

This is an idea, not a charity: no one runs it yet. The site's owner proposes it in his list of AI safety project ideas: "today's safety evals assume models stay fixed after evaluation. As labs ship models that keep learning, an eval passed once can stop being true, and nobody measures that drift yet." This model takes it as one programme. A small US team builds methods for re-evaluating AI systems that change after release, runs the same safety evaluations again and again on systems that keep learning, and proposes to AI companies and AI security institutes when an evaluation must be re-run. Counting a dollar as part of the new charity's first five years' budget, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per $1,000**, from {{low}} to {{high}} on the model's ranges. The result is mostly uncertainty. Most of it comes from the part of the work that re-checks safeguards against misuse, which counts for far more per dollar than the rest. The pitch also rests on a premise that has not yet arrived: no frontier company was found shipping a model that learns in its weights from use by December 2026.

### What the idea is

The pitch is one line, with no write-up behind it. The problem it names is real:

- **Evaluations measure a fixed checkpoint.** Pacchiardi and twelve co-authors at Cambridge, Oxford, Valencia, MIT, the Future of Life Institute and Stanford ([May 2026](https://cl-eval.github.io/)) argue that "current evaluation practices structurally ignore the behavioural trajectory of a system that continues to learn", and that deployment-time monitors are calibrated on the released checkpoint.
- **Learning can undo safety.** A handful of fine-tuning examples removed the safety training of aligned models ([Qi et al., 2023](https://arxiv.org/abs/2310.03693)), and fine-tuning on a narrow task produced broadly misaligned models ([Betley et al., 2025](https://arxiv.org/abs/2502.17424)).
- **Deployed behaviour already drifts.** The behaviour of the "same" deployed chat model changed markedly within months ([Chen, Zaharia and Zou, 2023](https://arxiv.org/abs/2307.09009)).

**What continual learning exists by December 2026.** Deployed systems already change after release in weaker ways: memory across sessions, learned skills and retrieval, customer fine-tuning services, and frequent silent updates of the model behind a name. The academic paper above calls learning in the weights after release "under research", and no frontier company was found shipping it. Smaller firms sell retraining pipelines that turn production data into new training data. So part of the work has a problem to measure now (memory, skills, fine-tuning, updates), and the larger part pays off only if weight-level learning ships within the years counted.

**The programme modelled.** A US team of two founders and, at full size, about {{row:research_staff}} research staff. It:

1. simulates learning on open-weight models (fine-tuning on streams of realistic user and task data, growing memory and skill libraries) and re-runs a fixed set of safety evaluations after each step: refusals of dangerous requests, dangerous-capability probes, tests of deception and reward hacking;
2. tracks deployed systems with memory and frequent updates through their public interfaces;
3. designs measures of drift and tests of when an evaluation stops holding;
4. proposes re-evaluation triggers to companies and AI security institutes, and publishes measures and triggers rather than attack data.

**Is it true that nobody measures that drift?** Mostly. No one was found who measures safety drift as a standing service. But:

1. the academic group above has set out how to evaluate trajectories (a framework, not a measurement);
2. the companies re-evaluate their own models at each release, and their safety frameworks call for re-evaluation after significant changes; once they ship learning in the weights, they will re-run their own suites;
3. academic papers have measured drift one at a time;
4. the AI security institutes test before release, not after.
5. companies that sell fine-tuning screen customers' training data and re-check fine-tuned models, which covers part of the drift customers cause.

So the model counts {{row:ai_counterfactual_adj}} of the work as the charity's own, and shares the credit with outside groups by what each spends on the question (our estimates, about $1.2 million a year against the charity's {{row:later_year_budget}}), a share of {{row:ai_attribution_share_shared}}.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Companies re-evaluate or roll back systems whose dispositions drift, and write re-evaluation triggers into their frameworks | modelled | 3% | the owner's own reason; misalignment cut |
| Safeguards against misuse re-checked: refusals worn away or dangerous capability learned on the job are caught | modelled | 42% | a fifth of the work at the misuse cut, which is far larger per dollar |
| AI security institutes add post-release re-testing | modelled | under 1% | inside the same uptake judgment |
| Re-evaluation written into rules | left out | 2% | no measure proposed; about +5% |
| Everyday regressions caught (sycophancy, memory leaking between users) | in a catch-all | 4% | about +8%, in the benefits share |
| False assurance from a short window without drift | in a catch-all | 1% | about −3%, netted in the benefits share |
| Speed-up: tools that make learning after release look safe | in a catch-all | 2% | in the speed-up share |
| Attack recipes: which learning data wears safeguards away fastest | in a catch-all | 1% | in the hazard share |
| Being ready before weight-level learning ships (timing) | ruled out | — | the same change as the company route; timing is in the learning share and the wait |
| Version: weight-level continual learning only | ruled out | — | lower per dollar in the years counted, since it ships late or not at all |
| Version: a methods-only research group | ruled out | — | about half the uptake; the academic framework exists, and the pitch asks for measurement |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | 45% | about +100% by a quick estimate, but no charity model of an AI-safety research organisation counts staff alumni, so it waits for a family rule (template proposal 2026-12-03-catastrophic-risk-staff-alumni) |

**The version modelled.** Measurement of systems that change after release in every way they change now, and in their weights when that ships. Waiting for weight-level learning alone would leave most of the five years with nothing to measure.

**Counting each change once, and the ceiling.** The company, security-institute and safeguard routes end in the same change, fewer systems in use that have drifted out of the safety their evaluation showed. The first two sit inside one uptake judgment; the safeguard route is a share of the same spending at its own cut, not added on top. The sum values the charity's own spending at a typical small AI-safety project's cut, scaled down by relevance, the learning share, uptake, counterfactual and credit, net of the harms: a vanishing share of the risk at stake.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years, the site's shared span for ideas. Year one is {{row:budget_year_1}}: the shared first-year budget of a new charity plus about one research work-year at the shared cost of such work. A full-size later year adds the research staff at that cost and about {{row:compute_per_year}} for compute to the shared fixed costs. Years two to five grow into that size at the shared rate: about {{row:cost_total}} in all.
- **Reach**: the family's reach for field work is the money spent on it. A running new charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average: {{row:ai_work_dollars}}.
- **Effect**: each dollar is valued as a typical small AI safety project's cut in the risk of an AI catastrophe (Rethink Priorities' cross-cause model, its chance of backfiring included, on the shared forecasts). {{row:ai_misuse_cost_share}} of the work re-checks safeguards against misuse and dangerous capabilities, the family's misuse examples, and takes the misuse cut; the rest, dispositions drifting, takes the misalignment cut.
- **Years**: each cut counts for the site's standard years, starting about {{row:ai_years_until_effect}} years after the gift: the average wait until a dollar is spent, about {{row:spend_mean_wait}} years, plus about {{row:eval_effect_lag}} years from a finding to a change. Both waits are discounted.
- **Adjustments**:
  - the share of the work that bears on catastrophes, {{row:catastrophe_relevant_share}};
  - the share of its value that holds given how far deployed systems learn in the years counted, {{row:learning_deployed_share}};
  - uptake against a typical project, {{row:eval_uptake_adj}};
  - the share no one else would do, {{row:ai_counterfactual_adj}}, and the charity's share of the credit, {{row:ai_attribution_share_shared}};
  - the mobiliser's share for the companies that re-evaluate or roll back; the site's missing-data discount.
- **Success**: the charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale; the success step is {{row:success_adj}}.
- **Side effects**: a net {{row:unmodelled_benefits_adj}} for everyday regressions caught, less false assurance; {{row:speedup_harm_share}} for tools that make learning after release look safe, so it ships sooner; {{row:hazard_harm_share}} for attack recipes.

### What drives the result

- the chance of an AI catastrophe, the typical cuts in the risk per dollar (above all the misuse one) and the years a cut counts (shared);
- the mobiliser's share (shared);
- uptake against a typical project ({{row:eval_uptake_adj}}, from {{low:eval_uptake_adj}} to {{high:eval_uptake_adj}});
- the share of the work that re-checks misuse safeguards ({{row:ai_misuse_cost_share}}, from {{low:ai_misuse_cost_share}} to {{high:ai_misuse_cost_share}}), which carries most of the value;
- how soon deployed systems learn in their weights ({{row:learning_deployed_share}}, from {{low:learning_deployed_share}} to {{high:learning_deployed_share}});
- the share no one else would do, and the charity's share of the credit.

About one draw in five of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **The misuse share.** The pitch says "safety evals", and the companies' published safety evaluations are mostly of weapons and cyber capabilities, so a fifth of the work re-checking misuse safeguards is a best guess. Because a typical dollar against misuse cuts far more of the risk of a survivable catastrophe, this one judgment carries most of the result.
- **Whether the premise arrives.** If no frontier system learns in its weights after release within the five years, the work measures memory, fine-tuning and updates, which matter less, and prepares for a change that comes later.
- **Whether outsiders can measure it.** An outsider sees closed systems only through their interfaces. If learning is per-user, every user's system differs and no one outside sees the trajectory.
- **Whether companies would do it themselves.** A company that ships learning in the weights controls every update and will re-run its own suite; the outside measure matters most where it would not.
- **The shared forecasts.** The chance of an AI catastrophe and a typical project's cut per dollar span about a hundredfold, and move every catastrophic-risk model alike.

### What isn't modelled

- **Re-evaluation written into rules** (about +5%): no measure is proposed.
- **Everyday regressions and false assurance**: in the side-effect share.
- **Harms**: speed-up and attack recipes, in the harm shares.
- **Founders' and funders' alternatives**: not subtracted, as for every charity on the site.
- **Staff who go on to other AI-safety jobs** (about +100% by a quick estimate): left out, because no charity model of an AI-safety research organisation counts them yet; a template proposal would count them in every model of the family at once.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template plus the idea rows, with the same structure as the site's other evaluation ideas. The builder did the research, without a separate research subagent, as this run could not start one. Preflight passes. The independent audit by a separate reviewer has not been run yet.

### Sources

- The owner's list of AI safety project ideas, on the [Ideas page](https://charityevals.org/ideas) (2026). The idea.
- Pacchiardi et al., [Continual Learning Requires Evaluating Trajectories](https://cl-eval.github.io/) (2026). The gap, and the closest existing work.
- Qi et al., [Fine-tuning Aligned Language Models Compromises Safety](https://arxiv.org/abs/2310.03693) (2023); Betley et al., [Emergent Misalignment](https://arxiv.org/abs/2502.17424) (2025); Chen, Zaharia and Zou, [How is ChatGPT's behavior changing over time?](https://arxiv.org/abs/2307.09009) (2023). How learning and updates change safety.
- Karger et al. (2023), [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf), and Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public/blob/main/ccm/interventions/intervention_definitions/xrisk_interventions.py). The shared forecasts and the typical cut per dollar.
- Form 990s of Palisade Research (2024; [ProPublica](https://projects.propublica.org/nonprofits/organizations/931591014)) and Redwood Research (2024). The size of young AI safety nonprofits.
