### Summary

The Bulletin of the Atomic Scientists is a Chicago non-profit that publishes expert journalism on nuclear weapons, climate change, biological threats and AI, and sets the Doomsday Clock each January. Our model of all its work in the year to June 2025 comes to **{{result}} years of healthy life per $1,000**. That figure rests on forecasts of how likely a nuclear war is and on an estimate of what a typical dollar of such work does to the risk. Both are deeply uncertain, so the plausible range runs from {{low}} to {{high}}.

### What the charity does

The Bulletin spent $3.5 million in the year to June 2025, with 21 staff. Its tax return reports one programme, costing $2.9 million:

- **The open website.** More than 350 articles a year, most written by outside experts with the Bulletin's editors. It had almost seven million views in 2024.
- **The magazine.** Six issues a year, found in 7,500 libraries.
- **The Doomsday Clock.** Scientists on its board set the Clock each January. The January 2025 setting was in 5,659 news stories on the day.
- **The Nuclear Notebook.** Counts of each country's nuclear weapons, written by the Federation of American Scientists and published by the Bulletin.
- **Events and fellowships.** Webinars, an annual gathering, and programmes for early-career writers.

The Bulletin has one editor each for nuclear affairs, climate change, disruptive technologies and biosecurity. The return doesn't split spending between them, so we split it by the 316 articles the Bulletin published in the year: about {{row:nuclear_cost_share}} nuclear war, 22% climate, 10% pandemics, 8% AI, and 15% on subjects outside these risks, such as nuclear power and US politics.

### How the impact happens

Each risk carries a yearly chance of catastrophe, taken from the experts' forecasts in the 2022 Existential Risk Persuasion Tournament and spread evenly to 2100. For nuclear war that is an 8% chance by 2100 of a war that kills over 10% of people, and 0.55% of one that ends humanity's future.

A typical project cuts each risk by a share per dollar, taken from Rethink Priorities' cross-cause model, including its chance that a project backfires. The cut counts for the years such progress would otherwise have taken to come (5 by default), with each year discounted. Deaths are valued across the world's age groups like every death on the site. A catastrophe that ends humanity's future also takes the lives of everyone not yet born, which count only where you count lives that never start (0% by default).

Climate coverage is valued at the climate portfolio: the charities the Giving Green Fund paid in 2025, weighted by their grants, whose tonnes of greenhouse gas kept out of the air are already turned into healthy years by the site's one conversion.

### How the model works

Each area gets its own adjustments:

| Adjustment | Nuclear | Pandemics | AI | Climate |
|---|---|---|---|---|
| How far a typical project's effect applies to journalism | 0.6 | 0.55 | 0.5 | 0.3 |
| Work no one else would have done now | 0.7 | 0.6 | 0.5 | 0.4 |
| The Bulletin's share of the resources | 0.85 | 0.85 | 0.85 | 0.85 |
| Missing-data discount | 0.5 | 0.5 | 0.5 | 0.5 |

The Bulletin informs rather than campaigns, so its nuclear work counts below a typical project's. Its AI and climate coverage sits in crowded fields, where much of it would be written elsewhere. Its share of the resources is below 1 because outside experts write most articles and the Clock's scientists give their time.

Side effects add 10%: coverage of a single detonation or a limited war, which has no shared forecast, the subjects outside the four risks, and the archive. No harm is added beyond a typical project's chance of backfiring.

The Bulletin had about six months of reserves at June 2025, after deficits of $0.6 million and $0.75 million in the last two years. The next dollar counts at 60% of the past average.

**Staff alumni.** Staff who later do field work elsewhere count, by the site's rule of 9 December 2026, as a counterfactual career uplift only, at a small cap. About {{row:fb_staff_people}} people work for the Bulletin over the span; the job adds {{row:fb_staff_share_working}} of their later work-years (the rest is their next employer's and is counted there), after a wait of {{row:fb_years_until_effect}} years, valued at the Bulletin's own mix of work, not the field's, and credited at the charity's share of work others pay for ({{row:mobiliser_share}}), since their later employers pay for it. The route can add at most {{row:alumni_cap_share}} of the result without it; at the default settings it adds {{row:alumni_share}} of the result.

### What drives the result

The nuclear coverage brings 95% of the result, the pandemic coverage 3% and the AI coverage about 1%. The climate coverage adds almost nothing: a typical climate dollar averts far fewer deaths than a typical nuclear dollar. By default the future does not count (lives that never start: 0%). With the Long-run value set (a 0.1% discount rate, lives that never start in full) the result rises to about 23. These shares are of the result before the staff alumni route, which adds {{row:alumni_share}} of the final result.

Under half the Bulletin's spending is on nuclear risk, and journalism is further from decisions.

Staff alumni add {{row:alumni_share}} of the result. The uplift share and the cap are judgments, and most staff are hired from the field and would work in it anyway, so this part has the least evidence behind it.

### Biggest uncertainties

- **How much a dollar of this work cuts the risk.** Rethink's figures are placeholders, and the range runs ten times either way. This is the largest swing, from 1.1 to 48.
- **How many years a cut counts.** The shared slider runs from 1 to 20 years, moving the result from 1.2 to 16.
- **How the spending splits between areas.** The accounts report one programme, so the split follows the year's articles.
- **How far journalism beats or trails a typical project.** Nothing about it is measured.

### What isn't modelled

- Losses beyond deaths, such as survivors' lost income and health, are a shared figure set to 0.
- The forecasts are spread evenly over the century, though forecasters put much of the risk later.

### How this model was checked

The model was built from the catastrophic-risk template, with a climate branch added that reads the site's climate average. Round 1 of the independent audit passed with four medium and three small findings, all fixed. The split between areas now follows the year's 316 articles instead of the next year's projects. The nuclear work gets the site's figure for public-facing work. The climate branch first started from a shared, published cost per tonne; it now reads the site's own climate average (the result moved from 16.1485 to 16.1487 years per $1,000). Three sources and two small figures were corrected. Round 2 passed with five small findings, all fixed, and a final round checked those fixes. The rounds are in audits/bulletin-of-the-atomic-scientists-charityevals/.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); the staff-alumni verification round of that date was done (audits/bulletin-of-the-atomic-scientists-charityevals/audit-r8.md); its findings were fixed.

### Sources

- Bulletin of the Atomic Scientists Form 990 for the year ended June 2025 (IRS e-file data).
- Bulletin of the Atomic Scientists, 2024 and 2025 Annual Reports, and its staff page.
- Bulletin of the Atomic Scientists, topic listings for July 2024 to June 2025.
- Karger et al., Forecasting Existential Risks (Forecasting Research Institute, 2023).
- Rethink Priorities, Cross-Cause Cost-Effectiveness Model.
