### Summary

This is an idea, not a charity. It is the "no new organisation" variant that the site's owner's agent reputation layer lists, and an ALTERNATIVE to it: one or the other would be funded, never both, and the two results are not additive. The owner, Christoph, proposes open trust and reputation infrastructure for AI agents; this version adds its missing parts to the registries that already exist, with a grant, instead of founding a charity.

The identity part of the layer is being built commercially and in standards bodies, and behaviour records exist too: KnowThat.ai, a commercial reputation registry that operators check before granting an agent access, and Enkrypt AI's verified Agent Incident Registry (AIR). What none of them does is verify reports against fake reports and identity churn and link an operator's agents across networks. The project would add exactly those: an engineer, part of the host's editor's time and about {{row:analyst_fte}} analysts, with an automated pipeline doing most of the checking, hosted by an existing registry. The open nonprofit that keeps the AI Incident Database (the Responsible AI Collaborative) is the natural host; KnowThat.ai and AIR are commercial and would have to agree.

**Newer and free competitors** (searched 9 December 2026). [Mastercard's new trust and intelligence services](https://www.mastercard.com/global/en/news-and-trends/press/2026/september/new-trust-and-intelligence-services.html) (September 2026) score how likely an agent started a transaction and are to add behaviour, merchant and credential risk signals: a payment network, the gatekeeper this model relies on, builds a behaviour signal of its own. [SecureAuth's Agent Trust Registry](https://www.secureauth.com/newsroom/agent-trust-registry-public-launch) (29 April 2026) is a free public directory of agents with verified identity, trust scores and governance metadata. AgentDossier (a vendor-neutral registry with an incident registry) and [TrustScoreAgent](https://glama.ai/mcp/servers/j5y7j28byc) (a free open reputation registry) exist. Open CC BY datasets of agent incidents, such as the [Orca AI Incident Archive](https://github.com/Continuum-AI-Corp/Orca-AI-Incident-Archive) (417 records to 8 November 2026), the AIR paper ([arXiv 2609.11030](https://arxiv.org/abs/2609.11030), 487 records) and ROGUE-AI ([arXiv 2611.26553](https://arxiv.org/abs/2611.26553)), are public, but unverified and not linked to operators. So the open licence alone is no longer missing: the addition is verification against fake reports and operator linkage. The counterfactual rows are lower for this ({{row:misuse_counterfactual}} for misuse, {{row:autonomous_counterfactual}} for agents' own misbehaviour).

A dollar counts as part of the project's first five years, about {{row:cost_total}} in all, with the shared chance that a project of this kind succeeds, the chance a registry takes it up, and the record it delivers per dollar against a new organisation's. On that basis the idea comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} on the model's ranges. At the best guess the result is below zero: a registry that makes agents easier to trust and deploy brings transformative AI earlier by about {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $, which costs more in lost safety work than the record gains. Most of the spread is uncertainty, for the same three reasons as the sibling idea: most of what a reputation record holds is ordinary fraud and failure, reputation systems are easy to game (most reviewers on the open ERC-8004 registry were found to be Sybils), and the agents that matter most for catastrophe are the least likely to carry a stable ID.

The idea is the owner's. Ideas of his like this one, outside his own businesses, are modelled the same way, critically. No fee, licence or payment to the owner's businesses is in it, and the host, not the owner, would run the record.

### What the idea is

The owner's pitch: "as agents transact and cooperate with each other, there is no way to know which agent, operator or model to trust. An open reputation layer (identity, track record, incident history) makes misbehaviour costly and spreads safety norms without central control." The sibling model  lists the research behind it and the identity work already under way (payment networks' Trusted Agent Protocol and Agent Pay on Cloudflare's Web Bot Auth, Google's Agent2Agent signed Agent Cards, NIST's agent identity project, the W3C and OpenID groups, Know Your Agent start-ups, ERC-8004). It gives no team, budget or place; those are ours.

**The existing registries.**

- [KnowThat.ai](https://knowthat.ai), powered by Vouched, lets operators look up an agent's trust score and behavioural history before granting access and report behaviour afterwards; it lists 8,400+ behaviour reports from 214 reporting operators. Commercial.
- Enkrypt AI's [Agent Incident Registry](https://air.enkryptai.com/about/) keeps one permanent record per event, each checked against a source: [529 incidents](https://www.anaconda.com/blog/agent-incident-registry) by September 2026; reusing the dataset needs Enkrypt AI's permission.
- The [AI Incident Database](https://incidentdatabase.ai/) (Responsible AI Collaborative, a nonprofit) and the OECD's [AI Incidents and Hazards Monitor](https://oecd.ai/en/incidents-methodology) record public AI harms by system and company.

**Reputation is easy to game.** The one empirical study of an open agent reputation registry, [Xiong and colleagues' study of ERC-8004](https://arxiv.org/abs/2606.26028), found most reviewers showing coordinated Sybil behaviour (73.5%, 59.2% and 90.6% on three blockchains).

**The version modelled.** A grant, not an organisation. The grant pays for a verification layer on a host registry's existing intake, database and API: an engineer, part of the host's editor, an operations and legal share, analysts for what the pipeline cannot settle, AI compute, added hosting, outside counsel and standards meetings. The host's own systems and staff time that the layer uses are charged as an in-kind cost at fair value. About {{row:ai_misuse_cost_share}} of the work is on operators who use agents to do harm, and the rest on agents that misbehave without their operator meaning them to.

### How the impact would happen

The routes are those of the sibling idea, which the sizes there describe; they are the same record for a different vehicle. The shares are each route's share of the total by quick estimates.

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Platforms, marketplaces and payment networks refuse or limit agents and operators with a record of misuse | modelled | 18% | the owner's "makes misbehaviour costly"; most of the modelled value, at the misuse cut |
| Other agents query the record before they cooperate or transact | modelled | 5% | inside the same uptake judgment |
| Operators and developers fix agents to keep a clean record, and the norms spread | modelled | 5% | inside the same uptake judgment |
| Developers fix deception or mandate-breaking that the record shows across a model family | modelled | 1% | the misalignment part, at the smaller misalignment cut |
| Staff who go on to other AI-safety jobs | modelled, capped | 23% | the site's family rule of 9 December 2026: only the extra field work the job causes, valued at this model's own mix, capped at {{row:alumni_cap_share}} of the result without it |
| Everyday fraud and scams by agents made costlier | in a catch-all | 3% | +10%, no anchor |
| The record as early-warning evidence for researchers and regulators | in a catch-all | 1% | +5% |
| Standards add incident-history fields to agent IDs | in a catch-all | under 1% | +2% |
| Harms: surveillance, exclusion, false trust and gaming, power concentration, safety-washing | in a catch-all or hazard shares | about 8% | as in the sibling idea |
| Harm: faster deployment of agents | its own row, in healthy years | not a share of value | {{row:capabilities_dollars_per_dollar}} $ of capabilities investment per $ |
| Insurers, regulators, information value, competition for staff | left out | under 1% each | about ±2%, no anchor |
| The host drops or commercialises the layer; an open record subsidises a commercial product | left out | under 2% | no anchor; the host's agreement and licence terms are the safeguard |
| Version: no new organisation, a grant to existing registries | modelled (this model) | — | the version this page models |
| Alternative version: a new organisation that keeps its own registry | ruled out here, modelled as its own idea | — | an ALTERNATIVE: one or the other would be founded or funded, never both; results are not additive |

**Counting each change once.** The platform, agent and operator routes end in the same change and sit inside one uptake judgment on one budget, so the change is counted once, as in the sibling idea. What differs is the vehicle: the work is valued as a typical AI-safety project's cut per dollar, at this project's own spend and own output, as for the sibling (cost savings change the budget, not the value per dollar), times the chance a registry takes it up (host_agrees, {{row:host_agrees}}). The host's staff work that the plan relies on, the part the sibling pays for as a lead, operations and engineers, is charged as an in-kind cost ({{row:host_inkind_per_year}} a year, {{range:host_inkind_per_year}}).

### How the model works

- **What a dollar is.** A dollar is a share of the project's budget over its first five years. The budget is built from typed rows, each role times its time times a fair US salary for that role (the median wage of the nearest occupation plus a quarter for benefits and employer taxes), not the shared new-charity budget.
  - Year one is {{row:engineers_year_1_fte}} engineer and a part of the host's editor, the pilot's costs and the host's in-kind systems, about {{row:budget_year_1}}.
  - From year two: {{row:fixed_costs_at_scale}} of fixed costs (the grant-paid editor and coordinator time, counsel, standards work, the host's in-kind systems) and {{row:variable_costs_later_years}} of costs that grow with the reports (the engineer, about {{row:analyst_fte}} analysts, AI compute, added hosting). The project grows into that size at the shared pace.
  - About {{row:cost_total}} in all.
- **Automated verification.** Each report ({{row:reports_per_year}} a year at full size) gets a first pass by AI agents (about {{row:verification_cost_per_report}} of compute each at published prices). The pipeline settles {{row:auto_share}} of reports without a person ({{range:auto_share}}; anchor: the best system in the 2024 AVeriTeC task verified 63% of real-world claims with good evidence). People check only the added checks, Sybil and reporter-history review and linkage ({{row:manual_hours_per_report}} hours a report; the host's existing source checks are not paid twice), a control sample of {{row:spot_check_share}} of what the pipeline settles, and the {{row:dispute_share}} of reports disputed. Compute, review, the control sample, disputes and the engineer who maintains the pipeline and fixes its mistakes are all in the budget.
- **The effect.** All of the spending is AI work, split {{row:ai_misuse_cost_share}} against operators' misuse (Rethink Priorities' misuse preset) and the rest against agents' own misbehaviour (the misalignment preset), at the site's shared figures with the AI chance your slider. The work dollars are the budget times the success share ({{row:scale_share_if_running}}), the chance a registry takes it up ({{row:host_agrees}}).
- **Timing.** The money is spent on average about {{row:spend_wait_years}} years after the gift; platforms and agents act on the record about {{row:work_to_effect_years}} years later. Both are discounted at the shared rate.
- **Adjustments.** The same as the sibling idea: each part's catastrophe-relevant share ({{row:catastrophe_relevant_share}} of the misuse, {{row:autonomous_relevant_share}} of agents' own misbehaviour) times uptake ({{row:uptake_adj}}, one figure with the arithmetic in its explainer, range {{low:uptake_adj}} to {{high:uptake_adj}}); the share no one else would have done ({{row:ai_counterfactual_adj}}); its share of the credit ({{row:ai_attribution_share_shared}}) times the mobiliser's share; the missing-data discount; the shared success step ({{row:organisation_success}}: the funded project keeps going, drawn as one event; a registry that never takes it up is host_agrees, a separate event); and side effects ({{row:unmodelled_benefits_adj}} net, hazard {{row:hazard_harm_share}}, speed-up {{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, counted in healthy years).
- **Staff alumni.** About {{row:fb_staff_people}} people work on the project over the years; those who later do field work elsewhere are counted by the site's family rule of 9 December 2026: only the extra field work the job causes ({{range:fb_staff_share_working}}), valued at this model's own mix, capped at {{row:alumni_cap_share}} ({{range:alumni_cap_share}}) of the result without the route. The cap binds.
- **Owner's planning assumptions and evidence.** The owner's: no new organisation, 'plausibly cheaper, perhaps a fifth of the budget' (not used for the value: each idea is valued at its own spend). Evidenced: salaries, compute prices, the automation share, the report flow. Our judgments with no anchor: the chance a registry hosts it ({{range:host_agrees}}), the time per report, the staff job's uplift. The shared chance of success is kept as for a new organisation: no evidence says a funded project at an existing registry closes less or more often.

### What drives the result

- The shared chance of an AI catastrophe, and a typical misuse project's cut per dollar (your slider and the site's shared figures).
- The small share of the misuse record that bears on catastrophe, {{range:catastrophe_relevant_share}}, valued at the misuse cut.
- How far platforms, payment networks and agents act on the record ({{range:uptake_adj}}) and how much of it others would keep anyway ({{range:misuse_counterfactual}}).
- Whether a registry takes it up, {{range:host_agrees}}, and the host's in-kind staff work, {{range:host_inkind_per_year}} a year.
- The staff-alumni cap, {{range:alumni_cap_share}} of the rest of the result.
- The weight given to future generations and the discount rate.

### Biggest uncertainties

- **Whether a registry hosts it.** No registry has said it wants this; KnowThat.ai is commercial, AIR's data needs Enkrypt AI's permission to reuse, and the open host is a small volunteer-run nonprofit. The chance is a judgment.
- **Adoption, gaming and reach to catastrophe**, as for the sibling idea: platforms keep their own closed scores, Sybil reports and identity churn, and the agents that matter most are the least likely to carry an ID.
- **Automation.** The share of reports a pipeline verifies is a judgment from a 2024 benchmark; adversarial fake reports are harder.
- The result as a whole is mostly this kind of uncertainty.

### What isn't modelled

- **Staff alumni beyond the cap**: the uncapped value is several hundred times larger; counting beyond the cap would raise the result.
- **Other good and harm in a net catch-all share** ({{row:unmodelled_benefits_adj}}) and the hazard share, and the capabilities push counted in healthy years, as in the sibling idea.
- **Errors of the automated pipeline** that neither the control sample nor disputes find: lowers the result, no anchor.
- **The host's own work** beyond the in-kind charge: lowers the result.
- **The alternative**: a new organisation that keeps its own registry, modelled as its own idea; one or the other would be funded, never both.
- **Left out:** insurers pricing on track records, regulators requiring incident reports tied to IDs, the information value of learning whether the record resists gaming (about ±2% each), and the host dropping or commercialising the layer (under 2%).
- **Smaller AI disasters**, killing fewer than a tenth of people: no published forecast, so not counted.
- **Founders' and funders' alternatives** are not subtracted, as for every idea on the site.

### How this model was checked

Built on 9 December 2026 with the build-idea-cea skill on the catastrophic-risk template, from the owner's change list for the agent reputation layer: the "no new organisation" variant modelled as its own idea, an alternative to the sibling. It reuses the sibling's judgments for the record's value (relevance, uptake, counterfactual, credit, harms) and types its own cost and host rows. Preflight passes. Round 1 audit (9 December 2026) led to: valuing the project at its own spend (the leverage over the sibling's budget is dropped), charging the host's staff work the plan relies on as in-kind, a lower chance a registry agrees, the competitor update above, and a lower auto_share.

### Sources

- The site's owner, the idea's pitch on the [Ideas page](https://charityevals.org/ideas) (December 2026), and the new-organisation idea's write-up for the research and the identity work under way.
- Xiong et al., [Can Trustless Agents Be Trusted? An Empirical Study of the ERC-8004 Decentralized AI Agent Ecosystem](https://arxiv.org/abs/2606.26028).
- [KnowThat.ai](https://knowthat.ai); Enkrypt AI's [Agent Incident Registry](https://air.enkryptai.com/about/) and Anaconda's [announcement](https://www.anaconda.com/blog/agent-incident-registry); the [AI Incident Database](https://incidentdatabase.ai/) and the OECD's [AI Incidents and Hazards Monitor](https://oecd.ai/en/incidents-methodology).
- Akhtar et al., [The Automated Verification of Textual Claims (AVeriTeC) Shared Task](https://arxiv.org/abs/2410.23850) (FEVER 2024); U.S. Bureau of Labor Statistics wage tables for [software developers](https://www.bls.gov/ooh/computer-and-information-technology/software-developers.htm), [information security analysts](https://www.bls.gov/ooh/computer-and-information-technology/information-security-analysts.htm) and [management analysts](https://www.bls.gov/ooh/business-and-financial/management-analysts.htm) (read as quoted by other models; the pages refused the build environment: to check against the page); Anthropic's [API pricing](https://platform.claude.com/docs/en/about-claude/pricing).
- The site's shared AI-risk figures: Karger et al., [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf), and Rethink Priorities' [cross-cause model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public/blob/main/ccm/interventions/intervention_definitions/xrisk_interventions.py).
