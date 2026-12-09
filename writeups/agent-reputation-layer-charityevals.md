### Summary

This is an idea, not a charity. The site's owner, Christoph, proposes trust and reputation infrastructure for AI agents. As agents buy, sell and cooperate with each other, no one can tell which agent, operator or model to trust. An open reputation layer, with identity, track record and incident history, would make misbehaviour costly and spread safety norms without central control.

Most of the identity part is already being built, commercially and in standards bodies, and behaviour records exist too: a commercial reputation registry that operators check before granting an agent access, and a verified registry of agent incidents. So this model fills the idea in as what is still missing. It is a small US nonprofit that keeps an open-licence record of incidents and track records, verified against fake reports and identity churn mostly by an automated pipeline (AI agents check each report against its source; people review what the pipeline cannot settle, a control sample of what it settles, and disputes) and linked to operators across networks through the agent IDs those systems issue. A free API lets platforms, payment networks and other agents check the record before they transact. The model counts only what the identity builders, payment networks' own fraud scores and the existing registries and incident databases would not do anyway.

A dollar counts as part of the new charity's first five years, about {{row:cost_total}} in all, with the shared chance that a new organisation succeeds. Staff who go on to other AI-safety work are counted by the site's family rule, only the extra field work the job causes and at a small cap. On that basis the idea comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} on the model's ranges. Most of that figure is uncertainty, for three reasons:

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

**Behaviour and incident records exist too.**

- [KnowThat.ai](https://knowthat.ai), powered by Vouched, is a reputation registry. Operators look up an agent's trust score, verification status and behavioural history before granting access, and report its behaviour afterwards, in two API calls. It lists 8,400+ behaviour reports from 214 reporting operators.
- Enkrypt AI's [Agent Incident Registry](https://air.enkryptai.com/about/) (AIR) is a verified registry of agent incidents. It keeps one permanent record per event, each checked against a source, and can be filtered by vendor. It held [529 incidents](https://www.anaconda.com/blog/agent-incident-registry) by September 2026, as a public resource, though reusing the dataset needs Enkrypt AI's permission.
- The [AI Incident Database](https://incidentdatabase.ai/) and the OECD's [AI Incidents and Hazards Monitor](https://oecd.ai/en/incidents-methodology) record public AI harms by system and company.

What none of them does is verify reports against Sybil attacks and identity churn, link an operator's agents across networks, and publish the record under an open licence as a nonprofit.

**Reputation is easy to game.** The one empirical study found of an open agent reputation registry, [Xiong and colleagues' study of ERC-8004](https://arxiv.org/abs/2606.26028), found most reviewers showing coordinated Sybil behaviour: 73.5%, 59.2% and 90.6% on three blockchains. Once those reviews were removed, 15.8%, 77.9% and 86.8% of the rated agents had no valid feedback left.

**The version modelled.** Since payment networks, Cloudflare, protocol builders, standards bodies and start-ups are building identity, a nonprofit would add little there. Behaviour records exist (KnowThat.ai, AIR), but not an open, cross-network one: verified incident reports and track records, hardened against fake reports and identity churn, linking an operator's agents across networks to whatever ID they carry, free to query under an open licence. That is our version. It is a US team that grows from two founders (a trust-and-safety lead and an identity engineer) to about {{row:staff_fte_at_scale}} people: a lead, engineers who run and fix the verification pipeline, a coordinator, and about {{row:analyst_fte}} analysts who review what the pipeline cannot settle. About {{row:ai_misuse_cost_share}} of the work is on operators who use agents to do harm, and the rest is on agents that misbehave without their operator meaning them to.

### How the impact would happen

Every route by which the charity could do good or harm was listed before the chain was chosen, and each was sized roughly. The shares are each route's share of the total by those quick estimates.

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Platforms, marketplaces and payment networks refuse or limit agents and operators with a record of misuse | modelled | 18% | the owner's "makes misbehaviour costly"; most of the modelled value, at the misuse cut |
| Other agents query the record before they cooperate or transact | modelled | 5% | the "without central control" part; inside the same uptake judgment |
| Operators and developers fix agents to keep a clean record, and the norms spread | modelled | 5% | the owner's "spreads safety norms"; inside the same uptake judgment |
| Developers fix deception or mandate-breaking that the record shows across a model family | modelled | 1% | the misalignment part of the effort, with its own catastrophe-relevant share, at the smaller misalignment cut |
| Staff who go on to other AI-safety jobs | modelled, capped | 23% | the site's family rule of 9 December 2026: only the extra field work the job causes (10% of their later years, 3% to 25%), valued at this model's own mix, capped at {{row:alumni_cap_share}} of the result without it; the uncapped value is far larger, so the cap sets the size |
| Everyday fraud and scams by agents made costlier | in a catch-all | 3% | +10%, no anchor |
| The record as early-warning evidence for researchers and regulators | in a catch-all | 1% | +5%; incident databases already do this for systems and companies |
| Standards add incident-history fields to agent IDs | in a catch-all | under 1% | +2% |
| Harm: surveillance and privacy | in a catch-all | 1% | −4%; behaviour records tied to operators, and through them to people |
| Harm: small and open-source operators excluded, false reports against honest ones | in a catch-all | under 1% | −1% |
| Harm: false trust and gaming | in a catch-all | 3% | −10%; clean records on new identities, Sybil reports, and a capable deceptive agent building a clean record before it defects |
| Harm: verified IDs and behaviour records used to decide who may run agents (power concentration) | in a catch-all | under 1% | −2% |
| Harm: safety-washing, a reputation layer offered instead of binding rules | in a catch-all | under 1% | −1% |
| Harm: trust infrastructure speeds agent deployment | in a catch-all | 3% | −10%; the push comes from the whole record, while the benefit counts only its catastrophe-relevant part |
| Insurers price agent deployments on track records | left out | under 1% | about +2%; modelled in the site's AI risk insurance data idea |
| Regulators require incident reports tied to agent IDs | left out | under 1% | about +2%, no named measure |
| Information value: whether an open reputation layer can resist gaming | left out | under 1% | about ±2% |
| Harm: competing with standards groups and incident databases for staff and funders | left out | under 1% | under 1% |
| Version: building the identity layer itself | ruled out | — | being built by payment networks, Cloudflare, A2A, ERC-8004, start-ups and standards bodies |
| Version: an on-chain, crowd-rated registry | ruled out | — | exists (ERC-8004), and its feedback is mostly Sybil |
| Alternative version: no new organisation; add verification and operator linkage to the existing registries | ruled out here, modelled as its own idea | — | modelled as its own idea, a grant to the existing registries, an ALTERNATIVE to this idea (one or the other would be founded, never both; results are not additive): the owner's 'perhaps a fifth of the budget' comes to about half by our build-up, and it carries the risk that no registry hosts it |

**Counting each change once, and the ceiling.** The platform, agent and operator routes end in the same change, agents and operators behaving better because misbehaviour is costly. They all sit inside one uptake judgment on one budget, so the change is counted once. The misuse and misalignment routes split the same work by {{row:ai_misuse_cost_share}}. Every route values the charity's spending at a typical small AI-safety project's cut, scaled down by evidence, counterfactual and credit, plus {{row:unmodelled_benefits_adj}} net for the catch-alls. So the sum stays below what the same money would buy at a typical project.

The chain runs like this. A public, verified record lets payment networks, marketplaces and agent platforms refuse agents and operators that have been used for attacks or fraud, and lets other agents decline to cooperate with them. Operators then pay a cost for misbehaviour, and developers see patterns of deception or mandate-breaking across a model family. The model values this as the site values all AI safety work: a typical small project's cut in the yearly risk of an AI catastrophe per dollar, from Rethink Priorities' cross-cause model, applied to this charity's spending. That cut is then scaled by each part's share of recorded misbehaviour that bears on catastrophe ({{row:catastrophe_relevant_share}} of the misuse, {{row:autonomous_relevant_share}} of agents' own misbehaviour) and by how far the record is acted on ({{row:uptake_adj}}).

### How the model works

- **What a dollar is.** A dollar is a share of the new charity's budget over its first five years, the site's shared span for ideas. The budget is built from typed rows, each role times its time times a fair salary for that role in the United States (the median wage of the nearest occupation, plus a quarter for benefits and employer taxes; the founders' own time counts at the same fair value, whatever they would actually be paid), not the site's shared new-charity budget, which comes from charities incubated in low-income countries on stipend-level pay and can't pay a trust-and-safety lead and an engineer in the United States.
  - Year one is {{row:lead_fte_year_1}} lead and {{row:engineers_year_1_fte}} engineer and a pilot, about {{row:budget_year_1}}.
  - From year two the budget pays a lead, engineers, an operations and legal coordinator, about {{row:analyst_fte}} analysts, AI compute for verification, hosting, outside counsel and standards meetings: about {{row:staff_fte_at_scale}} people at full size, {{row:fixed_costs_at_scale}} of fixed costs and {{row:variable_costs_later_years}} of costs that grow with the reports. The charity grows into that full size at the shared pace.
  - That is about {{row:cost_total}} in all.
- **Automated verification.** Each report ({{row:reports_per_year}} a year at full size) gets a first pass by AI agents that read its source and cross-check the operator and the reporter's history (about {{row:verification_cost_per_report}} of compute each, at published prices). The pipeline settles {{row:auto_share}} of reports without a person; people read the rest ({{row:manual_hours_per_report}} hours each), check {{row:spot_check_share}} of what it settles as a control, and settle the {{row:dispute_share}} of reports that are disputed. That is about {{row:review_hours_per_year}} hours of people a year, {{range:auto_share}} automated. The anchor is the 2024 AVeriTeC shared task, where the best system verified 63% of real-world claims with good evidence; the less-automated end of the range (40%) costs more analyst time. Compute, review, the control sample, disputes and the engineers who maintain the pipeline and fix its mistakes are all in the budget: automated does not mean free.
- **What the automation changes in the result.** The record is valued as a typical AI-safety dollar's cut in risk, so a cheaper way of doing the same work lowers the budget but not the result per dollar: it changes what a dollar buys only through the timing and the staff alumni. The earlier plan (three engineers and analysts verifying by hand, every person at the shared $250,000 a work-year) cost about $5.6 million over five years; this one about {{row:cost_total}}.
- **Owner's planning assumptions and evidence.** The owner's: automated verification instead of people verifying by hand, and the no-new-organisation variant at 'perhaps a fifth of the budget' (modelled as its own idea, an alternative to this one). Evidenced: salaries (national wage tables), compute prices (the API's list price), the automation share (AVeriTeC), the report flow (the nearest registries). Our judgments with no anchor: the share of disputes, the time per report, the uplift of the staff job.
- **The effect.** All of the spending is AI work. Of it, {{row:ai_misuse_cost_share}} is against operators' misuse and the rest against agents' own misbehaviour. Each part takes Rethink Priorities' typical cut per $1 million of the yearly risk of AI extinction, and of a catastrophe that kills over a tenth of people. These are the site's shared figures, with the AI chance your slider. A running new charity gets {{row:scale_share_if_running}} of the hoped-for effect, the shared share for new charities that keep going but stay small.
- **Staff alumni.** About {{row:fb_staff_people}} people work for the charity over the years counted, at this model's own full cost of a work-year. Those who later do field work elsewhere are counted by the site's family rule of 9 December 2026: only the extra field work the job causes ({{range:fb_staff_share_working}} of their later years; the rest is their next employer's, credited to its model), valued at this model's own mix of misuse and misalignment work (not the field's typical mix, which produced outliers elsewhere), and capped at {{row:alumni_cap_share}} ({{range:alumni_cap_share}}) of the result without the route. The cap binds: the uncapped value is far larger, because a typical dollar of field work is valued without the record's relevance and uptake cuts.
- **Timing.** The money is spent on average about {{row:spend_wait_years}} years after the gift. Platforms and agents act on the record about {{row:work_to_effect_years}} years later, because integrations and standards take time. The effect counts the site's standard years a change lasts, discounted from the gift.
- **Adjustments.**
  - *How far the work beats or trails a typical project* ({{row:ai_evidence_adj}}): each part's share of recorded misbehaviour that bears on catastrophe ({{row:catastrophe_relevant_share}} of operators' misuse, mostly fraud; {{row:autonomous_relevant_share}} of agents' own misbehaviour), weighted by where the value lies, times the uptake of that part, {{row:uptake_adj}}.
  - *The share no one else would have done* ({{row:ai_counterfactual_adj}}), weighted by where the value lies: {{row:ai_misuse_relevant_value_share}} of the deaths averted, after each part's relevance share, come from the misuse part.
  - *Its share of the credit* among those who report incidents, issue the IDs and write the standards ({{row:ai_attribution_share_shared}}), times the site's mobiliser share for the platforms, networks and developers who act on the record.
  - *The site's missing-data discount.*
  - *The success step.* The charity keeps going with the shared chance {{row:organisation_success}}, drawn as one event. One that closes leaves a record no one maintains.
  - *Side effects.* Other good, net of surveillance, exclusion and safety-washing, of {{row:unmodelled_benefits_adj}} (about +17% good and −6% harm gross). Harm from false trust, gaming and use for power concentration of {{row:hazard_harm_share}}, and from faster agent deployment of {{row:speedup_harm_share}}.

### What drives the result

- The shared chance of an AI catastrophe, and a typical misuse project's cut in it per dollar (your slider and the site's shared figures).
- The small share of the misuse record that bears on catastrophe, {{range:catastrophe_relevant_share}}: operators renting agents for attacks on systems or weapons uplift, not the fraud and scams that are most of it. Only that share is valued at the misuse cut. Because Rethink Priorities' typical misuse project cuts deaths in catastrophes the world survives far more per dollar than its misalignment project, this small part still carries {{row:ai_misuse_value_share}} of the value before relevance. Agents' own misbehaviour is more often catastrophe-relevant ({{row:autonomous_relevant_share}}) but valued at the smaller misalignment cut.
- The staff-alumni cap, {{range:alumni_cap_share}} of the rest of the result: it sets the size of that route.
- How far platforms, payment networks and agents act on the record, one figure, {{row:uptake_adj}}, uncertain from {{low:uptake_adj}} to {{high:uptake_adj}} (a range, not two estimates; the explainer gives the arithmetic), and how much of the misuse record payment networks and existing registries such as KnowThat.ai would keep anyway, {{range:misuse_counterfactual}}.
- The weight you give to future generations (none by default, the site's setting for lives that never start) and the discount rate.

### Biggest uncertainties

- **Automation.** The share of reports a pipeline can verify without a person is a judgment from a 2024 benchmark; adversarial fake reports are harder than the benchmark's claims, and an unseen error costs trust. The control sample and disputes catch some of it; the rest is in the gaps.
- **Adoption.** A reputation record is worth only what its users do with it. The nearest registries have a few hundred reporting operators, and no payment network is known to query them. The companies running agent identity (payment networks, Cloudflare, the big platforms) have their own fraud scores and may never query an outside record. Network effects favour one or two large players, and an open record may stay a niche.
- **Gaming.** Bad actors can drop an identity and register a new one, file fake reports against rivals, or build fake track records. On the open ERC-8004 registry most reviewers were Sybils. Verification costs staff time, and a record that can be gamed gives false trust. Worst, a capable deceptive agent can build a clean record, be given more trust and autonomy, and then defect.
- **Whether it reaches catastrophe.** Most of what the record would hold is scams, fraud and agents that fail at their task. The agents that matter most for catastrophe, a rogue agent or an attacker's tool, are the least likely to carry a stable ID or care about a record.
- **Privacy and power.** A record that links agents' behaviour to operators, and through them to people, is also a surveillance tool. Verified IDs plus behaviour records could let a state or a few companies decide who may run agents. Rules on what is recorded, for how long and who can see it would shape both the harm and the uptake.
- The result as a whole is mostly this kind of uncertainty: a chain of judgments and forecasts, each with a wide range.

### What isn't modelled

- **Staff alumni beyond the cap.** Counted by the family rule at a cap of {{row:alumni_cap_share}} of the result without them; the uncapped value is several hundred times larger, so the cap sets the size and counting beyond it would raise the result.
- **Errors of the automated pipeline** that neither the control sample nor disputes find: lowers the result, no anchor.
- **Other good and harm in a net catch-all share** of {{row:unmodelled_benefits_adj}} of the modelled value: everyday fraud and scams made costlier, the record as early-warning evidence, standards fields, less surveillance, exclusion and safety-washing harms.
- **Harms in the hazard and speed-up shares**: false trust, gaming and power concentration ({{row:hazard_harm_share}}), and faster agent deployment ({{row:speedup_harm_share}}).
- **Another version**: adding verification and operator linkage to the existing registries, without a new organisation: modelled as its own idea, a grant-funded project at an existing registry, an ALTERNATIVE to this one (one or the other would be founded, never both; results are not additive).
- **Left out:** insurers pricing on track records and regulators requiring incident reports tied to IDs (about +2% each, no anchor), the information value of learning whether such a record can resist gaming (about ±2%), and competing with standards groups and incident databases for staff (under 1%).
- **Smaller AI disasters**, killing fewer than a tenth of people: no published forecast, so not counted.
- **Founders' and funders' alternatives** are not subtracted, as for every charity on the site. The staff's forgone pay counts as part of the cost when credit by share of resources is on.

### How this model was checked

Built with the build-idea-cea skill on the catastrophic-risk template. It uses the site's shared figures for AI risk, the typical project's cut per dollar and a new charity's success, laid out on the family's template; it reads no other model's result. Preflight passes. The builder checked the key quotes against their pages and listed the impact routes from the owner's pitch and the lenses. Round 1 of the independent audit (audit-cea, idea models) found two high and three medium problems, all fixed:

- Two behaviour registries already exist, KnowThat.ai and Enkrypt AI's Agent Incident Registry, and the model had not named them. They are now named, the version is what they lack, and both counterfactuals are lower.
- One catastrophe-relevant share had been applied to both parts. Through it, fraud work picked up the weight of the misuse cut. Each part now has its own share: a small one for misuse, which is mostly fraud, and a larger one for agents' own misbehaviour.
- The harms from faster deployment, false trust and strategic good behaviour were sized up on the same base as the benefit.
- Uptake is now anchored on the nearest registries, with a lower high end.
- Two harms were added: power concentration and safety-washing. The comparators for the budget are named, and the catch-all's label gives its gross split.

Together these lowered the result by about four fifths. Round 2, a check of these fixes, is pending.

Reworked on 9 December 2026 to the owner's new plan: the verification is done mostly by an automated pipeline instead of three engineers and analysts by hand, with the team and cost built from typed rows (fair salaries by role, compute, hosting, counsel); staff alumni counted by the site's new family rule (counterfactual uplift, capped; verification audit pending); the two uptake figures reconciled into one (0.35, range 0.1 to 1) with its arithmetic; and the no-new-organisation variant modelled as its own idea, an alternative to this one. The earlier figure was 0.0146 years per $1,000; independent audit pending.

### Sources

- The site's owner, the idea's pitch on the [Ideas page](https://charityevals.org/ideas) (December 2026).
- Chan et al., [IDs for AI Systems](https://arxiv.org/abs/2406.12137) and [Visibility into AI Agents](https://arxiv.org/abs/2401.13138).
- Xiong et al., [Can Trustless Agents Be Trusted? An Empirical Study of the ERC-8004 Decentralized AI Agent Ecosystem](https://arxiv.org/abs/2606.26028).
- Cloudflare, [Securing agentic commerce: helping AI Agents transact with Visa and Mastercard](https://blog.cloudflare.com/secure-agentic-commerce/).
- NIST NCCoE, [concept paper on software and AI agent identity and authorization](https://www.nist.gov/news-events/news/2026/02/new-concept-paper-identity-and-authority-software-agents); W3C [Agent Identity Registry Protocol Community Group](https://www.w3.org/community/agent-identity/2026/04/24/call-for-participation-in-agent-identity-registry-protocol-community-group/); Google, [A year of A2A](https://opensource.googleblog.com/2026/04/a-year-of-open-collaboration-celebrating-the-anniversary-of-a2a.html); Vouched, [Know Your Agent](https://www.businesswire.com/news/home/20250522624223/en/Vouched-Launches-Know-Your-Agent-Verification-to-Bring-Trust-and-Identity-to-the-Next-Generation-of-AI-Agents).
- The [AI Incident Database](https://incidentdatabase.ai/) and the OECD's [AI Incidents and Hazards Monitor](https://oecd.ai/en/incidents-methodology).
- [KnowThat.ai](https://knowthat.ai); Enkrypt AI's [Agent Incident Registry](https://air.enkryptai.com/about/) and Anaconda's [announcement](https://www.anaconda.com/blog/agent-incident-registry) (September 2026).
- Akhtar et al., [The Automated Verification of Textual Claims (AVeriTeC) Shared Task](https://arxiv.org/abs/2410.23850) (FEVER 2024); U.S. Bureau of Labor Statistics wage tables for [software developers](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm), [information security analysts](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm) and [management analysts](https://www.bls.gov/ooh/business-and-financial/management-analysts.htm) (read as quoted by other models; the pages refused the build environment: to check against the page); Anthropic's [API pricing](https://platform.claude.com/docs/en/about-claude/pricing).
- Form 990s on ProPublica: the [Integrity Institute](https://projects.propublica.org/nonprofits/organizations/872867555) and the [Responsible AI Collaborative](https://projects.propublica.org/nonprofits/organizations/881046583) (budget comparators).
- METR's [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864) and the other young AI-risk organisations' returns the site reads: the programme share.
- The site's shared AI-risk figures: Karger et al., [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf), and Rethink Priorities' [cross-cause model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public/blob/main/ccm/interventions/intervention_definitions/xrisk_interventions.py).
