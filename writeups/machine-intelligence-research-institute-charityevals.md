### Summary

The Machine Intelligence Research Institute (MIRI) works to prevent extinction from AI smarter than humans. Since 2024 it has worked mainly through communications and governance research rather than technical alignment research. Our model of both its programmes in 2025 comes to **{{result}} years of healthy life per $1,000**. That figure rests on forecasts of how likely an AI catastrophe is and on an estimate of what a typical dollar of AI safety work does to that risk. Both are deeply uncertain, so the plausible range runs from {{low}} to {{high}}.

### What the charity does

MIRI spent $7.7 million in 2025, according to its audited statements. Of its $5.6 million of programme spending:

- **Outreach: $3.8 million.** In September 2025 MIRI's president and founder published *If Anyone Builds It, Everyone Dies*. It was an instant New York Times bestseller. MIRI spent $350,000 on advertising, held launch events, and testified to a committee of the Canadian House of Commons.
- **Research: $1.8 million.** The Technical Governance Team published seven reports and policy comments in 2025. These include a draft international agreement to stop anyone creating superintelligence too early, the technical requirements for halting dangerous AI work, and comments on the US AI Action Plan. Research also covers a small technical alignment programme and AI Impacts.

### How the impact happens

AI carries a yearly chance of catastrophe, spread evenly to 2100. By default there is a 5% chance by 2100 that AI ends humanity's future; this is a slider. The forecasting tournament's experts expect three AI catastrophes the world survives for every one that ends it. A catastrophe the world survives is taken to kill a quarter of people.

MIRI's spending cuts that yearly risk by the share a typical AI project does per dollar. That share comes from Rethink Priorities' cross-cause model, without its backfire step: this model counts its own harms in healthy years (speedup_dalys). The cut counts for the years such progress would otherwise have taken to come (5 by default), and each year is discounted.

The deaths averted are valued like every death on the site, across the world's age groups. A catastrophe that ends humanity's future also takes the lives of everyone not yet born. Those future lives count only where you count lives that never start (0% by default).

### How the model works

All of MIRI's spending is on AI. The model's pandemic and nuclear areas are set to zero, and so are its policy-win and training branches. No treaty or law was won in 2025, and MIRI ran no training programme.

| Adjustment | Value | Reason |
|---|---|---|
| How far a typical project's effect applies to MIRI's work | 0.91 | Outreach 1 (a bestseller with wide reach, but a long and contested path to policy) and research 0.7 (governance drafts that no government has yet acted on), weighted by spending |
| Work no one else would have done now | 0.75 | Few groups argue MIRI's position or draft the technical details of a halt |
| MIRI's share of the resources behind its work | 0.85 | The publisher paid for its own part of the book |
| Funging by large funders | 1 | Counted once, in the next-dollar figure |
| Missing data | slider | Nothing about MIRI's effect on the risk is measured |

Side effects: other benefits add 5% (AI Impacts' surveys, and a public debate that also covers smaller harms). A harm of −5% (down to −30%) reflects that arguments about superintelligence can also draw money and people into building it, and that a contested call for a halt can make others' proposals look extreme.

MIRI roughly tripled its reserves in 2026 and is well above its two-year target, so the next dollar counts at {{row:marginal_vs_past_average}} of the past average.

**Staff alumni.** Staff who later do field work elsewhere count, by the site's rule of 9 December 2026, as a counterfactual career uplift only, at a small cap. About {{row:fb_staff_people}} people work for MIRI over the span; the job adds {{row:fb_staff_share_working}} of their later work-years (the rest is their next employer's and is counted there), after a wait of {{row:fb_years_until_effect}} years, valued at MIRI's own mix of work, not the field's, and credited at the charity's share of work others pay for ({{row:mobiliser_share}}), since their later employers pay for it. The route can add at most {{row:alumni_cap_share}} of the result without it; at the default settings it adds {{row:alumni_share}} of the result.

### What drives the result

The main reason is that Rethink's typical AI project cuts its risk far less per dollar than a typical nuclear or pandemic project: a 170th to a 260th as much for extinction, and about a thousandth as much for catastrophes the world survives. Rethink scaled that figure down from the budget and expected effect of OpenAI's Superalignment team, and applies it only to misalignment. In its model that is nine tenths of the risk of extinction from AI but only about a third of the deaths in catastrophes the world survives, most of which come from misuse. Deaths of people alive now are all of the value, in catastrophes that end humanity's future and ones the world survives alike. This is because by default the future does not count (lives that never start: 0%). With the Long-run value set (a 0.1% discount rate, lives that never start in full) the result rises to about 0.77.

Staff alumni add {{row:alumni_share}} of the result. The uplift share and the cap are judgments, and most staff are hired from the field and would work in it anyway, so this part has the least evidence behind it.

### Biggest uncertainties

- **How likely an AI catastrophe is.** The setting's range runs from 0.38% (the superforecasters) to 50%. Across it the result moves from 0.0030 to 0.39.
- **How much a dollar of AI safety work cuts the risk.** Rethink's figures are placeholders, and the range runs ten times either way.
- **The discount rate and the years a cut counts.** These are shared sliders.
- **Whether the book changes policy.** Its reach is measured; its effect on governments is not.

### What isn't modelled

- MIRI's earlier research and writing, including any part they played in drawing people into building AI, belong to earlier years. Only the 2025 spending is valued here.
- Losses beyond deaths, such as survivors' lost income and health, are a shared figure set to 0.
- The forecasts are spread evenly over the century, though forecasters put much of the AI risk later.

### How this model was checked

The model was built from the catastrophic-risk template. Round 1 of the independent audit found one high issue: the shared cut per dollar for AI came from Rethink's misalignment project but was applied to all AI risk. The shared figure now counts only misalignment's nine tenths, for every model, which lowered this result by a tenth. The round also corrected the write-up's account of what drives the result, and netted the office-sharing fees out of overhead. Round 2 found that the same nine tenths had been applied to catastrophes the world survives, where Rethink's model makes misalignment only about a third of the deaths. The shared figure for those catastrophes now uses that third (counted by deaths after round 3), which lowered this result by about a quarter. Round 3 passed with two low findings, both fixed and checked in a verification round. The funging adjustment was set to 1 in November 2026 because the next-dollar figure already asks whether money is the constraint. Independent audits are in audits/machine-intelligence-research-institute-charityevals/.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); verification audit pending.

### Sources

- MIRI audited financial statements for 2025 (H&E Advisors).
- MIRI's 2025 Fundraiser (December 2025) and its June 2026 update on new donations.
- MIRI Technical Governance Team research page.
- MIRI 2024 Mission and Strategy Update.
- Karger et al., Forecasting Existential Risks (Forecasting Research Institute, 2023).
- Rethink Priorities, Cross-Cause Cost-Effectiveness Model.
