### Summary

This is an idea, not a charity. In its August 2025 report Ambitious Impact (AIM) recommends founding a support organisation for the local teams in low- and middle-income countries that set up air-quality monitors and push their cities and governments to act on what the data show. It would run training "bootcamps" that help promising teams win funding (from funders such as EPIC's Clean Air Fund), and help teams that are already funded succeed, with shared learning, monitoring and evaluation and source studies. AIM puts its cost at about $42 per DALY averted; carried on by the site's standard steps it comes to about **{{result}} years of healthy life per 1,000 dollars**. No charity had been founded from the idea as of December 2026 (the latest cohort on AIM's list of incubated charities is 2026 H1).

### How the model works

This is AIM's spreadsheet re-implemented cell by cell, traced from its final cost per DALY over both of its theories of change ({{row:total_ghd_cea:evaluator}} in the evaluator view), and every number in it reproduces.

- **Costs**: $130,000 in the first year, rising to {{row:total_fixed_costs_when_at_scale_dalys}} a year at scale (a $200,000 core budget plus four training staff at $50,000), $60,000 of one-off costs for the training materials, eight years in all, discounted.
- **More teams funded**: of the 29 high-quality teams a year that EPIC turns down, AIM guesses 65% join a bootcamp and 65% of those then get funded, about {{row:number_of_additional_local_teams_receiving_funding_from_epic}} more teams a year, each working for a city of about 1.6 million people (the geometric mean of 20 likely target cities). Each would have been funded two years later anyway, so the charity is credited with two years of each team's effect.
- **Stronger teams**: {{row:number_of_new_year_1_local_groups_charity_can_support_each_y}} funded teams a year whose chance of success rises by a tenth (from 20% to 22%), credited for the years by which their city's measures come earlier.
- **Effect**: a team that succeeds cuts fine particles by 3.9 µg/m³ (Jha and La Nauze 2022, on US embassy monitors), cut to 2.3 for internal and external validity, against a baseline of 39.5 µg/m³; the share of the burden of fine-particle pollution removed is taken proportional to the share of the particles removed, from the world's burden per person (GBD 2021) raised 30% for the target cities. Benefits start 16 years after the money is spent (six until the measures, ten until health improves).

### Where we differ from Ambitious Impact

- **Discounting** (changed for consistency): AIM discounts health at 1.4% a year and costs at a fixed 4%; our view discounts both at the shared rate (Your values, 4% by default). The health benefits come 16 or more years after the money, so this lowers the result by nearly two-fifths.
- **Credit for the work others do** (our step): the cleaner air comes from the local teams' work, paid for by their funders, and from the measures governments, agencies and polluters take. The charity gets the shared mobiliser's share of that good ({{row:mobiliser_share}} by default); AIM credits it in full.
- **Years a change counts** (changed for consistency): for the stronger teams AIM counts 7 years by which the city's measures come earlier; our view counts the shared years a won change counts ({{row:number_of_years_that_impact_spread_over_suggest_1_40_min_1}} by default). For the teams newly funded AIM's 2 years stay, capped at the same shared years.
- **Deaths valued by age** (changed for consistency): AIM's DALYs are GBD's, mostly years of life lost. Our view splits each into illness and the deaths behind it (25.5 DALYs per death, GBD 2021, world) and values those deaths by age like every death on the site, so each of AIM's DALYs is worth {{row:gbd_daly_revaluation}} of a healthy year at the defaults.
- **Chance the new charity succeeds** (changed for consistency): AIM's sheet takes a 100% chance that the charity succeeds, since it delivers its training and support directly. Our view reads the site's one shared chance that a not-yet-proven organisation succeeds ({{row:probability_of_success_suggest_100_for_direct_25_for_policy}}, AIM's own figure from another of its models); a charity that fails runs until year 4, so each success costs more.
- **First-year budget** (changed for consistency): the shared figure for a new charity's first year, the same $130,000 with its range.
- **Thin evidence** (our step): an idea-stage estimate, so the whole result takes the site's missing-data discount.
- **Staff pay** (our step): with credit by share of resources on, staff's forgone pay counts as part of the cost (off by default).
- **The climate benefit is left out.** AIM's rough side calculation puts it at about $13 per tonne of CO₂ (from the particles removed and a Chinese ratio of CO₂ to particles). At the site's climate rates the warming part of those tonnes is worth well under 1% of the health benefit, and their air-pollution part is the health benefit already counted here.
- Our view also counts an estimate for less each year since it was made, as for every model.

### Biggest uncertainties

- **The long chain**: from the charity's work to the teams, from the teams to measures that cut pollution, and from cleaner air to health. AIM itself says the true figure could be ten times higher or lower.
- **How much a successful team cuts pollution**: the 3.9 µg/m³ comes from one study of US embassy monitors; AIM's note says the study's figure is a yearly, cumulative fall, so treating it as one-off may understate it.
- **How much the charity adds**: the tenth more success, the 65% shares and the two years of speed-up are guesses. AIM gives no ranges; the ranges on its main guesses are ours, wide enough to reflect its own order-of-magnitude warning.
- **Timing**: 16 years before health improves, under the shared discount rate, weighs heavily.

### What isn't modelled

- The climate benefit (above), and other gains from cleaner air such as crops and visibility.
- Measures that reach beyond the city a team works in (AIM notes EPIC aims for country-wide effects).
- The costs to those who carry out the measures (cities, agencies, polluters): no analysis gives a cost for the unspecified measures the teams win, so none is counted.
- Founders' and funders' alternatives are not subtracted, as for every charity on the site.

### Sources

- Ambitious Impact, [Strengthening Air Quality Monitoring and Advocacy in Low- and Middle-Income Countries](https://9475dbf4-555e-4808-9886-5f8ee815cc82.usrfiles.com/ugd/370b81_cd73f875dad44708b62dc379c255fe22.pdf) (August 2025; [Zenodo](https://doi.org/10.5281/zenodo.16410801), CC BY 4.0), section 6.
- AIM's [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/1wHSuuPQz0fHfFzWPiWjGIG88SYTkvQmix-o12F3KYLU/edit) (tabs Summary, ToC #1 More local groups, ToC #2 Stronger local teams, Cities; the GHG BOTEC tab is the climate side calculation left out).
