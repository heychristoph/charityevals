### Summary

PauseAI Global coordinates volunteer groups, in 13 countries in 2025, that campaign for an international pause on training the most powerful AI models. Our model of its work in 2025 comes to **{{result}} years of healthy life per $1,000**. That figure rests on forecasts of how likely an AI catastrophe is, on an estimate of what a typical dollar of AI safety work does to that risk, and on our judgments of how far its protests, lobbying and training of organisers beat or trail that typical dollar. Almost every step is a judgment, so the plausible range is wide: from {{low}} to {{high}}.

PauseAI Global has published no accounts, so its 2025 spending is our estimate. In 2025 PauseAI UK was one of its departments, so the UK's work that year is counted here. PauseAI UK's work from July 2026, its first year as a separate organisation, is valued on its own. Nothing is counted twice: the two years don't overlap, and where both organisations trained the same organisers, the credit for them is split between the two (see below).

### What the charity does

PauseAI Global began as a movement in 2023 and became a Dutch foundation (Stichting PauseAI, in Zeist) in February 2024, registered as a charity (an ANBI) in the Netherlands. Its board is unpaid. It reports receiving €715,000 in donations from 2023 to December 2025, €422,961 of them from the Future of Life Institute in 2025. We estimate it spent about {{row:total_expenses}} in 2025 (about €{{row:spend_eur_2025}}, range {{range:spend_eur_2025}} euros). That estimate comes from its team (an Organizing Director and two contractors who ran its first organising conference; the paid roles announced in September 2025 were filled only after a change of leadership in December) and its events, checked against its chief executive's statement that it had spent under $600,000 in three years.

In 2025 its work was:

- **Protests and public campaigns.** Protests in more than 15 cities around the Paris AI summit in February, the protest at Google DeepMind's London office in June (about 60 to 75 people), a protest in Amsterdam in December, and events for the book *If Anyone Builds It, Everyone Dies*.
- **Outreach to lawmakers**, mostly by its UK department. An open letter to Google DeepMind, about its Frontier AI Safety Commitments, was signed by 63 UK parliamentarians from more than ten parties and published in Time. The department also proposed and helped organise a Westminster Hall debate on AI safety in December 2025, and sent a memo to every MP before it.
- **Chapter-building.** By September 2025 it had chapters in 13 countries. It ran a gathering for volunteer organisers in London in June (PauseCon; the next one, in Brussels, took place in February 2026) and gave microgrants and seed money to local groups. In 2026 two chapters, PauseAI UK and PauseAI France, became organisations that pay their own staff.

### How the impact happens

AI carries a yearly chance of catastrophe, spread evenly to 2100. By default there is a 5% chance by 2100 that AI ends humanity's future; this is a slider. The forecasting tournament's experts expect three AI catastrophes the world survives for every one that ends it.

PauseAI's work could change that risk in several ways. We listed each one before building the model:

| Route | Decision | Rough share | Why |
|---|---|---|---|
| Protests and the media they earn make AI extinction risk more prominent | modelled | about a fifth | the shared multiplier for grassroots protest |
| Outreach to lawmakers moves them toward binding limits | modelled | about a sixth | its own multiplier, anchored on the parliamentarians it reached |
| Chapter-building trains organisers who go on to new paid or full-time advocacy | modelled | about a third | their later work-years, at an organiser's cost |
| Backlash, polarisation and harm to the cause's reputation | modelled (harm) | under a tenth | a shared share of the value |
| Staff who go on to other jobs in the field | modelled | about a fifth | only the career uplift the job causes, capped (the site's rule of 9 December 2026) |
| Trained organisers go on organising unpaid and train others | left out | a few percent | only paid or full-time work is counted |
| Media appearances; grants to chapters; chapters that raise their own money | counted in the routes above | | the same changes |
| A law or treaty won in 2025 | none | | nothing was won |
| Drawing money into building AI; radical-flank effects | catch-alls | small | side-effect shares |

Each dollar of its campaigning is valued as a typical small AI project's cut in that risk. That cut comes from Rethink Priorities' cross-cause model, without its backfire step: the model counts PauseAI's own harms itself (a small push to capabilities, {{row:capabilities_dollars_per_dollar}} dollars of investment per dollar of the work, counted in healthy years, and backlash, {{row:backlash_harm_share}}). It is then multiplied by how far the evidence on protests and lobbying carries over to PauseAI's work. The effect starts after a wait of about {{row:ai_years_until_effect}} years, about the time protests in the natural experiments took to show in votes. It counts for the years such progress would otherwise have taken to come ({{row:years_of_impact}} by default), and each year is discounted.

The organisers it trains are valued by the work-years they add later, at what an organiser costs, and the same multiplier is applied. Their work starts about a year after the training and then waits as the field work does, and both waits are discounted. Deaths averted are valued like every death on the site. The future lost in an extinction counts only where you count lives that never start (0% by default).

### How the model works

| Adjustment | Value | Reason |
|---|---|---|
| Protests against a typical project, per dollar of all resources | {{row:protest_evidence_adj}} | The shared figure. Natural experiments show large US protests change votes, but small protests about AI are far from them |
| Lawmaker outreach against a typical project | {{row:lobbying_evidence_adj}} | 63 parliamentarians' signatures and a debate for little money, but nothing in law |
| Organisers who take up new work because of it | {{row:fb_share_working}} | About half the rate of a course built to move people into AI safety careers; posts moved between PauseAI payrolls don't count |
| Its share of the training, against other trainers | {{row:fb_credit_share}} | Shared with PauseAI UK and PauseAI France, which trained many of the same people later |
| Its share of the training's resources | {{row:fb_attribution_share_shared}} | Volunteers gave about {{row:fb_volunteer_hours}} unpaid hours training and supporting organisers |
| Field work no one else would have done now | {{row:ai_counterfactual_adj}} | Public protests for a pause in Europe were nearly all PauseAI's |
| Its share of the field work's resources | {{row:ai_attribution_share_shared}} | Volunteers gave about {{row:volunteer_hours}} unpaid hours, which keep their share of the credit |
| Missing data | slider | Nothing about its effect on the risk is measured |

Volunteers' time counts on both sides of the field work. It adds to the work behind each dollar, and it takes its own share of the credit, so the two cancel. The protest figure is therefore judged per dollar of all the resources behind the work, paid and unpaid. The volunteers who trained other organisers are co-funders of the chapter-building too, so they take their share of its credit.

**How the credit for shared organisers is split.** Many of the organisers PauseAI Global trained in 2025 were trained and supported again by PauseAI UK or PauseAI France once those became organisations. About a fifth of the credit for such a person goes to courses and other campaigns. The remaining 0.8 is split half and half between the two PauseAI layers, 0.4 each, so the two models never credit more than all of one person's later work. About half of 2025's organisers are shared this way, so this model takes about {{row:fb_credit_share}}. PauseAI UK's year is valued with the same split.

Side effects: other benefits add {{row:unmodelled_benefits_adj}}. These include moderate groups' proposals looking more reasonable beside a radical one, and what the field learns from trying a mass movement. Backlash takes {{row:backlash_harm_share}}, the shared figure. A campaign for a demand far outside the mainstream can polarise the issue, and it can make researchers and officials who share the concern keep their distance.

Its runway ran to October 2026 and its own minimum budget is €300,000 a year, so money is a real constraint. The next dollar counts at {{row:marginal_vs_past_average}} of the past average.

**Staff alumni.** Staff who later do field work elsewhere count, by the site's rule of 9 December 2026, as a counterfactual career uplift only, at a small cap. About {{row:fb_staff_people}} people work for PauseAI Global over the span; the job adds {{row:fb_staff_share_working}} of their later work-years (the rest is their next employer's and is counted there), after a wait of {{row:fb_years_until_effect}} years, valued at PauseAI Global's own mix of work, not the field's, and credited at the charity's share of work others pay for ({{row:mobiliser_share}}), since their later employers pay for it. The route can add at most {{row:alumni_cap_share}} of the result without it; at the default settings it adds {{row:alumni_share}} of the result.

### What drives the result

About two fifths of the result comes from chapter-building, and the rest from its protests and lawmaker outreach. Few of the organisers trained in 2025 took up new paid roles: the chapters' first paid organisers were mostly PauseAI Global's own posts moved to their payrolls, which don't count. Unpaid volunteers did much of the training, and they keep a share of the credit for it. These shares are of the result before the staff alumni route, which adds {{row:alumni_share}} of the final result.

The shared forecasts dominate. These are the chance AI ends humanity's future and the typical project's cut per dollar, whose range runs ten times either way. The other large swings are the share of credit for results that others carry out (a slider), and whether any of its work counts as work against misuse. Rethink's typical project cuts misuse risk far more per dollar.

Staff alumni add {{row:alumni_share}} of the result. The uplift share and the cap are judgments, and most staff are hired from the field and would work in it anyway, so this part has the least evidence behind it.

### Biggest uncertainties

- **How likely an AI catastrophe is, and how much a dollar of AI safety work cuts it.** These are shared, and wide.
- **How many organisers take up new work because of PauseAI.** No follow-up of organisers is published. The anchor is a course built to move people into AI safety careers.
- **Whether protests of a few dozen to a few hundred people move anything.** The evidence that protests work comes from movements a thousand times larger.
- **Backlash.** There is no measurement for AI; the range runs from none to a third of the value.
- **Spending.** There are no accounts. Spending moves the result only a little: about 5% up at the low end of our estimate, about 5% down at the high end. The organisers counted are fixed, but so is the volunteers' time that shares the credit for training them.

### What isn't modelled

- **The first half of 2026.** This includes PauseCon Brussels and the conference in the European Parliament (February 2026, eight MEPs), the London march of February 2026 and the move to a paid core team. That half-year falls between this model's year and PauseAI UK's.
- **Organisers who go on organising unpaid.** Its theory of change is that the people it trains train others. Only paid or full-time work is counted; the rest would add about 3%.
- **Chapters that pay for themselves.** The work of PauseAI France, PauseAI Germany (which briefed more than 40 members of the Bundestag) and PauseAI US is paid for by their own funds. Only the organisers PauseAI Global trained for them are counted.
- **Losses beyond deaths** in a catastrophe the world survives. This is a shared figure, set to 0.

### How this model was checked

The model was built from the catastrophic-risk template from PauseAI Global's ANBI publication, its funding page and roadmap, and its leaders' own accounts of the year. Round 1 of the independent audit found two high issues and five medium. The volunteers who trained the organisers had been left out of the chapter-building's co-funders, and the organisers who went on to the work had been counted from staff posts moved between payrolls; both were fixed, with BlueDot Impact's course alumni as the anchor for how many trained people go on to the work. The cost estimate had assumed paid staff from September 2025, before they were hired; the federation's layers each took most of the credit for the same organisers, which are now split; the organisers' later work now waits for its start, as the field work does; and dates and the effect of spending were corrected. Together these lowered the result about four-fold. Round 2 passed; its four lows were fixed or noted without changing the result, and the organisers' later work now has its own share of work against misuse, at none (0 to 3%). Independent audits are in audits/pauseai-global-charityevals/.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); the 9 December 2026 staff-alumni verification round was done (audit round 3).

### Sources

- PauseAI Global: Funding & Donors, Legal information (ANBI publication), Roadmap.
- Maxime Fournes and Matilda da Rui, "Existential AI safety needs an effective social movement. PauseAI is building it" (LessWrong, June 2026), and its comments.
- Joseph Miller, "One Year of PauseAI UK" (LessWrong, June 2026), and PauseAI UK's Donor Prospectus (November 2026).
- Tom Bibby, "A new phase for PauseAI" (PauseAI Substack, September 2025).
- BlueDot Impact, "2022 AI Alignment Course Impact" (alumni outcomes).
- Michael Dickens, "Do Protests Work? A Critical Review" (April 2025); Social Change Lab's research on protest outcomes.
- Karger et al., Forecasting Existential Risks (Forecasting Research Institute, 2023).
- Rethink Priorities, Cross-Cause Cost-Effectiveness Model.
