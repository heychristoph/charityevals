### Summary

This is an idea, not a charity: a focused research organisation that would develop point-of-care tests (quick tests used where the patient is, without a laboratory) for pathogens that could cause pandemics, especially those the market neglects, and hand them to manufacturers and health systems to make and use, so that outbreaks are caught and contained sooner. Ambitious Impact (then Charity Entrepreneurship) researched it, with better personal protective equipment, for its 2023 health security round but did not recommend it; no charity took it up. Its model, with the scale of the risk taken from the site's shared pandemic forecasts, comes to about **{{result}} years of healthy life per 1,000 dollars**. Almost all of it rests on a one-in-ten chance that the organisation produces a test that gets used, which Ambitious Impact calls "very very speculative", so in most draws of the simulation the money does nothing. The estimate is purely theoretical: no one has run the programme.

### What the idea is

Ambitious Impact's 2023 health security research looked at technologies that would help against pandemics. Its [report on advocacy for health technology funding](https://370b8129-500b-4a5d-99f2-ce6886702186.usrfiles.com/ugd/370b81_644f2932cee64288bc899b7943282efc.pdf) (June 2023) found that point-of-care tests exist, but not for every priority pathogen, and that platform technologies able to produce such tests quickly for a new pathogen do not; it left research and development itself to a separate report on high-priority biotech, which this sheet belongs to. That report could not be retrieved (its only known copy is in a web archive this site's tools cannot reach), so this model rests on the spreadsheet alone, and is dated to June 2023, the date Ambitious Impact's other 2023 health security reports carry.

The sheet models four designs of the idea: a focused research organisation for point-of-care tests, a smaller product-design organisation for the tests, and the same two for better protective equipment (easier to put on and take off without infection). It ranks none of them. This model takes the first: the idea's title leads with the tests, the tab comes first, and Ambitious Impact's report on advocacy for health technology funding puts the tests, not protective equipment, among the technologies it was most excited about. The other three are comparisons, below.

### How the model works

- **Cost**: {{row:fixed_charity_costs}} a year for two years of research and proof of concept, growing to {{row:at_scale_charity_costs}} a year while it develops the product (years 4 to 7); after year 7 the organisation winds up unless it has succeeded, and a successful one keeps improving and producing the tests until year 16. Discounted.
- **Scale**: the expected pandemic deaths a year. Ambitious Impact's team put them at {{row:aim_pandemic_deaths_per_year:evaluator}} a year, from three staff members' chances of pandemics of each size; our view takes the site's shared expectation ({{row:pandemic_deaths_per_year}} a year, mostly from the small chance of a pandemic that ends humanity's future).
- **Effect**: good point-of-care tests would avert {{row:pandemic_risk_reduced}} of pandemic deaths, by catching outbreaks early; the organisation's tests make {{row:improvement_share}} of that improvement, adjusted to {{row:other_factors_adj}} for what its spin-outs and partners must do. It succeeds with a chance of {{row:p_success_with_charity}}, against {{row:p_success_without_charity}} that someone else would develop such a test anyway.
- **Timing**: the first tests are in use after about {{row:years_to_first_benefit}} years, and a tenth of full use is added each year for ten years; each year's new use counts for {{row:years_counted}} years before such tests would have come anyway, discounted.
- **Our adjustments**: a typical project's chance of backfiring leaves {{row:backfire_adj}} of the effect, and false reassurance from tests that miss cases takes {{row:hazard_harm_share}} more.
- **Bottom line**: Ambitious Impact's sheet comes to {{row:cost_per_death_averted:evaluator}} per death averted, {{result:evaluator}} years of healthy life per $1,000 in the evaluator view.

### What drives the result

- the share of the improvement in diagnosis the organisation's tests make, and the chance it succeeds at all: both Ambitious Impact's own guesses;
- the share of the good credited to the organisation rather than those who make, buy and use its tests;
- the years each year's new use counts before such tests would have come anyway;
- the organisation's yearly budget, since the benefit in the sheet does not grow with it.

### Where we differ from Ambitious Impact

- **Scale of the risk** (changed for consistency): Ambitious Impact's team expects about 3.1 million pandemic deaths a year over the next 50 years; our view uses the pandemic forecasts every catastrophic-risk model on the site reads (the Existential Risk Persuasion Tournament's experts, a COVID-scale pandemic about every 50 years), {{row:pandemic_deaths_per_year}} a year at the defaults.
- **Years counted** (changed for consistency): Ambitious Impact counts the tests' use until the end of its sheet, 44 years for the first tests, as if, beyond a 5% chance that someone else does it, no one would ever have made them; our view counts each year's new use for the site's shared years a change counts before it would have come anyway (5 by default).
- **Value of a death**: Ambitious Impact stops at deaths averted; our view values each at GiveWell's moral weights by age, at the world's age mix for large pandemics and COVID-19's for smaller ones. Where you count lives that never start, the future an extinction-level pandemic would take counts too (0 by default).
- **Benefits beyond pandemics**: the tests would also be used against the same pathogens in endemic disease and smaller outbreaks, which the shared forecasts leave out; our view adds {{row:nonpandemic_benefit_share}} (our judgment, from 2% to 50%), a side effect.
- **Backfire**: Ambitious Impact's chain has no chance that the work backfires (money and people drawn from better biosecurity work, a hand-off to makers and buyers that goes wrong). Our view counts the backfire step every pandemic model on the site counts for a typical project (Rethink Priorities: a 70% chance of the intended effect, harm at 30% of its size otherwise), keeping {{row:backfire_adj}} of the effect, and takes a further {{row:hazard_harm_share}} for this work's own harms beyond it (false reassurance, handling dangerous pathogens), a side effect.
- **Credit**: the organisation develops the tests, but others make, buy and deploy them, so it is credited the site's mobiliser's share of the good. Their costs are not in Ambitious Impact's sheet and are not netted.
- **Discounting**: Ambitious Impact discounts at 4% a year; our view uses the shared rate (4% at the defaults).
- **Staff pay**: with credit by share of resources, staff's forgone pay counts as part of the cost.
- **Untested idea**: the site's discounts for an estimate made with no data from a running programme, and for its age, apply.

### Biggest uncertainties

- **Whether a new organisation can produce a test that is used** where outbreaks start: Ambitious Impact's 10% comes from the success rate of health technology start-ups, shaded down, and its sister report notes experts' doubts that point-of-care tests are as useful as once thought, and that their use depends on their price.
- **How much better diagnosis cuts pandemic deaths**: the sheet's 20% has no source.
- **The size of the risk**: forecasts of pandemics differ by orders of magnitude, and most of the expected deaths sit in very unlikely events.

### What isn't modelled

- The sheet's three other designs: a product-design organisation for the tests (Ambitious Impact's own figure, about $4,370 per death averted), a focused research organisation for protective equipment (about $16,600, or about $95,200 in a reviewer's adjusted version) and a product-design organisation for protective equipment (about $10,000).
- The costs to manufacturers, health systems and donors of making and buying the tests.
- Illness and economic losses from pandemics beyond deaths (the site's shared figure for them is 0 by default).
- What the founders and funders would have done otherwise is not subtracted, as for every charity on the site.

### Sources

- Ambitious Impact (Charity Entrepreneurship), [Health security: research and development of high-priority biotech (point-of-care tests and PPE)](https://370b8129-500b-4a5d-99f2-ce6886702186.usrfiles.com/ugd/370b81_8ab8a37e20544c1f85229f32107d105f.pdf), 2023 (not retrievable on 1 December 2026).
- Ambitious Impact, [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/1emouxB7Wpqohb01baL3IGXQanoq5eOWC60EtuzOJT_g/edit), tabs "CEA- FRO POC Diagnostics" and "Deaths from Pandemics" (the other three tabs are the comparisons above).
- Ambitious Impact (Charity Entrepreneurship), [Health security report: Advocacy for health technology funding](https://370b8129-500b-4a5d-99f2-ce6886702186.usrfiles.com/ugd/370b81_644f2932cee64288bc899b7943282efc.pdf), Akhil Bansal, June 2023: the technologies it prioritised and experts' views on point-of-care tests.
