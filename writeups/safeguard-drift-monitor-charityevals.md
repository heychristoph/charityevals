### Summary

This is an idea, not a charity: no one runs it yet. It is the misuse-only version of the site's owner's idea of measuring how far AI systems that change after release drift from the safety evaluations they passed, and it is modelled as its own idea because the model of the owner's version found that this narrower one scores higher. A small US team (about {{row:human_staff_fte}} people and AI agents) tests the safeguards of AI systems the companies host, from outside, every day and after every update: refusals of dangerous requests and non-hazardous proxies for dangerous knowledge, on the released systems and on fine-tuned versions it makes through the providers' own fine-tuning services. It compares each release with the last and tells the providers' safety teams first, the public after. Counting a dollar as part of the new charity's first five years' budget (about {{row:cost_total}}), with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per $1,000**, from {{low}} to {{high}} on the model's ranges. **This idea and the owner's continual-learning idea are alternatives:** one or the other would be founded, and their results are not added. The result is mostly uncertainty, and mostly one shared figure: what a typical small dollar against misuse cuts in the risk of a survivable catastrophe, which Rethink Priorities' model puts about 450 times above its figure against misalignment.

### What the idea is

The owner's pitch is that safety evaluations assume models stay fixed after evaluation, and that nobody measures the drift once they change. The [continual-learning evaluations idea](/continual-learning-evals) takes that in every kind of evaluation (dispositions such as deception, memory, learned skills, learning in the weights). Its own model found that almost all of its value comes from the small part of its work, about 8%, that re-checks misuse safeguards on hosted systems, because on this site's shared figures a typical dollar against misuse cuts far more of the risk than a dollar against misalignment. This idea is that part alone.

**The problem is real now, with no premise to wait for.** Hosted systems change after release without learning in their weights:
- the model behind a name is updated every few months, and the "same" chat model changed markedly within months ([Chen, Zaharia and Zou, 2023](https://arxiv.org/abs/2307.09009));
- in August and September 2025 three infrastructure bugs degraded Claude's answers for weeks; users reported it first, and the reports were "hard to tell apart from normal variation" ([Anthropic's postmortem](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues));
- customers fine-tune closed models through the companies' services, and a few examples can remove safety training ([Qi et al., 2023](https://arxiv.org/abs/2310.03693));
- safeguards differ between releases: the UK AI Security Institute found universal jailbreaks in every system it tested, and about 40 times more expert effort to break a model's biological-misuse safeguards than another released six months earlier ([Frontier AI Trends Report](https://www.aisi.gov.uk/blog/5-key-findings-from-our-first-frontier-ai-trends-report)).

**The programme modelled.** A US team built around an automated harness: a founder who leads and writes the reports, an engineer who builds the harness in year one, and at full size about {{row:human_staff_fte}} people in all, at fair pay, with agents doing {{row:agent_share}} of a work plan that would take about {{row:work_plan_fte}} people by hand. It:
1. runs a fixed set of refusal and dangerous-capability-proxy tests (non-hazardous tests of dangerous knowledge, in the style of public benchmarks) on about a dozen hosted systems each day, through their public interfaces, and flags changes beyond sampling noise;
2. makes test fine-tunes through the providers' fine-tuning services (harmless training data of the kinds customers use) and checks whether the result is still safe and whether the provider's own check caught a harmful one;
3. compares each release with the last, with a few open-weight reference models to tell noise from change;
4. reports to the providers' safety teams first and publishes rates and categories, never prompts or fine-tuning data.

**Is it true that nobody does this?** Not entirely, and the model prices the overlap:
1. OpenAI runs a refusal evaluation on every fine-tune ([its developer forum](https://community.openai.com/t/fine-tuning-safety-evaluation-error/1362213) shows jobs failing on "moderation eval refusals_v3"), and Microsoft's Azure OpenAI runs [safety evaluations of fine-tuned models](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/fine-tuning-safety-evaluation) with thresholds customers can't change;
2. the companies re-test their own models at each release, and after its 2025 bugs Anthropic said it would "run quality evaluations continuously on production systems";
3. the UK AI Security Institute and the US CAISI test safeguards with Anthropic and OpenAI, with access an outsider lacks;
4. a large research literature measures how fine-tuning lowers safety ([Fraser et al., 2025](https://arxiv.org/abs/2506.17209));
5. Anthropic's automated red-teaming system Anvil finds stronger jailbreaks than its human red-teamers and is used to vet safeguards before deployment ([Anthropic, 12 November 2026](https://safeguards.anthropic.com/2026/automated-red-teaming/), fetched 9 December 2026); the post says its strongest jailbreaks are not seen in real traffic;
6. the AI Evaluator Forum's open letter of 18 September 2026 asks for embedded evaluators with access comparable to senior employees ([IBTimes report](https://www.ibtimes.com/more-100-ai-experts-sign-letter-saying-that-openai-anthropic-need-independent-ai-safety-3807628), searched 9 December 2026), which an API-only monitor lacks; the UK AI Security Institute reportedly found universal jailbreaks in GPT-5.6 Sol and OpenAI says it fixed them ([secondary report](https://aiweekly.co/fr/alerts/openai-laisi-dcouvre-des-jailbreaks-universels-dans-gpt-56), searched 9 December 2026, not fetched).

So the share of this work no one else would do is {{row:ai_misuse_counterfactual_adj}} (from {{low:ai_misuse_counterfactual_adj}} to {{high:ai_misuse_counterfactual_adj}}), the same as the sibling idea takes for the same part; it is lower than before because of items 5 and 6, which also lower the uptake ({{row:eval_uptake_adj}}, from {{low:eval_uptake_adj}} to {{high:eval_uptake_adj}}). The charity shares the credit with outside groups by what each spends on the question, a share of {{row:ai_attribution_share_shared}}.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by quick estimates):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Providers patch or roll back updates and fine-tuning paths that wore safeguards away, after the monitor's reports | modelled | about 90% | the idea's own reason; the misuse cut |
| AI security institutes add post-release safeguard re-testing | modelled | about 1% | inside the same uptake judgment |
| Re-testing after updates written into rules | left out | 2% | no measure proposed; about +5% |
| Other evaluators reuse the test sets and the map of what breaks safeguards | in a catch-all | 2% | about +4% beyond uptake |
| Information value: where hosted safeguards drift | in a catch-all | 1.5% | about +3% |
| Everyday regressions caught | in a catch-all | 0 | tests are refusals and proxies, not quality |
| False assurance from a clean dashboard | own row | 2% | {{row:safety_washing_share}} of the value, because universal jailbreaks exist in every system tested |
| Providers train to the published tests (Goodhart) | in a catch-all | 1% | about -2% |
| Speed-up: a clean record makes shipping updates easier | its own row, in healthy years | under 1% | {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work |
| Attack recipes: which updates and fine-tunes erode which safeguards | in a catch-all | 2% | -4%, reported to providers first |
| Everyday misuse harms prevented (fraud, scams, abuse material) | left out | about 4% | the half of the tests not bearing on catastrophes; about +5% (1% to 20%) by a quick estimate, no smaller-harm branch in the template |
| Version: the owner's continual-learning idea | ruled out here, an alternative modelled on its own page | — | about a seventh of this result; not added |
| Version: screening fine-tuned open-weight derivatives on model hubs | ruled out | — | safeguards of open models can be removed on purpose for cents (Qi et al., 2023) |
| Version: only testing providers' per-fine-tune gates | ruled out | — | a part of this work; alone a smaller reach |
| Staff who go on to other AI-safety jobs | modelled, capped | 23% | the job's counterfactual career uplift only: about 2.0 people employed × 10% of their later field work-years (3% to 25%), valued at this charity's own mix of work, capped at 30% of the result without the route (10% to 50%); uncapped it would be +663% of that. Their later work beyond the uplift is their next employer's model's (staff alumni rule, 9 December 2026) |

**The version modelled.** Daily outside testing of hosted systems' misuse safeguards, with test fine-tunes. Memory and per-user drift are not tested: an attacker can shape his own memory on purpose, so drift there adds nothing to misuse, the same reason the sibling idea counts it at the misalignment cut.

**Counting each change once.** The provider and security-institute routes end in the same change, fewer hosted systems in use whose safeguards drifted away from what their evaluation showed; both sit inside one uptake judgment on one spending.

**The weakness the model cannot price.** Misuse safeguards on hosted systems matter only for the share of misuse risk that runs through hosted systems; open-weight models trail hosted ones, and a determined attacker can use them or a jailbreak. The shared misuse cut is for a typical small misuse project, which has the same limit, so no separate cut is taken, and no AI-specific anchor for the share was found. It would lower the result by an unknown amount; the range on the shared cut (a tenth to ten times) is far wider.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years. The budget is built from the plan: a founder and an engineer at fair pay ({{row:salary_fair}} a person-year from the median pay of research scientists plus employer costs; founders' own time counts), administration, and at full size {{row:human_staff_fte}} people, agents ({{row:agent_work_years}} work-years at {{row:agent_cost_per_agent_year}}), queries to hosted systems and their fine-tuning services ({{row:queries_per_year}}), a few GPU-hours for open-weight reference models, and a graded sample of what the agents find ({{row:labelling_per_year}}). Year one is {{row:budget_year_1}}; years two to five about {{row:later_year_budget}} a year after the shared growth into full size; {{row:cost_total}} in all. Automation is a cost, not a saving to assume away: the agents, the review ({{row:review_share}} of hand-work time) and the graded sample count, and the range of the automated share ({{low:agent_share}} to {{high:agent_share}}) includes a mostly manual harness.
- **Reach**: the family's reach for field work is the money spent on it. A running new charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average: {{row:ai_work_dollars}}.
- **Effect**: each dollar is valued as a typical small project's cut in the risk of an AI catastrophe (Rethink Priorities' cross-cause model, without its backfire step, on the shared forecasts; the model counts its own harms in healthy years). {{row:ai_misuse_cost_share}} of the work is at the misuse cut; the open-weight reference runs and the proxies' validation are at the misalignment cut.
- **Years**: each cut counts for the site's standard years, starting about {{row:ai_years_until_effect}} years after the gift: the average wait until a dollar is spent plus about {{row:eval_effect_lag}} year from a finding to a patch. Both waits are discounted.
- **Adjustments**: the share of the tests that bear on catastrophes, {{row:catastrophe_relevant_share}}; the share that holds given how far hosted systems change, {{row:misuse_learning_deployed_share}}; uptake against a typical project, {{row:eval_uptake_adj}}; the share no one else would do, {{row:ai_counterfactual_adj}}; the charity's share of the credit, {{row:ai_attribution_share_shared}}; the mobiliser's share for the providers' own patches; the site's missing-data discount.
- **Success**: the charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event, and a running one reaches {{row:scale_share_if_running}} of the hoped-for scale; the success step is {{row:success_adj}}. No evidence was found on closure rates by team size or burn, so the shared figure stands.
- **Side effects**: a net {{row:unmodelled_benefits_adj}} for other evaluators reusing the tests and what the field learns, less Goodhart (false assurance is in its own share, {{row:safety_washing_share}}); {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years for faster shipping; {{row:hazard_harm_share}} for attack recipes.
- **Staff alumni** (the site's staff-alumni rule, decided 9 December 2026): the people the new charity employs ({{row:fb_staff_people}}, from the programme's spending over {{row:staff_work_year_cost}} a staff work-year and about 2.5 years each, times the running scale) who later do AI-safety work elsewhere. Only what the job adds counts: {{row:fb_staff_share_working}} of their later field work-years (3% to 25%; the family credits 20% of the people a training programme places, and staff are mostly hired from the field already), after about {{row:fb_years_until_effect}} years, valued at this charity's own mix of misuse and misalignment work, not the field's typical mix (staff keep their specialisation; the field's mix gave outliers of +1,000% to +3,700%). Their later work beyond that is their next employer's model's. The route is capped at {{row:alumni_cap_share}} of the result without it (10% to 50%): the capped value is {{row:alumni_value}} years of healthy life against {{row:fb_staff_value_uncapped}} uncapped, so at the best guess the cap binds. The cuts that describe the alumni's work apply (evidence, mobiliser's credit, leverage, missing data, success); the counterfactual row does not, since the uplift share already holds it.

**Whose figures these are.** The owner's planning assumptions and the evidenced ones:

| Figure | Source | Kind |
|---|---|---|
| The idea (the misuse-only version of drift measurement) and an automated harness | the owner's idea; the narrowing is ours | planning assumption |
| People at fair rates, founders' time included | BLS median pay for research scientists plus employer costs | evidenced (the staffing is ours) |
| Agents do {{row:agent_share}} of the work plan | METR's time-horizon trend and RE-Bench for the direction | judgment, range includes mostly manual |
| Review time {{row:review_share}} of hand-work | none | judgment, no anchor |
| Query and GPU prices | Anthropic and Lambda price lists (December 2026) | evidenced prices; volumes are judgment |
| Uptake {{row:eval_uptake_adj}} | no committed user; the AI Security Institute's work with companies and Anthropic's 2025 postmortem bound it | judgment, no anchor |
| Share no one else would do {{row:ai_misuse_counterfactual_adj}} | the providers' own per-fine-tune checks | judgment |
| Catastrophe-relevant share {{row:catastrophe_relevant_share}} | none | judgment, no anchor |
| What a typical misuse dollar cuts | Rethink Priorities' presets | shared, placeholders by its own account |

### What drives the result

- the chance of an AI catastrophe and the typical misuse cut per dollar (shared; the second spans a hundredfold);
- the mobiliser's share (shared);
- uptake ({{row:eval_uptake_adj}}, from {{low:eval_uptake_adj}} to {{high:eval_uptake_adj}});
- the share no one else would do ({{row:ai_misuse_counterfactual_adj}}, from {{low:ai_misuse_counterfactual_adj}} to {{high:ai_misuse_counterfactual_adj}});
- the share of tests bearing on catastrophes ({{row:catastrophe_relevant_share}}, from {{low:catastrophe_relevant_share}} to {{high:catastrophe_relevant_share}});
- the charity's share of the credit.

About one draw in five of the simulation is zero: the new charity closes.

**Is "about seven times the continual-learning idea" true?** On the shared figures it is, about 7.3 times at the best guesses; checked for what it rests on:
- it rests almost entirely on the sibling's plan putting 8% of its work at the misuse cut and this one 90%: the sibling's misuse part is about 89% of its value. At the sibling's misuse share of 4% the ratio is about 13; at 20%, about 3;
- it does not rest on uptake or the counterfactual: both ideas take the same uptake and counterfactual ({{row:eval_uptake_adj}} and {{row:ai_misuse_counterfactual_adj}}), so they cancel (an earlier quick estimate that gave "still twice at low uptake" assumed lower uptake for the monitor, for which there is no evidence);
- the monitor's own judgments pull it down: a catastrophe-relevant share of 0.5 against 0.65, a larger harm from publishing which updates break safeguards (-4% against -2.5%), a larger false-assurance harm, offset by a shorter wait (one year against two);
- it depends on the shared misuse cut, about 450 times the misalignment cut for survivable catastrophes, a Rethink Priorities placeholder. At the low end of that fact the monitor scores about three and a half times the sibling.
- the staff-alumni cap ({{row:alumni_cap_share}}, 10% to 50%): uncapped the route would be +663% of the result without it, so at the best guess the result moves with the cap, not with the share of their later work the job adds or the years until they start.
So "about seven times" stands as a result of the shared figures and the work split, not of this idea's merits, and the owner's wider idea would catch up only if the part it spends on misuse were larger.

### Biggest uncertainties

- **The shared misuse cut.** A typical misuse dollar cutting survivable-catastrophe risk hundreds of times more than a misalignment dollar is Rethink Priorities' placeholder, and carries most of the result.
- **How much of this the providers would do themselves.** They check every fine-tune and say they will run continuous quality evaluations in-house; if they extend that to safeguards, the share no one else would do falls to the low end, 15%.
- **Uptake.** No provider has said it would act on outside drift reports. The comparable that works (the AI Security Institute's work with Anthropic and OpenAI) has in-depth access; the comparable that fails (users' reports of degraded answers, fixed over about six weeks and then taken in-house) shows the company answers and then does it itself. Judgment, no anchor: 0.25 to 2.5.
- **How much of the tested drift is catastrophic.** Public refusal suites mostly measure everyday harms; the share in bio, chemical and cyber categories is half by our judgment, with no anchor.
- **Whether safeguards matter.** Universal jailbreaks exist in every system tested, and open-weight models trail hosted ones by months; both limit what catching drift achieves.

### What isn't modelled

- **Re-testing written into rules** (about +5%): no measure is proposed.
- **Other evaluators reusing the tests, information value, Goodhart**: in the side-effect share; false assurance has its own share ({{row:safety_washing_share}}).
- **Harms**: faster shipping and attack recipes, in the harm shares.
- **The share of misuse risk that runs through hosted safeguards**: no separate cut (see above); lowers the result.
- **Memory, dispositions and learning in the weights**: the owner's wider idea covers them; not added (an alternative).
- **Founders' and funders' alternatives**: not subtracted, as for every charity on the site.
- **Staff alumni's later work beyond the job's uplift**: counted only for the counterfactual career uplift the job causes, capped (see how the model works); their later work beyond that is their next employer's model's, and the part of the uncapped value above the cap (+663% of the result without the route at the best guess) is left out, which lowers the result.

### How this model was checked

Built on 9 December 2026 with the build-idea-cea skill from the continual-learning idea's model (the catastrophic-risk template plus the idea rows), with the same structure and the same shared figures; the monitor's own plan, judgments and side effects are typed in rows of their own. The builder did the research without a separate research subagent. Preflight passes; independent audit pending.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); audit round 1 (competitors, everyday misuse harms, hazard-share fact) fixed on 9 December 2026: uptake and counterfactual lowered for Anvil and embedded evaluators; verification of the fixes pending.

### Sources

- The owner's list of AI safety project ideas, on the [Ideas page](https://charityevals.org/ideas) (2026). The idea this one narrows.
- Anthropic, [A postmortem of three recent issues](https://www.anthropic.com/engineering/a-postmortem-of-three-recent-issues) (2025). Silent degradation of hosted systems and the company's response.
- UK AI Security Institute, [Frontier AI Trends Report](https://www.aisi.gov.uk/blog/5-key-findings-from-our-first-frontier-ai-trends-report) (2025), and [How we're working with frontier AI developers to improve model security](https://www.aisi.gov.uk/blog/how-were-working-with-frontier-ai-developers-to-improve-model-security). Safeguards differ between releases; outside safeguard testing with companies.
- Qi et al., [Fine-tuning Aligned Language Models Compromises Safety](https://arxiv.org/abs/2310.03693) (2023); Chen, Zaharia and Zou, [How is ChatGPT's behavior changing over time?](https://arxiv.org/abs/2307.09009) (2023). How fine-tuning and updates change safety.
- OpenAI Developer Community, [Fine-tuning safety evaluation error](https://community.openai.com/t/fine-tuning-safety-evaluation-error/1362213) (2025); Microsoft Learn, [Safety evaluation for fine-tuning](https://learn.microsoft.com/en-us/azure/ai-services/openai/how-to/fine-tuning-safety-evaluation); Fraser et al., [Fine-Tuning Lowers Safety and Disrupts Evaluation Consistency](https://arxiv.org/abs/2506.17209) (2025). Existing checks of fine-tuned models.
- METR, [Measuring AI Ability to Complete Long Tasks](https://metr.org/blog/2025-03-19-measuring-ai-ability-to-complete-long-tasks/) (2025); Wijk et al., [RE-Bench](https://arxiv.org/abs/2411.15114) (2024). What agents can automate.
- Karger et al. (2023), [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf), and Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public/blob/main/ccm/interventions/intervention_definitions/xrisk_interventions.py). The shared forecasts and the typical cut per dollar.
- U.S. Bureau of Labor Statistics, [computer and information research scientists](https://www.bls.gov/ooh/computer-and-information-technology/computer-and-information-research-scientists.htm) (May 2025); Lambda, [GPU cloud pricing](https://lambda.com/pricing); Anthropic, [API pricing](https://platform.claude.com/docs/en/about-claude/pricing) (December 2026). Costs.
- Form 990 of Palisade Research (2024; [ProPublica](https://projects.propublica.org/nonprofits/organizations/931591014)). The size of a young AI safety nonprofit.
