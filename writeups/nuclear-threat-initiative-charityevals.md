### Summary

The Nuclear Threat Initiative (NTI) works to lower the chance of nuclear war, nuclear terrorism and catastrophic pandemics, mostly through diplomacy, policy work and convening. Our model of all its programmes in 2025 comes to **{{result}} years of healthy life per $1,000**. That figure rests on forecasts of how likely these catastrophes are and on an estimate of what a typical dollar of such work does to the risk. Both are deeply uncertain, so the plausible range runs from {{low}} to {{high}}.

### What the charity does

NTI spent $23.3 million in 2025. Of its $17.5 million of programme spending:

- **Nuclear: about $11 million.** This covers public education ($4.1 million: a coalition against renewed nuclear testing, advice to a film about a nuclear attack), the Global Nuclear Policy Program ($3.6 million) and materials security ($3.2 million). The policy programme runs dialogues on strategic stability with China and Russia, and Sam Nunn and Ernest Moniz led fail-safe review delegations to Beijing and India.
- **NTI | bio: $4.8 million.** It ran the AIxBio Global Forum, a tabletop exercise at the Munich Security Conference and biosecurity guidance for research funders, and brought young biosecurity leaders to the Biological Weapons Convention. In 2024 it launched IBBIS, which now runs a free DNA synthesis screening tool.
- **FutureSafe: $0.9 million.** This is the AI and emerging-technologies programme.

### How the impact happens

Each area carries a yearly chance of catastrophe, taken from the domain experts' forecasts in the 2022 Existential Risk Persuasion Tournament and spread evenly to 2100:

| Area | Chance by 2100 of killing over 10% of people | Chance by 2100 of ending humanity's future |
|---|---|---|
| Nuclear war | 8% | 0.55% |
| Pandemics | 3.85% | 1.01% |

Pandemics also carry a 2% yearly chance of an outbreak as deadly as COVID-19. The pandemic figures come from a survey the tournament ran after it ended. The superforecasters' lower figures are the low end of each range.

NTI's spending in each area cuts that yearly risk by the share a typical project does per dollar. That share comes from Rethink Priorities' cross-cause model, including its chance that a project backfires. The cut counts for the years such progress would otherwise have taken to come (5 by default), with each year discounted.

The deaths averted are valued like every death on the site, by age: a catastrophe that kills a share of the world across the world's age groups, the COVID-scale pandemics the pandemic work also cuts with COVID's age mix (mostly older people). A nuclear war the world survives is taken to kill 45% of people, mostly through famine; a pandemic, 15%. A catastrophe that ends humanity's future also takes the lives of everyone not yet born. Those future lives count only where you count lives that never start (0% by default).

### How the model works

The model has one branch per area, plus two branches that are set to zero for 2025:

- **A policy-win branch.** No treaty, standard or institution was won in 2025.
- **A training branch.** The leaders' delegation is small and its cost is already inside NTI | bio's spending.

The adjustments apply to all branches:

| Adjustment | Value | Reason |
|---|---|---|
| How far a typical project's effect applies to NTI's work | 0.8 | Above typical for diplomacy with senior access; below for public education |
| Work no one else would have done now | 0.7 | |
| NTI's share of the resources behind its projects | 0.9 | Counts co-advocates and partners only; the officials who adopt the work are under the mobiliser's share |
| Funging by large funders | 1 | Counted once, in the next-dollar figure |
| Missing data | slider | Nothing about NTI's effect on the risk is measured |

Side effects: other benefits +10% (mainly lower terrorism risk from materials security). No harm is added beyond a typical project's chance of backfiring, which is already in the cut per dollar.

NTI holds about three years of spending in reserve and has run deficits, so the next dollar counts at {{row:marginal_vs_past_average}} of the past average.

**Staff alumni.** Staff who later do field work elsewhere count, by the site's rule of 9 December 2026, as a counterfactual career uplift only, at a small cap. About {{row:fb_staff_people}} people work for NTI over the span; the job adds {{row:fb_staff_share_working}} of their later work-years (the rest is their next employer's and is counted there), after a wait of {{row:fb_years_until_effect}} years, valued at NTI's own mix of work, not the field's, and credited at the charity's share of work others pay for ({{row:mobiliser_share}}), since their later employers pay for it. The route can add at most {{row:alumni_cap_share}} of the result without it; at the default settings it adds {{row:alumni_share}} of the result.

### What drives the result

Nuclear work is most of the result: it is two thirds of the spending, and Rethink's typical nuclear project cuts its risk more per dollar than a biosecurity one. Catastrophes the world survives account for more than extinction does, because by default the future does not count (lives that never start: 0%). With the Long-run value set (a 0.1% discount rate, lives that never start in full) the result rises to about 41.

Staff alumni add {{row:alumni_share}} of the result. The uplift share and the cap are judgments, and most staff are hired from the field and would work in it anyway, so this part has the least evidence behind it.

### Biggest uncertainties

- **How much a dollar of this work cuts the risk.** Rethink's figures are placeholders, and the range runs ten times either way. This is the largest swing, from 2.1 to 69.
- **How many years a cut counts before it would have come anyway.** The shared slider runs from 1 to 20 years.
- **How likely the catastrophes are.** The tournament's superforecasters put nuclear war at half the experts' chance, and engineered pandemics at a hundredth for extinction.
- **How many people a catastrophe the world survives kills.** For nuclear war our judgment is 45%, with a range from 15% to 85% (Xia et al. 2022's regional and large wars).

### What isn't modelled

- A single nuclear detonation by terrorists has no shared forecast. It is a 10% share of the benefits, not a branch of its own.
- Losses beyond deaths, such as survivors' lost income and health, are a shared figure set to 0.
- The forecasts are spread evenly over the century, though forecasters put much of the risk later.

### How this model was checked

The model was built from the new catastrophic-risk template. Round 1 of the independent audit found two high issues. The first was one death share for every kind of catastrophe; it is now split by area. The second was the experts' forecasts as best guesses; they are kept, following the site's rule for AI, with the superforecasters as the low end. Rethink's backfire step is now in the cut per dollar. Round 2 passed; its fixes (the nuclear death share's range, the summary's figures) were checked in a verification round. The funging adjustment was set to 1 in November 2026 because the next-dollar figure already asks whether money is the constraint. The rounds are in audits/nuclear-threat-initiative-charityevals/.

9 December 2026: staff alumni counted by the site's new family rule (counterfactual uplift, capped); the 9 December 2026 staff-alumni verification round was done.

### Sources

- NTI Form 990 for 2025 (ProPublica Nonprofit Explorer).
- Karger et al., Forecasting Existential Risks (Forecasting Research Institute, 2023).
- Rethink Priorities, Cross-Cause Cost-Effectiveness Model.
- IBBIS launch announcement (2024).
- Carnegie Corporation grant record for NTI.
