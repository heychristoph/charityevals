### Summary

This is an idea, not a charity: a small advocacy group that would work with academics and universities, and then research funders, to adopt guidelines, norms or moratoriums against life-science research that could start a pandemic, by leaking from a lab or by showing others how to make a pathogen more dangerous (dual-use research of concern). Ambitious Impact (then Charity Entrepreneurship) recommended it for its 2023 health security incubation round; no charity took it up. Its model, with the scale of the risk taken from the site's shared pandemic forecasts, comes to about **{{result}} years of healthy life per 1,000 dollars**. Ambitious Impact calls its own estimate very speculative, and most of the value comes from a small cut in the small chance of a pandemic that kills a large share of humanity, or everyone. The estimate is purely theoretical: no one has run the programme.

### What the idea is

Most deaths in epidemics come from newly emerging pathogens, and Ambitious Impact's staff expect research that could be misused or leak from a lab to cause just over half of the pandemic deaths of the next 50 years. Looking at twelve past attempts to stop dangerous or unpopular research, it concluded that academics are pivotal in starting and keeping such rules, and that a small charity could help: working with academics and universities to set guidelines or moratoriums, then with funders. It suggests working outside the United States, where the issue has become politicised: the UK, Germany, France, Japan, India or the EU.

### How the model works

- **Cost**: {{row:fixed_charity_costs}} in the first year, then {{row:at_scale_charity_costs}} a year at scale, for 20 years, discounted.
- **Scale**: the expected deaths a year from dual-use research. Ambitious Impact's staff put them at {{row:durc_deaths_per_year:evaluator}} a year; our view takes the site's shared expectation of pandemic deaths ({{row:pandemic_deaths_per_year}} a year, mostly from the small chance of a pandemic that ends humanity's future) times Ambitious Impact's share caused by dual-use research ({{row:durc_share_of_pandemic_deaths}}).
- **Reach**: {{row:durc_share_at_universities}} of that research happens at universities, and one leading university does about {{row:single_university_share}} of it. At {{row:cost_per_university_change}} per university persuaded (from animal welfare groups' costs per corporate commitment and the staff's own guesses), the charity at scale changes the rules at about {{row:universities_per_year}} universities a year.
- **Effect**: new rules stop {{row:share_prevented}} of a university's risky research; {{row:leakage}} of it moves elsewhere; the practices spread {{row:spread}} further. {{row:research_value_lost}} of the benefit is taken off for useful research not done, and the charity fails outright with a chance of {{row:chance_of_failure}}.
- **Our adjustments**: the universities whose rules count at once can together cover at most all the research ({{row:coverage_cap}} at the defaults), and a typical project's chance of backfiring leaves {{row:backfire_adj}} of the effect.
- **Timing**: each year's adoptions take effect nine years later and count for {{row:years_counted}} years before the rules would have come anyway; deaths averted and costs over 50 years are discounted.
- **Bottom line**: Ambitious Impact's sheet comes to {{row:cost_per_death_averted:evaluator}} per death averted (about $30 in the report), {{result:evaluator}} years of healthy life per $1,000 in the evaluator view.

### What drives the result

- how much of the world's risky research one university does and how much of it new rules stop: Ambitious Impact's own estimates span thirty times and thirteen times;
- the share of the good credited to the charity rather than the universities that adopt and keep the rules;
- the years a won rule counts before it would have come anyway;
- the chance of a pandemic that ends humanity's future, which carries most of the expected deaths.

### Where we differ from Ambitious Impact

- **Scale of the risk** (changed for consistency): Ambitious Impact's staff expect about 1.68 million deaths a year from dual-use research over the next 50 years; our view uses the pandemic forecasts every catastrophic-risk model on the site reads (the Existential Risk Persuasion Tournament's experts, a COVID-scale pandemic about every 50 years), times Ambitious Impact's share, {{row:durc_deaths_per_year_shared}} a year at the defaults.
- **Years counted** (changed for consistency): Ambitious Impact counts each year's adoptions for 9 years; our view uses the site's shared years a won rule counts (5 by default).
- **Value of a death**: Ambitious Impact stops at deaths averted; our view values each at GiveWell's moral weights by age, at the world's age mix for large pandemics and COVID-19's for smaller ones. Where you count lives that never start, the future an extinction-level pandemic would take counts too (0 by default).
- **Credit**: the universities that adopt the guidelines carry out the change, so the charity is credited the site's mobiliser's share of the good.
- **Backfire**: Ambitious Impact's chain has no chance that the advocacy backfires (politicising the issue, hardening opposition, pushing research to less careful labs). Our view counts the backfire step every pandemic model on the site counts for a typical project (Rethink Priorities: a 70% chance of the intended effect, harm at 30% of its size otherwise), keeping {{row:backfire_adj}} of the effect.
- **Information hazards**: beyond that, the report warns that campaigning, especially in public, can spread the idea that research can be misused; our view counts it at {{row:hazard_harm_share}} of the good, a side effect.
- **A ceiling on coverage**: Ambitious Impact's chain counts each adopting university as a separate share of the world's university dual-use research, with no ceiling; at its own 9 years counted, the universities whose rules count at once would add up to more than all of it. Our view caps them at all of it (no change at the defaults, where they cover about 60%).
- **Discounting**: Ambitious Impact discounts at 4% a year; our view uses the shared rate (4% at the defaults).
- **Staff pay**: with credit by share of resources, staff's forgone pay counts as part of the cost.
- **Untested idea**: the site's discounts for an estimate made with no data from a running programme, and for its age, apply.

### Biggest uncertainties

- **Whether a small charity can get universities to adopt binding limits**, and whether they hold: the cost per university comes from animal welfare groups' corporate campaigns, a different kind of target.
- **Leakage**: banned research could move to labs or countries without the rules; the staff's guesses run from 30% to 90% (the model's {{row:leakage}} weights the deforestation analogy most).
- **The size of the risk**: forecasts of engineered and natural pandemics differ by orders of magnitude, and most of the expected deaths sit in very unlikely events.

### What isn't modelled

- Ambitious Impact's alternative estimates (the staff's priors and an analogy with AI safety field-building, about $340 per death averted) are comparisons in its sheet, not part of its bottom line; a fourth, unweighted sketch in the sheet ("winning the battle") gives about $9 per life and is not part of it either.
- Illness and economic losses from pandemics beyond deaths (the site's shared figure for them is 0 by default).
- What the founders and funders would have done otherwise is not subtracted, as for every charity on the site.

### Sources

- Ambitious Impact (Charity Entrepreneurship), [Health security report: Advocating for academic guidelines to limit dual-use research of concern](https://370b8129-500b-4a5d-99f2-ce6886702186.usrfiles.com/ugd/370b81_d0661ed56de7431ebb7d85c3be86d473.pdf), Moritz von Knebel, Sam Hilton and Akhil Bansal, June 2023 (research period 2022).
- Ambitious Impact, [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/1am9dBJhl6QyAH-jlQxSEBAVE8_gZxuSojcY4j9VGhYk/edit), tabs "Sams BOTEC" and "Calcualtions".
