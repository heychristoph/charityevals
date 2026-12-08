### Summary

This is an idea, not a charity: no one runs it yet. charityevals' owner proposes "AI uplift for AI safety organisations": safety organisations are short on managers, so a tool should automatically find where AI could speed up each organisation's work and guide its staff through it, "so the whole field moves faster on the same headcount". This model fills it in, as our version, as the nonprofit programme a donor's dollar would pay for: a small team that works with about {{row:orgs_per_year}} AI-safety organisations a year, uses an activity-analysis tool of each organisation's choosing to see where staff time goes, and coaches staff through AI workflows. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**, from {{low}} to {{high}} in 90% of the simulation's draws, so the result is mostly uncertainty. The added work is valued as typical AI-safety work at the field's mix, after steep discounts for self-reported speed-ups that trials don't bear out and for the adoption organisations would reach on their own.

**A conflict of interest**: the idea is the owner's, and the tool in the pitch is the owner's company's product, DoneThat, a work-tracking app with an AI coach. A charity that recommended or bought it would be a customer of the owner's company. The model is therefore built to be read critically: it models a vendor-neutral coaching programme, not a subsidy for any product; it says plainly that selling such software is a company's business that would happen anyway; and it reads the same shared figures every catastrophic-risk idea takes (the chances, the typical cut per dollar, the mobiliser's share, the missing-data discount, the success chance of a new organisation). Its own judgments (how much coaching adds, how long the lead lasts) are charityevals' about an idea from the site's owner in the field of the owner's company.

### What the idea is

The owner's pitch, on the [Ideas page](https://charityevals.org/ideas) (December 2026), is one sentence with no public write-up. Its premise, that AI safety is short of managers, is widely said: research management is named a bottleneck by people who run the field's training programmes ([80,000 Hours, January 2026](https://80000hours.org/2026/01/the-most-overlooked-roles-in-ai-safety/)).

**The programme modelled (ours).** The pitch names a product; a donor's dollar can't sensibly fund a company's product, so this model fills it in as the nonprofit part:

- **Engagements.** Over a few weeks, an adviser works with an organisation's staff: an activity-analysis tool (the organisation's choice; the owner's DoneThat is one, others exist) shows where time goes, and the adviser finds the tasks where AI saves time (literature review, coding and experiment set-up, drafting, grant reports, hiring admin, meeting notes) and sets up the workflows with the staff who want them.
- **Reach.** About {{row:orgs_per_year}} organisations a year at full size, about {{row:orgs_engaged}} over the five years, each of about {{row:staff_per_org}} staff, of whom about {{row:staff_engaged_share}} change how they work. The field is small: about 1,100 full-time people in 2025, about 600 of them in about 70 technical organisations ([McAleese, 2025](https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025)).
- **Team.** Two founders run pilots in the first year; at full size about {{row:research_staff}} advisers join them, with tool licences and starter AI seats for the organisations served.

**Where the work would happen anyway.** A good deal of it:

1. AI-safety staff are adopting AI fast on their own: 52 professionals at 20+ organisations reported a median 1.58× speed-up from current tools, without any programme ([Arcadia Impact, October 2026](https://lesswrong.com/posts/ea9fGFKxJhh2bF9rp/ai-speeds-up-3rd-party-safety-researchers-by-1-6x-via-self));
2. the AI companies offer nonprofits discounted seats and courses ([Anthropic's Claude for Nonprofits](https://www.anthropic.com/news/claude-for-nonprofits), with a free AI Fluency course; [OpenAI's nonprofit pricing](https://help.openai.com/en/articles/9359041-openai-for-nonprofits));
3. commercial tools and consultants sell exactly this, the owner's company among them: a work-tracking company would offer its product to AI-safety organisations with or without a charity;
4. the field's operations-support organisations and funders' capacity grants can pay for coaching.

What a nonprofit adds is free, vendor-neutral, hands-on help for small organisations that wouldn't buy it, and the model counts only that: the organisations' own adoption is taken out of the work added, and the other providers' help in a separate counterfactual, so neither is counted twice.

### How the impact would happen

Every route by which the charity could do good or harm, listed before the chain was chosen and sized roughly (shares of the total by the quick estimates):

| Route | Decision | Rough share | Why |
|---|---|---|---|
| AI-safety staff do more safety work in the same time after guided AI adoption | modelled | 60% | the pitch's own aim |
| Staff who go on to other AI-safety jobs | left out (pending a family rule) | 36% | about +60% by a quick estimate; no charity model of an AI-safety research organisation counts staff alumni, so it waits for the family rule (template proposal 2026-12-03-catastrophic-risk-staff-alumni) |
| Managers freed from routine work manage better | in a catch-all | 2% | the pitch's premise; their own added output is already in the first route |
| Funders' money goes further in a faster field | ruled out | 0 | the same change as the first route |
| Methods spread to other cause areas' nonprofits | in a catch-all | 1% | small on the site's scale |
| Harm: money, data and dependence flow to frontier AI companies | in a catch-all | 1% | −2% |
| Harm: tracking and AI tools inside sensitive safety organisations leak what they know | in a catch-all | 2% | −4% |
| Harm: staff time and trust lost to tracking and engagements that don't pay off | in a catch-all | 1% | −2% |
| Version: subsidise the owner's (or any vendor's) software | ruled out | — | pays mostly for what would be bought anyway, and ties the charity to one company |
| Version: embed AI engineers in a few large organisations | ruled out | — | large organisations can hire such staff themselves |
| Version: serve all mission-driven nonprofits | ruled out | — | not the field the pitch names |

**The version modelled.** Vendor-neutral coaching for small and mid-sized AI-safety organisations: the part of the pitch a donation can pay for, without the conflict of subsidising the owner's product.

**Counting each change once, and the ceiling.** More work per staff member and funders' money going further are one change, counted once as the work added. The work added is only the lead over what organisations would reach on their own, for {{row:fb_work_years}} years, at {{row:fb_share_working}} of each engaged person's output; against the field's roughly 1,100 people, it is a small share of a year of the field's work.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of a new charity; later years the shared fixed costs plus the advisers at the shared cost of a year of such work ({{row:research_staff}} people) and about {{row:compute_per_year}} a year of licences and starter seats, growing into full size at the shared rate. That is about {{row:cost_total}} in all.
- **Work added**: about {{row:fb_people}} people whose work changes × {{row:fb_share_working}} of their output added beyond what they would reach on their own × {{row:fb_work_years}} years before they would have caught up × the shared cost of a year of AI-safety work, at the share of the hoped-for reach a running new charity gets and discounted for the wait: about {{row:fb_work_dollars}} of typical AI-safety work.
- **Effect**: that work is valued at a typical AI-safety project's cut in the forecast risk of an AI catastrophe per dollar (Rethink Priorities' cross-cause model, the field's mix: {{row:field_misuse_share}} against misuse at its misuse preset, the rest at its misalignment preset; the chances from the Existential Risk Persuasion Tournament's experts, the AI one your slider). A catastrophe the world survives counts as deaths, valued like every death; the future lost counts only with the setting for lives that never start (0% by default).
- **Adjustments**: {{row:fb_evidence_adj}} for named validity questions (self-reported speed-ups that a randomised trial didn't bear out, time saved that may not become better safety work); {{row:fb_counterfactual_adj}} for the gain no other provider would bring (the AI companies' courses, commercial tools and consultants, operations-support organisations; organisations' own adoption is already taken out of the work added); the charity's share among those who do the same work ({{row:fb_attribution_share_shared}}), times the mobiliser's share for the organisations that adopt; the site's missing-data discount, since nothing is measured yet.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running one reaches {{row:scale_share_if_running}} of the hoped-for reach on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}. About one draw in five of the simulation is zero: the new charity closes.
- **Harms and other good**: dependence on the AI companies {{row:speedup_harm_share}}, the security exposure of tracking inside sensitive organisations {{row:hazard_harm_share}}, staff time and trust {{row:staff_harm_side_effect}}; other good {{row:other_uses_side_effect}}.

### What drives the result

- the chance of an AI catastrophe, the typical cuts per dollar, the mobiliser's share and the years a cut counts (shared);
- the share of the field's work against misuse, because Rethink Priorities' typical misuse project cuts survivable catastrophes far more per dollar than its misalignment one;
- how much coaching adds beyond what organisations reach on their own, and for how long;
- how much of a reported speed-up becomes more or better safety work.

### Biggest uncertainties

- **What coaching adds.** Organisations already report large speed-ups without it, and AI tools change every few months; a coach's lead may last months, not years. No study measures guided AI adoption in research organisations.
- **Whether time saved becomes safety.** The survey's gains were largest for coding and running experiments and smallest for choosing research directions and analysing results, which matter most; and in the one randomised trial of experienced developers, AI tools made them slower while they believed they were faster ([METR, 2025](https://arxiv.org/abs/2507.09089)).
- **The value of a typical AI-safety dollar** (shared), above all the misuse share of the field's work.
- **The owner's conflict of interest**, above: the pitch is for the owner's product; this model is of a vendor-neutral programme and counts the product's own sales as work that would happen anyway.

### What isn't modelled

- Staff who go on to other AI-safety jobs (about +60% by a quick estimate): left out, because no charity model of an AI-safety research organisation counts them yet; a template proposal would count them in every model of the family at once.
- Biosecurity and other catastrophic-risk organisations served: valued at the AI-safety field's mix, a small simplification that lowers the result slightly.
- Better management beyond managers' own added output, and methods spread to other nonprofits: in a 5% share for other good.
- Gains after the lead fades and after the years counted: left out, by the shared rule for ideas.
- The harms (dependence, security exposure, staff trust): judged shares of the value, not modelled chains.

### How this model was checked

Built with the site's idea recipe on the catastrophic-risk template (its field-building rows carrying the work added) and checked by the mechanical preflight, then audited in two rounds. The audits were run by the building agent in separate passes, not by an independent reviewer, so a fresh audit is still worth having.

- **Round 1** (1 high, 0 medium, 2 low). High: organisations' own adoption of AI was taken out twice, once in the share of working time the help adds and again in the counterfactual; the counterfactual now covers only other providers who would bring the same help (the AI companies' courses and discounts, commercial tools and consultants, operations-support organisations), which raised the result by about two fifths. Lows: the programme's reach is a large minority of the field, now named as its ceiling; workflows outlast a charity that closes, a small effect noted in the explainer.
- **Round 2** (pass): the high resolved; nothing new.

### Sources

- charityevals, [Ideas page](https://charityevals.org/ideas): the owner's pitch (December 2026).
- DoneThat, [product page](https://donethat.ai): the owner's company (the conflict of interest).
- Arcadia Impact, [AI speeds up third-party safety researchers by 1.6x via self-report](https://lesswrong.com/posts/ea9fGFKxJhh2bF9rp/ai-speeds-up-3rd-party-safety-researchers-by-1-6x-via-self) (October 2026).
- Becker et al. (METR), [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089) (2025).
- Brynjolfsson, Li and Raymond, [Generative AI at Work](https://www.nber.org/papers/w31161) (NBER Working Paper 31161).
- Stephen McAleese, [AI safety field growth analysis 2025](https://www.lesswrong.com/posts/8QjAnWyuE9fktPRgS/ai-safety-field-growth-analysis-2025).
- Anthropic, [Claude for Nonprofits](https://www.anthropic.com/news/claude-for-nonprofits) (December 2025); OpenAI, [OpenAI for Nonprofits](https://help.openai.com/en/articles/9359041-openai-for-nonprofits).
- 80,000 Hours, [The most overlooked roles in AI safety](https://80000hours.org/2026/01/the-most-overlooked-roles-in-ai-safety/) (January 2026).
- MATS, [mentor selection](https://www.lesswrong.com/posts/LvswJts75fnpdjAEj/mats-mentor-selection): the field's mix of work.
- METR, [Form 990 for 2024](https://projects.propublica.org/nonprofits/organizations/991219864).
- Rethink Priorities, [Cross-Cause Cost-Effectiveness Model](https://github.com/rethinkpriorities/cross-cause-cost-effectiveness-model-public), x-risk presets; Karger et al., [Forecasting Existential Risk](https://forecastingresearch.org/pdf/existential-risk-persuasion-tournament.pdf) (2023).
