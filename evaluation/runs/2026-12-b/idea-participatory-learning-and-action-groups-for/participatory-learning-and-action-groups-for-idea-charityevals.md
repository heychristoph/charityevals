### Summary

This is an idea, not a charity: no one runs it yet. A new charity would run women's groups practising participatory learning and action, to cut deaths of mothers and newborns. The idea comes from an incubator's 2024 list of charity ideas, which names no place, so the setting is ours: rural communities of one state in North West Nigeria. So is one adaptation: a men's group beside each women's group, as a 2021 to 2022 trial in Jigawa ran them. If the new charity succeeds, a dollar of its first five years' budget comes to **{{result}} years of healthy life per $1,000** (plausible range {{range}}).

Almost all of that is newborns' deaths averted. The biggest uncertainty is whether groups run by a new charity in Nigeria reach enough pregnant women, and cut deaths as much as the trials in South Asia did.

### What the idea is

- **The groups**: a local woman facilitator, trained for about a week and a half, convenes groups of women once a month. Pregnant women, mothers and other women in the community take part.
- **The cycle**: over about 20 meetings, each group identifies the problems mothers and newborns face, such as dirty deliveries at home, newborns left cold or not fed early, and late care-seeking. It then picks and carries out strategies with the wider community, such as clean delivery kits, emergency funds and transport, and home visits. Finally, it evaluates what it did.
- **Men's groups too**: because husbands decide much about care at birth in North West Nigeria, the Jigawa trial held men's groups separately beside the women's (King et al. 2022). The model assumes the new charity does the same, our choice, keeping the women's groups at the trials' density, which doubles the field costs. (The Jigawa trial counted both kinds within one group per 500 people.)
- **The design the evidence rests on**: one group for every 450 to 750 people, so that at least a third of pregnant women take part. In the trials, the facilitators were local women, not health workers, and each ran 9 to 13 meetings a month.
- **Where**: rural North West Nigeria. It has Nigeria's highest newborn mortality, 46 per 1,000 births over 2008 to 2018 (Nigeria DHS 2018). Only 16% of births there are in a facility. The one programme of these groups found in the zone was a trial in one local government area of Jigawa (INSPIRING, 2021 to 2022), whose results were not yet published; the new charity would work elsewhere. Settings like this, with high mortality and few facility births, are where community approaches cut newborn deaths most in the trials.

### How the impact would happen

The groups change what happens at home births and in the first days of life: clean delivery, cutting the cord with a clean blade, keeping the newborn warm and delaying the first bath. Fewer newborns die of infection and hypothermia, and fewer mothers die. In seven randomised trials in Nepal, India, Bangladesh and Malawi, newborn deaths fell by about a quarter overall. In the four trials where at least 30% of pregnant women joined, they fell by a third (Prost et al. 2013). The effect is on every birth in the area, not only on group members' births.

### How the model works

**Budget.** The dollar is a dollar of the new charity's budget over its first {{row:years_counted}} years.
- Year one costs {{row:budget_year_1}}, the shared figure for a new charity.
- Each later year costs the shared fixed costs ({{row:fixed_costs_at_scale}}) plus the field costs of the groups, scaled to the later years' average size.
- The field cost is {{row:cost_per_group_year}} per group a year, women's or men's. It is anchored on the trials' costs per group, the Indian government health workers' version (about 340 dollars a year) and the Jigawa trial's stipended volunteers.
- The whole budget is {{row:total_expenses}}.

**Reach.**
- At full size, the groups cover {{row:population_covered_full_size}} people, about {{row:groups_full_size}} women's and men's groups. That is a little more than the research teams that ran the trials covered (87,000 to 243,000 people).
- The groups run from the end of the first year, for {{row:group_years}} years.
- At 42 births per 1,000 people a year in rural Nigeria, they reach about {{row:people_reached}} births. That count includes the share of the hoped-for size a running new charity reaches.

**Effect.**
- Newborns: neonatal mortality where the groups work is {{row:baseline_mortality_rate}}. This is Nigeria's 2021 estimate (UN IGME) scaled by the North West's ratio to the national rate in the 2018 survey. The fall with women's groups at high coverage is {{row:mortality_reduction}}, the trials' pooled effect.
- Mothers: maternal mortality is the national survey's 512 per 100,000 births, times a judged {{row:north_west_maternal_vs_national}} for the North West. The trials' fall of {{row:maternal_mortality_reduction}} is counted at {{row:maternal_effect_validity_adj}} of itself, because the largest test at scale (Jharkhand) found no fall in mothers' deaths.
- Stillbirths: the trials' small, uncertain fall of {{row:stillbirth_reduction}}.
- Each death is valued at the site's shared value for its age: a newborn's, or a woman's at 15 to 49. A stillbirth averted is valued at its shared figure. Illness averted is added as a shared share of the deaths' value, {{row:morbidity_value_ratio}}.

**Adjustments.**
- Trust in the trials' high-coverage effect: {{row:internal_validity_adj}}. A larger later meta-analysis finds a somewhat smaller effect.
- How far it carries to Nigeria today: {{row:external_validity_adj}}.
- The share of that effect a new charity's groups deliver, as coverage and facilitation fall short of the trials': {{row:implementation_adj}}. The Jharkhand state scale-up delivered about four fifths of the trials' effect, once the high-coverage figure's own optimism is taken out.
- Deaths that would have been averted anyway: none, since the effect is already net of the trials' control areas and no one else runs these groups in the communities modelled.
- The charity's share of the resources: {{row:attribution_share}}.
- The wait from the gift to the middle of the years the groups run, discounted.
- The shared missing-data step, because nothing is measured yet.
- The shared success step for a new charity. The chance it closes within two years is drawn as one event, so about a fifth of the simulation's draws are zero. A charity that keeps running may stay smaller than hoped, which is a share of its reach.

### What drives the result

Beyond the shared missing-data step, the result moves most with:
- the people the groups cover at full size, against the charity's fixed costs;
- how far the trials' effect carries to Nigeria;
- the share of the trials' effect a new charity delivers;
- newborn mortality in the North West.

The cost per group moves it less, because the shared fixed costs are most of the budget. Each birth in the communities covered costs about {{row:cost_per_person}}.

### Biggest uncertainties

- **No newborn result from West Africa yet.** The Jigawa trial had not reported by mid-2024, and it measures deaths after the first week. Across all community approaches, the African trials showed little effect, but none was in a setting as deadly as the North West. The one Malawi trial of women's groups alone cut newborn deaths by 41%. Seclusion of women and husbands' say over care may limit what the groups can change; men's groups are the adaptation for that, untested in the newborn trials.
- **Coverage.** The effect appears only where a third or more of pregnant women join. A new charity has to reach that in communities where women's movement is restricted.
- **Mothers' deaths.** The trials' large fall rests on few deaths. At scale in Jharkhand, there was none.
- **The charity's size.** Most of the budget is the shared fixed costs of a small charity. Covering more people with the same team would raise the result, and covering fewer would lower it.

### What isn't modelled

- Deaths averted after the five years counted. Groups often keep meeting: 80% of groups in Nepal still met a year after support ended. A government could also take the groups on. Counting these would raise the result.
- Effects on children after the first month, and on survivors' later development and earnings. These are a small part of the other effects share.
- The women's own time in meetings, which is not costed.
- Illness, which is counted only as a share of the deaths' value. No trial measured it.

### How this model was checked

Two independent audit rounds so far. Round 1 found one high and one medium. The high: an allowance for others starting similar groups that named no programme, now removed. The medium: the claim that no programme of these groups existed in Nigeria, corrected for the INSPIRING trial in Jigawa. Men's groups were added beside the women's groups as that trial ran them, which lowered the result by a fifth. Round 2 confirmed those fixes and found one medium: the summary and story did not yet name the men's groups as our adaptation, now fixed.

### Sources

- Prost A, et al. Women's groups practising participatory learning and action to improve maternal and newborn health in low-resource settings: a systematic review and meta-analysis. Lancet 2013. https://doi.org/10.1016/S0140-6736(13)60685-6
- Hanson C, et al. Community-based approaches for neonatal survival: meta-analyses of randomized trial data. Bulletin of the WHO 2017. https://doi.org/10.2471/BLT.16.175844
- Nair N, et al. Effectiveness of participatory women's groups scaled up by the public health system in Jharkhand. BMJ Global Health 2021. https://doi.org/10.1136/bmjgh-2021-005066
- Tripathy P, et al. Effect of participatory women's groups facilitated by Accredited Social Health Activists on birth outcomes in rural eastern India. Lancet Global Health 2016. https://doi.org/10.1016/S2214-109X(15)00287-9
- Lewycka S, et al. Effect of women's groups and volunteer peer counselling on rates of mortality, morbidity, and health behaviours in mothers and children in rural Malawi (MaiMwana). Lancet 2013. https://doi.org/10.1016/S0140-6736(12)61959-X
- Seward N, et al. Effects of women's groups practising participatory learning and action on preventive and care-seeking behaviours to reduce neonatal mortality. PLoS Medicine 2017. https://doi.org/10.1371/journal.pmed.1002467
- Pulkki-Brannstrom AM, et al. Participatory learning and action cycles with women's groups to prevent neonatal death in low-resource settings: a multi-country comparison of cost-effectiveness and affordability. Health Policy and Planning 2021. https://doi.org/10.1093/heapol/czaa081
- Sinha RK, et al. Economic evaluation of participatory learning and action with women's groups facilitated by Accredited Social Health Activists. Cost Effectiveness and Resource Allocation 2017. https://doi.org/10.1186/s12962-017-0064-9
- National Population Commission and ICF. Nigeria Demographic and Health Survey 2018. https://dhsprogram.com/pubs/pdf/FR359/FR359.pdf
- UN IGME. Levels and Trends in Child Mortality, Report 2022. https://childmortality.org/wp-content/uploads/2023/01/UN-IGME-Child-Mortality-Report-2022.pdf
- Tripathy P, et al. Effect of a participatory intervention with women's groups on birth outcomes and maternal depression in Jharkhand and Orissa, India. Lancet 2010. https://doi.org/10.1016/S0140-6736(09)62042-0
- King C, et al. INSPIRING study protocol: a cluster randomised controlled trial in Jigawa, Nigeria. Trials 2022. https://doi.org/10.1186/s13063-021-05859-5
- Ekjut. Annual report 2021-2023. https://ekjutindia.org/wp-content/uploads/2024/06/Annual-report_FINAL-compressed.pdf
