### Summary

This is an idea, not a charity. Ambitious Impact recommends a new charity that would campaign for a 20% tax on sugary drinks in countries with none or a weak one, and then help the government enforce it, so that people drink less and fewer develop heart disease and type 2 diabetes. Ambitious Impact modelled it for ten countries: Senegal, Cuba, Germany, Trinidad and Tobago, Japan, Kuwait, Jordan, Uruguay, Algeria and Costa Rica. With our standard steps it comes to **{{result}} years of healthy life per 1,000 dollars**. Ambitious Impact's own figure in its sheet is an average of {{row:cost_per_daly:evaluator}} per DALY averted over the ten countries, about {{result:evaluator}} healthy years per 1,000 dollars. Its report gives $185, from an earlier version of the sheet with a 9% chance of success where the sheet now has 10%. The gap between the two views comes mostly from how long a won tax is counted: Ambitious Impact counts 30 years, the site counts its standard years.

### How the model works

- **Cost**: Ambitious Impact's standard budget for a new charity ($145,000 in the first year, $280,000 a year at scale), plus five local staff at a medium-skilled salary in each country and $10,000 overhead each. The cost compared with the benefit is about one year at scale, with the first year's cost spread over the 2.75 years to win the tax.
- **Effect on drinking**: a 20% tax, 82% passed on to prices, and a price elasticity of about -1.36 (a weighted average of five reviews) cut drinking by about 19% where the tax is fully collected. Collection is Ghana's 30%, scaled by each country's World Justice Project score for regulatory enforcement, plus 14 points from the charity's help. These figures only tell Ambitious Impact where to read the risks: it reads the relative risks of heart disease and type 2 diabetes off IHME's risk curves by hand, at each country's drinking before and after the tax.
- **Health**: the fall in risk times each country's DALYs from the two diseases (GBD 2023), counted each year the tax lasts, from year 4 for heart disease and year 7 for diabetes, discounted. 30% is taken off for people who switch to other sweet products or alcohol (CEARCH's assumption).
- **Chance**: the tax is won with a {{row:chance_of_success}} chance. The cost per DALY is worked out for each country, then the ten figures are averaged with each country counting once.

### Where we differ from Ambitious Impact

- **Years the tax counts** (changed for consistency): the site's shared years a won reform counts before it would have come anyway, in place of Ambitious Impact's 30 years. Ambitious Impact's 1% yearly chance that the tax comes anyway is set to 0 in our view, because the shared years already answer that question.
- **Wait before the benefit** (corrected): the sheet's formula gives the 4- and 7-year waits to Senegal only. When the formula was copied to the other columns, the reference to the wait slid onto an empty cell, so the other nine countries get their benefit from year 0. Our view gives every country the wait Ambitious Impact describes. The evaluator view keeps the sheet's figures.
- **Discounting** (changed for consistency): health at the shared rate instead of Ambitious Impact's 1.4%, and costs at the shared rate instead of its fixed 4%.
- **Deaths valued by age** (changed for consistency): Ambitious Impact counts the Global Burden of Disease's DALYs, mostly years of life lost to deaths at older ages. Our view keeps the illness part as DALYs and values the deaths by age with GiveWell's moral weights. For heart disease we use the world's cardiovascular deaths; for diabetes we use WHO's 2023 estimates for the ten countries. At the defaults one of Ambitious Impact's DALYs is worth {{row:gbd_daly_revaluation}}.
- **The government's share** (our step): the tax is passed and collected by the government, so the charity is credited with the site's shared share of the good done through others.
- **Staff pay** (our step): with credit by share of resources on, staff's forgone pay counts as part of the cost.
- **Missing data** (our step): like every idea estimate, all of it counts as unmeasured, so the site's missing-data discount applies to the whole result.

### Biggest uncertainties

- **How long a won tax counts.** This one choice moves the result more than any other: 30 years against the site's 5 by default.
- **Cost against benefit.** The sheet sets about one year of the charity's cost against a tax lasting decades. The campaign is expected to take two and a half to three years, and the enforcement help is ongoing, so the full cost of one tax won could be several times what is counted.
- **Whether the tax is won and enforced.** CEARCH's 9-10% rests on a few past campaigns. The 14 points of extra compliance is expert judgment, and Uruguay is entered with no enforcement adjustment.
- **Substitution.** Switching to other sweet products or alcohol is taken as 30%. The report's own sensitivity table runs from 10% to 90%.
- **Which diseases count.** Only heart disease and type 2 diabetes are counted. Obesity, other cardiovascular disease and tooth decay are left out, which makes the result lower than it would be. The relative risks also come from one risk curve per disease.

### What isn't modelled

- The other health effects of drinking less sugar (obesity, stroke, tooth decay) and manufacturers cutting sugar to avoid the tax.
- The optional parts of the idea (front-of-pack labels, media campaigns). The model covers the tax and help with enforcement only.
- The tax's revenue, which moves money from drinkers to the government, and drinkers' loss from paying more or drinking less of something they liked. The government's cost of collecting an excise from a few bottlers is counted as 0.
- What the founders and the money would have done elsewhere, as for every charity on the site.

### Sources

- Ambitious Impact, [Reducing diet-related disease through taxes on sugary drinks](https://9475dbf4-555e-4808-9886-5f8ee815cc82.usrfiles.com/ugd/370b81_8e5aec403b9f4e71a45e5b54328da367.pdf) (November 2025; CC BY 4.0, [Zenodo](https://doi.org/10.5281/zenodo.18176116)) and its [cost-effectiveness sheet](https://docs.google.com/spreadsheets/d/1pQJPr5Sr9x_4V4izNiM9g2A6ywbAsdJFQqHbr_1Mfes/edit).
- CEARCH's report on type 2 diabetes, which Ambitious Impact draws on for the chance of success, timing, substitution and enforcement.
- WHO Global Health Estimates 2023 (deaths, YLL and YLD for diabetes by age in the ten countries) and GBD 2023 via Our World in Data (cardiovascular deaths by age), for valuing deaths by age.
