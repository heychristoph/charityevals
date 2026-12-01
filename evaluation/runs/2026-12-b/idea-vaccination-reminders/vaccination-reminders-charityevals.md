### Summary

This is an idea, not a charity. An incubator's 2023 idea list proposes a new charity sending SMS and voice reminders to caregivers so more children complete their routine vaccinations, in Angola. This model fills it in as a charity that enrols caregivers with a phone at their child's first vaccination visit and reminds them before each later dose: the second and third pentavalent and pneumococcal doses, the second rotavirus dose and measles. Counting a dollar as part of the new charity's first five years, with the shared chance that a new organisation succeeds, it comes to about **{{result}} years of healthy life per 1,000 dollars**. The effect of reminders is well studied in other countries; how many children a new charity would enrol in Angola, and how many of them would die of these diseases without the later doses, are judgments.

### What the idea is

Angola vaccinates few of its children. In 2022, 63% of one-year-olds had the first dose of the pentavalent (DTP-containing) vaccine, given at six weeks, but only 48% the third and 50% the first measles dose (WHO and UNICEF estimates); in the 2015-16 household survey, 31% of children aged 12 to 23 months had all their basic vaccinations. Many children who start drop out. Reminder messages to caregivers before each dose is due are one way to keep them coming.

The model's version: a new charity agrees with the national immunisation programme to enrol children at their first vaccination visit, with the caregiver's phone number, and sends SMS and recorded voice messages (about four in ten women in Angola cannot read) in Portuguese and the main local languages before each later dose, with a recall when a dose is missed. The incubator's own write-up of the idea was not read for this model, so the version is the one the evidence supports best, named as ours. Enrolling at birth, to also raise the first dose, is left out.

No other organisation was found sending vaccination reminders in Angola, so the model takes nothing out for others' work. Reminder programmes run elsewhere (a digital registry with SMS reminders across Sindh, Pakistan; SMS pilots in Nigeria; voice messages for mothers in Ghana).

### How the impact would happen

A caregiver who gets a message before a dose is due is more likely to bring the child, and to bring the child on time. Trials and reviews in low- and middle-income countries find that reminders raise coverage by about a tenth. Each extra child who completes the doses is protected against pneumococcal pneumonia and meningitis, rotavirus diarrhoea, pertussis, Hib and measles, which kill many young children in Angola. The government and Gavi supply the vaccines for the extra doses, so they share the credit.

### How the model works

- **What a dollar is**: a dollar of the new charity's budget over its first five years (the site's shared span for ideas). Year one costs the shared first-year budget of an incubated charity, with a pilot in a few clinics; later years the shared fixed costs plus the cost of enrolling and reminding each child ({{row:enrolment_cost_per_child}}), growing into full size. That is about {{row:cost_total}} in all.
- **Reach**: in a full-size year the charity enrols {{row:share_cohort_enrolled}} of Angola's {{row:births_per_year}} births a year, about {{row:enrolled_per_year}} children; the first year enrols a little, the later years grow as the budget does. A running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average, so the model counts about {{row:people_reached}} children enrolled, at about {{row:cost_per_person}} each.
- **Effect**: of the children who come to the first visit, about {{row:baseline_completion}} would complete the later doses anyway; reminders raise that by the shared pooled effect, about {{row:completion_gain}} more of the children enrolled. Each extra child avoids part of the risk of dying of these diseases before five: under-five mortality ({{row:u5_mortality}}) times the share of child deaths from the six main vaccine-preventable pathogens ({{row:vpd_share}}), raised to an unvaccinated child's risk and lowered for an enrolled child with a phone, times the share of that risk the later doses avert ({{row:mortality_reduction}}), for the deaths that come after the doses are given ({{row:share_averted_after_doses}}), plus the deaths these diseases bring on indirectly (the site's shared figure). That is about {{row:deaths_averted_per_person}} deaths averted per child enrolled.
- **Adjustments**: doubts about the trials and their carrying over to Angola at scale ({{row:evidence_adj}} together); the share of the extra doses that wouldn't have come later anyway ({{row:counterfactual_adj}}); the charity's share of the resources behind the extra doses, against the vaccines' cost ({{row:attribution_share}}); the share of caregivers who get the messages as in the trials ({{row:implementation_adj}}); the wait from the gift to the deaths averted, discounted ({{row:wait_discount}}); and the site's missing-data discount, since nothing here is measured for this charity.
- **Success**: the shared chance that a new organisation succeeds, in two parts. The new charity keeps going past its first two years with the shared chance of {{row:organisation_success}}, drawn as one event; a running charity reaches {{row:scale_share_if_running}} of the hoped-for scale on average. A charity that closes spends part of its budget first, so the success step is {{row:success_adj}}.
- **Value**: deaths of children under five at the site's value of a death, plus illness averted ({{row:morbidity_value_ratio}} of the deaths' value) and GiveWell's other shared supplementary shares for vaccines (treatment costs, herd protection, earlier vaccination, other vaccines at the same visits), about {{row:unmodelled_benefits_adj}} of the deaths' value together.

### What drives the result

- the site's missing-data discount and the value of a child's life (shared);
- how much reminders raise completion (the shared pooled effect);
- the share of Angola's births a new charity enrols;
- how much of a child's risk the later doses avert, and the diseases' share of child deaths in Angola;
- how well the trials' effect carries to Angola at scale.

About one draw in five of the simulation is zero: the new charity closes.

### Biggest uncertainties

- **The effect at scale.** The pooled effect comes from trials with a few hundred caregivers each, with high heterogeneity (though the review that tested for publication bias found none); effects were largest where coverage was lowest, as in Angola, but low literacy, shared phones and vaccine stockouts can blunt them.
- **Deaths per extra child.** No Angolan estimate of deaths averted per extra vaccinated child was found; the model builds it from global cause-of-death estimates and vaccine efficacies, and Angola's under-five mortality itself (69 per 1,000 in the UN's 2022 estimates, with a wide uncertainty interval) is uncertain.
- **Reach.** How many clinics a new charity can work in, and how many caregivers have a phone, is a guess anchored on one large programme in Pakistan run with the government.

### What isn't modelled

- **First doses.** Enrolling at birth in maternity wards (46% of births in 2015-16) could also raise the first dose; the model enrols at the first vaccination visit only.
- **Later-life income** of children protected, for which the site has no shared figure for vaccines.
- **The clinics' staff time** for the extra doses; only the vaccines count as others' resources.
- **Founders' and funders' alternatives** are not subtracted, as for every charity on the site; the founders' forgone pay is counted as part of the cost when credit by share of resources is on.
- **Children enrolled after the five years counted**: reach bought after the budget ends is not counted.
- GiveWell's supplementary shares for vaccines carry several effects as one catch-all share (listed in the model's gaps).

### How this model was checked

Preflight passes. An independent audit (audit-cea, idea models) found in its first round no high and six medium findings: an older UN estimate of under-five mortality (now the edition of January 2023, 69 per 1,000), a risk ratio that didn't tell zero-dose children from those with the first doses and counted deaths before the later doses are given (both fixed, with a new shared figure for the first doses), two facts describing the diseases differently (relabelled), programme costs charged at the full hoped-for reach while reach was cut (now scaled together), a counterfactual cut for catch-up that the at-scale trial doesn't support (0.75 to 0.85) and a publication-bias cut the review it cited had tested against (0.8 to 0.9). Of its eleven lows, ten were fixed (sources for the schedule, timing and vaccine costs, the attribution share's basis, the reach's reference class, wording); the idea's source link stays at the incubator's home page. A second round confirmed the six fixes and found two mediums, both text: the write-up still named publication bias, and the mortality fact and write-up cited a revision published after the model's date; both were fixed, with six lows (the risk ratio's timing, the share of deaths that come after the later doses now 86%, labels and a title). A third round confirmed both fixed and found no high or medium finding; its value-preserving lows (wording, source notes) were fixed, and one is listed: the first doses' term of the risk ratio isn't adjusted for deaths before those doses (about −1% if it were).

### Sources

- Eze et al. (2021), [SMS reminders and childhood immunisation in low- and middle-income countries](https://doi.org/10.1136/bmjgh-2021-005035), BMJ Global Health; Mekonnen et al. (2019), [text message reminders and childhood vaccination](https://doi.org/10.1186/s13643-019-1054-0), Systematic Reviews: the effect of reminders.
- Ekhaguere et al. (2019), [automated phone call and SMS reminders, Nigeria](https://doi.org/10.1136/bmjgh-2018-001232); Gibson et al. (2017), [SMS reminders and incentives, Kenya](https://doi.org/10.1016/S2214-109X(17)30072-4); Kazi et al. (2018), [SMS reminders, Pakistan](https://doi.org/10.2196/publichealth.7026): trials.
- WHO/UNICEF estimates of national immunization coverage, [Angola](https://ghoapi.azureedge.net/api/WHS4_100?$filter=SpatialDim%20eq%20'AGO'); Angola [IIMS 2015-16](https://dhsprogram.com/pubs/pdf/SR238/SR238.pdf): coverage, child mortality, phones and literacy.
- Frenkel (2021), [the burden of vaccine-preventable diseases in children under five](https://doi.org/10.2500/aap.2021.42.210065); Wahl et al. (2018), [pneumococcus and Hib](https://doi.org/10.1016/s2214-109x(18)30247-x); Troeger et al. (2018), [rotavirus](https://doi.org/10.1001/jamapediatrics.2018.1960); Perin et al. (2021), [causes of under-five deaths](https://doi.org/10.1016/s2352-4642(21)00311-4): the diseases' share of child deaths.
- Chandir et al. (2018), [Zindagi Mehfooz, Sindh](https://doi.org/10.2196/11770): reach of a reminder programme; Brown and Oluwatosin (2017), [cost of reminder calls, Nigeria](https://doi.org/10.1186/s12913-017-2639-8); LeFevre et al. (2018), [costs of an SMS programme, South Africa](https://doi.org/10.2196/mhealth.8185): costs.
- Obi-Jeff et al. (2022), [SMS reminders in Kebbi State, Nigeria](https://doi.org/10.1186/s12889-022-14822-1): barriers at scale.
