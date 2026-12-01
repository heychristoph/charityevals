### Summary

This is an idea, not a charity. An incubator's 2025 idea list proposes brick kiln energy efficiency to cut air pollution. This model fills the idea in as a new charity in Bangladesh that trains the owners, managers and firemen of zigzag brick kilns in the low-cost firing and stacking practices a 2022-23 randomised trial tested. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**. About three fifths of it comes from the deaths that kiln smoke causes, about a third from the coal the kiln owners save, and the rest from illness and the CO₂'s warming. The biggest uncertainties are how many deaths a tonne of kiln smoke causes and how many kilns a small charity can train. Its own ranges span a wide interval, so the result is mostly uncertainty.

### What the idea is

Bangladesh had 7,881 registered brick kilns in 2023, 6,352 of them zigzag kilns, which fire bricks with coal from November to June, often near towns and villages. Kilns make about 17% of the country's CO₂ and 11% of its fine particles. The government's 2010 mandate turned most kilns into zigzag kilns, but it came with no training or guidelines, and many kilns are run far from the way the design intends. Donors' programmes since 2009 (over $150 million) financed a few dozen advanced kilns, and their designs did not spread.

A team from icddr,b, Stanford and Greentech Knowledge Solutions tested a cheaper route. Engineers trained the owners, managers and firemen of zigzag kilns in Khulna Division in five practices that need almost no investment: feeding coal continuously by a single fireman, stacking the green bricks better, a thicker layer of ash on the roof, closing the gates with a cavity wall, and some sawdust in place of coal. They then visited the kilns during the season. In the trial (Brooks et al., NBER 2024, revised 2025, published in Science in May 2025), about two thirds of the trained kilns adopted the two main practices, against a fifth of the control kilns. The trained kilns burned about 11% less coal per brick and cut their CO₂ by 171 tonnes a kiln over the season, 9%. The kiln owners saved about $16,600 each in that season of very dear coal, and training cost about $486 a kiln.

The new charity would run that training at scale. In its first year it would pilot the training with a first group of kilns. From year two it would train about {{row:kilns_per_season_full_size}} kilns a season once at full size, working through kiln owners' associations. As of mid-2025 no one trains zigzag kiln operators in Bangladesh. The trial's research team could reach some of the same kilns, and the model counts only what the charity adds.

### How the impact would happen

A kiln that burns less coal emits less CO₂ and, in the same proportion, fewer fine particles and less black carbon. The particles cause deaths and illness from heart and lung disease among the people who breathe them. The saved coal is also money the kiln owner keeps. Once a kiln's crew has changed how they fire and stack, the change mostly lasts: in the trial's second season more treated kilns used the practices, not fewer. Without the charity the practices would spread only slowly. The kiln owners carry out the change, so they share the credit.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of an incubated charity. Later years cost the shared fixed costs plus about {{row:variable_costs_later_years}} a year of training costs (anchored on the trial's cost per kiln), growing into full size. That is about {{row:cost_total}} in all.
- **Reach**: about {{row:kilns_per_season_full_size}} kilns a season at full size, over the four seasons after the pilot, growing into full size as the budget does: about {{row:kilns_trained}} kilns, {{row:share_reached}} of Bangladesh's zigzag kilns. A few more copy them ({{row:spillover_per_trained_kiln}} per kiln trained, from the trial's control kilns that learned from trained ones). All times the share of the hoped-for reach a running new charity gets ({{row:scale_share_if_running}}).
- **Effect per kiln**: the share of trained kilns that adopt the practices ({{row:adoption_if_trained}}) times the trial's cut per adopting kiln ({{row:co2_cut_per_adopter}} tonnes of CO₂ a season, with its 95% interval as the range): about {{row:co2_cut_per_kiln_season}} tonnes a kiln. The trial's control kilns that adopted did so because of the study (their owners knew of the training and asked for it), so they are not subtracted.
- **Years**: each kiln's cut counts for the site's standard years a change adopted counts, from about {{row:years_until_avoided}} years after the gift, discounted.
- **Smoke**: each tonne of kiln CO₂ comes with about {{row:extra_deaths_per_tco2e}} air-pollution deaths. That is the kilns' estimated {{row:kiln_deaths_per_year}} deaths a year in Bangladesh divided by their CO₂, times a step for a marginal cut ({{row:marginal_vs_average_deaths}}), because the risk curves flatten at Bangladesh's high pollution levels. These deaths are valued by age like other air-pollution deaths. Illness from the same smoke adds the shared healthy years lost to illness per air-pollution death. The CO₂'s own heat deaths come from the site's shared climate conversion.
- **Savings**: the coal an adopting kiln saves, about {{row:owner_saving_per_adopter}} a season (below the trial's figure, which came in a season of peak coal prices). It is valued on the log scale at the kiln owners' consumption, judged at {{row:owner_consumption_multiple}} Bangladesh's survey-scale average from the pilot kilns' reported profit.
- **Adjustments**: how far the trial carries to the charity's kilns ({{row:evidence_adj}}), the share no one else would bring to the same kilns ({{row:counterfactual_adj}}), the charity's share among those training them, and the mobiliser's share for the kiln owners. Then the share of the first season's cut kept over the years ({{row:implementation_adj}}) and the site's missing-data discount, as no charity has measured anything yet.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event. A running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average, since some stay small. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.

### What drives the result

- the mobiliser's share and the years a change counts (shared);
- the missing-data discount (shared);
- the number of kilns the charity trains a season;
- the CO₂ cut per adopting kiln (the trial's interval);
- the kilns' death toll, and so the deaths per tonne of their smoke.

About one draw in five of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **Deaths per tonne of kiln smoke.** No study counts the deaths a cut at some kilns averts. The model divides a national estimate (about 6,000 deaths a year, close to the World Bank's 6,100 for 2015) by the kilns' CO₂. A 2024 modelling study puts the toll lower, at 3,730, with an interval from 764 to 11,890. The trial's particle cut is computed from the fuel saved, not measured.
- **Reach.** How many kilns a small charity can train each season is a guess. The trial's engineers trained 184 kilns in their one season, and Pakistan changed 600 kilns in 24 months with a government mandate and subsidised loans behind it.
- **The owners' savings.** About a third of the result is the coal the owners save, valued at a judged consumption level; richer owners would count for less.
- **Whether the trial carries over.** It ran in one division, in a season when coal was dearer than ever, which made saving it pay most. Kilns around Dhaka are larger. (That a charity's trainers are not the trial's engineers is what the site's missing-data discount stands for.)

### What isn't modelled

- **Black carbon's warming.** Kilns emit much black carbon, and burning less coal cuts it too. Only the CO₂'s heat deaths are counted, a small part of the result.
- **Kiln workers' own exposure.** Firemen and moulders breathe the smoke closest. They are in the national death count only as residents.
- **Better bricks.** Trained kilns made more first-class bricks. The extra revenue isn't counted.
- **Coal traders' lost margins and cheaper bricks.** These are small and pull in both directions.
- **Wider spread.** A tenth of a kiln copying per kiln trained is counted; whole clusters copying, or a later government programme, are not.
- **Founders' and funders' alternatives.** As for every charity on the site, what the founders and the money would otherwise have done is not subtracted.

### How this model was checked

Preflight passes. An independent audit (audit-cea, idea models) found in its first round three high findings and one medium: the trial's intention-to-treat cut subtracted control kilns that adopted only because of the study (now the trained kilns' adoption times the cut per adopter); the owners' savings were valued at national-accounts consumption rather than the survey scale, with a weak anchor for the owners' wealth (now the survey scale, the pilot kilns' reported profit and a log-scale gain); the reach's high end rested on a misquoted source (now quoted as the page has it, and lower); and the reach ran ahead of the budget's growth (now the same ramp). It also led to a smaller validity cut, a modelled spillover to untrained kilns, and clearer text. Its second round, a scoped verification, found all four resolved and no new high or medium finding; five lows remain (the household size in the owners' anchor, the spillover kilns' adoption counted twice, the training costs drawn apart from the kilns trained, one sentence of wording, now fixed, and a stale simulation, now rerun).

### Sources

- Brooks, Biswas, Maithel, Miller, Mahajan, Uddin, Ahmed, Mahzab, Rahman and Luby, [Increasing energy efficiency in brick kilns in Bangladesh](https://www.nber.org/papers/w32794) (NBER Working Paper 32794, August 2024, revised March 2025; Science, May 2025): the trial.
- Brooks et al. (2024), [Building blocks of change: the energy, health, and climate co-benefits of more efficient brickmaking in Bangladesh](https://doi.org/10.1016/j.erss.2024.103738), Energy Research & Social Science: kiln counts, emissions shares, deaths, policy history and the pilot.
- World Bank (2012), [Cleaner bricks, better air quality in Dhaka](https://blogs.worldbank.org/en/endpovertyinsouthasia/cleaner-bricks-better-air-quality-dhaka): kilns' share of Dhaka's air-pollution deaths.
- Nicolaou et al. (2024), [brick kilns' emissions and health in South Asia](https://doi.org/10.1016/j.envres.2024.119220), Environmental Research: kilns' share of fine particles.
- Daily Star (5 December 2022), [Higher coal prices add more woes to brickmakers](https://www.thedailystar.net/business/economy/news/higher-coal-prices-add-more-woes-brickmakers-3187471): coal prices in the trial season.
- ICIMOD, [Pakistan's brick kiln makeover](https://icimod.org/success-stories/chapter-5/pakistans-brick-kiln-makeover): group trainings of kiln owners.
