### Summary

This is an idea, not a charity: a new organisation that would help salt plants in a low-income country such as Togo add fluoride to the iodized salt they already make, so that people who don't use fluoride toothpaste get fewer cavities and less tooth pain. Ambitious Impact (then Charity Entrepreneurship) researched it for its 2023 incubation round and recommended against founding it, because studies suggest fluoride may lower children's IQ. No charity took it up. Its model, with the heart disease and diabetes gains it estimates beside the tooth pain and its IQ harm weighted by our judged chance that the harm is real, comes to about **{{result}} years of healthy life per 1,000 dollars** in expectation. In most simulated outcomes it does little or no good, because the charity fails or the IQ harm is real. The estimate is purely theoretical: no one has run the programme.

### What the idea is

Fluoride strengthens tooth enamel; water fluoridation cuts tooth decay by about a quarter where it is used, but needs piped water that much of West Africa lacks. Salt fluoridation, used in parts of Latin America and Europe, can be added to the iodization salt plants already do. The new charity would study groundwater fluoride and baseline tooth decay, train and equip a handful of large salt plants, pay for the fluoride, and place a staff member in the government to set standards and monitor them. Ambitious Impact modelled Togo, a coastal country it ranked highly, while noting it lacked data on Togo's salt industry.

### How the model works

- **Cost**: {{row:fixed_costs_y1}} in the first year (feasibility studies, plant upgrades and training), then {{row:fixed_costs_y2}} a year in fixed costs plus the fluoride; from year four, costs count only with the {{row:probability_of_success}} chance that the charity succeeds, as Ambitious Impact assumes an unsuccessful charity stops after three years. Costs and benefits run 50 years and are discounted.
- **Reach**: Togo's population, times the share using iodized salt ({{row:iodized_salt_coverage_in_togo}}), the share of salt plants the charity works with ({{row:share_of_salt_plants_worked_with}}), the share with untreated tooth decay ({{row:of_population_with_untreated_caries}}) and the share not using fluoride toothpaste, reaching full scale over eight years after a year of preparation.
- **Effect**: fluoridated salt cuts tooth decay by {{row:reduction_in_cavities_due_to_fluoridation}} (the studies it relies on found about 50%; the report's text says it took 33% for today's lower decay rates, but its figures and the sheet use 25%), and each case of decay averted spares a year of pain at a disability weight of {{row:adjusted_daly_disability_weight}}, Ambitious Impact's own estimate of dental pain's severity, ranging from the GBD weight (0.01, AIM's other case) up to {{high:adjusted_daly_disability_weight}}.
- **Side effects**: fewer cases of heart disease and diabetes, which studies link to tooth decay (discounted by Ambitious Impact for the chance the link isn't causal), and the IQ harm: about {{row:iq_points_lost}} IQ points lost by children exposed from birth, discounted by a fifth for publication bias, lowering their adult earnings by GiveWell's 0.67% per point. The harm builds up as exposed children reach working age. Our view weights it by a chance of {{row:iq_harm_chance_real}} that fluoride at these doses lowers IQ at all, counts the dependants who share earners' income, and adds the harm that falls after the 50 years modelled. The effects the report names but doesn't size (fluorosis, hormone effects, support for salt iodization, years of life from the heart disease and diabetes averted) are each counted at 1, with the reason in the model.
- **Bottom line**: Ambitious Impact's headline counts tooth pain only, at {{row:per_daly_pain_only_adjusted_disability_weight:evaluator}} per DALY in the sheet ($35.84 in the report, written before the sheet's last revision). With the side effects its sheet comes to {{row:per_daly_all_effects_discounted:evaluator}} per DALY, which is the evaluator view's figure here, {{result:evaluator}} years of healthy life per $1,000.

### What drives the result

- the cut in tooth decay and the disability weight for dental pain, which set the main benefit;
- the disability weight for dental pain: at the GBD weight the IQ harm outweighs the pain spared and the result is below zero;
- whether fluoride lowers IQ at these doses: in Ambitious Impact's case, in a steady state the IQ harm is larger than the pain spared, and only because it arrives decades later does the discounted total stay positive;
- the chance the charity succeeds and its yearly costs;
- the value of a doubled income against a year of healthy life (shared), which sets the weight of the IQ harm.

### Where we differ from Ambitious Impact

- **Side effects**: Ambitious Impact's headline leaves out the heart disease, diabetes and IQ effects its sheet estimates; we count them, through the site's side-effects weight (Your values).
- **The chance the IQ harm is real**: Ambitious Impact modelled the IQ harm as a worst case, assuming fluoride is neurotoxic at these doses; we weight it by a judged chance of {{row:iq_harm_chance_real}} (range {{range:iq_harm_chance_real}}), in line with the sheet's own discounts for the heart disease and diabetes links not being causal. The evaluator view counts it in full.
- **Dependants**: the sheet computes a multiplier for the people who share an earner's income ({{row:iq_resource_sharing}}) but doesn't use it; we do, so the IQ harm reaches everyone whose consumption falls, not only working-age adults. Ambitious Impact's figure: 1.
- **The harm after year 50**: the model stops at 50 years, but children exposed late in it earn less for decades after; we add {{row:iq_harm_after_horizon}} to the harm, from Ambitious Impact's own phase-in. Ambitious Impact's figure: none.
- **Effects not sized**: fluorosis, hormone effects, support for salt iodization and years of life from the heart disease and diabetes averted are rows at 1, with their reasons.
- **Income**: Ambitious Impact turns a year of doubled consumption into 1/2.3 DALYs; our view uses the site's shared value of income and healthy year (the same at the defaults).
- **Discounting**: Ambitious Impact discounts costs and benefits at a fixed 4% a year; our view uses the shared rate (4% at the defaults).
- **Staff pay**: with credit by share of resources, staff's forgone pay counts as part of the cost (our step, with defaults for technical-assistance work).
- **Untested idea**: the site's discounts for an estimate made with no data from a running programme, and for its age, apply, and the chance the charity succeeds is drawn as one event.
- The report also gives a cost per WELLBY ($10.24; $27.04 in the revised sheet); the site counts one outcome once, so it is left out.

### Biggest uncertainties

- **Whether fluoride lowers IQ at these doses.** The evidence is low-quality observational studies at higher exposures, extended linearly down to zero; Ambitious Impact called its estimate a worst case but still reasonable; the US National Toxicology Program (2024) found the data insufficient at these doses, and a 2026 US cohort study found no association with water fluoridation. If there is no effect, the result is higher; if the effect is real and starts sooner, it could be below zero.
- **Togo's salt industry.** How many plants there are, how much salt is imported and whether producers would cooperate are unknown; Ambitious Impact chose the number of plants as a guess.
- **How much tooth decay salt fluoridation prevents today**, with lower decay rates than in the older studies.
- **How painful tooth decay is**: the adjusted disability weight is five times the GBD figure.
- **Who is already protected**: the model takes no one in Togo to live where drinking water already carries much fluoride (such people would gain nothing), and a share of people to use fluoride toothpaste that is a rough guess.

### What isn't modelled

- Dental fluorosis (mottled teeth) and possible hormone effects, counted at 1: mild at these doses, and too thinly studied to size.
- Other effects of lower IQ beyond earnings.
- Fortifying salt with other nutrients, which Ambitious Impact mentions as a possible extension (a row at 1).
- What the founders and funders would have done otherwise is not subtracted, as for every charity on the site.

### Sources

- Ambitious Impact (Charity Entrepreneurship), [Salt fluoridation to prevent tooth decay](https://9475dbf4-555e-4808-9886-5f8ee815cc82.usrfiles.com/ugd/9475db_80bedf941c3048e38bdae502e638137a.pdf), research report by Filip Murár, research period 2022 (no publication date printed; references accessed up to 27 February 2023).
- Ambitious Impact, [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/1QIdU7H_qL1VjA_yJzaCSMXAziJ3U4wvl4ssadm_AOuM/edit), tab "Salt fluoridation - Togo".
