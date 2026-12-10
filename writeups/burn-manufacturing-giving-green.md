### Summary

BURN Manufacturing is a for-profit company in Kenya that makes fuel-efficient cookstoves and sells carbon credits whose revenue subsidises stoves for low-income households. Giving Green estimated in 2022 that money spent on BURN's credits avoids a tonne of CO₂-equivalent for about $4.81, because each additional stove, at about $76, cuts a household's charcoal by about a third for five years. On our scale, counting the households' own gains as well as the greenhouse gases, that is **{{result}} years of healthy life per $1,000**.

BURN is not a charity and a purchase of its credits isn't tax-deductible. The site models it the same way as a gift: a dollar spent buys offsets, at Giving Green's figure.

The model reproduces all 6 of Giving Green's calculated figures in its spreadsheet.

### What the charity does

BURN designs and makes charcoal, wood, gas, ethanol and electric stoves at two solar-powered factories in Kenya and sells them in about a dozen African countries. Most of its revenue is stove sales. Its carbon projects, credited mainly on its Jikokoa charcoal stove and Kuniokoa wood stove, sell credits to companies and individuals; BURN says the revenue lowers the stoves' price to what poor households can afford ($15-25 for the Jikokoa, $0-10 for the Kuniokoa, in 2022), and that 60% of its carbon revenue has gone to customer subsidies.

### How the impact happens

Giving Green's chain:

1. Offset money pays for additional stoves: $76.28 each, BURN's urban-Kenya cost raised by 50% for rural areas and other countries.
2. A randomised trial of the Jikokoa among about 1,000 households in Nairobi's informal settlements (Berkouwer and Dean 2022) found it cuts charcoal by 39%, 331 kg a year for the median household.
3. Producing a kg of charcoal releases 7.2 to 9.0 kg of CO₂e, counting forest loss (FAO), and burning it about 2.4 kg more, so each stove avoids about 3.5 tonnes a year.
4. Over five years of use, discounted at 3%, that is 15.9 tonnes, so $76.28 buys a tonne for $4.81.

The same stove also saves the household $119 a year on charcoal, about a month's income, saves the cook 54 minutes a day and cuts the smoke in the home. Giving Green mentions these benefits but counts only the greenhouse gases.

### How the model works

Giving Green's rows come first, ending at its bottom line in dollars per tonne. Our steps follow, in two sections:

- **Tonnes per dollar:** one over the cost per tonne, times the share of an offset dollar that pays for additional stoves (our judgment, {{row:offset_money_to_stoves}}), discounted for the wait until the stoves are in use. The tonnes are of two kinds: those from burning charcoal in homes, {{row:fuel_share}} of them, carry outdoor smoke that the site's climate conversion counts as air-pollution deaths; and kiln methane, about {{row:methane_share}} of the tonnes (Pennise et al. 2001), which the conversion values by its own faster warming and the ozone it makes.
- **The households' gains**, for the same stoves and the same discounted years: the money saved on charcoal and the cook's time, each valued as a rise in consumption, and household air-pollution deaths averted, valued by age like every death on the site. Deaths come from WHO's estimate for Kenya (25,384 in 2023 among 37.9 million people cooking with polluting fuels), times our judgments of how risky a charcoal kitchen is against that average ({{row:charcoal_exposure_vs_average}}) and how much of that risk the stove removes ({{row:hap_risk_cut}}). These gains are put into tonnes by the bridge between outcome units, so each reaches healthy years through its own conversion. They are side effects of the offsets, so the slider "Side effects count" scales them.

### What drives the result

- **How much of the risk of dying from household smoke the stove removes** ({{row:hap_risk_cut}}; {{range:hap_risk_cut}}) and **how risky a charcoal kitchen is** ({{range:charcoal_exposure_vs_average}} of Kenya's average): our judgments, and the smoke in the home is the largest of the households' gains.
- **How much of an offset dollar pays for additional stoves** ({{range:offset_money_to_stoves}}).
- **The stove's lifetime** (5 years in Giving Green's model; 3 to 7) and **the cost of an additional stove** ($76.28, a guessed 50% above BURN's urban-Kenya figure; $50.85 to $101.70).
- **Next year's good counts less by**, a value you set: every gain here comes over the stove's years of use.

### Where we differ from Giving Green

- **The households' gains are counted.** Giving Green counts only greenhouse gases. Our view adds the money saved on charcoal, the cook's time and the deaths from smoke in the home, which together are most of the result.
- **Not every offset dollar buys a stove.** Giving Green assumes it does (100%) while rating BURN's additionality only "medium" and saying it can't verify that extra credit revenue buys extra stoves. Our view counts {{row:offset_money_to_stoves}}: BURN says 60% of its carbon revenue goes to customer subsidies.
- **Discounting.** Changed for consistency: the stove's later years are discounted at the site's rate, {{row:carbon_discount_rate}}, not Giving Green's 3%, so in our view Giving Green's own row gives {{row:cost_per_tonne}} a tonne rather than $4.81. The wait until the stoves are in use is discounted too.
- **What the tonnes are made of.** Giving Green counts every tonne alike. The site's conversion counts the outdoor smoke that comes with charcoal burned in town homes and values the kilns' methane by its own warming and ozone, like every climate model on the site.
- **Tonnes become healthy years** through the shared climate rate and the deaths it implies, each death valued by age. Giving Green stops at dollars per tonne.
- **Missing data.** Half of the result counts at the site's discount for outcomes not measured for this work, since the cost of an additional stove is a guess and the deaths from smoke rest on self-reported health and other stoves' research.

### Biggest uncertainties

- **Whether a dollar of credits buys more stoves.** BURN is a company: the money is fungible, and it could go to margin, pay or marketing. Giving Green found BURN's account (break-even offset projects, every stove subsidised since 2022) consistent with its growth but unverifiable.
- **The health effect of a better charcoal stove.** The trial found better self-reported respiratory health but measured no illness or deaths; trials of improved biomass stoves short of clean fuels have mostly found small effects, because risk falls much less than smoke at high exposures.
- **The cost of a stove and where it goes.** Giving Green's 2022 figures come from urban Kenya and one trial; BURN now sells in about 12 countries and in rural areas, and Giving Green has paused its work on offsets and won't update this estimate. BURN's own page now cites a longer follow-up of the trial finding about 2.2 tonnes a household a year (below Giving Green's 3.5) with 83% of stoves still in use after three and a half years; we haven't seen the study.
- **The tonnes.** FAO's 7.2 to 9.0 kg per kg of charcoal is for inefficient kilns on unsustainably cut wood; where wood regrows, less of the forest carbon is lost.

### What isn't modelled

Illness short of death from household smoke; the forests and wildlife kept by lower charcoal demand (their carbon is in the tonnes); the lost sales of charcoal producers and traders; wood-gathering time saved by BURN's wood stoves; and the households' own payment for the stove, which Giving Green leaves out. Each is listed with its direction on the model's page. BURN's commercial stove sales take no donated money and aren't modelled.

### Sources

- Giving Green, [BURN](https://www.givinggreen.earth/research/burn) (last updated November 2022) and its [BURN Cookstoves cost-effectiveness model](https://docs.google.com/spreadsheets/d/18mN2n4yxlJQf1LWlcVRMRCuglOFxwk9jEMJtuzS5yxY/edit) (published 30 November 2022). © Giving Green Research Group; all rights reserved.
- Berkouwer and Dean (2022), [Credit, Attention, and Externalities in the Adoption of Energy Efficient Technologies by Low-Income Households](https://doi.org/10.1257/aer.20210766), American Economic Review: the randomised trial of BURN's Jikokoa.
- FAO (2017), [The charcoal transition](https://www.fao.org/3/i6934e/i6934e.pdf): greenhouse gases from charcoal production.
- Pennise et al. (2001), [Emissions of greenhouse gases and other airborne pollutants from charcoal making in Kenya and Brazil](https://doi.org/10.1029/2000JD000041), Journal of Geophysical Research: kiln methane.
- McDuffie et al. (2021), [Source sector and fuel contributions to ambient PM2.5 and attributable mortality across multiple spatial scales](https://doi.org/10.1038/s41467-021-23853-y), Nature Communications: outdoor deaths from solid fuels.
- WHO Global Health Observatory, [household air pollution](https://www.who.int/data/gho/data/themes/air-pollution/household-air-pollution): deaths and people cooking with polluting fuels in Kenya.
- BURN, [carbon credits](https://www.burnstoves.com/carbon): its share of carbon revenue spent on subsidies.
