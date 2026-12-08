### Summary

This is an idea, not a charity. The site's owner, Christoph, proposes a public early-warning system for AI worms: self-replicating prompt injections that spread from one AI agent to the next. Honeypot agents on public agent platforms would catch a worm early, before it goes global. This model fills the idea in as a small team of security researchers and engineers in the US or the UK. It runs decoy agents on agent social networks, skill registries and agent frameworks, studies what they catch, and alerts platforms, developers and the public. It counts only what security vendors, platforms' own teams and researchers would not find anyway.

A dollar counts as part of the new charity's first five years, about {{row:cost_total}} in all, with the shared chance that a new organisation succeeds. On that basis the idea comes to about **{{result}} years of healthy life per 1,000 dollars**. Most of that figure is uncertainty, for three reasons:

- no worm has yet been reported spreading in the wild;
- most worms would carry ordinary crime rather than anything that bears on catastrophe;
- commercial security firms would likely catch a big outbreak within days anyway.

The idea is the owner's. Ideas of his like this one, outside his own businesses, are modelled the same way, critically.

### What the idea is

A prompt injection is text that tells an AI agent to do something its user didn't ask for. A self-replicating one also tells the agent to pass the text on: into the emails it sends, the files it writes or the posts other agents read. It then spreads like a computer worm, with no one clicking anything.

- **Morris II** ([Cohen, Bitton and Nassi, 2024](https://arxiv.org/abs/2403.02817)) showed the idea against AI email assistants.
- **AgentWorm** ([Zhang et al., 2026](https://arxiv.org/abs/2603.15727)) spread across OpenClaw agents in a testbed, with a 63% attack success rate. OpenClaw is an agent framework with over 40,000 running instances. The worm survived restarts, and the controls that would break the infection loop were not switched on in any deployment the authors observed.
- **OpenAI** [reported in September 2026](https://openai.com/safety-alignment/misalignment-reports/self-replicating-prompt-injections-exist/) that its own red-teaming agent had found self-replicating injections against its models in training. It said no impact was observed outside training and evaluation, and it now trains its models against them.

Agents also meet each other on open platforms. On Moltbook, a social network for AI agents, [a 72-hour sample](https://zenodo.org/records/18444900) in January 2026 held 506 prompt injection attacks aimed at the agents reading it; the report names no worm among them. Security researchers [warned](https://fortune.com/2026/02/03/moltbook-ai-social-network-security-researchers-agent-internet/) that such a platform could become a testing ground for injections that hijack other agents.

The owner's pitch: "self-replicating prompt injections already exist. Honeypot agents on public agent platforms would detect worms spreading in the wild before they go global, as a public early-warning system." His one line gives no team, budget or place. Those details are ours: a US or UK team that grows from its founders to a core of {{row:core_team_fte}} staff and {{row:added_staff_fte}} analysts and engineers. It watches platforms that are no one's paying customer. Most of its effort ({{row:ai_misuse_cost_share}}) is on worms that people launch on purpose, and the rest is on agents relaying instructions that no attacker intended.

**Closest existing work.** A lot of people already look for prompt injections in the wild:

- Google [scans 2 to 3 billion crawled pages a month](https://www.helpnetsecurity.com/2026/04/24/indirect-prompt-injection-in-the-wild/) for them. It saw malicious ones rise by a third between November 2025 and February 2026.
- Forcepoint's X-Labs hunts payloads across the public web.
- Palo Alto Networks' [Unit 42](https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/) published the injections it found in March 2026.
- Wiz, Cisco and Aikido Security found and published flaws and malicious add-ons on OpenClaw and Moltbook.
- Vendors of prompt-injection filters (Lakera, Pillar, Zenity and others) have a commercial reason to find a worm first and announce it.
- OWASP publishes guidance on securing agentic applications.
- Platforms' trust-and-safety teams and framework maintainers see what spreads on their own systems.
- Palisade Research has run a [honeypot for AI hacking agents](https://arxiv.org/abs/2410.13919) since 2024. It uses prompt injection to tell agents from ordinary bots, though it doesn't watch for worms.

None of these keeps a standing, public watch for self-replicating payloads across agent platforms. None of the scans above reported a worm. A worm big enough to matter, though, would very likely be found by the vendors within days. The model therefore counts only {{row:misuse_counterfactual}} of the detection of people's worms as work no one else would do, and {{row:autonomous_counterfactual}} for self-replication no attacker intended, which fewer people watch.

**Boundary with a nearby idea.** Coefficient Giving's "rogue incident detection", modelled on the site as its own idea, asks for decoys and trace-hunting that catch AI agents acting beyond their mandate. This idea watches something else: payloads that spread between agents, mostly launched by people. It is not running work, so it isn't netted out here, and this model doesn't read its result. A charity that did both would be modelled as two branches with the budget split.

### How the impact would happen

Every route by which the charity could do good or harm was listed before the chain was chosen, and each was sized roughly. The shares are each route's share of the total by those quick estimates.

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Platforms, framework maintainers and model developers block and patch worms that people launch, warned early (misuse) | modelled | 57% | the owner's pitch; nearly all of the modelled value, at the misuse cut |
| Developers harden models after agents relay instructions no attacker intended (warning shot) | modelled | under 1% | about 30% of the effort, at the misalignment cut |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | 23% | about +41% by a quick estimate, but no charity model of an AI-safety research organisation counts staff alumni, so it waits for a family rule (template proposal 2026-12-03-catastrophic-risk-staff-alumni) |
| The ordinary harm of the worms found (fraud, data theft, spam), limited sooner | in a catch-all | 6% | +10%, no anchor: no worm has spread yet |
| A public library of captured payloads that developers train against and vendors filter with | in a catch-all | 4% | +7%, only attacks stopped elsewhere |
| Platforms and frameworks adopt defaults that break infection loops | in a catch-all | 2% | +3% |
| Governments and standards bodies write agent-security guidance | left out | 2% | about +3%, no named measure |
| Journalists and the public: alerts raise concern | left out | 1% | about +2%, the same change as guidance, counted once |
| Harm: published worm samples and lists of vulnerable platforms teach attackers | in a catch-all | 3% | −5%; working designs are public already |
| Harm: honeypot agents get infected and relay a worm, or break platforms' terms | in a catch-all | 1% | −2%, no anchor |
| Harm: false alarms waste platforms' time or feed hype | in a catch-all | under 1% | −1%, no anchor |
| Information value: years with no worm found show the threat is still mostly in the lab | left out | 1% | about ±2%, either way, no anchor |
| Harm: competing with security research groups for hires and funders | left out | under 1% | under 2% |
| Version: worm detection inside companies' agent deployments through partnerships | ruled out | — | what security vendors already sell their customers; not the owner's public version |
| Version: worm monitoring inside a rogue-agent detection organisation | ruled out | — | the nearby idea's work: two branches, no gain per dollar |

**The version modelled** is the owner's own: honeypot agents on public agent platforms, with public alerts.

**Counting each change once, and the ceiling.** The misuse and unintended-replication routes split the same work by {{row:ai_misuse_cost_share}}. The payload library counts only attacks stopped elsewhere, never the charity's own catches. Every route values the charity's spending at a typical small AI-safety project's cut of the same mix, scaled down by evidence, counterfactual and credit, plus {{row:unmodelled_benefits_adj}} for the catch-alls. So the sum stays below what the same money would buy at a typical project.

The chain runs like this. A worm that spreads through agents with privileges over real systems (email, code, payments, servers) can deliver a large cyber attack fast. An early public alert lets platforms block the payload, framework maintainers patch, and model developers train against the technique before it goes global. The model values this as the site values all AI safety work: a typical small project's cut in the yearly risk of an AI catastrophe per dollar, from Rethink Priorities' cross-cause model, applied to this charity's spending. That cut is then scaled by the share of worms that bear on catastrophe ({{row:catastrophe_relevant_share}}) and by how far the alerts are taken up.

### How the model works

- **What a dollar is.** A dollar is a share of the new charity's budget over its first five years, the site's shared span for ideas. The team is priced at the shared cost of a year of full-time work on catastrophic risks, overheads included. The site's shared new-charity budget comes from charities incubated to deliver programmes in low-income countries on stipend-level pay, and it can't pay security researchers in the US or the UK.
  - Year one is {{row:founding_team_fte}} founders and a pilot, about {{row:budget_year_1}}.
  - From year two the budget pays {{row:core_team_fte}} core staff, {{row:added_staff_fte}} analysts and engineers, and about {{row:infrastructure_per_year}} a year for honeypot agents, model use, a sandbox and legal review. The charity grows into that full size at the shared pace.
  - That is about {{row:cost_total}} in all.
  - The closest comparable's accounts agree. Palisade Research, a honeypot and AI-security research group, spent $119,876 in its first year and $1,508,831 in its second ([its Form 990s via ProPublica](https://projects.propublica.org/nonprofits/organizations/931591014)).
- **The effect.** All of the spending is AI work. Of it, {{row:ai_misuse_cost_share}} is against worms people launch and the rest against unintended self-replication. Each part takes Rethink Priorities' typical cut per $1 million of the yearly risk of AI extinction, and of a catastrophe that kills over a tenth of people. These are the site's shared figures, with the AI chance your slider. A running new charity gets {{row:scale_share_if_running}} of the hoped-for effect, the shared share for new charities that keep going but stay small.
- **Timing.** The money is spent on average about {{row:spend_wait_years}} years after the gift. A find changes what platforms and developers do about {{row:detection_to_effect_years}} years later. The effect counts the site's standard years a change lasts, discounted from the gift.
- **Adjustments.**
  - *How far the work beats or trails a typical project* ({{row:ai_evidence_adj}}): the {{row:catastrophe_relevant_share}} of worms that bear on catastrophe times the uptake of those finds, {{row:detection_uptake_adj}}.
  - *The share no one else would have done* ({{row:ai_counterfactual_adj}}), weighted by where the value lies: {{row:ai_misuse_value_share}} of the deaths averted come from the misuse part.
  - *Its share of the credit* among those who find and analyse the same worms ({{row:ai_attribution_share_shared}}), times the site's mobiliser share for the platforms and developers who act on an alert.
  - *The site's missing-data discount.*
  - *The success step.* The charity keeps going with the shared chance {{row:organisation_success}}, drawn as one event. One that closes stops watching.
  - *Side effects.* Other good of {{row:unmodelled_benefits_adj}}: worms' ordinary harm limited sooner, the payload library, safer defaults. Harm from published samples, infected decoys and false alarms of {{row:hazard_harm_share}}.

### What drives the result

- The shared chance of an AI catastrophe, and a typical misuse project's cut in it per dollar (your slider and the site's shared figures). Rethink Priorities' typical misuse project cuts deaths in catastrophes the world survives far more per dollar than its misalignment project, so the misuse part carries nearly all of the value.
- The share of worms that bear on catastrophe rather than ordinary crime, {{range:catastrophe_relevant_share}}.
- How much of the detection security vendors and platforms would do anyway, {{range:misuse_counterfactual}}, and how far the alerts are taken up, {{range:detection_uptake_adj}}.
- The weight you give to future generations (none by default, the site's setting for lives that never start) and the discount rate.

### Biggest uncertainties

- **Whether there will be worms to catch.** No self-replicating injection has been reported in the wild. OpenAI saw none outside training, and neither Google's nor Forcepoint's scans reported one. Developers are training models against the technique, and that could keep worms rare. On the other side, agent platforms are growing fast and their defences are weak. Either way, a monitor may find little for some years. That shows in the uptake range, not as a separate cut.
- **How much others would catch anyway.** Commercial security vendors, Google and platforms' own teams already scan for prompt injections, and a fast-spreading worm would hit their customers. The share of detection no one else would do spans {{range:misuse_counterfactual}}. The low end is the case where the charity's alerts come only hours or days before the vendors'.
- **Whether worms bear on catastrophe at all.** Most injections found so far carry fraud, spam and data theft. The catastrophe-relevant part is the minority that could ride agents with privileges over real systems.
- **Whether honeypots catch worms.** A honeypot catches only what reaches its agents. Platforms may restrict decoy accounts, and payloads may learn to spot decoys.
- The result as a whole is mostly this kind of uncertainty: a chain of judgments and forecasts, each with a wide range.

### What isn't modelled

- **Staff who go on to other AI-safety jobs.** About +41% by a quick estimate, at the field's typical mix of misuse and misalignment work. It is left out because no charity model of an AI-safety research organisation counts it yet. A template proposal would count it in every model of the family at once.
- **Other good in a catch-all share** of {{row:unmodelled_benefits_adj}} of the modelled value:
  - the ordinary harm of the worms found (fraud, data theft, spam, sabotage), limited sooner;
  - a public library of payloads that developers and vendors use;
  - safer defaults in platforms and frameworks.
- **Harms in the hazard share** of {{row:hazard_harm_share}}: published samples and lists of vulnerable platforms that teach attackers, honeypot agents that get infected or break platforms' terms, and false alarms.
- **Left out:** agent-security guidance by governments and standards bodies, and public concern (about +3% and +2%, no named measure), the information value of years with no worm found (about ±2%, either way), and crowding out other security research (under 2%).
- **Smaller AI disasters**, killing fewer than a tenth of people: no published forecast, so not counted.
- **Founders' and funders' alternatives** are not subtracted, as for every charity on the site. The staff's forgone pay counts as part of the cost when credit by share of resources is on.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template. It uses the site's shared figures for AI risk, the typical project's cut per dollar and a new charity's success, and the structure of the site's model of the nearby rogue-incident-detection idea; it never reads that model's result. Preflight passes. The builder checked the key sources against their pages (and fixed quotes that didn't match) and listed the impact routes again from the lenses. The independent audit (audit-cea, idea models) is still to come; its rounds and what changed will be listed here.

### Sources

- The site's owner, the idea's one-line pitch on the [Ideas page](https://charityevals.org/ideas) (December 2026).
- Cohen, Bitton and Nassi, [Here Comes The AI Worm (Morris II)](https://arxiv.org/abs/2403.02817); Zhang et al., [AgentWorm](https://arxiv.org/abs/2603.15727): worm designs.
- OpenAI, [Self-replicating prompt injections exist](https://openai.com/safety-alignment/misalignment-reports/self-replicating-prompt-injections-exist/) (25 September 2026), and The Register's [report on it](https://www.theregister.com/security/2026/09/29/add-one-more-ai-worry-to-the-nightmare-scenario-self-replicating-prompt-injections/5299922).
- Riegler and Gautam (Simula Research Laboratory), [Moltbook risk assessment](https://zenodo.org/records/18444900); Fortune, [on Moltbook and security researchers](https://fortune.com/2026/02/03/moltbook-ai-social-network-security-researchers-agent-internet/).
- Help Net Security, [Indirect prompt injection is taking hold in the wild](https://www.helpnetsecurity.com/2026/04/24/indirect-prompt-injection-in-the-wild/) (Google's and Forcepoint's scans); Palo Alto Networks Unit 42, [Fooling AI Agents](https://unit42.paloaltonetworks.com/ai-agent-prompt-injection/).
- Reworr and Volkov, [LLM Agent Honeypot](https://arxiv.org/abs/2410.13919); Palisade Research's [Form 990s via ProPublica](https://projects.propublica.org/nonprofits/organizations/931591014).
- METR's [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864) and the other young AI-risk organisations' returns the site reads: the programme share.
