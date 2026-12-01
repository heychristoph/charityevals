### Summary

This is an idea, not a charity: no one runs it yet. An incubator lists oxygen for childhood pneumonia among its 2024 charity ideas; this model fills it in, as our version, as a new charity in Nigeria that equips secondary hospitals' children's wards with pulse oximeters and oxygen concentrators with reliable power, trains their staff and keeps the equipment running, so that children admitted with pneumonia and low blood oxygen get oxygen. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**. The effect rests on before-and-after studies of hospital oxygen systems, and Nigeria's one randomised test found no fall in deaths beyond what pulse oximetry alone brought; no charity's data exist yet. The result is mostly uncertainty: the effect and how long the equipment keeps working each move it severalfold.

### What the idea is

Pneumonia is the largest single cause of death of children under five in Nigeria: about 162,000 deaths in 2018, a fifth of all under-five deaths (UNICEF). Many children who reach hospital with pneumonia have low blood oxygen (hypoxaemia): 28% of those admitted to 12 Nigerian secondary hospitals in 2015-2017, whose odds of dying were seven times those of other children. Oxygen treats it, but few hospitals can give it reliably: before a project in those 12 hospitals, only one used pulse oximeters for children, 2 of 57 oxygen concentrators were fit for use, and a fifth of hypoxaemic children got oxygen; a 2016 assessment of 169 Nigerian hospitals found oxygen in 17% of children's wards and oximeters in 11%.

The idea's source names the intervention, not the programme. Our version is the one the evidence supports best: an oxygen system for a hospital's children's wards (pulse oximeters to find the children who need oxygen, concentrators with power back-up to supply it, clinical and technical training, and maintenance support), the package studied in Papua New Guinea, Lao PDR and Nigeria. We place it in Nigeria, the country with the most child pneumonia deaths and the site of the largest trial. Others work on oxygen there (the Clinton Health Access Initiative with three northern states since 2016, the Ibadan project's successor, Lifebox's donated oximeters); the new charity would choose hospitals they don't serve, and the model claims only what it adds.

### How the impact would happen

A child admitted with pneumonia in an equipped hospital has their blood oxygen measured; a child with low oxygen gets it from a working concentrator, which staff know how to run and the hospital's technicians keep working. Fewer of those children die in hospital. Other children on the ward with low oxygen (from asthma, meningitis, sepsis, malaria or malnutrition) get oxygen too, and some of them are saved. The equipment keeps working, less reliably, for some years after the charity's support ends.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of an incubated charity, spent choosing states and hospitals and equipping a few pilot wards; later years the shared fixed costs of a small new charity plus about {{row:variable_costs_later_years}} a year of programme costs, growing into full size. That is about {{row:cost_total}} in all.
- **Reach**: the programme budget of years two to five over a cost of about {{row:cost_per_hospital}} per hospital equipped and supported (anchored on the Nigeria project's US$19,530 per facility for equipment, training and support, with power back-up added) gives {{row:hospitals_equipped}} hospitals if the charity grows as hoped; a running charity reaches {{row:scale_share_if_running}} of that on average. Each hospital admits about {{row:pneumonia_admissions_per_hospital_year}} children with pneumonia a year (the Nigeria trial's hospitals), and its system is in use for {{row:years_in_use_within_budget}} years within the budget, as hospitals join over years two to five, and the equivalent of {{row:years_in_use_after_budget}} years of full use after it. That is {{row:people_reached}} children with pneumonia treated.
- **Effect**: {{row:baseline_mortality_rate}} of children admitted with pneumonia die in hospital without the programme (the Nigeria trial's hospitals before the programme: 116 deaths among 1,887 admissions). An oxygen system lowers that by {{row:mortality_reduction}} (Lam et al.'s meta-analysis of four studies in 75 hospitals: odds ratio 0.52, mortality from 4.3% to 2.6%). Children with other illnesses on the same wards add {{row:indirect_deaths_ratio}} deaths averted per pneumonia death averted (our judgment from the studies' all-cause results, from none, as in the Nigeria trial, to two, as the pooled odds ratios imply at Nigeria's mix of deaths). Each death averted is valued at its age band ({{row:share_under5}} under five) times the remaining life of a child saved from a severe illness admission ({{row:remaining_life_ratio}}, the site's figure), plus a small share for illness averted.
- **Adjustments**: the studies are before-and-after comparisons in years when deaths were falling anyway, and the Nigerian randomised test found no further fall from the full system once oximetry was in, so internal validity is {{row:internal_validity_adj}}; the effect carries to Nigerian hospitals today at {{row:external_validity_adj}}. Then the share of the gain no one else would bring to these hospitals ({{row:counterfactual_adj}}), the charity's share of the resources beside the hospitals' own staff time and power ({{row:attribution_share}}), the share of children who get the care as studied ({{row:implementation_adj}}), and the wait from the gift, about {{row:delay_years}} years, discounted.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Missing data**: no charity runs this yet, so the result carries the site's missing-data discount ({{row:missing_data_adj}}).

### What drives the result

- the site's missing-data discount, a slider;
- how many children with pneumonia an equipped hospital admits ({{range:pneumonia_admissions_per_hospital_year}} a year) and what equipping one costs ({{range:cost_per_hospital}});
- the fall in pneumonia deaths an oxygen system brings ({{range:mortality_reduction}}) and how far the studies measured it ({{range:internal_validity_adj}});
- the years of use left in the equipment after the charity's budget ends ({{range:years_in_use_after_budget}});
- how many other children on the ward oxygen saves per child with pneumonia ({{range:indirect_deaths_ratio}}).

About a fifth of draws are zero: the charity closes in its first two years.

### Biggest uncertainties

- **The effect.** Every study that found oxygen systems lowering pneumonia deaths compared hospitals before and after; deaths were falling in those years for other reasons (pneumococcal vaccine reached Nigeria in 2014-2016). The one randomised design, in Nigeria, found that pulse oximetry alone came with about half as many pneumonia deaths and the full oxygen system added nothing measurable, though it was underpowered and ran through a recession. Uganda's 2024 randomised stepped trial of solar oxygen halved 48-hour deaths among children with low oxygen. The range is the meta-analysis's interval; how far its before-and-after designs overstate the effect is a separate adjustment.
- **How long the equipment lasts.** Three to five years after the Nigeria project, 72% of its concentrators still passed testing and oximetry still reached most children; before it, almost none of the hospitals' older concentrators worked. The model counts from none to three and a half years of full use after year five.
- **Other children and newborns.** Most hypoxaemic children on a ward don't have pneumonia; whether oxygen saves them is less studied. Newborns are left at no net effect: the Nigeria trial found a rise in newborn deaths with the full system against oximetry alone, unexplained.

### What isn't modelled

- Newborns treated with the same equipment, and adults or surgical patients drawing on the supply: in the side-effect share at no net effect (from a loss of 15% to a gain of 15%).
- Children with other illnesses and low blood oxygen: a judged ratio of deaths averted, not a study of each illness; about a third of the result at the best guess.
- The use of the equipment after year five: a judgment anchored on the Nigeria project's follow-up; about two fifths of the result.
- Savings to hospitals and families from oxygen cheaper than cylinders; deaths at home or before admission, which the programme doesn't reach; the pilot hospitals of year one. All left out; each would raise the result a little.

### How this model was checked

This model was built with the site's idea method and checked by independent audits.

- **Round 1** (full audit): 1 high, 6 medium, 12 low. The high: the children admitted with pneumonia per hospital had been read from a review's count dated to the wrong period; the trial's own tables give 80 a hospital a year, not 60. Mediums fixed: the baseline death rate now the trial's rate before the programme (6.1%, not 6.8% mixed with later periods); external validity set to 1, its three reasons belonging to the baseline, counterfactual and implementation rows; implementation measured against the studied period's coverage (0.9, not 0.8); the years of use after the budget re-anchored on a supported and an unsupported case; the other-illness ratio's high end widened to 2; the summary now says the result is mostly uncertainty. Lows fixed: sources for the age split and the unsupported anchor, the cost per hospital filed as a judgment, more reach anchors, the effect's range set to the meta-analysis interval, the cost-per-patient context and the oxygen price in the gaps corrected. Left: the wait within the budget stays an estimate (a formula would need typed constants), and the programme share keeps a size anchor only. The result moved from 0.54 to 0.78 years per 1,000 dollars.
- **Round 2** (scoped verification): all seven highs and mediums resolved, no new ones; 7 lows. Wording lows fixed afterwards without changing any value (the gaps note's range, the summary's uncertainty sentence, the unsupported anchor's arithmetic, the baseline's vaccine note, a missing source).

### Sources

- Lam et al. (2021), [Oxygen systems strengthening for childhood pneumonia: systematic review and meta-analysis](https://doi.org/10.1136/bmjgh-2021-007468), BMJ Global Health: pooled effect, per-study effects and per-facility costs.
- Graham et al. (2019), [Improved oxygen systems in 12 Nigerian secondary hospitals: stepped-wedge trial](https://doi.org/10.1371/journal.pmed.1002951), PLOS Medicine.
- Graham et al. (2019), [Hypoxaemia in hospitalised children and neonates in Nigeria](https://doi.org/10.1016/j.eclinm.2019.10.009), eClinicalMedicine.
- Graham et al. (2022), [Sustainability of the Nigerian oxygen system, 2018-2020](https://doi.org/10.1136/bmjgh-2022-009278), BMJ Global Health.
- Bakare et al. (2019), [oxygen and pulse oximetry in 12 Nigerian hospitals before the project](https://doi.org/10.1093/inthealth/ihz009), International Health.
- Duke et al. (2008), [Improved oxygen systems for childhood pneumonia in Papua New Guinea](https://doi.org/10.1016/s0140-6736(08)61164-2), The Lancet; Duke et al. (2020), [solar oxygen in 38 Papua New Guinean facilities](https://doi.org/10.1136/archdischild-2020-320107), Archives of Disease in Childhood.
- Conradi et al. (2024), [solar-powered oxygen in Ugandan health facilities: stepped-wedge trial](https://doi.org/10.1016/s0140-6736(23)02502-3), The Lancet.
- Maitland et al. (2021), [COAST trial of oxygen for children with severe pneumonia](https://doi.org/10.1007/s00134-021-06385-3), Intensive Care Medicine.
- Clinton Health Access Initiative (2017), [A government-led approach to accessing oxygen in Nigeria](https://www.clintonhealthaccess.org/blog/government-led-approach-accessing-oxygen-nigeria/).
- UNICEF Nigeria (2019), [Nigeria contributes highest number to global pneumonia child deaths](https://www.unicef.org/nigeria/press-releases/nigeria-contributes-highest-number-global-pneumonia-child-deaths).
