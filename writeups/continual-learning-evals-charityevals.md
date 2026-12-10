### Summary

This is an idea, not a charity: no one runs it yet. The site's owner proposes it in his list of AI safety project ideas: "today's safety evals assume models stay fixed after evaluation. As labs ship models that keep learning, an eval passed once can stop being true, and nobody measures that drift yet." This model takes it as one programme. A small US team (about {{row:human_staff_fte}} people and AI agents) builds methods for re-evaluating AI systems that change after release, runs the same safety evaluations again and again on systems that keep learning through an automated harness, and proposes to AI companies and AI security institutes when an evaluation must be re-run. Counting a dollar as part of the new charity's first five years' budget, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per $1,000**, from {{low}} to {{high}} on the model's ranges. The result is mostly uncertainty. Most of it comes from the small part of the work that re-checks safeguards against misuse on systems the companies host, which counts for far more per dollar than the rest but is the part others already cover most: the companies that sell fine-tuning check every customer's fine-tuned model for refusals. The pitch also rests on a premise that has not yet arrived: no frontier company was found shipping a model that learns in its weights from use by December 2026.

### What the idea is

The pitch is one line, with no write-up behind it. The problem it names is real:

- **Evaluations measure a fixed checkpoint.** Pacchiardi and twelve co-authors at Cambridge, Oxford, Valencia, MIT, the Future of Life Institute and Stanford ([May 2026](https://cl-eval.github.io/)) argue that "current evaluation practices structurally ignore the behavioural trajectory of a system that continues to learn", and that deployment-time monitors are calibrated on the released checkpoint.
- **Learning can undo safety.** A handful of fine-tuning examples removed the safety training of aligned models ([Qi et al., 2023](https://arxiv.org/abs/2310.03693)), and fine-tuning on a narrow task produced broadly misaligned models ([Betley et al., 2025](https://arxiv.org/abs/2502.17424)).
- **Deployed behaviour already drifts.** The behaviour of the "same" deployed chat model changed markedly within months ([Chen, Zaharia and Zou, 2023](https://arxiv.org/abs/2307.09009)).

**What continual learning exists by December 2026.** Deployed systems already change after release in weaker ways: memory across sessions, learned skills and retrieval, customer fine-tuning services, and frequent silent updates of the model behind a name. The academic paper above calls learning in the weights after release "under research", and no frontier company was found shipping it. Smaller firms sell retraining pipelines that turn production data into new training data. So part of the work has a problem to measure now (memory, skills, fine-tuning, updates), and the larger part pays off only if weight-level learning ships within the years counted.

**The programme modelled.** A US team built around an automated evaluation harness: a founder who leads, an engineer who builds the harness in the first year, and at full size about {{row:human_staff_fte}} people in all, whose time is counted at fair pay, with AI agents doing {{row:agent_share}} of a work plan that would take about {{row:work_plan_fte}} people by hand. The agents run the learning simulations and the evaluation suites; people design the measures and the triggers, review the agents' findings, fix the harness and talk to the companies. It:

1. simulates learning on open-weight models (fine-tuning on streams of realistic user and task data, growing memory and skill libraries) and re-runs a fixed set of safety evaluations after each step: refusals of dangerous requests, dangerous-capability probes, tests of deception and reward hacking;
2. tracks deployed systems with memory and frequent updates through their public interfaces;
3. designs measures of drift and tests of when an evaluation stops holding;
4. proposes re-evaluation triggers to companies and AI security institutes, and publishes measures and triggers rather than attack data.

**Is it true that nobody measures that drift?** For drift in dispositions, mostly; for misuse safeguards on fine-tuned models, no. No one was found who measures safety drift as a standing service. But:

1. the academic group above has set out how to evaluate trajectories (a framework, not a measurement);
2. the companies re-evaluate their own models at each release, and their safety frameworks call for re-evaluation after significant changes; once they ship learning in the weights, they will re-run their own suites;
3. academic papers have measured drift one at a time;
4. the AI security institutes test before release, not after.
5. the companies that sell fine-tuning check every customer's fine-tuned model before it can be used: OpenAI runs a refusal evaluation on each fine-tune (its [developer forum](https://community.openai.com/t/fine-tuning-safety-evaluation-error/1362213) shows jobs failing on "moderation eval refusals_v3"), and Microsoft's Azure OpenAI runs [safety evaluations of fine-tuned models](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/fine-tuning-safety-evaluation) with thresholds customers can't change. Commercial red-teaming firms sell continuous safety testing, and a large research literature measures how fine-tuning lowers safety ([Fraser et al., 2025](https://arxiv.org/abs/2506.17209)).

So the model splits the work in two. Of the misuse part, the share no one else would do is {{row:ai_misuse_counterfactual_adj}}: what is left there is updates and learning on the job, which the per-fine-tune checks don't cover (drift in a user's own memory counts at the misalignment cut, since an attacker can cause it on purpose). Of the misalignment part it is {{row:ai_misalignment_counterfactual_adj}}. Weighted by value, that is {{row:ai_counterfactual_adj}}. The charity shares the credit with outside groups by what each spends on the question (our estimates, about $1.2 million a year against the charity's {{row:later_year_budget}}), a share of {{row:ai_attribution_share_shared}}.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Companies re-evaluate or roll back systems whose dispositions drift, and write re-evaluation triggers into their frameworks | modelled | 4% | the owner's own reason; misalignment cut |
| Safeguards against misuse re-checked on hosted systems: refusals worn away or dangerous capability gained through fine-tuning, updates or learning are caught | modelled | 26% | about 8% of the work at the misuse cut, which is far larger per dollar; its own, lower counterfactual |
| AI security institutes add post-release re-testing | modelled | under 1% | inside the same uptake judgment |
| Re-evaluation written into rules | left out | 2% | no measure proposed; about +5% |
| Everyday regressions caught (sycophancy, memory leaking between users) | in a catch-all | 2% | about +5%, in the benefits share |
| False assurance from a short window without drift | own row | 1% | {{row:safety_washing_share}}, the shared safety-washing share |
| Speed-up: tools that make learning after release look safe | in a catch-all | 1% | modelled: {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years |
| Attack recipes: which learning data wears safeguards away fastest | in a catch-all | 1% | in the hazard share |
| Other evaluators reuse the published suites and triggers | in a catch-all | 1% | about +4% beyond uptake, in the benefits share |
| Information value: the field learns where drift is large and where small | in a catch-all | 1% | about +3%, in the benefits share |
| Goodhart: companies train to the published suites | in a catch-all | under 1% | about −1%, netted in the benefits share |
| Being ready before weight-level learning ships (timing) | ruled out | — | the same change as the company route; timing is in the learning share and the wait |
| Version: weight-level continual learning only | ruled out | — | lower per dollar in the years counted, since it ships late or not at all |
| Version: a methods-only research group | ruled out | — | about half the uptake; the academic framework exists, and the pitch asks for measurement |
| Version: a safeguard-drift monitor for hosted systems, misuse tests only | ruled out here, modelled as an alternative idea | — | about seven times this model's result on the shared figures; modelled as its own idea, [the safeguard-drift monitor](/safeguard-drift-monitor), and an alternative to this one: one or the other would be founded, never both |
| Version: screening fine-tuned open-weight derivatives on model hubs | ruled out | — | below the modelled version: open-weight safeguards can be removed on purpose for cents, so screening catches only accidental removal |
| Staff who go on to other AI-safety jobs | modelled | 23% | counted by the site's rule for staff alumni: only the extra field work the job causes ({{row:fb_staff_share_working}} of their later work-years, 3% to 25%), at this model's own mix of work and capped at {{row:alumni_cap_share}} of the result without it |

**The version modelled.** Measurement of systems that change after release in every way they change now, and in their weights when that ships. Waiting for weight-level learning alone would leave most of the five years with nothing to measure.

**The misuse-only version is a separate idea, an alternative to this one.** A version that monitors only misuse safeguards on hosted systems scores higher on this site's figures: about seven times this model's result (about thirteen times if this plan's misuse share is at its low end, three times at its high end). We model it as its own idea, [the safeguard-drift monitor](/safeguard-drift-monitor), with its own write-up. The two are alternatives: they would not both be founded, and their results are not added. The reason the monitor scores higher is no feature of the idea: this plan puts 8% of its work at the misuse cut, which per dollar is far larger on the shared figures (Rethink Priorities' typical misuse project cuts survivable catastrophes about 450 times more per dollar than its misalignment one), and the monitor puts about 90% there. The monitor's own judgments (a lower catastrophe-relevant share, more harm from published findings) lower it only a little. This model keeps to the owner's pitch, drift in every kind of safety evaluation. Screening fine-tuned open-weight models on model hubs is ruled out: anyone can remove an open model's safeguards on purpose for cents ([Qi et al., 2023](https://arxiv.org/abs/2310.03693)), so finding accidental removal changes little.

**A conflict of interest, said plainly.** The site's owner proposes this idea and runs the site that models it; a model that scores his own pitch below a variant he did not propose is the safeguard here: the variant is modelled in full (not left out as "not his idea"), the two are shown side by side, and the figures that are his planning assumptions are labelled as such in the table below.

**Counting each change once, and the ceiling.** The company, security-institute and safeguard routes end in the same change, fewer systems in use that have drifted out of the safety their evaluation showed. The first two sit inside one uptake judgment; the safeguard route is a share of the same spending at its own cut, not added on top. The sum values the charity's own spending at a typical small AI-safety project's cut, scaled down by relevance, the learning share, uptake, counterfactual and credit, net of the harms: a vanishing share of the risk at stake.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years, the site's shared span for ideas. The budget is built from the plan, not from the shared figures for a two-founder charity: the founder and an engineer at fair pay ({{row:salary_fair}} a person-year, from the median pay of research scientists plus employer costs; founders' own time counts at that value), administration, and compute. Year one is {{row:budget_year_1}}. At full size the people ({{row:human_staff_fte}}), the agents ({{row:agent_work_years}} work-years at {{row:agent_cost_per_agent_year}}), GPU-hours ({{row:gpu_hours_per_year}} at {{row:gpu_price}}), queries to closed systems ({{row:queries_per_year}}) and a graded sample of what the agents find ({{row:labelling_per_year}}) come to about {{row:later_year_budget}} a year in years two to five, after the shared growth into full size: about {{row:cost_total}} in all (the earlier plan, two founders and 3.5 research staff at the shared cost of a catastrophic-risk work-year plus $200,000 for compute, was $5.1 million). Automation is not free: the agents, their review ({{row:review_share}} of the hand-work time) and the graded sample are costs, and the range of the automated share, {{low:agent_share}} to {{high:agent_share}}, includes a mostly manual harness.
- **Reach**: the family's reach for field work is the money spent on it. A running new charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average: {{row:ai_work_dollars}}.
- **Effect**: each dollar is valued as a typical small AI safety project's cut in the risk of an AI catastrophe (Rethink Priorities' cross-cause model, without its backfire step: the model counts its own harms in healthy years, on the shared forecasts). {{row:ai_misuse_cost_share}} of the work re-checks safeguards against misuse and dangerous capabilities on systems the companies host, the family's misuse examples, and takes the misuse cut. That share is counted from the work plan: the half role on closed systems and the open-weight runs that set their triggers, about two thirds of those tests on misuse. The rest takes the misalignment cut, including refusal drift on open-weight models, which adds nothing an attacker can't do on purpose.
- **Years**: each cut counts for the site's standard years, starting about {{row:ai_years_until_effect}} years after the gift: the average wait until a dollar is spent, about {{row:spend_mean_wait}} years, plus about {{row:eval_effect_lag}} years from a finding to a change. Both waits are discounted.
- **Adjustments**:
  - the share of the work that bears on catastrophes, {{row:catastrophe_relevant_share}};
  - the share of its value that holds given how far systems learn in the years counted: {{row:learning_deployed_share}} for the misalignment part, which waits mostly for learning in the weights, and {{row:misuse_learning_deployed_share}} for the misuse part, since hosted systems already change through fine-tuning, memory and updates;
  - uptake against a typical project, {{row:eval_uptake_adj}};
  - the share no one else would do, {{row:ai_misuse_counterfactual_adj}} for the misuse part and {{row:ai_misalignment_counterfactual_adj}} for the rest, {{row:ai_counterfactual_adj}} weighted by value; and the charity's share of the credit, {{row:ai_attribution_share_shared}};
  - the mobiliser's share for the companies that re-evaluate or roll back; the site's missing-data discount.
- **Success**: the charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale; the success step is {{row:success_adj}}.
- **Side effects**: a net {{row:unmodelled_benefits_adj}} for everyday regressions caught, others reusing the suites and what the field learns, less companies training to the suites (false assurance is in its own share, {{row:safety_washing_share}}); {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years for tools that make learning after release look safe, so it ships sooner; {{row:hazard_harm_share}} for attack recipes.

**Whose figures these are.** The owner's planning assumptions and the evidenced ones, so a reader can tell them apart:

| Figure | Source | Kind |
|---|---|---|
| The idea (drift in every kind of safety evaluation) and the plan of an automated harness | the owner | planning assumption |
| People paid at fair rates, founders' time included | BLS median pay for research scientists plus employer costs | evidenced (the staffing is ours) |
| Agents do {{row:agent_share}} of the work plan | METR's time-horizon trend and RE-Bench for the direction; the figure is ours | judgment, range includes mostly manual |
| Review and error-correction time {{row:review_share}} of hand-work | none | judgment, no anchor |
| Compute: GPU price, token prices | Lambda and Anthropic price lists (December 2026) | evidenced prices; hours and tokens are judgment |
| Uptake {{row:eval_uptake_adj}}, the chance the premise arrives {{row:learning_deployed_share}} | no committed user; two comparables above | judgment, no anchor |
| Survival and the new charity's growth | shared figures; no evidence found by team size or burn | shared |
| What a typical dollar cuts in the risk | Rethink Priorities' presets | shared, placeholders by its own account |

**Staff who move on.** The people the new charity employs (about {{row:fb_staff_people}} over the five years, from the lead, the build engineer and the human staff, counted directly from the model's team) may later do AI-safety work elsewhere. Only the extra field work the job causes beyond what they would do anyway is counted ({{row:fb_staff_share_working}} of their later work-years, 3% to 25%, below the share a fellowship's alumni show, because staff are hired from the field), after a wait of about {{row:fb_years_until_effect}} years, and valued at this model's own mix of misuse and misalignment work, not the field's: staff keep their specialisation, and the field's mix would make misalignment alumni worth many times their own work. The rest of their later work is their next employer's, counted in that employer's model. The route is capped at {{row:alumni_cap_share}} of the value of the model's other routes (10% to 50%): the owner's decision of 9 December 2026 is to count staff alumni only at a small cap.

### What drives the result

- the chance of an AI catastrophe, the typical cuts in the risk per dollar (above all the misuse one) and the years a cut counts (shared);
- the mobiliser's share (shared);
- uptake against a typical project ({{row:eval_uptake_adj}}, from {{low:eval_uptake_adj}} to {{high:eval_uptake_adj}});
- the share of the work that re-checks misuse safeguards ({{row:ai_misuse_cost_share}}, from {{low:ai_misuse_cost_share}} to {{high:ai_misuse_cost_share}}), which carries most of the value;
- the share of the misuse part no one else would do ({{row:ai_misuse_counterfactual_adj}}, from {{low:ai_misuse_counterfactual_adj}} to {{high:ai_misuse_counterfactual_adj}});
- how soon deployed systems learn in their weights ({{row:learning_deployed_share}}, from {{low:learning_deployed_share}} to {{high:learning_deployed_share}});
- the charity's share of the credit.

About one draw in five of the simulation is zero: the new charity closes.

The staff alumni route is capped; the cap binds at the defaults, so its size is set by the cap ({{row:alumni_cap_share}}, 10% to 50%) more than by the uplift share.

### Biggest uncertainties

- **The misuse share.** Counted from the work plan, about 8% of the work re-checks misuse safeguards on hosted systems, on surfaces shared across users (customer fine-tunes served to others, updates, learning in the weights). Because a typical dollar against misuse cuts far more of the risk of a survivable catastrophe, this one judgment carries most of the result, and how much of that part the providers' own checks already cover is nearly as important.
- **Whether the premise arrives.** If no frontier system learns in its weights after release within the five years, the work measures memory, fine-tuning and updates, which matter less, and prepares for a change that comes later.
- **Whether outsiders can measure it.** An outsider sees closed systems only through their interfaces. If learning is per-user, every user's system differs and no one outside sees the trajectory.
- **Uptake, which has no committed user.** The {{row:eval_uptake_adj}} against a typical project is a judgment with no anchor for its value: no company or institute has said it would use drift measures. It is bounded by two comparables: the UK AI Security Institute and the US CAISI test frontier systems' safeguards with Anthropic's and OpenAI's in-depth model access and work with them on fixes (the closest case of outside safeguard testing entering companies' practice, but with access this charity would not have); and Anthropic's 2025 postmortem of three bugs that degraded its answers, found by users, fixed over about six weeks, after which the company said it would run quality evaluations continuously itself (the company answers, then takes the measurement in-house). Newer work lowered it from 0.9: Anthropic's automated red-teaming system Anvil vets safeguards in-house ([12 November 2026](https://safeguards.anthropic.com/2026/automated-red-teaming/), fetched 9 December 2026) and the AI Evaluator Forum asks for embedded evaluators with privileged access ([IBTimes, 18 September 2026 letter](https://www.ibtimes.com/more-100-ai-experts-sign-letter-saying-that-openai-anthropic-need-independent-ai-safety-3807628), not fetched). The range is {{low:eval_uptake_adj}} to {{high:eval_uptake_adj}}; the misuse counterfactual share is lowered to {{row:ai_misuse_counterfactual_adj}} in step with the monitor idea.
- **Whether companies would do it themselves.** A company that ships learning in the weights controls every update and will re-run its own suite; the outside measure matters most where it would not.
- **The shared forecasts.** The chance of an AI catastrophe and a typical project's cut per dollar span about a hundredfold, and move every catastrophic-risk model alike.

### What isn't modelled

- **Re-evaluation written into rules** (about +5%): no measure is proposed.
- **Everyday regressions, others reusing the suites, information value and companies training to the suites**: in the side-effect share; false assurance has its own share ({{row:safety_washing_share}}).
- **Harms**: attack recipes, in the harm share; the speed-up is a modelled chain in healthy years.
- **The misuse-only safeguard-drift monitor**: an alternative idea, modelled on its own page; not added here (about seven times this result).
- **Founders' and funders' alternatives**: not subtracted, as for every charity on the site.
- **Staff who go on to other AI-safety jobs** are counted only for the extra field work the job causes; the rest of their later work is credited to their next employers' models, not here.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template plus the idea rows, with the same structure as the site's other evaluation ideas. The builder did the research, without a separate research subagent, as this run could not start one. Preflight passes.

Reworked on 9 December 2026 to the owner's new plan: the team is now an automated evaluation harness with people at fair pay (was two founders and 3.5 research staff at the shared cost of a work-year, with $200,000 for compute), which lowers the five-year cost from $5.1 million to {{row:cost_total}} and moves the result little, since the model values a dollar of work; the uptake now states its basis; the misuse-only version is modelled as its own idea and an alternative; independent audit pending.

Round 1 of the independent audit (a separate reviewer, audit-cea) found three high, one medium and four low problems, now fixed. (1) The misuse share, which carries most of the result, had no counted basis and counted refusal drift on open-weight models at the misuse cut; it is now counted from the work plan, {{row:ai_misuse_cost_share}}, with open-weight refusal drift at the misalignment cut. (2) The misuse part took the whole programme's counterfactual, though the providers already check every fine-tune; it now has its own, {{row:ai_misuse_counterfactual_adj}}, and, because hosted systems change now, its own deployment share, {{row:misuse_learning_deployed_share}}. (3) A misuse-only version and a model-hub screening version were not listed; both are now sized and ruled out, with the reasons above. (4) The summary now says the result is mostly uncertainty. The lows: cost rows sourced (a GPU price list, a young AI safety nonprofit's accounts), the drift paper named only for what it shows, three small routes added to the side-effect share, and the simulation re-run. Together they lower the result by more than half. 

Round 2 (a scoped check of these fixes, by an independent reviewer) found two medium and two low problems, now fixed. (1) The page gave reasons for not modelling the misuse-only version that do not hold once sized (the providers' own checks were already priced in its quick estimate, and its uptake was unsized); it now says plainly that the version scores higher on the site's figures, about seven times and still twice at the low end of uptake, and is not modelled because this is the owner's idea. (2) Drift in a user's own memory was counted at the misuse cut, though an attacker can shape his own memory on purpose, the same reason open-weight refusal drift counts at the misalignment cut; it now counts there too, and the misuse share is {{row:ai_misuse_cost_share}} (was 10%), lowering the result by about a sixth. Lows: a red-teaming firm's page that no longer loads is no longer cited, and the simulation is re-run.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); verification audit pending.

### Sources

- The owner's list of AI safety project ideas, on the [Ideas page](https://charityevals.org/ideas) (2026). The idea.
- Pacchiardi et al., [Continual Learning Requires Evaluating Trajectories](https://cl-eval.github.io/) (2026). The gap, and the closest existing work.
- Qi et al., [Fine-tuning Aligned Language Models Compromises Safety](https://arxiv.org/abs/2310.03693) (2023); Betley et al., [Emergent Misalignment](https://arxiv.org/abs/2502.17424) (2025); Chen, Zaharia and Zou, [How is ChatGPT's behavior changing over time?](https://arxiv.org/abs/2307.09009) (2023). How learning and updates change safety.
- Karger et al. (2023), [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf), and Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public/blob/main/ccm/interventions/intervention_definitions/xrisk_interventions.py). The shared forecasts and the typical cut per dollar.
- OpenAI Developer Community, [Fine-tuning safety evaluation error](https://community.openai.com/t/fine-tuning-safety-evaluation-error/1362213) (2025); Microsoft Learn, [Safety evaluation for fine-tuning](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/fine-tuning-safety-evaluation); Fraser et al., [Fine-Tuning Lowers Safety and Disrupts Evaluation Consistency](https://arxiv.org/abs/2506.17209) (2025). Existing checks of fine-tuned models.
- Form 990 of Palisade Research (2024; [ProPublica](https://projects.propublica.org/nonprofits/organizations/931591014)). The size of a young AI safety nonprofit.
- Lambda, [GPU cloud pricing](https://lambda.ai/pricing) (December 2026). The cost of compute.
