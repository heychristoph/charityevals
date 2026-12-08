### Summary

This is an idea, not a charity. The site's owner, Christoph, proposes trust and reputation infrastructure for AI agents. As agents buy, sell and cooperate with each other, no one can tell which agent, operator or model to trust. An open reputation layer, with identity, track record and incident history, would make misbehaviour costly and spread safety norms without central control.

Most of the identity part is already being built, commercially and in standards bodies, so this model fills the idea in as the part no one sells. It is a small US nonprofit that keeps an open, verified record of incidents and track records, linked to the agent IDs those systems issue. A free API lets platforms, payment networks and other agents check the record before they transact. The model counts only what the identity builders, payment networks' own fraud scores and the existing incident databases would not do anyway.

A dollar counts as part of the new charity's first five years, about {{row:cost_total}} in all, with the shared chance that a new organisation succeeds. On that basis the idea comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} on the model's ranges. Most of that figure is uncertainty, for three reasons:

- most of what an agent reputation record would hold is ordinary fraud and failure, not anything that bears on catastrophe;
- reputation systems are easy to game, and the one open agent registry studied is mostly fake reviews;
- the agents that matter most for catastrophe (a rogue agent, an attacker's tool) are the least likely to carry a stable ID.

The idea is the owner's. Ideas of his like this one, outside his own businesses, are modelled the same way, critically.

### What the idea is

The owner's pitch: "as agents transact and cooperate with each other, there is no way to know which agent, operator or model to trust. An open reputation layer (identity, track record, incident history) makes misbehaviour costly and spreads safety norms without central control." It gives no team, budget or place; those are ours.

**The research behind it.** Chan and colleagues proposed [IDs for AI systems](https://arxiv.org/abs/2406.12137) in 2024. An ID would let people who meet an agent see its certifications, let investigators find who is responsible after an incident, and link to a record of the agent's past incidents. They argue IDs matter most "in settings where AI systems could have a large impact upon the world". Their earlier paper, [Visibility into AI Agents](https://arxiv.org/abs/2401.13138), set out agent identifiers, real-time monitoring and activity logs as ways to see where, why, how and by whom agents are used.

**Identity is being built already.** A lot of the layer exists or is on its way:

- **Payment networks.** Visa's Trusted Agent Protocol and Mastercard's Agent Pay require shopping agents to register their keys in each network's directory and sign their requests. Both build on [Cloudflare's Web Bot Auth](https://blog.cloudflare.com/secure-agentic-commerce/), and American Express uses it too.
- **Agent protocols.** Google's Agent2Agent protocol, now at the Linux Foundation, [added signed Agent Cards](https://opensource.googleblog.com/2026/04/a-year-of-open-collaboration-celebrating-the-anniversary-of-a2a.html) in its version 1.0.
- **Standards bodies.** NIST's National Cybersecurity Center of Excellence opened a [project on agent identity and authorization](https://www.nist.gov/news-events/news/2026/02/new-concept-paper-identity-and-authority-software-agents) in February 2026. A [W3C community group](https://www.w3.org/community/agent-identity/2026/04/24/call-for-participation-in-agent-identity-registry-protocol-community-group/) is writing open specifications for agent identity, and the OpenID Foundation has an AI identity working group. IETF drafts propose registries for agent identity.
- **Know Your Agent start-ups.** Vouched [sells agent verification](https://www.businesswire.com/news/home/20250522624223/en/Vouched-Launches-Know-Your-Agent-Verification-to-Bring-Trust-and-Identity-to-the-Next-Generation-of-AI-Agents) with an agent reputation directory, and others sell similar products.
- **Open registries.** ERC-8004, an Ethereum standard proposed in 2025, defines open registries for agents' identity, reputation and validation.

**Incident records exist, but not by agent.** The [AI Incident Database](https://incidentdatabase.ai/) and the OECD's [AI Incidents and Hazards Monitor](https://oecd.ai/en/incidents-methodology) record public AI harms by system and company. Neither ties an incident to a particular agent or operator, and neither is built for an agent to query before it transacts.

**Reputation is easy to game.** The one empirical study found of an open agent reputation registry, [Xiong and colleagues' study of ERC-8004](https://arxiv.org/abs/2606.26028), found most reviewers showing coordinated Sybil behaviour: 73.5%, 59.2% and 90.6% on three blockchains. Once those reviews were removed, 15.8%, 77.9% and 86.8% of the rated agents had no valid feedback left.

**The version modelled.** Since payment networks, Cloudflare, protocol builders, standards bodies and start-ups are building identity, a nonprofit would add little there. What no one sells is an open, cross-network record of how agents and their operators have behaved: verified incident reports and track records that link to whatever ID the agent carries, free to query. That is our version. It is a US team that grows from two founders (a trust-and-safety lead and an identity engineer) to {{row:core_team_fte}} core staff and {{row:added_staff_fte}} engineers and analysts who verify reports. About {{row:ai_misuse_cost_share}} of the work is on operators who use agents to do harm, and the rest is on agents that misbehave without their operator meaning them to.

### How the impact would happen

Every route by which the charity could do good or harm was listed before the chain was chosen, and each was sized roughly. The shares are each route's share of the total by those quick estimates.

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Platforms, marketplaces and payment networks refuse or limit agents and operators with a record of misuse | modelled | 18% | the owner's "makes misbehaviour costly"; most of the modelled value, at the misuse cut |
| Other agents query the record before they cooperate or transact | modelled | 5% | the "without central control" part; inside the same uptake judgment |
| Operators and developers fix agents to keep a clean record, and the norms spread | modelled | 5% | the owner's "spreads safety norms"; inside the same uptake judgment |
| Developers fix deception or mandate-breaking that the record shows across a model family | modelled | 1% | the misalignment part of the effort, at the smaller misalignment cut |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | 60% | about +210% by a quick estimate, large because the record itself is valued far below a typical project; no charity model of an AI-safety research organisation counts staff alumni, so it waits for a family rule (template proposal 2026-12-03-catastrophic-risk-staff-alumni) |
| Everyday fraud and scams by agents made costlier | in a catch-all | 3% | +10%, no anchor |
| The record as early-warning evidence for researchers and regulators | in a catch-all | 1% | +5%; incident databases already do this for systems and companies |
| Standards add incident-history fields to agent IDs | in a catch-all | under 1% | +2% |
| Harm: surveillance and privacy | in a catch-all | 1% | −4%; behaviour records tied to operators, and through them to people |
| Harm: small and open-source operators excluded, false reports against honest ones | in a catch-all | under 1% | −1% |
| Harm: false trust and gaming | in a catch-all | 2% | −6%; clean records on new identities, Sybil reports, agents that behave well only where watched |
| Harm: trust infrastructure speeds agent deployment | in a catch-all | 1% | −2.5%; the commercial identity layer does most of this anyway |
| Insurers price agent deployments on track records | left out | under 1% | about +2%; modelled in the site's AI risk insurance data idea |
| Regulators require incident reports tied to agent IDs | left out | under 1% | about +2%, no named measure |
| Information value: whether an open reputation layer can resist gaming | left out | under 1% | about ±2% |
| Harm: competing with standards groups and incident databases for staff and funders | left out | under 1% | under 1% |
| Version: building the identity layer itself | ruled out | — | being built by payment networks, Cloudflare, A2A, ERC-8004, start-ups and standards bodies |
| Version: an on-chain, crowd-rated registry | ruled out | — | exists (ERC-8004), and its feedback is mostly Sybil |

**Counting each change once, and the ceiling.** The platform, agent and operator routes end in the same change, agents and operators behaving better because misbehaviour is costly. They all sit inside one uptake judgment on one budget, so the change is counted once. The misuse and misalignment routes split the same work by {{row:ai_misuse_cost_share}}. Every route values the charity's spending at a typical small AI-safety project's cut, scaled down by evidence, counterfactual and credit, plus {{row:unmodelled_benefits_adj}} net for the catch-alls. So the sum stays below what the same money would buy at a typical project.

The chain runs like this. A public, verified record lets payment networks, marketplaces and agent platforms refuse agents and operators that have been used for attacks or fraud, and lets other agents decline to cooperate with them. Operators then pay a cost for misbehaviour, and developers see patterns of deception or mandate-breaking across a model family. The model values this as the site values all AI safety work: a typical small project's cut in the yearly risk of an AI catastrophe per dollar, from Rethink Priorities' cross-cause model, applied to this charity's spending. That cut is then scaled by the share of recorded misbehaviour that bears on catastrophe ({{row:catastrophe_relevant_share}}) and by how far the record is acted on ({{row:uptake_adj}}).

### How the model works

- **What a dollar is.** A dollar is a share of the new charity's budget over its first five years, the site's shared span for ideas. The team is priced at the shared cost of a year of full-time work on catastrophic risks, overheads included. The site's shared new-charity budget comes from charities incubated to deliver programmes in low-income countries on stipend-level pay, and it can't pay a trust-and-safety lead and an engineer in the United States.
  - Year one is {{row:founding_team_fte}} founders and a pilot, about {{row:budget_year_1}}.
  - From year two the budget pays {{row:core_team_fte}} core staff, {{row:added_staff_fte}} engineers and analysts, and about {{row:infrastructure_per_year}} a year for hosting, anti-gaming work, legal counsel and standards meetings. The charity grows into that full size at the shared pace.
  - That is about {{row:cost_total}} in all.
- **The effect.** All of the spending is AI work. Of it, {{row:ai_misuse_cost_share}} is against operators' misuse and the rest against agents' own misbehaviour. Each part takes Rethink Priorities' typical cut per $1 million of the yearly risk of AI extinction, and of a catastrophe that kills over a tenth of people. These are the site's shared figures, with the AI chance your slider. A running new charity gets {{row:scale_share_if_running}} of the hoped-for effect, the shared share for new charities that keep going but stay small.
- **Timing.** The money is spent on average about {{row:spend_wait_years}} years after the gift. Platforms and agents act on the record about {{row:work_to_effect_years}} years later, because integrations and standards take time. The effect counts the site's standard years a change lasts, discounted from the gift.
- **Adjustments.**
  - *How far the work beats or trails a typical project* ({{row:ai_evidence_adj}}): the {{row:catastrophe_relevant_share}} of recorded misbehaviour that bears on catastrophe, times the uptake of that part, {{row:uptake_adj}}.
  - *The share no one else would have done* ({{row:ai_counterfactual_adj}}), weighted by where the value lies: {{row:ai_misuse_value_share}} of the deaths averted come from the misuse part.
  - *Its share of the credit* among those who report incidents, issue the IDs and write the standards ({{row:ai_attribution_share_shared}}), times the site's mobiliser share for the platforms, networks and developers who act on the record.
  - *The site's missing-data discount.*
  - *The success step.* The charity keeps going with the shared chance {{row:organisation_success}}, drawn as one event. One that closes leaves a record no one maintains.
  - *Side effects.* Other good, net of surveillance and exclusion, of {{row:unmodelled_benefits_adj}}. Harm from false trust and gaming of {{row:hazard_harm_share}}, and from faster agent deployment of {{row:speedup_harm_share}}.

### What drives the result

- The shared chance of an AI catastrophe, and a typical misuse project's cut in it per dollar (your slider and the site's shared figures). Rethink Priorities' typical misuse project cuts deaths in catastrophes the world survives far more per dollar than its misalignment project, so the misuse part carries nearly all of the value.
- The share of recorded misbehaviour that bears on catastrophe rather than ordinary fraud, {{range:catastrophe_relevant_share}}.
- How far platforms, payment networks and agents act on the record, {{range:uptake_adj}}, and how much of the misuse record payment networks and identity companies would keep anyway, {{range:misuse_counterfactual}}.
- The weight you give to future generations (none by default, the site's setting for lives that never start) and the discount rate.

### Biggest uncertainties

- **Adoption.** A reputation record is worth only what its users do with it. The companies running agent identity (payment networks, Cloudflare, the big platforms) have their own fraud scores and may never query an outside record. Network effects favour one or two large players, and an open record may stay a niche.
- **Gaming.** Bad actors can drop an identity and register a new one, file fake reports against rivals, or build fake track records. On the open ERC-8004 registry most reviewers were Sybils. Verification costs staff time, and a record that can be gamed gives false trust.
- **Whether it reaches catastrophe.** Most of what the record would hold is scams, fraud and agents that fail at their task. The agents that matter most for catastrophe, a rogue agent or an attacker's tool, are the least likely to carry a stable ID or care about a record.
- **Privacy.** A record that links agents' behaviour to operators, and through them to people, is also a surveillance tool. Rules on what is recorded, for how long and who can see it would shape both the harm and the uptake.
- The result as a whole is mostly this kind of uncertainty: a chain of judgments and forecasts, each with a wide range.

### What isn't modelled

- **Staff who go on to other AI-safety jobs.** About +210% by a quick estimate, at the field's typical mix of misuse and misalignment work. It is so large here because the record itself is valued far below a typical project. It is left out because no charity model of an AI-safety research organisation counts it yet. A template proposal would count it in every model of the family at once.
- **Other good and harm in a net catch-all share** of {{row:unmodelled_benefits_adj}} of the modelled value: everyday fraud and scams made costlier, the record as early-warning evidence, standards fields, less surveillance and exclusion harms.
- **Harms in the hazard and speed-up shares**: false trust and gaming ({{row:hazard_harm_share}}), and faster agent deployment ({{row:speedup_harm_share}}).
- **Left out:** insurers pricing on track records and regulators requiring incident reports tied to IDs (about +2% each, no anchor), the information value of learning whether such a record can resist gaming (about ±2%), and competing with standards groups and incident databases for staff (under 1%).
- **Smaller AI disasters**, killing fewer than a tenth of people: no published forecast, so not counted.
- **Founders' and funders' alternatives** are not subtracted, as for every charity on the site. The staff's forgone pay counts as part of the cost when credit by share of resources is on.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template. It uses the site's shared figures for AI risk, the typical project's cut per dollar and a new charity's success, laid out on the family's template; it reads no other model's result. Preflight passes. The builder checked the key quotes against their pages and listed the impact routes from the owner's pitch and the lenses. The independent audit (audit-cea, idea models) is pending; its rounds and what changed will be listed here.

### Sources

- The site's owner, the idea's pitch on the [Ideas page](https://charityevals.org/ideas) (December 2026).
- Chan et al., [IDs for AI Systems](https://arxiv.org/abs/2406.12137) and [Visibility into AI Agents](https://arxiv.org/abs/2401.13138).
- Xiong et al., [Can Trustless Agents Be Trusted? An Empirical Study of the ERC-8004 Decentralized AI Agent Ecosystem](https://arxiv.org/abs/2606.26028).
- Cloudflare, [Securing agentic commerce: helping AI Agents transact with Visa and Mastercard](https://blog.cloudflare.com/secure-agentic-commerce/).
- NIST NCCoE, [concept paper on software and AI agent identity and authorization](https://www.nist.gov/news-events/news/2026/02/new-concept-paper-identity-and-authority-software-agents); W3C [Agent Identity Registry Protocol Community Group](https://www.w3.org/community/agent-identity/2026/04/24/call-for-participation-in-agent-identity-registry-protocol-community-group/); Google, [A year of A2A](https://opensource.googleblog.com/2026/04/a-year-of-open-collaboration-celebrating-the-anniversary-of-a2a.html); Vouched, [Know Your Agent](https://www.businesswire.com/news/home/20250522624223/en/Vouched-Launches-Know-Your-Agent-Verification-to-Bring-Trust-and-Identity-to-the-Next-Generation-of-AI-Agents).
- The [AI Incident Database](https://incidentdatabase.ai/) and the OECD's [AI Incidents and Hazards Monitor](https://oecd.ai/en/incidents-methodology).
- METR's [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864) and the other young AI-risk organisations' returns the site reads: the programme share.
- The site's shared AI-risk figures: Karger et al., [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf), and Rethink Priorities' [cross-cause model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public/blob/main/ccm/interventions/intervention_definitions/xrisk_interventions.py).
