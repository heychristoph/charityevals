### Summary

Evidence Action's Deworm the World helps governments run school-based deworming, where teachers give children a pill once or twice a year. SoGive's 2022 analysis of its deworming in Kenya, Pakistan and Nigeria comes to **{{result}} years of healthy life per $1,000**.

That is SoGive's figure on our scale; SoGive's own figure is £{{row:summary_cost_per_doubling_gbp:evaluator}} per year of doubled consumption. Almost all of the value comes from higher adult earnings years after treatment, and SoGive trusts that link much less than GiveWell does.

### What the charity does

Deworm the World gives technical help and funding to national and state school deworming programmes: planning, training teachers, getting the drugs (mostly donated) to schools, and checking coverage. SoGive's model covers seven programmes, weighted by where the next donations were expected to go in 2022: Kenya and Pakistan, about a third each, and the Nigerian states of Lagos, Oyo, Ogun and Rivers (Cross River is in the sheet with no money allocated). Governments pay about 30% of the cost in kind, through teachers' and health workers' time, and drug companies donate the pills.

### How the impact happens

1. Children who are dewormed carry fewer worms for the rest of the year.
2. The model assumes this raises their earnings as adults, starting about eight years later and lasting about 40 years, based on the Kenyan school deworming trial and its long-run follow-up.
3. The gain is scaled to each place's worm burden, valued on a log scale of consumption (so it counts for more for poorer people) and shared with the household, then discounted back to today.
4. Smaller effects enter as adjustments: deaths and illness averted, HIV, harms, drug resistance, deworming that would have happened anyway.
5. Because governments and drug donors pay part of the cost, the model credits the philanthropic dollar with what that other money would have done otherwise (leverage and funging).

### How the model works

SoGive took GiveWell's 2022 deworming model and changed mainly the replicability adjustment, the share of the Kenyan trial's earnings effect expected elsewhere. Our page follows SoGive's Deworm the World tab row by row for each of the seven locations: the long-term income block, who pays for each treatment, children dewormed, the charity-level and intervention-level adjustments, and the leverage and funging scenarios. The bottom line is the Summary Table's figure for Deworm the World, {{row:uov_per_philanthropic_dollar_dtw:evaluator}} units of value per philanthropic dollar: the locations weighted by their total spending. The shared tabs (moral weights, GiveDirectly, the value of other funders' money) come along. Every calculated row reproduces SoGive's sheet in the evaluator view.

### What drives the result

- **The replicability adjustment.** SoGive uses {{row:replicability_adjustment}} of the Kenyan effect, against GiveWell's 13% in the same 2022 model, after correcting for "economic losers" (part of the treated group's gains may come at others' expense) and other factors. The result moves in proportion to it.
- **Where the money goes.** Kenya and Ogun have the highest worm burden in the sheet ({{row:worm_burden_adjustment_kenya}} of the trial area's) and Pakistan the lowest ({{row:worm_burden_adjustment_pakistan}}), so Kenya's figure per philanthropic dollar is about seven and a half times Pakistan's. Kenya carries about two thirds of the result.
- **The discount rate.** The benefits arrive 8 to 48 years after treatment, so the result is very sensitive to how much later years count (Your values).
- **How a doubled income compares with a healthy year** (Your values), since the whole benefit is income.
- **Leverage and funging.** SoGive (as GiveWell) assumes an 80% chance the programmes would otherwise go unfunded, so the government and drug money they draw on counts in the charity's favour: it raises the figure per philanthropic dollar by about a quarter in Kenya.

### Where we differ from SoGive

- **Discount rate:** linked to the shared rate under Your values; SoGive's sheet uses 4%, pinned in the evaluator view.
- **Value of income and of a life:** linked to the shared assumptions. The deaths that government health spending would avert elsewhere are valued with the site's weights (116.25 units of value for a death under five, SoGive's sheet 116.9).
- **Household size in the cash benchmark:** the GiveDirectly tab, which values what government social-protection money does, reads the shared rural-Kenya household size, 4.2; SoGive's sheet uses 4.7. It moves the result by well under 1%.
- **Exchange rate:** the pound figures use the 2022 IRS average, 0.811 pounds per dollar; SoGive uses 0.75. Only the pound figures move; the result is per dollar.
- **Credit by share of resources:** when on, each location's value per dollar is SoGive's value per dollar of everyone's spending, instead of the leverage and funging adjustment. Governments and drug donors pay a large share, so this lowers the result by about a fifth.
- **Staff pay:** with credit by share of resources, staff's forgone pay counts as an in-kind contribution (our default for programmes that hand out goods).
- **The estimate's age:** SoGive's analysis is from 2022, so it counts less on our scale at the default rate (Your values).

### Biggest uncertainties

- Whether deworming raises adult earnings at all outside the Kenyan trial. SoGive's and GiveWell's replicability adjustments differ by almost two times, and both are judgments.
- The locations, costs and funding shares are GiveWell's 2022 figures as SoGive copied them; Deworm the World's programmes have changed since.
- The leverage and funging scenarios (an 80% chance the work would go unfunded) are judgments with no published range.

### What isn't modelled

Room for more funding, organisational strength, Deworm the World's work in places the sheet doesn't cover, and Evidence Action's other programmes (Equal Vitamin Access, safe water, syphilis screening, its accelerator).

### Sources

- SoGive, [SoGive Deworming Cost-Effectiveness Analysis (adapted from GiveWell model 2022 v1)](https://docs.google.com/spreadsheets/d/1jMzMHzilvceamu5UzyKdG_eZ8IJ5-6WOBs2nmZGeozE/edit), tabs Deworm the World and Summary Table, August 2022. No licence published; built on GiveWell's model (CC BY-NC-SA 3.0 US).
- SoGive, [Economic losers: SoGive's review of deworming, and why we're less positive than GiveWell](https://forum.effectivealtruism.org/posts/kwBoqZcHwo7Dhut94/economic-losers-sogive-s-review-of-deworming-and-why-we-re-1), EA Forum, August 2022.
- SoGive, [Mass Deworming Intervention Report, main analysis](https://docs.google.com/document/d/1Ix-hannxSv3cRt31vsvyPaIWliqXCEhZZ8B2zlcOwfw/edit) and [replicability adjustment](https://docs.google.com/document/d/1a5SZd7bn0Yptx9CeDV7AWc9DHr_9DsEWHyq3VlR_EfU/edit), August 2022.
- Evidence Action, [consolidated financial statements 2025](https://assets.evidenceaction.org/web/uploads/Financial-Documents/Evidence-Action-2025-Consolidated-FS.pdf), for its programmes and spending.
