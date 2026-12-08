### Summary

This is an idea, not a charity: no one runs it yet. charityevals' owner proposes "DoneThat AI uplift and uplift trials for AI safety orgs". The same consented work data would do two things: measure how much AI actually speeds up safety researchers, and drive that speed-up by finding where AI could help and guiding people through it. This model fills it in, as our version, as the nonprofit programme a donor's dollar would pay for. A small team works with about {{row:orgs_per_year}} AI-safety organisations a year, uses an activity-analysis tool of each organisation's choosing to see where staff time goes, and coaches staff through AI workflows. It runs the roll-out as a pre-registered trial and publishes the results whatever they show. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} in 90% of the simulation's draws, so the result is mostly uncertainty. Nearly all of the value is the coaching. The added work is valued as typical AI-safety work at the field's mix, after steep discounts for self-reported speed-ups that trials don't bear out and for the adoption organisations would reach on their own. The measurement adds cost and little value on the site's default settings: it would not be the field's first real-world uplift evidence, the labs hold better data on their own researchers, and evidence on research automation bears on misalignment, where a typical project's cut per dollar is small.

**A conflict of interest**: the idea is the owner's, and the tool in the pitch is the owner's company's product, DoneThat, a work-tracking app with an AI coach. A charity that recommended or bought it would be a customer of the owner's company, and published uplift figures from its records would be marketing for it. The model is therefore built to be read critically: it models a vendor-neutral coaching and measurement programme, not a subsidy for any product; it says plainly that selling such software, and publishing aggregate figures from customers' records, is a company's business that would happen anyway; and it reads the same shared figures every catastrophic-risk idea takes (the chances, the typical cut per dollar, the mobiliser's share, the missing-data discount, the success chance of a new organisation). Its own judgments (how much coaching adds, how long the lead lasts) are charityevals' about an idea from the site's owner in the field of the owner's company.

### What the idea is

The owner's pitch, on the [Ideas page](https://charityevals.org/ideas) (changed on 8 December 2026), is two sentences with no public write-up: "the same consented work data both measures how much AI actually speeds up safety researchers and drives that speed-up by finding opportunities and guiding people through them. It is the field's first real-world uplift evidence, and a tool that compounds the field's output." An earlier version (December 2026) had only the speed-up. Its premise, that AI safety is short of managers, is widely said: research management is named a bottleneck by people who run the field's training programmes ([80,000 Hours, January 2026](https://80000hours.org/2026/01/the-most-overlooked-roles-in-ai-safety/)).

**The programme modelled (ours).** The pitch names a product; a donor's dollar can't sensibly fund a company's product, so this model fills it in as the nonprofit part:

- **Engagements.** Over a few weeks, an adviser works with an organisation's staff: an activity-analysis tool (the organisation's choice; the owner's DoneThat is one, others exist) shows where time goes, and the adviser finds the tasks where AI saves time (literature review, coding and experiment set-up, drafting, grant reports, hiring admin, meeting notes) and sets up the workflows with the staff who want them.
- **Reach.** About {{row:orgs_per_year}} organisations a year at full size, about {{row:orgs_engaged}} over the five years, each of about {{row:staff_per_org}} staff, of whom about {{row:staff_engaged_share}} change how they work. The field is small: about 1,100 full-time people in 2025, about 600 of them in about 70 technical organisations ([McAleese, 2025](https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025)).
- **Uplift measurement and trials.** A researcher ({{row:measurement_staff}} of a full-time post) gets each organisation's and person's consent and pre-registers the analysis. Coaching is rolled out in a staggered order, so organisations coached later are the comparison. The researcher combines the activity records with short surveys and publishes the results whatever they show, with the data de-identified.
- **Team.** Two founders run pilots in the first year; at full size about {{row:research_staff}} advisers join them, with tool licences and starter AI seats for the organisations served, and the measurement researcher.

**Is it the field's first real-world uplift evidence?** No. Plenty of real-world uplift evidence exists:

- [Arcadia Impact](https://lesswrong.com/posts/ea9fGFKxJhh2bF9rp/ai-speeds-up-3rd-party-safety-researchers-by-1-6x-via-self) surveyed 52 safety professionals at 20+ organisations in October 2026 (a median self-reported 1.58×).
- METR ran a randomised trial of experienced developers in 2025, which found a 19% slowdown ([Becker et al.](https://arxiv.org/abs/2507.09089)). It dropped that design in February 2026, because developers would no longer work without AI ([METR](https://metr.org/blog/2026-02-24-uplift-update/)).
- METR also analysed its own staff's coding-agent transcripts and ran a fixed-task pilot (November 2026: a 1.81× speed-up, 95% interval 0.98× to 3.70×, [METR](https://metr.org/notes/2026-11-30-measuring-ai-uplift-on-a-fixed-research-task/)).
- Anthropic surveys its own engineers and researchers ([December 2025](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic)). METR's [independent assessment of AI R&D acceleration at Anthropic](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/) (November 2026) found capabilities growing about 1.9× as fast as before, and called staff self-reports of about 12× uplift very loose evidence.

What would be new is narrower: passive, consented time-use records across many safety organisations, with a staggered trial. METR plans observational and time-use studies of its own, so even that may come anyway.

**Who would use the evidence.** Forecasts of AI research automation and the risk indicators built on them: Anthropic's Responsible Scaling Policy lists AI R&D acceleration as one. Also AI security institutes deciding when loss-of-control measures are needed, and funders and safety organisations deciding how much to spend on AI tooling. Safety researchers outside the labs are a side sample of research uplift, though, and the labs hold far better data on their own staff.

**A nearby idea.** The owner's "AI adoption benchmark", modelled on the site as its own idea, also builds on consented records of real work, but turns them into tasks that test what AI can do, for policymakers. This model counts it only as nearby work: it is not running, nothing is netted out for it, and this model doesn't read its result. The two measure different things: what AI can do on real work, against how much faster safety researchers work with it.

**Where the work would happen anyway.** A good deal of it:

1. AI-safety staff are adopting AI fast on their own: 52 professionals at 20+ organisations reported a median 1.58× speed-up from current tools, without any programme ([Arcadia Impact, October 2026](https://lesswrong.com/posts/ea9fGFKxJhh2bF9rp/ai-speeds-up-3rd-party-safety-researchers-by-1-6x-via-self));
2. the AI companies offer nonprofits discounted seats and courses ([Anthropic's Claude for Nonprofits](https://www.anthropic.com/news/claude-for-nonprofits), with a free AI Fluency course; [OpenAI's nonprofit pricing](https://help.openai.com/en/articles/9359041-openai-for-nonprofits));
3. commercial tools and consultants sell exactly this, the owner's company among them: a work-tracking company would offer its product to AI-safety organisations with or without a charity, and could publish aggregate uplift figures from its customers' records as research or marketing;
4. the field's operations-support organisations and funders' capacity grants can pay for coaching.

What a nonprofit adds is free, vendor-neutral, hands-on help for small organisations that wouldn't buy it, and a pre-registered trial whose results are published whatever they show, which a vendor's figures are not. The model counts only that: the organisations' own adoption is taken out of the work added, and the other providers' help in a separate counterfactual, so neither is counted twice.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| AI-safety staff do more safety work in the same time after guided AI adoption | modelled | 52% | the pitch's main aim |
| Forecasters, AI security institutes, labs' risk teams and funders use published uplift evidence to judge how fast AI is automating research | modelled | under 1% | the pitch's new aim; about 29% of the budget, but valued as misalignment research, and not the field's first evidence |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | 38% | about +70% by a quick estimate; no charity model of an AI-safety research organisation counts staff alumni, so it waits for the family rule (template proposal 2026-12-03-catastrophic-risk-staff-alumni) |
| Managers freed from routine work manage better | in a catch-all | 3% | the pitch's premise; their own added output is already in the first route |
| Information value: the trials show whether guided adoption works, so funders buy more of it or stop | in a catch-all | 1% | +2%, either way |
| Funders' money goes further in a faster field | ruled out | 0 | the same change as the first route |
| Methods spread to other cause areas' nonprofits | in a catch-all | under 1% | small on the site's scale |
| Harm: money, data and dependence flow to frontier AI companies | in a catch-all | 1% | −2% |
| Harm: published uplift evidence speeds AI research automation and feeds the race narrative | in a catch-all | 1% | −1.5%; labs hold better evidence on their own staff |
| Harm: tracking, AI tools and the measurement's records inside sensitive safety organisations leak what they know | in a catch-all | 3% | −5% |
| Harm: staff time and trust lost to tracking and engagements that don't pay off | in a catch-all | 1% | −2% |
| Version: subsidise the owner's (or any vendor's) software | ruled out | — | pays mostly for what would be bought anyway, and ties the charity to one company |
| Version: the work-tracking company publishes uplift figures from its customers | ruled out | — | a company's work, which may happen anyway; in the measurement's counterfactual |
| Version: uplift measurement alone, without the coaching | ruled out | — | drops the main route; the consent, data and staggered roll-out come from the coaching |
| Version: embed AI engineers in a few large organisations | ruled out | — | large organisations can hire such staff themselves |
| Version: serve all mission-driven nonprofits | ruled out | — | not the field the pitch names |

**The version modelled.** Vendor-neutral coaching for small and mid-sized AI-safety organisations, with the roll-out run as a published uplift trial: the parts of the pitch a donation can pay for, without the conflict of subsidising the owner's product.

**Counting each change once, and the ceiling.** More work per staff member and funders' money going further are one change, counted once as the work added. The uplift evidence uses the same data but counts a different change: forecasts and risk decisions about AI research automation. Funders' and organisations' tooling decisions made on the evidence would be the work added again, so the evidence route leaves them out; only the trials' information value is a small catch-all. The work added is only the lead over what organisations would reach on their own, for {{row:fb_work_years}} years, at {{row:fb_share_working}} of each engaged person's output; against the field's roughly 1,100 people, it is a small share of a year of the field's work.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of a new charity. Later years cost the shared fixed costs, plus the advisers ({{row:research_staff}} people) and the measurement researcher ({{row:measurement_staff}}) at the shared cost of a year of such work, about {{row:compute_per_year}} a year of licences and starter seats, and about {{row:measurement_costs_per_year}} a year of ethics review, data security and participant payments. The charity grows into full size at the shared rate. That is about {{row:cost_total}} in all.
- **Work added**: about {{row:fb_people}} people whose work changes × {{row:fb_share_working}} of their output added beyond what they would reach on their own × {{row:fb_work_years}} years before they would have caught up × the shared cost of a year of AI-safety work, at the share of the hoped-for reach a running new charity gets and discounted for the wait: about {{row:fb_work_dollars}} of typical AI-safety work.
- **Uplift evidence**: the measurement's share of the budget, {{row:ai_cost_share}}, is valued as typical AI-safety research against misalignment, the risk that research automation bears on. It is scaled by the share of the evidence that bears on catastrophic-risk decisions ({{row:catastrophe_relevant_share}}) and its uptake against a typical project ({{row:research_uptake_adj}}). Only {{row:ai_misalignment_counterfactual_adj}} of it counts as evidence no one else would produce in the years counted, and the charity's share of the credit is {{row:ai_attribution_share_shared}}.
- **Effect**: the coaching's work is valued at a typical AI-safety project's cut in the forecast risk of an AI catastrophe per dollar (Rethink Priorities' cross-cause model, the field's mix: {{row:field_misuse_share}} against misuse at its misuse preset, the rest at its misalignment preset; the chances from the Existential Risk Persuasion Tournament's experts, the AI one your slider). A catastrophe the world survives counts as deaths, valued like every death; the future lost counts only with the setting for lives that never start (0% by default).
- **Adjustments**: {{row:fb_evidence_adj}} for named validity questions (self-reported speed-ups that a randomised trial didn't bear out, time saved that may not become better safety work); {{row:fb_counterfactual_adj}} for the gain no other provider would bring (the AI companies' courses, commercial tools and consultants, operations-support organisations; organisations' own adoption is already taken out of the work added); the charity's share among those who do the same work ({{row:fb_attribution_share_shared}}), times the mobiliser's share for the organisations that adopt; the site's missing-data discount, since nothing is measured yet.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running one reaches {{row:scale_share_if_running}} of the hoped-for reach on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}. About one draw in five of the simulation is zero: the new charity closes.
- **Harms and other good**: dependence on the AI companies and uplift evidence that speeds AI research automation {{row:speedup_harm_share}}, the security exposure of tracking and the measurement's records inside sensitive organisations {{row:hazard_harm_share}}, staff time and trust {{row:staff_harm_side_effect}}; other good, including the trials' information value, {{row:other_uses_side_effect}}.

### What drives the result

- the chance of an AI catastrophe, the typical cuts per dollar, the mobiliser's share and the years a cut counts (shared);
- the share of the field's work against misuse, because Rethink Priorities' typical misuse project cuts survivable catastrophes far more per dollar than its misalignment one;
- how much coaching adds beyond what organisations reach on their own, and for how long;
- how much of a reported speed-up becomes more or better safety work;
- the measurement's cost: it takes about {{row:ai_cost_share}} of the budget and, on the default settings, returns little, so the result is about a fifth lower than for coaching alone.

### Biggest uncertainties

- **What coaching adds.** Organisations already report large speed-ups without it, and AI tools change every few months; a coach's lead may last months, not years. No study measures guided AI adoption in research organisations.
- **Whether time saved becomes safety.** The survey's gains were largest for coding and running experiments and smallest for choosing research directions and analysing results, which matter most; and in METR's 2025 randomised trial of experienced developers, AI tools made them slower while they believed they were faster ([METR, 2025](https://arxiv.org/abs/2507.09089)); its 2026 follow-up found a small speed-up it judged unreliable.
- **What uplift evidence is worth.** Whether forecasters, AI security institutes and funders act on evidence from small safety organisations when the labs hold better data on their own staff; the uptake spans {{range:research_uptake_adj}}. With the future lost counted (the setting for lives that never start), misalignment work and so the measurement are worth more.
- **The value of a typical AI-safety dollar** (shared), above all the misuse share of the field's work.
- **The owner's conflict of interest**, above: the pitch is for the owner's product, and uplift figures from its records would promote it; this model is of a vendor-neutral programme with a pre-registered, published trial, and counts the product's own sales and any figures the company publishes as work that would happen anyway.

### What isn't modelled

- Staff who go on to other AI-safety jobs (about +70% by a quick estimate): left out, because no charity model of an AI-safety research organisation counts them yet; a template proposal would count them in every model of the family at once.
- Biosecurity and other catastrophic-risk organisations served: valued at the AI-safety field's mix, a small simplification that lowers the result slightly.
- Better management beyond managers' own added output, methods spread to other nonprofits, and the trials' information value for funders and other organisations: in a 7% share for other good.
- Uplift evidence used for tooling decisions by funders and organisations not coached: the same change as the work added, left out of the evidence route.
- Gains after the lead fades and after the years counted: left out, by the shared rule for ideas.
- The harms (dependence, uplift evidence speeding AI research automation, security exposure, staff trust): judged shares of the value, not modelled chains.

### How this model was checked

Built with the site's idea recipe on the catastrophic-risk template (its field-building rows carry the work added, its AI rows the uplift evidence) and checked by the mechanical preflight. The first version, of the earlier pitch, was audited in two rounds by the building agent in separate passes. Those rounds took organisations' own adoption out of the counterfactual, where it had been counted twice. On 8 December 2026 the model was updated to the owner's changed pitch: the uplift measurement and trials were added as a second modelled route with their own costs, and the claim that the evidence would be the field's first was tested and not borne out. The result fell by about a fifth, because the measurement adds cost and little value on the default settings. The independent audit of this updated version is pending; its rounds and what changed will be listed here.

### Sources

- charityevals, [Ideas page](https://charityevals.org/ideas): the owner's pitch (December 2026).
- DoneThat, [product page](https://donethat.ai): the owner's company (the conflict of interest).
- Arcadia Impact, [AI speeds up third-party safety researchers by 1.6x via self-report](https://lesswrong.com/posts/ea9fGFKxJhh2bF9rp/ai-speeds-up-3rd-party-safety-researchers-by-1-6x-via-self) (October 2026).
- METR, [We are changing our developer productivity experiment design](https://metr.org/blog/2026-02-24-uplift-update/) (February 2026); [Measuring AI uplift on a fixed research task](https://metr.org/notes/2026-11-30-measuring-ai-uplift-on-a-fixed-research-task/) (November 2026); [Independent assessment of AI R&D acceleration at Anthropic](https://metr.org/blog/2026-11-05-anthropic-ai-rd-acceleration-assessment/) (November 2026).
- Anthropic, [How AI is transforming work at Anthropic](https://www.anthropic.com/research/how-ai-is-transforming-work-at-anthropic) (December 2025).
- Becker et al. (METR), [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089) (2025).
- Brynjolfsson, Li and Raymond, [Generative AI at Work](https://www.nber.org/papers/w31161) (NBER Working Paper 31161).
- Stephen McAleese, [AI safety field growth analysis 2025](https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025).
- Anthropic, [Claude for Nonprofits](https://www.anthropic.com/news/claude-for-nonprofits) (December 2025); OpenAI, [OpenAI for Nonprofits](https://help.openai.com/en/articles/9359041-openai-for-nonprofits).
- 80,000 Hours, [The most overlooked roles in AI safety](https://80000hours.org/2026/01/the-most-overlooked-roles-in-ai-safety/) (January 2026).
- MATS, [mentor selection](https://www.lesswrong.com/posts/LvswJts75fnpdjAEj/mats-mentor-selection): the field's mix of work.
- METR, [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864).
- Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public), x-risk presets; Karger et al., [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf) (2023).
