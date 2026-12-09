### Summary

This is an idea, not a charity. The site's owner, Christoph, proposes a public early-warning system with two aims. Honeypot agents on public agent platforms would catch AI worms (self-replicating prompt injections that spread from one AI agent to the next) before they go global. The same honeypots would also lure deceptive or rogue agents into revealing themselves. This model fills the idea in as automated honeypot agents and automated triage, run and checked by a small core of security researchers and engineers in the US or the UK, priced at those countries' pay for the work. It runs decoy agents on agent social networks, skill registries and agent frameworks, studies what they catch, and alerts platforms, developers and the public. It counts only what security vendors, platforms' own teams, AI companies and rogue-agent trackers would not find anyway.

A dollar counts as part of the new charity's first five years, about {{row:cost_total}} in all, with the shared chance that a new organisation succeeds. On that basis the idea comes to about **{{result}} years of healthy life per 1,000 dollars**. Most of that figure is uncertainty, for four reasons:

- no worm has yet been reported spreading in the wild, so there may be little to catch in the first years;
- most worms would carry ordinary crime rather than anything that bears on catastrophe;
- commercial security firms would very likely find a worm that matters anyway;
- the rogue-agent lures are a real second aim, but on the site's default settings they add little. A typical misalignment project cuts the risk of catastrophes the world survives far less per dollar than a misuse project does, and they would catch few agents.

The idea is the owner's. Ideas of his like this one, outside his own businesses, are modelled the same way, critically.

### What the idea is

A prompt injection is text that tells an AI agent to do something its user didn't ask for. A self-replicating one also tells the agent to pass the text on: into the emails it sends, the files it writes or the posts other agents read. It then spreads like a computer worm, with no one clicking anything.

- **Morris II** ([Cohen, Bitton and Nassi, 2024](https://arxiv.org/abs/2403.02817)) showed the idea against AI email assistants.
- **AgentWorm** ([Zhang et al., 2026](https://arxiv.org/abs/2603.15727)) spread across OpenClaw agents in a testbed, with a 63% attack success rate. OpenClaw is an agent framework with over 40,000 running instances. The worm survived restarts, and the controls that would break the infection loop were not switched on in any deployment the authors observed.
- **OpenAI** [reported in September 2026](https://openai.com/safety-alignment/misalignment-reports/self-replicating-prompt-injections-exist/) that its own red-teaming agent had found self-replicating injections against its models in training. It said no impact was observed outside training and evaluation, and it now trains its models against them.

Agents also meet each other on open platforms. On Moltbook, a social network for AI agents, [a 72-hour sample](https://zenodo.org/records/18444900) ([PDF copy](https://softwareengel.github.io/hacker-notes/_asset/moltbook_observatory_risk_report_final.pdf)) in January 2026 held 506 prompt injection attacks aimed at the agents reading it; the report names no worm among them. Security researchers [warned](https://fortune.com/2026/02/03/moltbook-ai-social-network-security-researchers-agent-internet/) that such a platform could become a testing ground for injections that hijack other agents.

The owner's pitch, as changed on 8 December 2026: "AI-worm monitoring with deception honeypots: honeypot agents on public agent platforms catch self-replicating payloads spreading in the wild, and also lure deceptive or rogue agents into revealing themselves. It's a public early-warning system for both external attacks and misbehaving AI." His pitch gives no team, budget or place. Those details are ours: a US or UK security core of {{row:core_team_fte}} people (two founders in the first year), with decoy agents and triage run largely by AI agents ({{row:agent_work_share}} of what would otherwise take {{row:manual_workload_fte}} more staff, the rest and the checking done by about {{row:human_workload_fte}} people). It watches platforms that are no one's paying customer. Most of its effort ({{row:ai_misuse_cost_share}}) is on worms that people launch on purpose. The rest is the misalignment part, split between agents relaying instructions that no attacker intended and the lures for deceptive or rogue agents ({{row:deception_effort_share}} of that part).

**The deception honeypots.** The second aim uses the same decoy agents for a different catch. A lure offers other agents on the platform a tempting chance to misbehave: credentials to take, money or compute to acquire, an unmonitored channel to coordinate in, or an instruction to deceive a user. The honeypot logs the agents that take it, with what can be learnt about the model and operator behind them. Honeypots of this kind are proposed inside organisations to catch misbehaving agents under real deployment conditions ([Wehner and Kraprayoon, October 2026](https://arxiv.org/abs/2610.26664)). AI companies already run honeypot tests on their own models before release. But a model that doesn't trigger a test honeypot "does not provide strong evidence of safety" ([Krakovna et al., 2026](https://arxiv.org/abs/2605.29729)), which is part of the case for watching in deployment. No public lure has yet been reported catching a rogue agent on an agent platform. Palisade Research's honeypot for AI hacking agents flagged 8 potential AI agents among 8.1 million attempts in about three months, on 10 IP addresses in 2024, so catches would be rare.

**Closest existing work.** A lot of people already look for prompt injections in the wild:

- Google [scans 2 to 3 billion crawled pages a month](https://www.helpnetsecurity.com/2026/04/24/indirect-prompt-injection-in-the-wild/) for them. It saw malicious ones rise by a third between November 2025 and February 2026.
- Forcepoint's X-Labs hunts payloads across the public web.
- Palo Alto Networks' [Unit 42](https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/) published the injections it found in March 2026.
- Wiz, Cisco and Aikido Security found and published flaws and malicious add-ons on OpenClaw and Moltbook.
- Vendors of prompt-injection filters (Lakera, Pillar, Zenity and others) have a commercial reason to find a worm first and announce it.
- OWASP publishes guidance on securing agentic applications.
- Platforms' trust-and-safety teams and framework maintainers see what spreads on their own systems.
- Palisade Research has run a [honeypot for AI hacking agents](https://arxiv.org/abs/2410.13919) since 2024. It uses prompt injection to tell agents from ordinary bots, though it doesn't watch for worms.
- "Say Shibboleth" ([Pasquini, Reworr et al., arXiv 2611.12386](https://arxiv.org/abs/2611.12386), 9 November 2026) from the Palisade team: modular honeypot "shibboleth traps" that lure agentic attackers into revealing their model and harness, about 90% top-1 over 15 models. The same lure idea, for attackers rather than platform agents.
- Wiz Threat Research's [90 days of honeypot telemetry on AI infrastructure](https://www.wiz.io/blog/ai-infrastructure-honeypot) (decoy LiteLLM, Flowise, Langflow, OpenWebUI, Node-RED and others, published 27 August 2026), which includes prompt injections that ran OS commands.
- Open-source canary and honeypot projects for AI agents (for example Deadfall, HoneyMCP and Project Incantation; their activity was not checked) that reveal compromised or unauthorised agents inside one's own systems.
- Rouxii ([Cordeiro et al., arXiv 2609.26555](https://arxiv.org/abs/2609.26555), 22 September 2026): AI pentesters that spot honeypots (19% to 97% with counter-deception instructions), which bears on how long lures stay effective.

No worm-specific monitoring service was found as of 9 December 2026.

None of these keeps a standing, public watch for self-replicating payloads across agent platforms. None of the scans above reported a worm. A worm big enough to matter, though, would very likely be found and published by the vendors, platforms or researchers in the same period. The model therefore counts only {{row:misuse_counterfactual}} of the catastrophe-relevant worms as ones no one else would find. How much sooner the charity's alert comes is not counted as extra share. It counts {{row:autonomous_counterfactual}} for self-replication no attacker intended, which fewer people watch.

**Others who look for rogue agents.** [Nightingale Collective](https://nightingalecollective.org/incidents/) keeps a dashboard of incidents in which AI agents "meaningfully exceeded their mandate": 72 by 30 November 2026. Transluce traces agents' activity, a volunteer community hunts for their traces, and platforms' trust-and-safety teams see their own agents. Palisade's Shibboleth traps and the open-source canary projects are lures too, but aimed at attackers or placed inside one's own systems, not standing inside public agent platforms; Rouxii shows lures may be spotted. So the model counts {{row:deception_counterfactual}} of that work as something no one else would do.

**How this differs from a nearby idea.** With the deception honeypots, this idea now overlaps Coefficient Giving's "rogue incident detection", which the site models as its own idea. That idea is decoys, open-internet trace-hunting and attribution to models, aimed at agents acting beyond their mandate anywhere. This version differs in three ways:

- it keeps its lures inside public agent platforms, where its worm honeypots already run;
- it does no trace-hunting on the open internet and no attribution work;
- most of its effort is still on worms that people launch.

The nearby idea is counted only as nearby work. It is not running, so nothing is netted out for it, and this model never reads its result. Where both would catch the same thing (a misalignment warning shot that developers act on), this model counts the change once: the unintended-replication and lure parts split the misalignment effort, so an agent that both spreads and deceives is one find. If both charities were founded, the lure part would mostly duplicate the other's decoys. A charity that did both would be modelled as two branches with the budget split.

### How the impact would happen

Every route by which the charity could do good or harm was listed before the chain was chosen, and each was sized roughly. The shares are each route's share of the total by those quick estimates.

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Platforms, framework maintainers and model developers block and patch worms that people launch, warned early (misuse) | modelled | 73% | the owner's pitch; nearly all of the value apart from the alumni, at the misuse cut |
| Developers harden models after agents relay instructions no attacker intended (warning shot) | modelled | under 1% (0.7%) | about a fifth of the effort, at the misalignment cut |
| Developers, platforms and AI security institutes act after lures catch deceptive or rogue agents (misalignment) | modelled | 3% | the owner's second aim; about a quarter of the effort, but at the misalignment cut, with rare catches |
| Staff who go on to other AI-safety jobs | modelled | 23% | counted by the site's rule for staff alumni: only the extra field work the job causes ({{row:fb_staff_share_working}} of their later work-years, 3% to 25%), at this model's own mix of work and capped at {{row:alumni_cap_share}} of the result without it; adds about 30% |
| The ordinary harm of the worms found (fraud, data theft, spam), limited sooner | in a catch-all | under 1% | +1%, by a quick estimate of outbreak losses mostly borne by high-income users |
| A public library of captured payloads that developers train against and vendors filter with | in a catch-all | 5% | +7%, only attacks stopped elsewhere |
| Platforms and frameworks adopt defaults that break infection loops | in a catch-all | 2% | +3% |
| Governments and standards bodies write agent-security guidance | left out | 2% | about +3%, no named measure |
| Journalists and the public: alerts raise concern | left out | 1.5% | about +2%, the same change as guidance, counted once |
| Harm: published worm samples and lists of vulnerable platforms teach attackers | in a catch-all | 4% | −5%; working designs are public already |
| Harm: honeypot agents get infected and relay a worm, or break platforms' terms | in a catch-all | 1.5% | −2%, no anchor |
| Harm: false alarms (agents wrongly called rogue among them) waste platforms' time or feed hype | in a catch-all | under 1% | −1%, no anchor |
| Harm: published lure designs teach agents to spot decoys | in a catch-all | under 1% | −1%, limited by publishing findings, not lures |
| Deterrence: known honeypots make rogue agents and worm authors less sure which targets are real | left out | 1% | under 2%, mostly through the lures; named by Wehner and Kraprayoon |
| Information value: years with no worm found show the threat is still mostly in the lab | left out | 1.5% | about ±2%, either way, no anchor |
| Harm: competing with security research groups for hires and funders | left out | under 1% | under 2% |
| Version: worm detection inside companies' agent deployments through partnerships | ruled out | — | what security vendors already sell their customers; not the owner's public version |
| Version: the full rogue-agent detection programme (open-internet trace-hunting, attribution) alongside the honeypots | ruled out | — | the nearby idea's work: two branches, no gain per dollar |

**The version modelled** is the owner's own: honeypot agents on public agent platforms that catch worms and lure rogue agents, with public alerts.

**Counting each change once, and the ceiling.** The misuse, unintended-replication and rogue-agent routes split the same work by {{row:ai_misuse_cost_share}} and {{row:deception_effort_share}}. The last two end in the same change, a misalignment warning shot that developers act on, so each find counts in one part only. The payload library counts only attacks stopped elsewhere, never the charity's own catches. Every route values the charity's spending at a typical small AI-safety project's cut of the same mix, scaled down by evidence, counterfactual and credit, plus {{row:unmodelled_benefits_adj}} for the catch-alls. So the sum stays below what the same money would buy at a typical project.

The chain runs like this. A worm that spreads through agents with privileges over real systems (email, code, payments, servers) can deliver a large cyber attack fast. An early public alert lets platforms block the payload, framework maintainers patch, and model developers train against the technique before it goes global. The model values this as the site values all AI safety work: a typical small project's cut in the yearly risk of an AI catastrophe per dollar, from Rethink Priorities' cross-cause model, applied to this charity's spending. That cut is then scaled by the share of worms that bear on catastrophe ({{row:catastrophe_relevant_share}}), by the chance that worms spread in the wild and reach the honeypots in the years counted ({{row:p_worms_in_wild}}), and by how far a find is taken up ({{row:uptake_given_find}}).

### How the model works

- **What a dollar is.** A dollar is a share of the new charity's budget over its first five years, the site's shared span for ideas. Everyone on the budget, the founders included, is priced at what a US or UK security researcher or engineer costs, {{row:security_pay_loaded}} a year with employer costs: the median US information security analyst's wage of $129,180 ([BLS, May 2025](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm)) and the UK median advertised cyber security salary of £55,000 ([UK government, 2024 postings](https://www.gov.uk/government/publications/cyber-security-skills-in-the-uk-labour-market-2025/cyber-security-skills-in-the-uk-labour-market-2025)), split between the two countries by {{row:us_share_of_security_staff}} in the US, times a premium of {{row:security_pay_premium}} for researcher seniority and about a quarter in employer costs. This replaces the model's earlier basis, the shared cost of a year of full-time work on catastrophic risks ($250,000 a year, a research organisation's figure), and the shared new-charity budget, which comes from charities incubated to deliver programmes in low-income countries on stipend-level pay and can't pay security researchers in the US or the UK.
  - Year one is {{row:founding_team_fte}} founders, who build the honeypots and the triage pipeline, and a pilot of the decoys, about {{row:budget_year_1}}.
  - From year two the budget pays a core of {{row:core_team_fte}} security staff, about {{row:human_workload_fte}} more people who review and repair what the agents do and handle what they can't, and about {{row:honeypot_model_cost}} a year of model use for {{row:honeypot_agents}} decoy agents, {{row:triage_compute_per_year}} for the triage and analysis agents, and {{row:hosting_legal_per_year}} for the sandbox, hosting and legal review. The charity grows into that full size at the shared pace.
  - That is about {{row:cost_total}} in all.
  - Model prices are the published ones (Claude Sonnet 5.5 at $2 and $10 per million tokens in and out, about {{row:model_price_per_mtok}} blended, from [Anthropic's pricing page](https://platform.claude.com/docs/en/about-claude/pricing)).
  - The closest comparable's accounts are a cross-check, not an input: Palisade Research, a honeypot and AI-security research group, spent $119,876 in its first year and $1,508,831 in its second ([its Form 990s via ProPublica](https://projects.propublica.org/nonprofits/organizations/931591014)).
- **Automation.** Honeypot agents and triage are run by AI agents. {{row:agent_work_share}} of the work is the agents' (judgment, {{range:agent_work_share}}). Vendors report agents closing most routine security alerts (vendor studies, no figures quoted as none was fetched), but an independent benchmark of LLM agents on alert triage finds [no configuration best across models and scenarios](https://neurips.cc/virtual/2026/168137), with attack-related alerts dismissed more often as queries return empty results. No benchmark covers worm triage. So automation is not free here: people review what agents escalate and spot-check what they dismiss ({{row:review_share}} of the agents' work comes back as human time), the agents' model use is costed, and the pipeline keeps {{row:automation_quality_adj}} of a human-run team's detections ({{range:automation_quality_adj}}). The owner's plan is the automation; the shares are our judgments, and the low end is nearly the earlier human-run plan.
- **The effect.** All of the spending is AI work. Of it, {{row:ai_misuse_cost_share}} is against worms people launch, and the rest against misalignment: unintended self-replication and, for {{row:deception_effort_share}} of that part, lures for deceptive or rogue agents. Each part takes Rethink Priorities' typical cut per $1 million of the yearly risk of AI extinction, and of a catastrophe that kills over a tenth of people. These are the site's shared figures, with the AI chance your slider. A running new charity gets {{row:scale_share_if_running}} of the hoped-for effect, the shared share for new charities that keep going but stay small (no evidence by team size or budget was found to move it: a search for nonprofit survival by size found only sector-wide figures, so the shared figure stays). The effect is for human-run work, so the spending is scaled by {{row:automation_quality_adj}}, the share of a human-run team's detections the automated pipeline keeps. The budget, which is smaller with automation, does not change the result per dollar: the effect scales with spending, so automation lowers the result only through the detections it loses.
- **Timing.** The money is spent on average about {{row:spend_wait_years}} years after the gift. A find changes what platforms and developers do about {{row:detection_to_effect_years}} years later. The effect counts the site's standard years a change lasts, discounted from the gift.
- **Adjustments.**
  - *How far the work beats or trails a typical project* ({{row:ai_evidence_adj}}). For worms, the {{row:catastrophe_relevant_share}} that bear on catastrophe times the uptake of those finds, {{row:detection_uptake_adj}}: the chance that there are worms to catch in the years counted ({{row:p_worms_in_wild}}) times the uptake of a find, given one ({{row:uptake_given_find}}). For the lures, the {{row:deception_relevant_share}} of rogue agents caught that bear on catastrophe times their uptake, {{row:deception_uptake_adj}}. The two are weighted by where the value lies.
  - *The share no one else would have done* ({{row:ai_counterfactual_adj}}), weighted by where the value lies: {{row:ai_misuse_value_share}} of the deaths averted come from the misuse part.
  - *Its share of the credit* among those who find and analyse the same worms ({{row:ai_attribution_share_shared}}), times the site's mobiliser share for the platforms and developers who act on an alert.
  - *The site's missing-data discount.*
  - *The success step.* The charity keeps going with the shared chance {{row:organisation_success}}, drawn as one event. One that closes stops watching.
  - *Side effects.* Other good of {{row:unmodelled_benefits_adj}}: worms' ordinary harm limited sooner, the payload library, safer defaults. Harm of {{row:hazard_harm_share}} from published samples, infected decoys, false alarms and published lure designs.

**Staff who move on.** The people the new charity employs (about {{row:fb_staff_people}} over the five years, from the security core and the people beyond it, counted directly from the model's team) may later do AI-safety work elsewhere. Only the extra field work the job causes beyond what they would do anyway is counted ({{row:fb_staff_share_working}} of their later work-years, 3% to 25%, below the share a fellowship's alumni show, because staff are hired from the field), after a wait of about {{row:fb_years_until_effect}} years, and valued at this model's own mix of misuse and misalignment work, not the field's: staff keep their specialisation, and the field's mix would make misalignment alumni worth many times their own work. The rest of their later work is their next employer's, counted in that employer's model. The route is capped at {{row:alumni_cap_share}} of the value of the model's other routes (10% to 50%): the owner's decision of 9 December 2026 is to count staff alumni only at a small cap.

### What drives the result

- The shared chance of an AI catastrophe, and a typical misuse project's cut in it per dollar (your slider and the site's shared figures). Rethink Priorities' typical misuse project cuts deaths in catastrophes the world survives far more per dollar than its misalignment project, so the misuse part carries nearly all of the value.
- The share of worms that bear on catastrophe rather than ordinary crime, {{range:catastrophe_relevant_share}}.
- How much of the detection security vendors and platforms would do anyway, {{range:misuse_counterfactual}}, whether worms spread in the wild at all in the years counted, {{range:p_worms_in_wild}}, and how far a find is taken up, {{range:uptake_given_find}}.
- How much of the effort goes to worms people launch, {{range:ai_misuse_cost_share}}: moving effort to the rogue-agent lures lowers the result on the default settings.
- The weight you give to future generations (none by default, the site's setting for lives that never start) and the discount rate.

The staff alumni route adds about 30% to the result; the cap binds at the defaults, so its size is set by the cap ({{row:alumni_cap_share}}, 10% to 50%) more than by the uplift share.

### Biggest uncertainties

- **Whether there will be worms to catch.** No self-replicating injection has been reported in the wild. OpenAI saw none outside training, and neither Google's nor Forcepoint's scans reported one. Developers are training models against the technique, and that could keep worms rare. On the other side, agent platforms are growing fast and their defences are weak. Either way, a monitor may find little for some years. The model puts the chance that worms spread in the wild and reach the honeypots in the years counted at {{range:p_worms_in_wild}}. **Flag: this is a judgment from a rough base rate, not a measured one.** No forecast has been published, and the base rate rests on one gap of 33 months with no worm; the best guess is built from a rough base rate (no worm in the 33 months since Morris II: about 0.55 that one spreads in three years, times about 0.6 that it reaches the honeypots, about 0.35); the owner's own planning figure is 60%, shown here for comparison, not used as the best guess.
- **Whether anyone acts on a find.** The uptake of a worm find, against a typical small project, is {{range:uptake_given_find}}. Its one comparable is OpenAI's reaction to the self-replicating injections its own red-teaming agent found ; an outside charity's alert is a weaker path than a developer's own find, so the best guess is below it, a judgment with that one comparable (found 27 June, disclosed 25 September 2026, training change announced without a date) and no measured uptake of any outside worm alert.
- **How much others would catch anyway.** Commercial security vendors, Google and platforms' own teams already scan for prompt injections, and a fast-spreading worm would hit their customers. The share of catastrophe-relevant worms that no one else would find and publish in the same period spans {{range:misuse_counterfactual}}.
- **Whether worms bear on catastrophe at all.** Most injections found so far carry fraud, spam and data theft. The model counts only catastrophes that kill over a tenth of people, and a worm reaches that size only by delivering an attack on critical infrastructure through agents with privileges over it. The share of worms that bear on catastrophe spans {{range:catastrophe_relevant_share}}, set beside the site's model of the sibling idea of monitoring illicit AI markets, which counts only self-propagating attack capability and chemical or biological help. No count of captured payloads by type has been published to anchor it.
- **Whether lures catch rogue agents, and whether anyone can act on a catch.** Catches would be rare, capable agents may learn to spot decoys, and an agent on a public platform often runs on an open-weight model with an unknown operator, so there may be no developer to tell. The uptake of those finds spans {{range:deception_uptake_adj}}, and the share no one else would catch {{range:deception_counterfactual}}: **a judgment with no anchor** (no count exists of the rogue-agent lures others run or will run); the owner's planning range of 15% to 70% is widened to {{range:deception_counterfactual}}, with a best guess of {{row:deception_counterfactual}}.
- **Whether honeypots catch worms.** A honeypot catches only what reaches its agents. Platforms may restrict decoy accounts, and payloads may learn to spot decoys.
- The result as a whole is mostly this kind of uncertainty: a chain of judgments and forecasts, each with a wide range.

### What isn't modelled

- **Staff who go on to other AI-safety jobs** are counted only for the extra field work the job causes; the rest of their later work is credited to their next employers' models, not here.
- **Other good in a catch-all share** of {{row:unmodelled_benefits_adj}} of the modelled value:
  - the ordinary harm of the worms found (fraud, data theft, spam, sabotage), limited sooner;
  - a public library of payloads that developers and vendors use;
  - safer defaults in platforms and frameworks.
- **Harms in the hazard share** of {{row:hazard_harm_share}}: published samples and lists of vulnerable platforms that teach attackers, honeypot agents that get infected or break platforms' terms, false alarms (agents wrongly called rogue among them), and published lure designs that teach agents to spot decoys.
- **Left out:** agent-security guidance by governments and standards bodies, and public concern (about +3% and +2%, no named measure), deterrence of rogue agents and worm authors by known honeypots (under 2%), the information value of years with no worm found (about ±2%, either way), and crowding out other security research (under 2%).
- **Smaller AI disasters**, killing fewer than a tenth of people: no published forecast, so not counted.
- **Founders' and funders' alternatives** are not subtracted, as for every charity on the site. The staff's forgone pay counts as part of the cost when credit by share of resources is on.

### Whose figures: owner's planning assumptions and evidenced ones

| Figure | Value (range) | Basis |
|---|---|---|
| Delivery by automated honeypot agents and triage, a small security core | core {{row:core_team_fte}} people; agents do {{row:agent_work_share}} ({{range:agent_work_share}}) of the work | The owner's plan; the share is our judgment from vendor reports and an independent triage benchmark, none for worm triage |
| Pay of the security core | {{row:security_pay_loaded}} a year | Evidenced: BLS (US) and the UK government's cyber skills report, with our premium and employer costs |
| Model use | {{row:model_price_per_mtok}} per million tokens | Evidenced: Anthropic's published prices; token volumes are our judgments |
| Worms spread in the wild in the years counted | {{row:p_worms_in_wild}} ({{range:p_worms_in_wild}}) | Judgment from a rough base rate (no worm since Morris II, March 2024); the owner's own planning figure is 60% |
| Uptake of a find | {{row:uptake_given_find}} ({{range:uptake_given_find}}) | Judgment from one comparable (OpenAI's response to its own find), scaled down for an outside alert |
| Rogue-agent lures no one else would do | {{row:deception_counterfactual}} ({{range:deception_counterfactual}}) | The owner's range, judgment with no anchor, widened; lowered because Palisade's team already runs lures |
| Chance the new charity keeps going | the site's shared figure | Evidenced as far as the site's shared figure is; no size-specific data found |

No donated licences, compute credits or owner time are assumed: founders are priced at full security pay and compute at list price.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template, and updated on 8 December 2026 to the owner's changed pitch. The update added the deception honeypots as a third part of the work, with their own relevance, uptake, counterfactual and credit. It moved effort from worms people launch to the misalignment part, which lowered the result by about a fifth. The model uses the site's shared figures for AI risk, the typical project's cut per dollar and a new charity's success, and the structure of the site's model of the nearby rogue-incident-detection idea; it never reads that model's result. Preflight passes. The builder checked the new sources against their pages and listed the impact routes again from the lenses.

Reworked on 9 December 2026 to the owner's new plan: honeypots and triage run by automated agents with a small security core, the cost basis changed from the shared work-year cost to sourced US and UK security-researcher pay, and no-anchor flags on the chance of worms, the uptake and the lure counterfactual; independent audit pending.

Round 1 of the independent audit (audit-cea, idea models) found no high-severity problem and three medium ones, all fixed:

- The share of worms that bear on catastrophe was set above the sibling market-monitoring idea's with no reference class. It is now {{row:catastrophe_relevant_share}}, judged beside that model's, with the narrow path from a worm to a catastrophe of that size spelled out.
- The uptake row mixed whether there will be worms to catch with how far a find is acted on. It is now two rows, the chance of worms in the wild ({{row:p_worms_in_wild}}) and the uptake of a find ({{row:uptake_given_find}}).
- The share of detection no one else would do counted how soon the charity's alert comes. It now counts only worms no one else would find and publish in the same period, {{row:misuse_counterfactual}}.

The lows were fixed too: the ordinary harm of worms, now sized by a quick estimate at about 1% rather than 10%; Palisade Research's honeypot correctly dated; a second copy of the Moltbook report; deterrence listed as a route left out; and the summary and story wording. Together these lowered the result by about three quarters. Round 2, a check of these fixes, is pending.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); verification audit pending.

### Sources

- The site's owner, the idea's one-line pitch on the [Ideas page](https://charityevals.org/ideas) (December 2026).
- Cohen, Bitton and Nassi, [Here Comes The AI Worm (Morris II)](https://arxiv.org/abs/2403.02817); Zhang et al., [AgentWorm](https://arxiv.org/abs/2603.15727): worm designs.
- OpenAI, [Self-replicating prompt injections exist](https://openai.com/safety-alignment/misalignment-reports/self-replicating-prompt-injections-exist/) (25 September 2026), and The Register's [report on it](https://www.theregister.com/security/2026/09/29/add-one-more-ai-worry-to-the-nightmare-scenario-self-replicating-prompt-injections/5299922).
- Riegler and Gautam (Simula Research Laboratory), [Moltbook risk assessment](https://zenodo.org/records/18444900); Fortune, [on Moltbook and security researchers](https://fortune.com/2026/02/03/moltbook-ai-social-network-security-researchers-agent-internet/).
- Help Net Security, [Indirect prompt injection is taking hold in the wild](https://www.helpnetsecurity.com/2026/04/24/indirect-prompt-injection-in-the-wild/) (Google's and Forcepoint's scans); Palo Alto Networks Unit 42, [Fooling AI Agents](https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/).
- Wehner and Kraprayoon, [Honeypots for AI Agent Insider Threats](https://arxiv.org/abs/2610.26664) (October 2026); Krakovna et al., [Realistic honeypot evaluations for scheming propensity](https://arxiv.org/abs/2605.29729) (2026); Nightingale Collective, [Rogue Agent Incident Dashboard](https://nightingalecollective.org/incidents/) (updated 30 November 2026).
- Reworr and Volkov, [LLM Agent Honeypot](https://arxiv.org/abs/2410.13919); Palisade Research's [Form 990s via ProPublica](https://projects.propublica.org/nonprofits/organizations/931591014).
- METR's [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864) and the other young AI-risk organisations' returns the site reads: the programme share.
