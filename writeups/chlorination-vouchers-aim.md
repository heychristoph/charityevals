### Summary

This is an idea, not a charity: a new organisation that would give women at antenatal clinics and children's vaccination visits a calendar of vouchers for free chlorine solution, to collect nearby and treat their household's drinking water for a year or more. Ambitious Impact (then Charity Entrepreneurship) researched it for its 2023 incubation round and recommended against founding it; no charity took it up. Counting the deaths of young children Ambitious Impact estimates, valued as the site values every death, and the effects its report mentions but leaves out, it comes to about **{{result}} years of healthy life per 1,000 dollars**. The estimate is purely theoretical: no one has run the programme.

### What the idea is

Most germs in drinking water are killed by a little chlorine, and trials of water treatment find fewer deaths of young children. Ambitious Impact compared three ways of getting chlorine into water (dispensers at water points, chlorinators on piped water, and chlorine households add themselves) and chose the last as the most neglected, delivered through vouchers: women get the vouchers at antenatal care or their children's vaccinations and redeem them each month at a clinic or a nearby shop, which screens out households that would take free chlorine but not use it. It modelled Togo, Nigeria and Madagascar, countries with many child deaths from diarrhoea, few other water charities and workable conditions. Its report concludes that the idea is not worth recommending to founders; the risk it stresses most is that few households keep chlorinating: about 30% of voucher households did so in a given month in the main trial, falling over time.

SafeStart, founded in 2026, distributes chlorine for households in rural Kano, Nigeria, with its own community-based model and trial; it is a different programme, not this voucher idea.

### How the model works

The report publishes no spreadsheet, so the model rebuilds its bottom line from the figures its cost-effectiveness section prints (p. 24).

- **Cost**: a 13-year programme in each country, with chlorine collected at clinics: {{row:total_cost_togo}} in Togo, {{row:total_cost_nigeria}} in Nigeria and {{row:total_cost_madagascar}} in Madagascar, covering chlorine, vouchers and leaflets, staff, payments to collection points and monitoring visits.
- **Reach and effect**: the women attending antenatal care without safe water, a quarter of their households chlorinating (Ambitious Impact's figure, below the 30-33% two trials found) and a quarter fewer deaths of children under five in those households (the effect a meta-analysis of 15 trials expects in a new programme). That gives {{row:deaths_averted_togo}}, {{row:deaths_averted_nigeria}} and {{row:deaths_averted_madagascar}} deaths averted.
- **Bottom line**: about 36.5 DALYs for each death, so {{row:cost_per_daly_togo:evaluator}}, {{row:cost_per_daly_nigeria:evaluator}} and {{row:cost_per_daly_madagascar:evaluator}} per DALY averted, and {{row:cost_per_daly:evaluator}} on average, the figure the report gives. With chlorine collected at shops instead, the report has $62.77.
- **Our steps**: the bottom line is turned back into deaths of young children averted, {{row:under5_deaths_per_dollar}} a dollar, each valued at the site's value of a young child's life, {{row:dalys_per_under5_death}} healthy years. The effects the report mentions but leaves out come from GiveWell's analysis of a chlorine vouchers programme, per young child's death averted: {{row:over5_deaths_per_under5_death}} deaths of older children and adults, {{row:ylds_per_under5_death}} healthy years from fewer bouts of illness, and {{row:development_dalys_per_under5_death}} healthy years from better schooling and earnings later, then GiveWell's {{row:treatment_costs_averted}} for treatment costs and {{row:spillovers_to_neighbours}} for neighbours' health, less a very small cancer risk from chlorination by-products.

### What drives the result

- the share of households that keep chlorinating and the cut in children's deaths, behind Ambitious Impact's deaths averted (neither can be changed here, as the report gives no reach or death rates);
- the cost of each country's programme, Nigeria's costs per DALY being far lower than the others' (the bottom line averages the three countries' costs per DALY, so each counts equally);
- the value of a young child's life and of income against a year of healthy life (shared);
- the development effects GiveWell counts ({{row:development_dalys_per_under5_death}} healthy years per young child's death averted, at your discount rate), and the discount rate they rest on;
- the deaths of older people averted alongside.

### Where we differ from Ambitious Impact

- **Deaths**: Ambitious Impact counts about 36.5 DALYs for each young child's death averted; our view uses the site's shared value of a young child's life ({{row:dalys_per_under5_death}} healthy years at the defaults).
- **Effects left out**: Ambitious Impact counts only deaths of children under five. Its report names deaths at other ages, illness and malnutrition, schooling and earnings, health-care costs, spread of disease and a cancer risk; we count each, anchored on GiveWell's chlorine vouchers analysis or its shared adjustments. Illness, development, treatment costs, neighbours and the cancer risk are counted through the site's side-effects weight; older people's deaths count in full. Ambitious Impact's own figure, {{result:evaluator}} years per $1,000, counts none of them.
- **Discounting**: the report doesn't say whether its totals are discounted; costs and deaths fall in the same 13 years, so our view's discount for the wait is {{row:timing_discount}} (a row of its own, with its reason). The later earnings are discounted at the shared rate.
- **Staff pay**: with credit by share of resources, staff's forgone pay counts as part of the cost (the site's shared figures for programmes that mostly hand out goods).
- **Untested idea**: the site's discounts for an estimate made with no data from a running programme, and for its age, apply.
- **No chance of failure**: the report models the programme as if it runs for 13 years. A charity that failed would close in its first years having spent a small part of those budgets, so no step is added.

### Biggest uncertainties

- **Whether households keep chlorinating.** The report calls lasting behaviour change its main risk; use fell over the main voucher trial, and households with young children didn't value chlorine more than others.
- **How the trials' effect carries over.** The 25% cut in child deaths is the trials' average effect on everyone offered treatment, which already allows for some households not using it; applying it only to the quarter of households that chlorinate may count non-use twice and understate the deaths averted. Without the report's spreadsheet this can't be checked.
- **The development effects**, which rest on GiveWell's guess that water treatment brings 44% of the later earnings gains of preventing malaria.
- **Costs in Nigeria**, where the programme is largest and cheapest per DALY.

### What isn't modelled

- Drug resistance and pandemics: the report finds no conclusive evidence either way (chlorination may cut antibiotic use but also spread resistance genes), so they count as none.
- Extra clinic visits when chlorine is collected at clinics, and any false sense of security from chlorinating.
- What the founders and funders would have done otherwise is not subtracted, as for every charity on the site.

### Sources

- Ambitious Impact (Charity Entrepreneurship), [Vouchers for point-of-use water chlorination](https://9475dbf4-555e-4808-9886-5f8ee815cc82.usrfiles.com/ugd/9475db_9c67795535294ed09d0db70cb12fbc53.pdf), research report by Moritz von Knebel and Miriana Muntean, research period 2022 (no publication date printed; references accessed up to 24 March 2023). No spreadsheet is public.
- GiveWell, [Vouchers Water Quality CEA, February 2023](https://docs.google.com/spreadsheets/d/1ssm_DfUz48fpfdOEELlCAtIcFQJvLxBhwZbCiVFOyRg/edit), for the effects Ambitious Impact leaves out.
