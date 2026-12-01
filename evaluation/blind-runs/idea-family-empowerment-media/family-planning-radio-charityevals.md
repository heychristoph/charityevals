### Summary

This is an idea, not a charity. Charity Entrepreneurship's 2020 list of ideas for new charities proposes mass-media campaigns for family planning; this model fills it in as a new charity that buys airtime on the radio stations of Kano State, in northern Nigeria, for short spots and dramas in Hausa that encourage married couples who want to space or limit births to use modern contraception. Counting a dollar as part of the new charity's first five years' budget, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**. Most of that range is how much radio changes contraceptive use: no trial has measured it, and the best estimate comes from Nigerian cities, not from Kano.

### What the idea is

In Nigeria's North West only about 6% of married women use a modern method of contraception, half the national 12% (2018 Nigeria Demographic and Health Survey). In Kano, the region's most populous state with about 13 million people in 2016, PMA2020's 2018 survey found modern use at 7.8% of married women, while 32.6% wanted to avoid or delay a pregnancy without using any method. Kano's women already hear some family planning messages (69.4% had in the past few months), and the public clinics give methods free.

The charity modelled here spends its first year on research and a pilot (why couples who want to space births don't use a method: fear of side effects, husbands' and religious leaders' views, not knowing where to go), then runs a campaign on several Kano stations for four years: spots aired many times a day and short dramas, framed around birth spacing and the health of mothers and children, and pointing to the clinics. The idea's source names a radio campaign in a northern Nigerian state with high unmet need; Kano is our choice of state, for its size, its very low use and its many Hausa-language stations.

No charity runs this in Kano as of mid-2020. Development Media International runs saturation radio campaigns on health in other African countries (its child survival campaign in Burkina Faso is costed and trialled); the Nigerian Urban Reproductive Health Initiative ran radio programmes in six other Nigerian cities from 2010 (Kaduna and Zaria the nearest), and others air family planning messages in Kano, which the model counts as messaging the women might have heard anyway.

### How the impact would happen

A woman who hears the campaign learns that spacing births is good for her and her children, that modern methods are safe and free at the clinic, and that her husband and religious leaders can accept them; some couples who wanted to wait start using a method. Each added user is a year of modern contraception a year. A year of modern contraception is worth what the site values it at in Nigeria (GiveWell's figure): fewer maternal and child deaths from closely spaced and unwanted pregnancies, less illness, women's earnings, more resources for the children a family has, and well-being.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one is the shared first-year budget of an incubated charity; later years the shared fixed costs of a small charity plus about {{row:variable_costs_later_years}} a year for airtime, production and audience monitoring, growing into full size. That is about {{row:cost_total}} in all. The airtime cost is anchored on the one costed campaign of this kind, Development Media International's in Burkina Faso, where a spot broadcast cost $40 all in and national campaigns were projected at $0.07 to $0.14 a person a year; the budget here is under half that per person, which the reach reflects.
- **Reach**: Kano's married women aged 15 to 49 during the campaign, about {{row:married_women}} (the 2016 projection grown to the campaign years, women of that age from the 2006 census, the share married from PMA2020), times the share who recall hearing the campaign once it is on air ({{row:share_reached}}, our judgment against comparable campaigns' recognition, the same measure of exposure as the effect's), times the shared share of the hoped-for reach a running new charity gets ({{row:scale_share_if_running}}): about {{row:people_reached}} women.
- **Effect**: ever hearing the Nigerian Urban Reproductive Health Initiative's radio programmes raised modern use by 2.9 percentage points among urban women, married or not, (2010-2014, a longitudinal evaluation with women's fixed effects). Over the years of full effect within the five counted ({{row:years_of_coverage}}: the four broadcasting years, less a ramp-up), that is {{row:cyp_per_woman_reached}} added years of contraception per woman reached before adjustments.
- **Adjustments**: the estimate is observational (women choose whether to listen and report it themselves) and urban, so it is cut for internal validity ({{row:internal_validity_adj}}) and for carrying it to Kano ({{row:external_validity_adj}}); some of the added use would have come from others' family planning messages ({{row:counterfactual_adj}}). Broadcasts that don't air as booked are already in the comparable campaigns' recognition, so they are not cut again. The public clinics that serve the new users are co-funders: at about {{row:public_cost_per_cyp}} a year of contraception for the {{row:public_source_share}} of users served by public providers, the charity's share is {{row:attribution_share_shared}}. Every benefit's wait from the gift is discounted ({{row:wait_discount}}), and the site's missing-data discount applies, since a new charity has no data of its own.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event, so about a fifth of the simulation's draws are zero; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Result**: about {{row:cyp_added}} added years of modern contraception, each at {{row:uov_per_cyp}} units of value, which the site's standard steps turn into years of healthy life.

### What drives the result

- how much radio raises contraceptive use among women who hear it (2.9 percentage points in urban Nigeria, 95% interval 0.7 to 5.1), and how much of that is the radio's doing and carries to Kano;
- the share of Kano's married women a new charity's airtime reaches;
- the value of a year of contraception in Nigeria (a shared figure, with a wide range of its own);
- the shared sliders: the missing-data discount, the value of a healthy year against income, and the weight on lives that never start. A year of contraception averts some unwanted births; with that weight at 100% the result turns negative, as for all family planning on the site;
- the budget: the shared fixed costs and the airtime bought.

### Biggest uncertainties

- **Whether radio alone changes contraceptive use in Kano.** The only randomised trial of a radio campaign in Africa (Burkina Faso) measured care-seeking for children, not contraception; the family planning estimates are observational, and a review of 59 studies finds their pooled effect still consistent with none. In northern Nigeria an earlier communication programme's direct effect on use was only marginally significant. On the other side, the effect in Senegal's cities was larger among poor women, and across 47 DHS surveys the association with hearing messages is largest where use is lowest.
- **Social and religious opposition.** Family planning is contested in Kano; messages framed around spacing and maternal health, and the support of religious leaders, may decide whether the campaign helps or provokes backlash.
- **Supply.** The new users need methods in stock at clinics; stock-outs or poor service would blunt the effect.
- **Reach for the money.** No Kano rate card from before mid-2020 was found; airtime prices and how many women regularly listen are judgments.

### What isn't modelled

- Use that continues after the five years counted, and listeners in neighbouring states: left out (the site counts only what the years' budget buys), in a small signed allowance with backlash on the other side.
- Effects on men's attitudes, on other health behaviours the dramas might touch, and on later fertility norms.
- Users' own costs of travel and private methods: users' own spending counts as no one's on the site.

### How this model was checked

Preflight (`scripts/preflight.ts`), the model checks (`scripts/check.ts`) and the mechanical audit (`scripts/audit-model.ts`) pass. Two audit rounds by the audit-cea checklist for idea models, done by the builder in a separate pass rather than by an independent reviewer. Round 1 found that the share of women reached had been set as those who hear the campaign regularly while the effect it multiplies is per woman who ever heard such programmes (now the recall share, as in the comparable campaigns it is anchored on), and that broadcasts that don't air were cut twice (now only in the reach). Round 2 verified both fixes, with no high or medium finding left.

### Sources

- Measurement, Learning & Evaluation Project Nigeria Team (2017), [Evaluation of the Nigerian Urban Reproductive Health Initiative (NURHI) Program](https://pmc.ncbi.nlm.nih.gov/articles/PMC5896011), Studies in Family Planning 48(3), data 2010-2014.
- Benson et al. (2018), [The Senegal urban reproductive health initiative: a longitudinal program impact evaluation](https://doi.org/10.1016/j.contraception.2018.01.003), Contraception, data 2011-2015.
- Babalola, Figueroa and Krenn (2017), [Association of mass media communication with contraceptive use in sub-Saharan Africa: a meta-analysis of DHS](https://doi.org/10.1080/10810730.2017.1373874), Journal of Health Communication, surveys 2005-2015.
- Safieh et al. (2019), [Mass media interventions for family planning in LMICs: a systematic mixed methods review](https://doi.org/10.7189/jogh.09.020420), Journal of Global Health, studies 1994-2017.
- Babalola, Folda and Babayaro (2008), [Effects of a communication program on contraceptive ideation and use among young women in northern Nigeria](https://doi.org/10.1111/j.1728-4465.2008.168.x), Studies in Family Planning.
- Sarrassat et al. (2018), [Effect of a mass radio campaign on family behaviours and child survival in Burkina Faso](https://doi.org/10.1016/s2214-109x(18)30004-4), Lancet Global Health, trial 2012-2015.
- Kasteng et al. (2018), [Cost-effectiveness and economies of scale of a mass radio campaign to promote household life-saving practices in Burkina Faso](https://doi.org/10.1136/bmjgh-2018-000809), BMJ Global Health, costs 2012-2015.
- Murray et al. (2015), [The Saturation+ approach to behavior change: case study of a child survival radio campaign in Burkina Faso](https://doi.org/10.9745/ghsp-d-15-00049), Global Health: Science and Practice.
- PMA2020 (2018), [Kano, Nigeria, Round 3 family planning brief](https://www.pmadata.org/sites/default/files/data_product_results/PMA2020-Nigeria-Kano-R3-FP-Brief.pdf), data April-May 2018.
- National Population Commission and ICF (2019), [2018 Nigeria Demographic and Health Survey: Key Findings](https://dhsprogram.com/pubs/pdf/SR264/SR264.pdf).
- National Bureau of Statistics (2016 projection), [population by state](https://nigerianstat.gov.ng/download/474); [Kano's 2006 census by age](https://www.citypopulation.de/en/nigeria/admin/NGA020__kano/).
- Barberis and Harvey (1997), [Costs of family planning programmes in fourteen developing countries by method of service delivery](https://doi.org/10.1017/s0021932097002198), Journal of Biosocial Science, data 1991-92.
- The site's shared figures: the value of a year of contraception in Nigeria, the new-charity budget and success figures, the staff-pay figures for media programmes.
