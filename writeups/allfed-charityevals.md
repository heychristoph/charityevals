### Summary

ALLFED, the Alliance to Feed the Earth in Disasters, works on feeding everyone after a catastrophe that blocks the sun or breaks the food supply. The main case is the famine after a nuclear war, when soot from burning cities cools the climate. Our model of all its work in 2024 comes to **{{result}} years of healthy life per $1,000**. That figure rests on forecasts of how likely a nuclear war is, on how many would starve after one, and on an estimate of what a typical dollar of such work achieves. All three are deeply uncertain, so the plausible range runs from {{low}} to {{high}}.

### What the charity does

ALLFED spent $1.0 million in 2024. It has no employees: a team of contractors and 61 volunteers works across several continents. Its programmes cost $0.77 million:

- **Research: $0.55 million.** Foods that grow without much sunlight (seaweed, single-cell protein, sugar from leaves, crops moved to warmer places) and how trade and rationing could feed people. In 2024 it submitted 16 academic papers and began work on food supply in an extreme pandemic. This line includes a $25,000 grant to Manifold for Charity for general support.
- **Awareness: $0.15 million.** Media, conferences and workshops. Its work was featured in nearly 100 media outlets.
- **Policy: $0.07 million.** Advice to governments on food plans for catastrophes: Argentina, UK pandemic planning, and the Swedish presidency of the Nordic Council.

The tax return is ALLFED's own, on the cash basis and not audited. Its UK sister charity, registered in 2023, had no income or spending in 2024.

### How the impact happens

ALLFED doesn't change the chance of a nuclear war. It works on how many die if one comes. A war that kills over 10% of people has an 8% chance by 2100 in the domain experts' forecasts from the 2022 Existential Risk Persuasion Tournament, spread evenly over the years to 2100. Such a war is taken to kill 45% of people. In Xia et al.'s 2022 study of nuclear wars, 94% of the deaths come from famine, not from the blasts. Those famine deaths are what ALLFED's work is against.

A typical project cuts the deaths it targets by a share per dollar, taken from Rethink Priorities' cross-cause model, including its chance that a project backfires. The model applies that cut to the famine deaths after a war. A share of the deaths in a war is the same number of lives whether it comes from a lower chance of war or fewer deaths in one. Deaths are valued across the world's age groups like every death on the site. The cut counts for the years such progress would otherwise have taken to come (5 by default), each year discounted.

A war that ends humanity's future also takes the lives of everyone not yet born. The model gives ALLFED 30% of that risk, the part that runs through the food supply. By default this part does not count (lives that never start: 0%).

### How the model works

The money is split by the catastrophe each dollar is against:

| Share of the money | Against | Valued as |
|---|---|---|
| {{row:nuclear_cost_share}} | Sun-blocking catastrophes, chiefly nuclear winter | A typical nuclear dollar, applied to the famine |
| 8% | Food supply in an extreme pandemic | A typical pandemic dollar, applied to the 10% of deaths from hunger |
| 10% | Loss of electricity and industry | A share of the benefits not modelled |

Then come the adjustments for the nuclear work:

| Adjustment | Value |
|---|---|
| How far a typical project's effect applies | 0.8 |
| Work other groups would not have done now | 0.75 |
| ALLFED's share of the resources | 0.66 |
| Missing-data discount | 0.5 |

The first is our judgment, with a wide range. ALLFED is most of a small field, but its plans have to be carried out by governments in the chaos after a war. Few groups do this work, so less of it would happen anyway. ALLFED's share of the resources is below 1 because of its volunteers' and its president's unpaid time and its co-authors' time.

Benefits not modelled add 25%. The largest part is the same food work after a volcanic winter: a large eruption has about a one-in-six chance this century. Smaller nuclear wars, the loss-of-industry work and ordinary food shocks make up the rest. One harm is counted: preparing for a war could make it seem more survivable, at −2%.

ALLFED's main funder cut its support for 2025, and ALLFED appealed for $800,000 and, short of it, halved its programmes and team in 2025. It still held about 21 months of reserves at the end of 2024. The next dollar counts at {{row:marginal_vs_past_average}} of the past average.

**Staff alumni.** Staff who later do field work elsewhere count, by the site's rule of 9 December 2026, as a counterfactual career uplift only, at a small cap. About {{row:fb_staff_people}} people work for ALLFED over the span; the job adds {{row:fb_staff_share_working}} of their later work-years (the rest is their next employer's and is counted there), after a wait of {{row:fb_years_until_effect}} years, valued at ALLFED's own mix of work, not the field's, and credited at the charity's share of work others pay for ({{row:mobiliser_share}}), since their later employers pay for it. The route can add at most {{row:alumni_cap_share}} of the result without it; at the default settings it adds {{row:alumni_share}} of the result.

### What drives the result

Famine deaths in a war the world survives bring almost all of the result. With the Long-run value set (a 0.1% discount rate, lives that never start in full) the result rises to about 20. It is close to them because it uses the same typical nuclear dollar, applied here to deaths in a war rather than to its chance.

Staff alumni add {{row:alumni_share}} of the result. The uplift share and the cap are judgments, and most staff are hired from the field and would work in it anyway, so this part has the least evidence behind it.

### Biggest uncertainties

- **How much a dollar of this work cuts the deaths.** Rethink's figures are placeholders for work against the threat or severity of a nuclear war, not set with food resilience in mind, and the range runs ten times either way. This is the largest swing, from 1.2 to 90.
- **How many years a cut counts before it would have come anyway.** The shared slider runs from 1 to 20 years.
- **How likely a nuclear war is, and how deadly.** The superforecasters put the chance at half the experts' figure. The share who die in a war the world survives runs from 15% to 85%.
- **Whether food plans would work after a real war.** None has been tested, and governments would have to act fast amid chaos.

### What isn't modelled

- Losses beyond deaths, such as survivors' lost income and health, are a shared figure set to 0.
- The forecasts are spread evenly over the century, though forecasters put much of the risk later.

### How this model was checked

The model was built from the catastrophic-risk template. Round 1 of the independent audit passed with two medium and six low findings, all fixed: the next dollar lowered to 56% for ALLFED's reserves and its 2025 cuts, a lower low end for the famine share if a nuclear winter is weaker than modelled, the president's unpaid time in ALLFED's share of the resources, and corrections to the grant, the UK charity's date and Rethink's wording. It also confirmed that a typical project's cut can apply to deaths in a war: Rethink's preset is for work against the threat or severity of a nuclear war. A verification round checked the fixes. The rounds are in audits/allfed-charityevals/.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); the staff-alumni verification round of that date was done (audits/allfed-charityevals/audit-r9.md); its findings were fixed.

### Sources

- ALLFED Institute Form 990 for 2024 (IRS e-file data).
- ALLFED, emergency appeal of April 2025.
- Xia et al. 2022, Global food insecurity and famine from reduced crop, marine fishery and livestock production due to climate disruption from nuclear war soot injection (Nature Food), as tabulated by IPPNW.
- Karger et al., Forecasting Existential Risks (Forecasting Research Institute, 2023).
- Rethink Priorities, Cross-Cause Cost-Effectiveness Model.
- Cassidy and Mani 2022, Huge volcanic eruptions: time to prepare (Nature).
