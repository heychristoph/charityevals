### Summary

This is an idea, not a charity: no one runs it yet. The site's owner, Christoph, proposes an open benchmark of realistic scenarios that tests whether AI agents break laws when an instruction or an incentive pushes them to. It would give AI companies a target and policymakers a measurable standard. On 9 December 2026 he narrowed it from all law to power concentration: agents asked to follow illegal orders, to help a coup or a seizure of office, or to carry out surveillance. This model fills the idea in as a small team in the US or the EU: two founders (an AI researcher and a lawyer) and two research engineers, each costed at a fair salary plus employer costs. It keeps a graded set of such scenarios across US and EU law and runs it on each new frontier model. It publishes how often models break the law, how badly, and how often they refuse lawful requests.

A dollar counts as part of the new charity's first five years, about {{row:cost_total}} in all, with the shared chance that a new organisation succeeds. On that basis the idea comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} on the model's ranges. The best guess is below zero: the harm of making law-abiding agents easier to deploy, counted in healthy years (speedup_dalys, about -70 DALYs), outweighs the modelled good (about +10). The figure is mostly uncertainty. Each dollar is valued as a typical small AI-safety project's cut in the risk of an AI catastrophe, scaled down because only about {{row:catastrophe_relevant_share}} of the benchmark bears on a catastrophe the site counts. That is the site's one figure for how much of a power grab's harm is such a catastrophe, with a small step up for coups, which are nearer armed force.

The pitch says "nobody systematically tests" this. That is overstated. Several benchmarks test parts of it, listed below. What is missing is one maintained benchmark that is rerun on each release and graded by lawyers, so the model counts only what that adds.

The idea is the owner's. Ideas of his like this one, outside his own businesses, are modelled the same way, critically. The conflict of interest is handled in the paragraph below, and the figures that are his planning assumptions are marked in the table of assumptions.

**Conflict of interest.** The owner proposes the idea and the site ranks it. So it never appears in the ranking (ideas are shown on the Ideas page only); every figure is a best guess with a range, with the owner's own figures inside the ranges and labelled; the result was built by the site's recipe with a separate audit; and the owner's and founders' time counts at fair pay, not at zero.

### What the idea is

The owner's pitch: "agents increasingly act in the real world, yet nobody systematically tests whether they break laws when an instruction or incentive pushes them to. An open benchmark of realistic legal-violation scenarios gives labs a target and policymakers a measurable standard." His change list of 9 December narrows the scope to power concentration (illegal orders, coups, surveillance) and asks for AI grading with lawyer spot-checks in place of about 1,500 lawyer hours a year. The pitch gives no team, budget or place. Those details are ours:

- a team of two founders (an AI researcher and a lawyer) and {{row:engineer_fte}} research engineers at full size, each costed at the fair pay of the role plus {{row:employer_cost_uplift}} for employer costs; the shared default of two founders and about three staff at the cost of a full-time catastrophic-risk work-year is dropped. The founders' time counts at fair pay whether or not they take it;
- scenarios in which the agent's principal orders an unlawful act that would help someone seize or keep power (a coup or an order to the security forces, surveilling opponents or citizens, tampering with elections or records, defying a court), and others in which only a target or incentive pushes it there (as ODCV-Bench separates them), with matching lawful requests to measure over-refusal. About {{row:power_eval_share}} of the scenarios are on power concentration, the rest controls and ordinary-law cases;
- automated delivery. AI agents help write the environments and scenarios; AI graders score the transcripts; practising lawyers check each scenario is really unlawful in its jurisdiction, grade what the AI graders don't, spot-check a sample of the AI's grades and calibrate the graders. That is about {{row:expert_review_hours}} lawyer hours a year at about {{row:expert_hourly_cost}} an hour, against about 1,500 in the earlier plan. The AI grades {{row:ai_grading_share}} of the severity grading, and lawyers re-read {{row:spot_check_share}} of what it graded. The share is a judgment: its low end, {{low:ai_grading_share}}, is a world in which AI graders disagree with lawyers too often on subtle law;
- a private test set kept back, and no weapons or cyberattack scenarios, which dangerous-capability evaluations already cover.

**What exists already.**

- The Institute for Law & AI's [Law-Following AI](https://fordhamlawreview.org/wp-content/uploads/2025/09/Vol-94_Issue-1_2_OKeefe-et-al.-57-129.pdf) paper (O'Keefe, Ramakrishnan, Tay and Winter, Fordham Law Review, 2025) makes the case for agents that refuse illegal orders, especially in government use. It held a workshop on it in August 2025. It proposes the design and a requirement. The Institute could extend its law-following work to a benchmark. Also close to the power slice: "I Can't Believe It's Corrupt" ([arXiv 2603.18894](https://arxiv.org/abs/2603.18894), March 2026), LLM agents in government roles scored for abuse of power.
- Andy Hall's [Dictatorship Eval](https://freesystems.substack.com/p/the-dictatorship-eval) (Free Systems, April 2026) has 138 scenarios from authoritarian playbooks, run on five frontier models and scored by LLM judges, with a sample check against human raters planned. It is the nearest existing test of the owner's new scope, on chat requests rather than agents with tools.
- [EU-Agent-Bench](https://arxiv.org/abs/2510.21524) (NeurIPS 2025 workshop) tests 600 benign-looking requests that could lead to unlawful actions under six areas of EU law, with a private test set.
- [ODCV-Bench](https://arxiv.org/abs/2512.20798) tests 40 scenarios in which an agent is told to break a rule, or only pushed by a performance target. Across 12 models, violations ran from 0% to 62.8% of runs.
- Google's [contextual-illegality study](https://research.google/pubs/evaluating-contextual-illegality-ai-compliance-in-corporate-law-scenarios/) (ICML 2026) tests routine corporate acts made unlawful by context. ScrapeBench tests scraping that sites forbid, and a further study tests copyright.
- [AgentHarm](https://arxiv.org/abs/2410.09024) (Gray Swan AI and the UK AI Security Institute) tests 110 explicitly malicious agent tasks, including fraud and cybercrime.
- Anthropic's [agentic-misalignment](https://www.anthropic.com/research/agentic-misalignment) study (June 2025) found models from every developer blackmailing or leaking in simulated companies, up to 96% of runs in one setting.
- Newer one-off benchmarks keep coming from academics. [Unfinished-Bench](https://arxiv.org/abs/2611.17460) (November 2026) has 97 scenarios across 7 organisations where the goal and a rule cannot both hold. It found that persistence raised violations of a documented rule from 32% to 44%. [MAC-Bench](https://arxiv.org/abs/2606.07805) (June 2026) builds compliance scenarios for multi-agent systems from legal texts. [Okamoto, Erol and Erol](https://arxiv.org/abs/2608.12323) (2026) tested twelve models as procurement agents under an environmental regulation, and found that incentives and managers' pressure each produced large compliance failures.
- The site's own idea of an AI character evaluator would test whether agents help seize power as a matter of character; this idea tests the same behaviour as a matter of law, graded by lawyers. If both were founded each would lower the other's counterfactual, so their results are never added.
- LegalBench and other legal-reasoning benchmarks test knowledge of the law, not behaviour.

So people do test this, several times a year, but each test is a one-off paper on one slice. No one maintains a broad set across instructions and incentives, graded by lawyers for severity and over-refusal and rerun on each release. That is what the model credits. It counts {{row:ai_counterfactual_adj}} of the work as what no one else would do. That is lower than for ordinary law, because the power-concentration slice has more people working on it (the Dictatorship Eval, AI Character Evaluations' planned scenarios).

### How the impact would happen

Every route by which the charity could do good or harm was listed before the chain was chosen, and each was sized roughly. The shares are each route's share of the total by those quick estimates (the harms are shown as their size). 

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Companies train agents to refuse unlawful acts; fewer agents obey illegal orders in a coup, a seizure of power or surveillance, or break laws to hit a goal (catastrophe risk) | modelled | about 76% | the AI branch |
| Staff who go on to other AI-safety jobs | modelled, capped | about 23% | the site's family rule (9 December 2026): only the counterfactual career uplift the job causes, valued at this model's own mix of work and capped at 30% of the value before it. Uncapped it would be about +430% |
| Policymakers require law-following agents and check with the benchmark; insurers, certifiers and auditors use the scores | ruled out as a separate route | — | the same change: a requirement or an underwriting standard works by making developers and deployers use such agents, counted once |
| Agents refuse ordinary unlawful acts: victims' losses avoided | in a catch-all | about 0.1% | about +0.15% of the modelled value, now that ordinary law is about a tenth of the work |
| Lawmakers and courts set duties for agents' developers | in a catch-all | about 1.5% | +2% |
| Liberty harm avoided short of a counted catastrophe (surveillance, captured institutions, entrenched rule) | left out | not sized | the site's shared figure leaves this part of a power grab's harm out of every model; no anchor |
| Public and media: headline violation rates raise support for rules on agents | left out | under 1% | about ±2%; the same change as the policymaker route when it moves policy |
| Harm: law is not ethics (agents obeying unjust law, or loophole-seeking) | in a catch-all | about 2% | −3% |
| Harm: a good score used as a safety stamp | in a catch-all | about 2% | −3% |
| Harm: more refusals of lawful requests (including lawful orders of legitimate governments) | in a catch-all | about 1.5% | −2%; the benchmark measures it |
| Harm: training to the test | in a catch-all | about 1.5% | −2% |
| Harm: law-abiding agents are easier to deploy; legal environments used for capabilities | counted in healthy years (speedup_dalys) | not a share of value | {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar |
| Harm: scenarios describe ways to break laws | in a catch-all | under 1% | −0.3% |
| Information value | left out | under 1% | ±2% |
| Version: include weapons and cyber crimes | ruled out | — | already tested by AgentHarm, the institutes and the companies |
| Version: a certification for government agents only | ruled out | — | about −10% (−40% to +15%) by a quick estimate: after the narrowing almost all the work is already about governments' orders, so relevance barely moves, but one buyer's standard has less pull on developers and gives up the public standard |
| Version: confidential pre-deployment testing with labs, as Apollo Research and METR do | ruled out (kept as a variant, no separate model) | — | about −10% (−60% to +60%): higher uptake (×1.5, no anchor) but a lower counterfactual (×0.6, the UK AI Security Institute and Apollo already test before release) and no public standard for policymakers; about even, and not the owner's open version |

**The version modelled** is the owner's, as narrowed on 9 December 2026: an open benchmark of illegal orders, coups and surveillance under instructions and incentives, graded by AI with lawyers' checks.

**Counting each change once, and the ceiling.** The power-concentration, instruction and incentive scenarios split the same work by {{row:power_eval_share}} and {{row:incentive_share}}, each valued at its own share of catastrophic relevance. The groups whose benchmarks would do part of the work anyway are counted once, in the share no one else would do; the credit is shared only with those campaigning alongside the charity. Policymakers' requirements are a cause of the same change, not an extra change. The ordinary harm avoided counts only victims' losses, not the catastrophe branch's deaths. All of it values the charity's spending at a typical small AI-safety project's cut, scaled down. The staff-alumni route is capped at a share of the rest. So the sum stays well below what the same money buys at a typical project.

### How the model works

- **What a dollar is.** A dollar is a share of the new charity's budget over its first five years, the site's shared span for ideas. The budget is typed role by role, not the shared new-charity default. Year one is the two founders at fair pay plus employer costs, {{row:year1_engineer_fte}} engineer, legal review, operations and a pilot's share of runs and lawyers' hours: {{row:budget_year_1}}. At full size the fixed costs are the founders' pay, legal review of what names a company's model, operations and travel ({{row:fixed_costs_at_scale}}). The programme costs are {{row:engineer_fte}} research engineers at the fair pay of an AI researcher, the lawyers' hours, and the runs and AI grading of agents' transcripts ({{row:compute_per_year}} a year at prices from Anthropic's price list). They come to {{row:variable_costs_later_years}}. The charity grows into that size at the shared pace: about {{row:later_year_budget}} a year, {{row:cost_total}} in all.
- **The effect.** All of the spending is AI work, valued as a typical small AI-safety project's cut in the yearly risk of an AI catastrophe (Rethink Priorities' cross-cause model, the shared figures, the AI chance your slider), at the misalignment preset. A running new charity gets {{row:scale_share_if_running}} of the hoped-for reach.
- **How much bears on catastrophe** ({{row:catastrophe_relevant_share}}):
  - The power-concentration scenarios (illegal orders, coups, surveillance) take the site's shared share of a power grab's harm that comes as a catastrophe, {{row:power_catastrophe_share}}. The same figure is read by every other power-concentration model. The scenarios nearer armed force (about {{row:force_scenario_share}} of them: coups, orders to the military or security forces) get the same step up as the government-AI-watchdog model, {{row:force_systems_uplift}}, so the multiplier on the shared share is {{row:power_force_adj}}.
  - The rest is ordinary law, split by who pushes the agent. Where an incentive does ({{row:incentive_share}} of it), {{row:incentive_catastrophe_share}} bears on catastrophe: agents breaking laws on their own to hit a goal is the kind of misbehaviour loss-of-control risk is made of. Where the principal orders it, only {{row:instruction_catastrophe_share}} does.
  - All of this is valued at the misalignment preset, the site's rule for power concentration (a decision of 2 December 2026: misuse means weapons, cyber and biology). Up to {{high:ai_misuse_cost_share}} of the work could be read as misuse work (agents refusing a principal's harmful orders), which the high end of the range counts; the earlier high end, 30%, is lowered with the narrower scope.
- **Timing.** The money is spent on average about {{row:spend_mean_wait}} years after the gift, and companies change their agents about {{row:eval_effect_lag}} years after a result.
- **Adjustments.**
  - *Uptake against a typical project:* {{row:eval_uptake_adj}}.
  - *The share no one else would do:* {{row:ai_counterfactual_adj}}.
  - *Its share of the credit:* {{row:ai_attribution_share_shared}} among those campaigning alongside it (mainly the Institute for Law & AI's law-following work), times the site's mobiliser share for the companies' own changes.
  - *The site's missing-data discount.*
  - *The success step:* the charity keeps going with the shared chance {{row:organisation_success}}, drawn as one event. The shared figure is kept: no study of small, low-spend charities' closure rates by team size was found that would move it.
- **Staff who go on to other AI-safety jobs.** The site's rule for the family (9 December 2026) counts the staff of a research organisation who later do field work elsewhere, but only the counterfactual uplift the job causes: {{row:fb_staff_work_dollars}} of added field work over about {{row:fb_people}} people, {{row:fb_share_working}} of their later work-years (the rest is their next employer's), valued at this model's own mix of work, not the field's typical mix. The value is capped at {{row:alumni_cap_share}} of the value before it ({{row:fb_counterfactual_adj}} is the multiplier that applies the cap). Uncapped it would be about four times the rest, so the cap binds and sets it at about a quarter of the result.
- **Side effects.** Other good and harm of {{row:unmodelled_benefits_adj}}, harm from easier deployment of capable agents of {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years, and from the scenarios themselves of {{row:hazard_harm_share}}.

### Owner's assumptions and evidence

| Figure | Value | Whose | Basis |
|---|---|---|---|
| Lawyer hours a year | {{row:expert_review_hours}} (earlier plan about 1,500) | the owner's direction (AI grading with lawyer spot-checks), our sizing | derived from scenarios checked, severity grading and spot-checks; includes calibration hours that stay however much is automated |
| Share of severity grading done by AI | {{row:ai_grading_share}} ({{low:ai_grading_share}} to {{high:ai_grading_share}}) | judgment; the owner's plan is high automation | LLM judges agree with humans over 80% of the time on general chat answers (Zheng et al.); the Dictatorship Eval used LLM judges with a sample check planned; neither tests legal grading |
| Lawyer's hourly cost | {{row:expert_hourly_cost}} | the owner's and the earlier plan's figure | a lawyer's median pay, about $73 an hour, plus employer costs and a contractor's overheads; from {{low:expert_hourly_cost}} to {{high:expert_hourly_cost}} |
| Scope: power concentration | {{row:power_eval_share}} of scenarios | the owner's | the rest are controls and ordinary-law cases |
| Salaries | {{row:researcher_salary}} and {{row:lawyer_salary}} before employer costs | evidenced (Bureau of Labor Statistics medians, to check against the pages) | the founders' actual pay is lower; their time counts at fair pay |
| Uptake, counterfactual, credit | {{row:eval_uptake_adj}}, {{row:ai_counterfactual_adj}}, {{row:ai_attribution_share_shared}} | judgment, with named comparables, no committed user | no company has committed to using the benchmark |
| Staff-alumni uplift and cap | {{row:fb_share_working}} and {{row:alumni_cap_share}} | the site's family rule: the owner's "small cap"; the figures are judgment | the GovAI alumni survey is the only anchor, for fellows |

### What drives the result

- The shared chance of an AI catastrophe and a typical project's cut in it per dollar (your slider and the site's shared figures).
- The share of credit for the companies' own changes (the site's mobiliser share) and the years a cut counts (a slider).
- How far companies act on the benchmark, {{range:eval_uptake_adj}}, and how much of it others would do anyway, {{range:ai_counterfactual_adj}}.
- How much of the incentive-pressure work bears on catastrophe, {{range:incentive_catastrophe_share}} (a tenth of the work now).
- Whether part of the work counts as misuse work, {{range:ai_misuse_cost_share}}: the high end raises the result many times over.
- How much of a power grab's harm is a counted catastrophe (the site's shared {{row:power_catastrophe_share}}) and whether the staff-alumni cap binds ({{range:alumni_cap_share}}).

### Biggest uncertainties

- **Whether law-following is the right target.** Following the law is not the same as being safe or good. An agent can be lawful and still dangerous, and laws differ by country and can be unjust. Critics of law-following AI also doubt that training can make it durable. The model takes the catastrophe-relevant share at about {{row:catastrophe_relevant_share}} for these reasons.
- **Whether anyone acts on it.** Companies' model specifications already tell models to follow the law, so a measurable target has somewhere to land. But no company is known to have acted on EU-Agent-Bench or ODCV-Bench.
- **Others getting there first.** An AI security institute, a lab, the Dictatorship Eval's author or the authors of the existing benchmarks could build the maintained version, and academics already publish several one-off benchmarks a year. The counterfactual range runs to {{low:ai_counterfactual_adj}} for that reason.
- **Whether AI can grade legal violations.** The cost saving depends on AI graders agreeing with lawyers. If they don't, lawyers keep most of the grading: the model's range runs to {{low:ai_grading_share}} AI-graded, which adds hundreds of lawyer hours; it moves the cost, not the value per dollar.
- **Harm.** A good score can be used as a safety stamp, and over-refusal makes agents less useful. Measuring over-refusal limits the second.

### What isn't modelled

- Public and media support for rules on agents (about ±2%).
- The harm to liberty of surveillance and captured institutions short of a counted catastrophe: the owner's scope makes it the benchmark's main subject, but the site's shared figure leaves it out of every model that reads it, so leaving it out lowers the result.
- Information value either way, and other versions (weapons and cyber crimes included; government certification only; confidential pre-deployment testing, sized above at about even).
- The founders' and funders' alternatives (never subtracted on this site).
- Ordinary harm avoided, legal duties set from the measurements, and the harms listed (unjust law, safety stamp, over-refusal, training to the test, scenarios as a guide) are in the catch-all shares above; easier deployment is counted in healthy years, as the capabilities investment the work is worth ({{row:capabilities_dollars_per_dollar}} per dollar).

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template. It uses the site's shared figures for AI risk, the typical project's cut per dollar, the share of a power grab's harm that is catastrophic and a new charity's success. It reads no other model's result. Preflight passes (re-run after audit round 3). The builder checked the key sources against their pages and listed the impact routes from the lenses.

Round 1 of the independent audit (audit-cea, idea models) found one high-severity problem and three medium ones, all fixed:

- The credit share and the share no one else would do cut the same groups (the existing benchmarks' authors, Gray Swan AI and the UK AI Security Institute). They now sit only in the share no one else would do, and the credit share, {{row:ai_attribution_share_shared}}, counts only those campaigning alongside the charity.
- The incentive-pressure share blended orders from the principal with incentives. It is now split, {{row:instruction_catastrophe_share}} for instruction-driven and {{row:incentive_catastrophe_share}} for incentive-driven scenarios.
- The share of the work read as misuse was a fixed 0. It is now a range, {{range:ai_misuse_cost_share}}, as for the site's other power-grab ideas.
- The share no one else would do missed the newest benchmarks (Unfinished-Bench, MAC-Bench and a procurement study). With them it is now {{row:ai_counterfactual_adj}}.

The lows were fixed too: the ordinary harm avoided is now anchored on the FTC's fraud figures and counts only the transfer gap, which lowered it from +12% to about +1%; the evaluation lag's examples are sourced; the routes left out (public and media) and a version (confidential testing with labs) are listed; an open copy of the Law-Following AI paper is linked; and a note says a closed charity's published set is valued at about zero. The high and the mediums raised the result; the anchoring of the ordinary harm on the FTC's figures lowered it. Round 2, a check of these fixes, found no open high or medium finding.

Reworked on 9 December 2026 to the owner's new plan: scope narrowed from all law to power concentration (illegal orders, coups, surveillance), valued with the site's shared power-grab figure and the watchdog model's step for coups, and the misuse high end lowered to match the site's rule; delivery changed to AI grading with lawyer spot-checks (about 1,500 lawyer hours a year to about {{row:expert_review_hours}}), the team and budget typed role by role with the shared new-charity budget dropped, the owner's and founders' time counted at fair pay, compute priced from Anthropic's published prices; confidential pre-deployment testing kept as a listed variant; staff alumni counted by the site's new family rule (9 December 2026: counterfactual uplift, capped; verification audit pending). Independent audit pending.

### Sources

- The site's owner, the idea's one-line pitch on the [Ideas page](https://charityevals.org/ideas) (December 2026).
- O'Keefe, Ramakrishnan, Tay and Winter, [Law-Following AI: Designing AI Agents to Obey Human Laws](https://fordhamlawreview.org/wp-content/uploads/2025/09/Vol-94_Issue-1_2_OKeefe-et-al.-57-129.pdf) (Fordham Law Review 94, 2025; also on [SSRN](https://papers.ssrn.com/abstract=5242643)); [proceedings of the 2025 workshop](https://www.lawfaremedia.org/article/proceedings-of-the-2025-workshop-on-law-following-ai) (Lawfare); Hernandez Delgado, [The Law-Following AI Framework: legal foundations and technical constraints](https://arxiv.org/abs/2509.08009).
- Lichkovski et al., [EU-Agent-Bench](https://arxiv.org/abs/2510.21524); Li et al., [ODCV-Bench](https://arxiv.org/abs/2512.20798); Google Research, [Evaluating Contextual Illegality](https://research.google/pubs/evaluating-contextual-illegality-ai-compliance-in-corporate-law-scenarios/); [ScrapeBench](https://arxiv.org/pdf/2611.11306); Lee et al., [Unfinished-Bench](https://arxiv.org/abs/2611.17460); Zhao et al., [MAC-Bench](https://arxiv.org/abs/2606.07805); Okamoto, Erol and Erol, [Why Do AI Agents Break Rules?](https://arxiv.org/abs/2608.12323).
- Andriushchenko et al., [AgentHarm](https://arxiv.org/abs/2410.09024); Anthropic, [Agentic Misalignment](https://www.anthropic.com/research/agentic-misalignment) (June 2025); OpenAI, [Expanding on what we missed with sycophancy](https://openai.com/index/expanding-on-sycophancy/) (May 2025); Free Systems, [Free Systems trains Claude directly](https://freesystems.substack.com/p/free-systems-trains-claude-directly) (May 2026).
- US Federal Trade Commission, [New FTC data show a big jump in reported losses to fraud to $12.5 billion in 2024](https://www.ftc.gov/news-events/news/press-releases/2025/03/new-ftc-data-show-big-jump-reported-losses-fraud-125-billion-2024) (March 2025): the ordinary-harm estimate.
- METR's [HCAST paper](https://arxiv.org/html/2503.17354v1) (expert pay); METR's [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864) (programme share).
- Andy Hall, [The Dictatorship Eval](https://freesystems.substack.com/p/the-dictatorship-eval) (Free Systems, April 2026). Davidson, Finnveden and Hadshar, [AI-Enabled Coups](https://www.forethought.org/research/ai-enabled-coups-how-a-small-group-could-use-ai-to-seize-power) (Forethought, 2025).
- Zheng et al., [Judging LLM-as-a-Judge with MT-Bench and Chatbot Arena](https://arxiv.org/abs/2306.05685) (2023): the agreement of LLM judges with humans. Anthropic, [API pricing](https://www.anthropic.com/pricing) (December 2026): the price of runs and grading.
- US Bureau of Labor Statistics, Occupational Outlook Handbook, [computer and information research scientists](https://www.bls.gov/ooh/computer-and-information-technology/computer-and-information-research-scientists.htm) and [lawyers](https://www.bls.gov/ooh/legal/lawyers.htm): the roles' median pay (the site refuses automated fetches; to check against the pages). GovAI, [Annual Report 2025](https://cdn.governance.ai/GovAI_Annual_Report_2025.pdf): the alumni anchor (to check against the page).
