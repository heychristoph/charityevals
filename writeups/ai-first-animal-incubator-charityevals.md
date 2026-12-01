### Summary

This is an idea, not a charity: no one runs it yet. It is the AI-first version of an incubator on the model of Ambitious Impact's Charity Entrepreneurship programme: based in London, it researches charity ideas and founds about {{row:charities_per_year}} new animal welfare charities a year, each built AI-first (a founding pair, with AI doing most of the desk work), and gives them shared AI infrastructure: agent tooling, data pipelines, evaluations, compute credits and a prompt and safety review. The incubator is AI-first too: AI-assisted idea research lets a small team screen more ideas per researcher. The idea is the charityevals owner's own; there is no public write-up. Counting a dollar as part of the incubator's first five years' budget, with each charity founded credited with what a charity launched by Ambitious Impact raises over its life (adjusted for animal charities and for AI-first charities' smaller budgets), the share of its existence the incubator caused, valued at what the animal-welfare charities the site ranks do with a dollar, net of where the money would have gone, times rows for what the same work costs AI-first and whether AI-first delivery achieves as much as staffed delivery, and the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**. Almost every number is a judgment; the biggest are how many of the charities would have been founded anyway, and whether AI-first delivery does more or less per dollar, which no study measures for whole charities.

### What the idea is

An incubator that does what Ambitious Impact does for animal welfare charities, built AI-first in two places:

- **The incubator itself.** Its research team uses AI to find, screen and write up charity ideas (the evidence, the scale, who else works on it, a cost-effectiveness estimate) and to assess applicants, so a team of three to five can run two cohorts a year. It trains founding pairs in an eight-week programme with stipends, then supports them through their first months.
- **The charities it founds.** Each starts with two founders and AI doing most of what a staffed charity hires for: research, monitoring, drafting, translation, data work, outreach at scale. The incubator gives them a shared AI stack, built and run by one engineer: agent tooling, data pipelines, evaluations of the charities' AI outputs, compute credits for their first two years, and a human review of prompts and of what goes out under a charity's name.

Examples of what it might found: an AI-run tracker that holds companies to their animal welfare pledges, AI-assisted engagement with public consultations, AI-designed plant-forward menus for institutions, an AI advisory service for fish farmers, an AI diet coach, and an AI-built observatory of farms. Those are the owner's other ideas, modelled separately; this model does not read their results, and values the charities the incubator founds as the site values money that goes to the animal-welfare cause.

**The setting modelled**: London (where Ambitious Impact runs its programme), no charity founded in the first year (research, the AI stack, recruiting the first cohort), then two cohorts of two founding pairs a year, about {{row:charities_founded}} charities over years two to five.

**What exists already, and is netted out** (in the share of the charities' existence the incubator caused):

- Ambitious Impact's [first animals-only incubation round](https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal) (programme February to April 2027, London) and its regular rounds, which have incubated "roughly two to four animal charities a year" and may pick AI-first ideas;
- the [Sentient Futures residency](https://www.sentientfutures.ai/residency/), a two-month incubator in San Francisco for initiatives on AI and animals ($5,000 a month, 16 residents chosen from over 130 applications in its first cohort, seed funding for some);
- [Electric Sheep](https://electric-sheep-org.squarespace.com/programs), a free 12-week online fellowship (Futurekind) and hackathons on AI and animals;
- [Open Paws](https://manifund.org/OpenPaws), which builds open-source AI tools for animal advocacy;
- general AI-for-good accelerators open to animal groups, such as [Google.org's Generative AI Accelerator](https://blog.google/outreach-initiatives/google-org/generative-ai-accelerator-cohort-2025/) ($30M for 20 organisations in 2025).

None of them founds charities built AI-first from the start with shared infrastructure, which is what this idea adds.

### How the impact would happen

The incubator does no animal welfare work itself: its good is the charities it founds, and what they do with the money they raise. As in our model of Ambitious Impact (the non-AI version of this work), each charity founded is credited with what an incubated charity raises over its life, the share of its existence the incubator caused, valued at what that money does in the charity's hands, with institutional funders' grants counted only for their gain over where they would have gone.

**What the AI changes compared with Ambitious Impact**, the baseline:

- **The incubator's costs.** Ambitious Impact spent about £1.98M of its own money in its year to March 2025 (its [audited accounts](https://opencharities.uk/ew/1195850/files/2025-03-31-accounts.md): total expenditure £3,953,275 less £1,969,975 of grants passed on), with about eleven staff, for nine charities and several smaller programmes. This incubator runs a smaller team, the shared fixed costs of a new charity, with AI doing much of the idea research, and adds two AI costs Ambitious Impact doesn't have: one engineer for the shared stack ({{row:ai_engineer_cost}} a year) and compute credits for the charities it supports ({{row:compute_per_charity_year}} per charity a year, from current published API prices: an agent session on a frontier model costs about $0.58 an hour, so about ten agents through a working year cost about $12,000). Its cost per charity founded, {{row:cost_total}} over about {{row:charities_founded}} charities, is of the same order as Ambitious Impact's own spending per charity and programme: the AI saves staff time and spends it again on infrastructure.
- **The cost of the work.** An AI-first charity keeps two founders and hands most desk work (research, monitoring, drafting, translation, data analysis) to agents, so the same programme costs about {{row:ai_first_cost_ratio}} of a staffed charity's, from experiments finding such work done in 25% to 40% less time ([Noy and Zhang 2023](https://doi.org/10.1126/science.adh2586); [Dell'Acqua et al. 2023](https://doi.org/10.2139/ssrn.4573321)).
- **The charities' budgets.** Funders size grants to budgets, so it raises less, though part of the savings goes into more reach: {{row:ai_first_budget_ratio}} of a staffed charity's lifetime fundraising.
- **The quality of the work.** Against the cheaper work: errors outside what the models do well, the trust penalty when AI use is disclosed, and the relationships with companies, officials and farmers that two founders must carry alone. The AI quality row puts what AI-first delivery achieves at {{row:ai_output_quality}} of staffed delivery for the same programme; with the cost, an AI-first charity's dollar does {{row:ai_first_quality_adj}} times a staffed charity's (below).

### How the model works

- **What a dollar is**: a dollar of the incubator's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of a new charity; later years the shared fixed costs plus its own programme costs, {{row:variable_costs_later_years}} a year at full size (the incubation programme for each charity, founders' stipends at the Sentient Futures residency's rate, the AI engineer and the compute credits), growing into it: about {{row:cost_total}} in all. The seed grants the charities receive are counted with what the charities raise, not in this budget, as in Ambitious Impact's own accounts.
- **Charities founded**: {{row:charities_per_year}} a year at full size over years two to five, about {{row:charities_founded}}.
- **What each raises**: Ambitious Impact's charities have raised over $107M since 2019, 60 of them, closures included ([its own count](https://www.ambitiousimpact.com/our-charities)): about {{row:raised_per_charity_to_date}} each so far in today's prices, at an average age of about three years. That is adjusted for animal charities, which lack the pool of GiveWell money its global-health charities draw on ({{row:animal_vs_average_fundraising}}), for AI-first charities' smaller budgets ({{row:ai_first_budget_ratio}}, drawn with the cost ratio), and projected over the charity's life ({{row:lifetime_vs_to_date}} times the amount so far, the same judgment as our model of Ambitious Impact).
- **What the incubator caused**: {{row:founding_counterfactual_share}} of the charities' existence, after the existing work above.
- **Waits**: a charity is founded about {{row:founding_wait_years}} years after the gift, and the middle of its lifetime fundraising comes about {{row:fundraising_midpoint_years}} years after that, both discounted at the shared rate.
- **Missing data**: the incubator doesn't exist, so all of the money is a projection and takes the site's missing-data discount.
- That is about {{row:money_moved}} counted, {{row:moved_per_dollar}} per dollar of the incubator's budget.
- **Its value**: {{row:founded_institutional_share}} of it comes from institutional funders (Open Philanthropy, now Coefficient Giving, the EA Animal Welfare Fund, Animal Charity Evaluators' grants, funding circles), who would have granted it anyway: it counts only for its gain over where it would have gone. The rest comes from individual donors, half of it new money by the site's shared figure. A dollar the charities spend is valued at the animal-welfare portfolio (Animal Charity Evaluators' Recommended Charity Fund members, each at its figure on the rankings, live under your values), times what an AI-first charity does with a dollar against a staffed one ({{row:ai_first_quality_adj}}: the AI quality row over the cost ratio), at the site's mobiliser's share.
- **Side effects**: open AI tooling, datasets and idea reports other organisations use, and founders trained, add {{row:founding_side_benefits}}; an AI error under a charity's name, comments dismissed as astroturfing, and partners' time on charities that fail take {{row:founding_side_harms}}.
- **Success**: an incubator is a meta organisation, so it takes the site's one success step for a new organisation: the shared chance it succeeds ({{row:organisation_success}}), drawn as one event; one that fails still founds some charities (a fifth of the good) and spends its first three years' budget. The step is {{row:success_adj}}. The charities' own closures are already in Ambitious Impact's average. No draw of the simulation is zero, as for every meta organisation.

### What drives the result

- the site's shared settings: the mobiliser's share, the missing-data discount, the weight of animals' suffering against people's, and the years a won reform counts (through the animal charities' own results);
- the AI quality row, whether AI-first delivery achieves as much as staffed delivery, and the cost ratio drawn with the budget ratio;
- how much more a charity raises over its life than in its first years;
- the share of the charities' existence the incubator caused;
- how much an animal charity raises against incubated charities of all causes, how many charities a year it founds, and how much smaller an AI-first charity's budget is.

### Biggest uncertainties

- **Whether AI-first delivery achieves as much as staffed delivery.** The AI quality row is {{row:ai_output_quality}}, from {{low:ai_output_quality}} to {{high:ai_output_quality}}, and the same work costs {{row:ai_first_cost_ratio}} as much. For more: with AI, consultants completed 12% more tasks, 25% faster and at over 40% higher quality on tasks inside the models' capabilities ([Dell'Acqua et al. 2023](https://doi.org/10.2139/ssrn.4573321)), professionals wrote 40% faster and 18% better ([Noy and Zhang 2023](https://doi.org/10.1126/science.adh2586)), customer-support agents resolved 14% more issues an hour (Brynjolfsson, Li and Raymond 2025, Quarterly Journal of Economics), and AI-written policy messages persuaded about as well as experts', with labels saying so making no difference ([Gallegos et al. 2026](https://doi.org/10.1093/pnasnexus/pgag008)). For less: outside the models' capabilities the same consultants were 19 points less likely to be right; experienced developers were 19% slower with AI tools in a randomised trial ([Becker et al. 2025](https://arxiv.org/abs/2507.09089)); people trust those who disclose AI use less ([Schilke and Reimann 2025](https://doi.org/10.1016/j.obhdp.2025.104405); a [2026 meta-analysis](https://doi.org/10.1016/j.chbr.2026.101345) of 21 experiments: Hedges' g −0.44); and corporate, policy and farmer work rests on relationships AI does not carry. No study compares whole AI-first charities with staffed ones.
- **What the incubator adds.** Ambitious Impact's 2027 animal round and the Sentient Futures residency already found AI-and-animals projects; if they take up the same founders and ideas, the share caused falls toward {{low:founding_counterfactual_share}}.
- **Whether AI-first charities raise like incubated charities.** The whole chain rests on Ambitious Impact's record, of staffed charities of all causes; AI-first charities have no record yet, and funders' appetite for them could go either way.
- **Founders.** The binding constraint Ambitious Impact names is founders and ideas, not money; an incubator that needs founders able to build and run AI systems as well as a charity draws on a smaller pool.

### What isn't modelled

- **AI capabilities improving and compute prices falling** over the five years: costs and quality are at today's models and prices; the trend would lower costs and raise quality.
- **Model-provider policy risk**: terms of use, rate limits, model deprecations or price rises that remove a tool a charity depends on.
- **Data-protection and AI rules** (GDPR, the EU AI Act) on the farm, company and personal data some charities would handle.
- **The movement's jobs**: AI-first charities hire fewer advocates, which could shrink the pool of experienced staff over time.
- **Seed grants passed through the incubator**: counted with what the charities raise, not as the incubator's spending.
- **Founders' and funders' alternatives**: not subtracted, as for every charity on the site; staff's forgone pay is counted as part of the cost when credit by share of resources is on.

### How this model was checked

Preflight passes with no blocking problem. The independent audit (audit-cea, idea models) is run separately on this model; its rounds and what changed will be recorded here.

### Sources

- Ambitious Impact, [Our charities](https://www.ambitiousimpact.com/our-charities): 60+ charities incubated, over $107 million raised since 2019.
- Charity Entrepreneurship (Ambitious Impact), [Trustees' Report and Audited Financial Statements, year ended 31 March 2025](https://opencharities.uk/ew/1195850/files/2025-03-31-accounts.md): its own spending, staff, grants passed on and funding circles.
- Ambitious Impact, [AIM's first ever dedicated animal welfare incubation program](https://ambitiousimpact.substack.com/p/aims-first-ever-dedicated-animal) (August 2026).
- Sentient Futures, [SF Residency](https://www.sentientfutures.ai/residency/) (2027 round).
- Electric Sheep, [programmes](https://electric-sheep-org.squarespace.com/programs); Open Paws, [Manifund profile](https://manifund.org/OpenPaws); Google.org, [Generative AI Accelerator 2025 cohort](https://blog.google/outreach-initiatives/google-org/generative-ai-accelerator-cohort-2025/).
- Anthropic, [Claude API pricing](https://platform.claude.com/docs/en/about-claude/pricing): model prices and an agent session's cost.
- Fish Welfare Initiative, [Form 990s](https://projects.propublica.org/nonprofits/organizations/852065536) (ProPublica): an incubated animal charity's first years.
- Dell'Acqua et al. (2023), [Navigating the Jagged Technological Frontier](https://doi.org/10.2139/ssrn.4573321), Harvard Business School Working Paper 24-013.
- Noy and Zhang (2023), [Experimental evidence on the productivity effects of generative artificial intelligence](https://doi.org/10.1126/science.adh2586), Science.
- Brynjolfsson, Li and Raymond (2025), Generative AI at Work, Quarterly Journal of Economics.
- Becker et al. (2025), [Measuring the Impact of Early-2025 AI on Experienced Open-Source Developer Productivity](https://arxiv.org/abs/2507.09089), METR.
- Gallegos et al. (2026), [Labeling messages as AI-generated does not reduce their persuasive effects](https://doi.org/10.1093/pnasnexus/pgag008), PNAS Nexus.
- Schilke and Reimann (2025), [The transparency dilemma: How AI disclosure erodes trust](https://doi.org/10.1016/j.obhdp.2025.104405), Organizational Behavior and Human Decision Processes.
- Kim (2026), [When AI says who made it: A meta-analysis of AI disclosure effects on consumer responses](https://doi.org/10.1016/j.chbr.2026.101345), Computers in Human Behavior Reports.
