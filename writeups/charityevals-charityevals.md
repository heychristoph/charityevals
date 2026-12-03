### Summary

This is an idea, not a charity: charityevals exists today only as a minimum viable site (a few hundred open cost-effectiveness models of charities and charity ideas, built and audited with AI help, with no staff, income, users or partners), and no organisation runs it yet. This model asks what it would do as the small organisation it could become: a team of three to five that builds, audits and updates the models, reaches donors, and helps founders and charities use them. Counting a dollar as part of its first five years' budget, it does good by three routes: donors giving where its models point, founders picking a better charity idea with them, and charities moving their budgets to better programmes after it helps them model their work. Each is counted only for the share charityevals causes, valued at what the charities the site ranks do with a dollar, net of where the money would have gone, with the shared chance a new organisation succeeds. That comes to about **{{result}} years of healthy life per 1,000 dollars** ({{range}}): {{row:founders_route_share}} of it from founders, {{row:donors_route_share}} from donors and {{row:orgs_route_share}} from charities helped. Almost every number is a judgment; the biggest are how many founders would choose a different idea because of it and how much donors would give by its models.

**A conflict of interest**: charityevals is modelling itself, by its own rules and with its own shared figures. The model reads the same shared steps every meta organisation on the site takes (the share of donors' giving caused, the new-money share, the mobiliser's share, the missing-data discount, the success chance of a new organisation), so it cannot choose kinder ones, but its own judgments (how much money and how many founders it reaches) are the owner's forecast of the owner's project. Read them as that.

### What the idea is

An open site where every charity and charity idea is a model on one scale, years of healthy life per 1,000 dollars, with each input's source, range and kind shown and the reader's own values (moral weights, discount rate, how far long shots count) re-ranking everything. Three groups use it:

- **Donors** compare charities across causes under their own values and give accordingly, as they now use GiveWell, Giving What We Can or Animal Charity Evaluators.
- **Founders** compare charity ideas (incubators' and funders' idea lists, modelled on the same scale as the charities they would compete with) before choosing one, as founders now use Ambitious Impact's idea reports.
- **Charities** get help building an open model of their own programmes, finding which inputs decide their result and what to measure next.

**The setting modelled**: the organisation's first five years. Year one is the shared first-year budget of a new charity (one or two people running the site and starting the conversations); years two to five the shared fixed costs of a small charity (a director, two analysts, someone for donors and partners, operations) plus its own variable costs: AI compute for building and auditing models ({{row:compute_per_year}} a year), reaching donors ({{row:outreach_per_year}}), and analyst time for about {{row:orgs_supported_per_year}} charities helped a year ({{row:support_cost_per_org}} each). About {{row:cost_total}} in all. The site built so far is not in that cost: it was paid for before the gift.

**What exists already, and is netted out**: GiveWell, Giving What We Can, The Life You Can Save, Animal Charity Evaluators, Giving Green and Founders Pledge already serve the donors it would reach, and Ambitious Impact researches and shortlists the ideas most founders choose from. Their work is taken out in the share of donors' giving charityevals causes (the site's shared figure), the share of a founded charity's money moved to a better idea because of it, and its share of the credit for a helped charity's change.

### How the impact would happen

charityevals delivers nothing itself: its good is where other people's money goes. As in our models of GiveWell and Ambitious Impact, money moved is valued at what it does in the charities that get it, each read live from the rankings under your values, net of where it would have gone.

1. **Donors.** At full size, donors give {{row:donor_giving_full_size}} a year where its models point, counted as evaluators count money moved. The anchor is the first years of the organisations most like it, each spending a few hundred thousand dollars a year: GiveWell moved about $1.5M in its fourth year (2010) and $5.3M in its fifth, a third of it from one foundation ([self-evaluation](https://blog.givewell.org/2012/02/16/self-evaluation-givewell-as-a-project-3/); [metrics report 2014](https://files.givewell.org/files/metrics/GiveWell_Metrics_Report_2014.pdf)); Animal Charity Evaluators $1.3M to $6.1M in its fourth to sixth years ([2016](https://animalcharityevaluators.org/wp-content/uploads/2017/05/2016-giving-metrics-report-final.pdf) and [2017](https://animalcharityevaluators.org/wp-content/uploads/2018/10/2017-giving-metrics-report-updated-v1-4.pdf) giving metrics); The Life You Can Save $0.8M to $5.3M in its first five full years ([annual report 2018](https://www.thelifeyoucansave.org/wp-content/uploads/2019/11/Annual-Report-2018-The-Life-you-can-Save.pdf)). Each was first in its niche; charityevals arrives late, among donors who mostly use those guides already, so the best guess sits below them. Only {{row:donor_own_effect}} of that giving is counted as caused by it (the site's shared figure from Giving What We Can's donor surveys), and half of what it causes is new money, half shifted from where it would have gone.
2. **Founders.** At full size, about {{row:charities_informed_per_year}} new charities a year choose their idea with its models, {{row:charities_informed}} over the five years. Each is credited with what a charity Ambitious Impact launched raises over its life (over $107M raised by 60 charities since 2019, [its own count](https://www.ambitiousimpact.com/our-charities), {{row:raised_per_charity_to_date}} each so far, times {{row:lifetime_vs_to_date}} for its whole life: the shared facts our model of Ambitious Impact reads), and {{row:idea_changed_share}} of that money counts as moved from an ordinary charity's value to a top one's because of charityevals. The founders would have founded something anyway, mostly from an incubator's own shortlist, so only that better choice counts, as shifted money.
3. **Charities helped.** About {{row:orgs_supported}} charities over the five years, with budgets of {{row:org_budget}} a year, move {{row:org_share_changed}} of their budget (counted as moved from an ordinary charity's value to a top one's) to better use for {{row:org_years_changed}} years, charityevals taking {{row:org_credit_share}} of the credit beside their own staff. No study or published case measures how much a charity's spending moves after a cost-effectiveness analysis, so this route rests on judgment alone.

**Which route drives the value**: founders, then donors. A founder's choice steers a charity's whole lifetime of fundraising, several million dollars, so even a small share of a few charities' ideas outweighs the donations a late-entering evaluator moves in its first years. Helping charities model their work is the smallest route: their budgets are small and a model changes only a little of how they spend.

### How the model works

- **What a dollar is**: a dollar of charityevals' budget over its first five years as an organisation, the site's shared span for ideas, about {{row:cost_total}} in all.
- **Donors**: {{row:donor_giving_full_size}} a year at full size, over years two to five growing into it ({{row:donor_giving_years}} in all), times the share caused, discounted for a wait of about {{row:donor_wait_years}} years, and the missing-data step: about {{row:money_moved}}.
- **Founders**: {{row:charities_informed}} charities, each raising what an Ambitious Impact charity raises over its life, founded about {{row:founding_wait_years}} years after the gift and raising their money over the years after (the shared waits), times the share moved to a better idea: about {{row:founders_informed_money}}.
- **Charities helped**: {{row:orgs_supported}} charities, their budget, the share moved, the years counted, the wait and the share of credit: about {{row:orgs_informed_money}}.
- **Value of a dollar**: charityevals has moved no money, so it has no split of its own. A dollar is valued at Giving What We Can's donors' high-impact giving by cause in 2023–2024 (about two thirds global health, a sixth animal welfare, a sixth catastrophic risks), the readers most like its own, each cause at its charities on the rankings (GiveWell's Top Charities, the animal welfare and catastrophic-risk portfolios), live under your values: {{row:value_destinations}} units of value per dollar. Where shifted money would otherwise have gone is the site's shared figure, a multiple of GiveDirectly in the same mix of causes. The donations are half new money; the founded and helped charities' changed money is all shifted. All of it is at the site's mobiliser's share, since the donors and charities spend it.
- **Side effects**: the site's shared figure for an evaluator's work beyond the money it counts ({{row:evaluator_side_effects}}: open models reused, charities' staff time) and a row of our own for errors in AI-built models steering money or founders the wrong way ({{row:model_error_harms}}).
- **Success**: charityevals is a meta organisation, so it takes the site's one success step for a new organisation: the shared chance it succeeds ({{row:organisation_success}}), drawn as one event; one that fails still moves a fifth of the money and spends its first three years' budget. The step is {{row:success_adj}}. No draw of the simulation is zero, as for every meta organisation.
- **Missing data**: nothing here is measured, so the donations and the changed spending take the site's missing-data discount.

### What drives the result

- the site's shared settings: the mobiliser's share and the missing-data discount, then the value of a life and the discount rate through the charities it is valued at;
- how many new charities a year choose their idea with its models, and how much better those ideas are because of it;
- how much donors give a year where its models point;
- how much more a founded charity raises over its life than in its first years;
- the shared fixed costs of a small charity, which set most of the budget.

### Biggest uncertainties

- **Whether founders would use it.** {{row:charities_informed_per_year}} charities a year, from {{low:charities_informed_per_year}} to {{high:charities_informed_per_year}}, and {{row:idea_changed_share}} of their money moved to a better idea, from {{low:idea_changed_share}} to {{high:idea_changed_share}}. The top end needs an incubator to use its models in shortlisting, which none does; the bottom end is founders keeping to incubators' own research.
- **Whether donors would use it.** {{row:donor_giving_full_size}} a year, from {{low:donor_giving_full_size}} (a reference for analysts only) to {{high:donor_giving_full_size}} (a large donor or a giving platform adopting its models). The studies of what effectiveness information does to giving find small effects on the average donor: none on average in a mailing experiment, positive for large past donors and negative for small ones (Karlan and Wood 2017), and small, mostly insignificant effects of star ratings except for small charities (Yörük 2016). The reference class above moved money because a few large donors adopted it; whether any adopt charityevals is the question.
- **Whether its AI-built models are right often enough.** The models are built and audited with AI from public sources; their errors are shown in the open, which catches some, and the harm of the rest is a side-effect row, not a measured rate.
- **Whether charities change their spending after modelling it.** No anchor; a charity may want a model for its funders rather than to change what it does.

### What isn't modelled

- Good after the five years counted: the site, its models and the habits it builds outlast the budget (left out, as for every idea; it moves the result down).
- Founders who start a charity only because of its idea models, rather than choosing a different idea (left out; it moves the result down).
- People who change careers after reading its models (no career route; left out).
- The minimum viable site already built: spent before the gift, so not part of the cost.
- Where its readers actually give: a stand-in split from Giving What We Can's donors.
- Errors in its models, and its other side effects, are in two side-effect rows rather than modelled one by one.

### How this model was checked

Preflight, then an independent audit (audit-cea, idea models) in a separate session; see the audit files in audits/charityevals-charityevals/.

### Sources

- GiveWell, [Self-evaluation: GiveWell as a project](https://blog.givewell.org/2012/02/16/self-evaluation-givewell-as-a-project-3/) (2012) and [Metrics Report 2014](https://files.givewell.org/files/metrics/GiveWell_Metrics_Report_2014.pdf): money moved and expenses in its early years.
- Animal Charity Evaluators, [2016](https://animalcharityevaluators.org/wp-content/uploads/2017/05/2016-giving-metrics-report-final.pdf) and [2017](https://animalcharityevaluators.org/wp-content/uploads/2018/10/2017-giving-metrics-report-updated-v1-4.pdf) giving metrics reports.
- The Life You Can Save, [Annual Report 2018](https://www.thelifeyoucansave.org/wp-content/uploads/2019/11/Annual-Report-2018-The-Life-you-can-Save.pdf): money moved and expenses 2014–2018.
- Giving Green, [2025 annual impact report](https://www.givinggreen.earth/post/2025-annual-impact-report-defending-hard-won-progress-unlocking-new-opportunities) (from search summaries, to check against the page).
- Ambitious Impact, [Our charities](https://www.ambitiousimpact.com/our-charities), its [audited accounts](https://opencharities.uk/ew/1195850/files/2025-03-31-accounts.md) for the year to March 2025, and its [2021 programme announcement](https://www.charityentrepreneurship.com/blog/we-are-thrilled-to-announce-our-2021-incubation-program-participants) (over 2,000 applications; from search summaries, to check against the page).
- Giving What We Can, [2023–2024 Impact Evaluation](https://docs.google.com/document/d/1w3Gqd3kovF7nxiyFDJFZgrE9T7gAYGCmpAW92lxy81A/edit): the share of donors' giving caused and the split by cause.
- Karlan and Wood (2017), [The effect of effectiveness: donor response to aid effectiveness in a direct mail fundraising experiment](https://doi.org/10.1016/j.socec.2016.05.005); Yörük (2016), [Charity ratings](https://doi.org/10.1111/jems.12134).
- Anthropic, [API pricing](https://platform.claude.com/docs/en/about-claude/pricing) and [agent session costs](https://code.claude.com/docs/en/costs), for the compute.
