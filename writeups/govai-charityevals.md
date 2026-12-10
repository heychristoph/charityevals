### Summary

The Centre for the Governance of AI (GovAI) researches how governments and AI companies can manage the risks of advanced AI, advises them, and trains people for the field. Our model of all its work in 2025 comes to **{{result}} years of healthy life per $1,000**. That figure rests on a forecast of how likely an AI catastrophe is, on an estimate of what a typical dollar of AI safety work does to that risk, and on our judgment of what the EU's Code of Practice for general-purpose AI does and how much of it is GovAI's. All are deeply uncertain: the plausible range is {{range}}.

### What the charity does

GovAI spent $11.9 million in 2025, its first full year as an independent charity: a US nonprofit with a UK subsidiary that runs its London office. The annual report gives only the total, so the split below is our estimate.

- **Research and policy engagement: about 70%.** Some 17 researchers and 15 year-long Research Scholars worked on frontier AI companies' safety frameworks, regulation of frontier AI, AI agents, threat modelling of AI-enabled attacks (bioterrorism, the power grid, cybercrime) and AI's economic effects. Others were seconded to the UK government and the OECD, and two were writers of the International AI Safety Report.
- **The EU Code of Practice: about 2%.** GovAI's director of policy was one of the 13 chairs and vice-chairs who drafted it. It was published in July 2025 and signed by most frontier developers.
- **Talent development: about 30%.** 81 Seasonal Fellows spent three months in London or Washington, chosen from 18,000 applications. About 60% of alumni hold an AI governance role a year later. The Research Scholars' year counts half here, and 16 people completed a part-time Policy Program.

The only audited accounts are the US entity's short first return for 2024 ($0.9 million). Most of that year's work ran elsewhere, so we use 2025, which the annual report covers in full.

### How the impact happens

AI carries a yearly chance of catastrophe: the site's shared 5% by 2100 that AI ends humanity's future, and three times that again for a catastrophe the world survives. You can move the 5% with a slider.

GovAI's research cuts that yearly risk by the share a typical AI project does per dollar, from Rethink Priorities' cross-cause model (without its backfire step: this model counts its own harms in healthy years, in speedup_dalys). Rethink has two kinds of AI project. Work against misuse cuts the misuse part of the risk, which is most of the deaths in catastrophes the world survives. Other work cuts the misalignment part. We take a fifth of GovAI's catastrophe research as misuse work, mainly its Threat Modelling Team, and Rethink's misuse projects cut far more risk per dollar. The cut counts for the years such progress would otherwise have taken to come, each year discounted.

The deaths averted are valued like every death on the site, across the world's age groups. A catastrophe that ends humanity's future also takes the lives of everyone not yet born, counted only where you count lives that never start (0% by default).

### How the model works

The model has three branches.

- **Research and policy engagement**, valued as typical AI safety work. About a fifth of the research is on AI's economic effects and US competitiveness rather than catastrophes; it counts as a share of other benefits, not through the catastrophe chances.
- **The Code of Practice**, a policy win. We judge that its safety chapter removes 0.1% of the AI catastrophe risk while in force, beyond what the AI Act already requires; most signatories already had safety frameworks. GovAI's director of policy was one of the 9 people who drafted that chapter, but the other drafters and advisers put in more: we put the resources of those who drafted and advised alongside GovAI at about $7 million (the AI Office and the companies are under the setting for what others do because of GovAI, not in this share), so GovAI's $240,000 is about 3% of them. About half of its part another expert in the seat would have written. This branch gives about 7% of the result.
- **Training.** It counts the fellows and scholars who go on to work on AI risk because of it (17%), and the years they stay (5). The employers who pay for that work are not in the training's share: the setting for what others do because of GovAI covers them. No other programme is named as training the same people, so the training keeps the whole credit that its alumni's own accounting leaves it. It gives about 79% of the result, the research about 14%.

Each adjustment is set branch by branch and weighted by the healthy years each branch gives:

| Adjustment | Research | Code | Training |
|---|---|---|---|
| How far a typical project's effect applies | 0.8 × 1 (catastrophe share × uptake) | 1 (the cut is judged directly) | 1 |
| Work no one else would have done now | 0.6 | 0.5 | 0.9 |
| GovAI's share of the resources | 0.75 | about 0.03 (its spending over its co-advocates') | 0.95 |

Funging by large funders is 1, counted once in the next-dollar figure. The missing-data slider applies to every branch, because nothing about GovAI's effect on the risk is measured.

Side effects: other benefits +15% (the economics work, smaller attacks, events, the Policy Program), speeding up AI is counted in healthy years ({{row:capabilities_dollars_per_dollar}} of capabilities investment per dollar of the work, from its US competitiveness work), not as a share of the result, and −3% for published threat models that could draw attackers' attention.

GovAI doubled its spending in 2025 and plans more growth; the UK office alone held about eight months of spending in cash at the year's end. The next dollar counts at {{row:marginal_vs_past_average}} of the past average.

**Staff alumni.** Staff who later do field work elsewhere count, by the site's rule of 9 December 2026, as a counterfactual career uplift only, at a small cap. About {{row:fb_staff_people}} people work for GovAI over the span; the job adds {{row:fb_staff_share_working}} of their later work-years (the rest is their next employer's and is counted there), after a wait of {{row:fb_years_until_effect}} years, valued at GovAI's own mix of work, not the field's, and credited at the charity's share of work others pay for ({{row:mobiliser_share}}), since their later employers pay for it. The route can add at most {{row:alumni_cap_share}} of the result without it; at the default settings it adds {{row:alumni_share}} of the result.

### What drives the result

A fifth of GovAI's catastrophe research is aimed at misuse, which Rethink's typical project values far above misalignment work.

Staff alumni add {{row:alumni_share}} of the result. The uplift share and the cap are judgments, and most staff are hired from the field and would work in it anyway, so this part has the least evidence behind it.

### Biggest uncertainties

- **How likely an AI catastrophe is.** The slider moves the result many-fold.
- **What the Code does and how much of it is GovAI's.** Both are our judgments, but the Code gives only about 7% of the result.
- **How much of the alumni's later work is the training's.** The share who work on these risks because of it (17%) and the years they stay: the training is now most of the result.
- **How much a dollar of misuse work cuts the risk.** Rethink's figure runs ten times either way.
- **The years a cut counts and the discount rate.** The years move the result several-fold; the discount rate moves it little unless lives that never start count.
- **The 2025 figures.** No audited statement for 2025 is public yet, and the split between research and training is our estimate.

### What isn't modelled

- Smaller AI disasters, such as an AI-assisted attack killing far fewer than 10% of people, have no shared forecast; a share is in other benefits.
- Losses beyond deaths are a shared figure set to 0.

### How this model was checked

The model was built from the catastrophic-risk template. The first audit round moved the Code of Practice into the policy branch, split the counterfactual by branch so the training's is not counted twice, and lowered the research's uptake factor to 1. The second round put GovAI's part of the Code into the counterfactual and credit rows, counted it over its safety chapter's 9 drafters, anchored the Code's cut on the AI Act and Rethink's rate (0.1%), and chained the adjustments so each branch keeps its own product. The third credited GovAI's part of the Code by its share of everyone's resources behind it (about 1%, not 1 in 9 drafters) and weighted the adjustments by healthy years. The audit rounds are in audits/govai-charityevals/.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); verification audit pending.

### Sources

- GovAI, Annual Report 2025.
- Centre for the Governance of AI Inc, Form 990 for 2024 (IRS e-file).
- Centre for the Governance of AI (UK), accounts to 31 December 2025 (Companies House).
- GovAI, UK Summer Fellowship 2027 page (fellows' salary).
- European Commission, The General-Purpose AI Code of Practice; Meet the Chairs leading the development of the first General-Purpose AI Code of Practice.
- Karger et al., Forecasting Existential Risks (Forecasting Research Institute, 2023).
- Rethink Priorities, Cross-Cause Cost-Effectiveness Model.
