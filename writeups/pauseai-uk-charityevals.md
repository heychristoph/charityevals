### Summary

PauseAI UK campaigns in Britain for an international pause on training the most powerful AI models. It runs marches, conferences and briefings for parliamentarians, and local campaign groups. Our model of its first year as a separate organisation, the twelve months from July 2026, comes to **{{result}} years of healthy life per $1,000**. That figure rests on forecasts of how likely an AI catastrophe is, on an estimate of what a typical dollar of AI safety work does to that risk, and on our judgments of how far its campaigning and training of organisers beat or trail that typical dollar. Almost every step is a judgment, and seven of its twelve months are still to come, so the plausible range is wide: from {{low}} to {{high}}.

Until mid-2026 PauseAI UK was a department of PauseAI Global, which paid all its costs. Its 2025 work is valued with PauseAI Global's year. Nothing is counted twice: this model starts in July 2026, so the two years don't overlap, and where both organisations trained the same organisers, the credit for them is split between the two (see below).

### What the charity does

PauseAI UK is run by Safe AI Alliance Ltd, a company limited by guarantee incorporated in April 2026. It is not a charity, because charities are restricted in political campaigning, so gifts get no Gift Aid. It has no accounts yet; its first accounts are due in January 2028. Its donor prospectus (November 2026) plans to spend about £60,000 a month, and says it has received or been promised about £550,000. So the year is modelled at twelve months of that run-rate, about {{row:total_expenses}}. Most of it is pay, for a director, a deputy director, an engineer and a community organiser. The further roles it names, such as a Head of Public Affairs and a Scotland lead, are what more money would add, so they are not part of the year modelled.

In the year so far:

- **Marches and protests.** About 100 people protested at Downing Street at four days' notice (16 September 2026). The March Against AI Extinction (21 November 2026) drew "over 1,000" by its own count, with 1,976 registered, its largest. Another march is planned for April 2027.
- **Parliamentary outreach.** It held a parliamentary conference during PauseCon London (September) with MPs and peers among the speakers, panels in Oxford and Edinburgh with MPs and MSPs, and a Westminster conference (23 November). A drop-in at the Scottish Parliament is set for 16 December. It backs Alex Sobel MP's Artificial Superintelligence Bill and a coalition for an AI Liability Bill. It also has an open letter to the Prime Minister, whose signatories it asks journalists not to report yet. And it has pursued amendments to the Cyber Security and Resilience Bill on AI-enabled cyberattacks.
- **Local groups.** It supports seven or more local groups, from Cambridge to Scotland, plus a volunteer platform and the training of organisers.

### How the impact happens

AI carries a yearly chance of catastrophe, spread evenly to 2100. By default there is a 5% chance by 2100 that AI ends humanity's future; this is a slider. The forecasting tournament's experts expect three AI catastrophes the world survives for every one that ends it.

PauseAI UK's work could change that risk in several ways. We listed each one before building the model:

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Marches and the media they earn make AI extinction risk more prominent | modelled | under a third | the shared multiplier for grassroots protest |
| Outreach to parliamentarians moves them toward binding limits | modelled | about a third | its own multiplier, anchored on field experiments in constituent lobbying |
| Local groups train organisers who go on to new paid or full-time advocacy | modelled | about a fifth | their later work-years, at an organiser's cost |
| Backlash, polarisation and harm to the cause's reputation | modelled (harm) | under a tenth | a shared share of the value |
| Staff who go on to other jobs in the field | modelled | about a fifth | only the career uplift the job causes, capped (the site's rule of 9 December 2026) |
| Trained organisers go on organising unpaid and train others | left out | under 2% | only paid or full-time work is counted |
| Media appearances; local groups that raise their own money | counted in the routes above | | the same changes |
| A law or treaty won in the year | none | | nothing is in sight |
| Drawing money into building AI; radical-flank effects | catch-alls | small | side-effect shares |

Shares are of the good before backlash; after it, chapter-building is about a quarter of the result.

Each dollar of its campaigning is valued as a typical small AI project's cut in that risk. That cut comes from Rethink Priorities' cross-cause model, without its backfire step: the model counts PauseAI's own harms itself (a small push to capabilities, {{row:capabilities_dollars_per_dollar}} $ of investment per $, and backlash, {{row:backlash_harm_share}}). It is then multiplied by how far the evidence on protests and lobbying carries over to PauseAI UK's work. About {{row:ai_misuse_cost_share}} of its campaigning, the amendments on AI-enabled cyberattacks, is aimed at misuse of AI alone, and is valued at the typical project's cut in that risk. The effect starts after a wait of about {{row:ai_years_until_effect}} years, about the time protests in the natural experiments took to show in votes. It counts for the years such progress would otherwise have taken to come ({{row:years_of_impact}} by default), and each year is discounted.

The organisers it trains are valued by the work-years they add later, at what an organiser costs, and the same multiplier is applied. Their work starts about a year after the training and then waits as the field work does, and both waits are discounted. Their later work is counted as work against AI no one can control: the cyberattack amendments end with the Bill, whose last stage is in December 2026, and PauseAI Global's 2025 counts the same organisers' work the same way. Deaths averted are valued like every death on the site. The future lost in an extinction counts only where you count lives that never start (0% by default).

### How the model works

| Adjustment | Value | Reason |
|---|---|---|
| Protests against a typical project, per dollar of all resources | {{row:protest_evidence_adj}} | The shared figure. Natural experiments show large US protests change votes, but marches of about a thousand people are far from them |
| Outreach to parliamentarians against a typical project | {{row:lobbying_evidence_adj}} | Constituents' e-mails and calls have moved legislators' votes in field experiments; MPs, peers and MSPs come to its events, but nothing is in law |
| Organisers who take up new work because of it | {{row:fb_share_working}} | About half the rate of a course built to move people into AI safety careers; its own hires in the year don't count |
| Its share of the training, against other trainers | {{row:fb_credit_share}} | Shared with PauseAI Global, which trained many of the same UK leads in 2025 |
| Its share of the training's resources | {{row:fb_attribution_share_shared}} | Volunteers gave about {{row:fb_volunteer_hours}} unpaid hours training and supporting organisers |
| Field work no one else would have done now | {{row:ai_counterfactual_adj}} | Its marches are nearly the only ones, but ControlAI also lobbies UK parliamentarians |
| Its share of the field work's resources | {{row:ai_attribution_share_shared}} | Volunteers gave about {{row:volunteer_hours}} unpaid hours, which keep their share of the credit |
| Missing data | slider | Nothing about its effect on the risk is measured |

Volunteers' time counts on both sides of the field work. It adds to the work behind each dollar, and it takes its own share of the credit, so the two cancel. The protest figure is therefore judged per dollar of all the resources behind the work, paid and unpaid. The volunteers who trained other organisers are co-funders of the chapter-building too, so they take their share of its credit.

**How the credit for shared organisers is split.** Many of the UK leads it supports were trained by PauseAI Global in 2025. About a fifth of the credit for such a person goes to courses and other campaigns. The remaining 0.8 is split half and half between the two PauseAI layers, 0.4 each, so the two models never credit more than all of one person's later work. About a third of the year's likely organiser-years are shared this way, so this model takes about {{row:fb_credit_share}}. PauseAI Global's 2025 is valued with the same split. Attendees from other countries at PauseCon London are left out here, because their training is PauseAI Global's work.

Side effects: other benefits add {{row:unmodelled_benefits_adj}}. These include moderate groups' proposals looking more reasonable beside a radical one, its work on nearer harms such as AI liability, and what the field learns from trying a mass movement. Backlash takes {{row:backlash_harm_share}}, the shared figure.

It has about nine months of runway and is raising £1 million to hire the roles it names. The next dollar counts at {{row:marginal_vs_past_average}} of the past average.

**Staff alumni.** Staff who later do field work elsewhere count, by the site's rule of 9 December 2026, as a counterfactual career uplift only, at a small cap. About {{row:fb_staff_people}} people work for PauseAI UK over the span; the job adds {{row:fb_staff_share_working}} of their later work-years (the rest is their next employer's and is counted there), after a wait of {{row:fb_years_until_effect}} years, valued at PauseAI UK's own mix of work, not the field's, and credited at the charity's share of work others pay for ({{row:mobiliser_share}}), since their later employers pay for it. The route can add at most {{row:alumni_cap_share}} of the result without it; at the default settings it adds {{row:alumni_share}} of the result.

### What drives the result

About a quarter of the result comes from the organisers its local groups bring into new paid or full-time advocacy, valued by their later work. The rest comes from its marches and parliamentary outreach. About {{row:ai_misuse_cost_share}} of its campaigning, the amendments on AI-enabled cyberattacks, carries about a third of the result, because a typical dollar cuts the risk of misuse far more than the risk of AI no one can control. These shares are of the result before the staff alumni route, which adds {{row:alumni_share}} of the final result.

The shared forecasts dominate. These are the chance AI ends humanity's future and the typical project's cut per dollar, whose range runs ten times either way. The other large swings are the share of credit for results that others carry out (a slider), and how much of its lobbying counts as work against misuse.

Staff alumni add {{row:alumni_share}} of the result. The uplift share and the cap are judgments, and most staff are hired from the field and would work in it anyway, so this part has the least evidence behind it.

### Biggest uncertainties

- **How likely an AI catastrophe is, and how much a dollar of AI safety work cuts it.** These are shared, and wide.
- **How much of its lobbying is aimed at misuse.** The cyberattack amendments are a small part of its work, but each percent of it moves the result a lot. Whether the organisers it trains later work on AI-enabled attacks is a second question: counted as none, but 3% of their work would raise the result by about three quarters.
- **Whether marches of a thousand people move anything.** The evidence that protests work comes from movements a hundred times larger.
- **How many organisers take up new work because of it.** No follow-up is published.
- **Backlash.** There is no measurement for AI; the range runs from none to a third of the value.
- **The rest of the year.** Its spending and outputs from December 2026 to June 2027 are plans, and depend on how much of the £1 million it raises. Spending itself moves the result only a little: about 7% up at £45,000 a month, about 4% down at £72,000.

### What isn't modelled

- **Work before July 2026.** Its 2025 work, including the 63 parliamentarians' letter and the Westminster Hall debate, is valued with PauseAI Global's 2025. The first half of 2026, including the February march and the conference in the European Parliament, falls between the two years valued.
- **Organisers who go on organising unpaid.** People it trains go on to train others. Only paid or full-time work is counted; the rest would add under 2%.
- **Losses beyond deaths** in a catastrophe the world survives. This is a shared figure, set to 0.

### How this model was checked

The model was built from the catastrophic-risk template from PauseAI UK's donor prospectus and track record, its Manifund page, its Companies House record and the UK Parliament's bill record. Round 1 of the independent audit found no high issue and four medium. The organisers it supports are also trained by PauseAI Global, and each layer had taken most of the credit for their later work; the credit is now split between the layers. The share of work against AI-enabled cyberattacks was set from when the amendment work began, though it went on into the year; how many trained organisers go on to the work had rested on another model's judgment, and is now anchored on BlueDot Impact's course alumni; and the lawmaker-outreach multiplier quoted the wrong event. Round 2 found one new medium: the organisers' later work had inherited the year's misuse share, which made that small share carry half the result; it now has its own row. Round 3 passed, and its three lows were fixed without changing the result. Independent audits are in audits/pauseai-uk-charityevals/.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); verification audit pending.

### Sources

- PauseAI UK: Donor Prospectus (November 2026), Track record, Events, the letter to the Prime Minister, the March Against AI Extinction page, Donate page, Jobs page.
- Core funding for PauseAI UK (Manifund, July 2026).
- Joseph Miller, "One Year of PauseAI UK" (LessWrong, June 2026), and its comments.
- Safe AI Alliance Ltd, Companies House record 17137345.
- UK Parliament, Cyber Security and Resilience Bill (bill 4035).
- BlueDot Impact, "2022 AI Alignment Course Impact" (alumni outcomes).
- Daniel Bergan, "Does Grassroots Lobbying Work?" (American Politics Research, 2009); Daniel Bergan and Richard Cole, "Call Your Legislator" (Political Behavior, 2015).
- Michael Dickens, "Do Protests Work? A Critical Review" (April 2025); Social Change Lab's research on protest outcomes.
- Karger et al., Forecasting Existential Risks (Forecasting Research Institute, 2023).
- Rethink Priorities, Cross-Cause Cost-Effectiveness Model.
