### Summary

Evidence Action helps governments in Africa and South Asia run cheap health programmes that trials have shown to work, at the scale of whole countries. Our model of its five programmes in 2025, {{row:program_spend}} of its {{row:program_expenses}} of programme spending, gives **{{result}} years of healthy life per 1,000 dollars**. About four fifths of that comes from deworming's effect on children's later earnings, which rests on one Kenyan trial in children far more heavily infected than those treated today; how much of that effect is real, and how much of it survives today's light infections, are judgments that move the result several-fold either way.

### What the charity does

The audited accounts for 2025 split programme spending into four lines; we model every line but the Accelerator:

- **Nutrition** ({{row:nutrition_spend}}): **Deworm the World** gives technical assistance to governments' school deworming days in India (146.8 million children in the three states it still fully supports, which are to run the programme alone by 2027), Pakistan, Kenya, Nigeria, Malawi and Tanzania: 183 million children in 2025, by its count. **Equal Vitamin Access** supports weekly iron and folic acid tablets at school: 26 million Indian children given every recommended dose in five states, and 1.3 million adolescent girls in Malawi. We take {{row:dw_share_of_nutrition}} of the line as deworming, a judgment, as the accounts don't split it.
- **Safe Water** ({{row:safe_water_spend}}): **chlorine dispensers** at water points, reaching 7.5 million people with access in Kenya, Uganda and Malawi in 2025, and **in-line chlorination** of piped village water, mostly technical support to Indian states. In 2025 and early 2026 the charity found, through an independent survey, that far fewer people chlorinate their water than its own monitoring had shown, and it is closing its dispensers in Malawi and about half of those in Kenya and Uganda.
- **Maternal Neonatal Child Health** ({{row:mnch_spend}}): **Syphilis-Free Start** helps ministries of health in Liberia, Cameroon, Zambia and Côte d'Ivoire screen pregnant women with dual HIV/syphilis tests and treat those who test positive: over a million women screened in 2025.
- **Accelerator** (3.7 million dollars, 9% of programme spending, not modelled): pilots of new programmes (reading glasses, prenatal vitamins, school-age malaria prevention, water vouchers) with no outcome data yet.

### How the impact happens

Deworming removes intestinal worms that sap children's growth and energy; a Kenyan trial that followed dewormed children for twenty years found 14% higher adult consumption. Weekly iron cuts anaemia, which tires children and, in anaemic children, lowers IQ. Chlorinated drinking water prevents diarrhoea and, across randomised trials, cuts deaths of children under five by about a quarter. Treating syphilis in pregnancy prevents stillbirths and newborn deaths.

### How the model works

Each programme is a branch with its own reach, effect and adjustments, summed into one total:

- **Deworming**: the trial's consumption gain, spread over the two to three extra years of treatment that caused it, scaled by today's worm burden against the trial's ({{row:dw_worm_burden_adj}}: Busia in 1998 had 92% of pupils infected and 37% heavily, against mostly light infections in a few to a quarter of children where the charity works now), lasting a working life at the site's shared figures, discounted, and shared within the household. We trust {{row:dw_internal_validity}} of the trial's gain, since reviews of mass deworming find little short-run effect on weight, haemoglobin or schooling.
- **Iron**: anaemia averted, from the survey's anaemia rates among Indian school children and adolescents and the 49% fall in anaemia in trials of weekly iron, in healthy years at the GBD disability weights; plus a small, discounted effect on later earnings through IQ.
- **Dispensers and in-line chlorination**: under-five deaths averted, from the trials' all-cause effect, scaled by the share of people whose water actually holds chlorine against the trials' own take-up ({{row:dsw_use_share}} for dispensers in 2025, by the independent survey); older people's deaths at the site's shared share of that value.
- **Syphilis**: stillbirths and newborn deaths averted among the women with active syphilis who are treated in time, at the site's shared figures for syphilis's harms and treatment's effect.

Then each branch asks what would have happened anyway, and what share of the cost behind the work was the charity's: governments deliver the deworming, iron and screening and buy most of the tablets and tests, so the charity gets its share of the cost of the work that depends on it ({{row:dw_attribution_share}} for deworming, after {{row:dw_counterfactual_adj}} of the treatments are taken to depend on its support). Management and fundraising are spread over the programmes. The charity holds about four years of spending in cash and investments, mostly multi-year grants; that wait is discounted at the shared rate, and the interest the funds earn meanwhile is added back. In-line chlorination (no count of people served), syphilis screening (effects from observational studies) and iron's effect on earnings take the missing-data step.

### What drives the result

The deworming branch, through four judgments: today's worm burden against the trial's, how far the trial's income gain is real, how many treatments depend on the charity's support, and what governments spend alongside it. At the ends of their ranges the result moves from a third to two and a half times its central value each. The shared discount rate and the value of a healthy year against a doubled income move it as much. The water and syphilis branches matter less, and the dispenser branch is low because so few people with access chlorinate.

### Biggest uncertainties

- Whether deworming's long-run income effect replicates: it rests on one trial, and short-run reviews disagree.
- How the effect scales with infection: we scale it in proportion to the burden, so after a decade of national deworming days most of the trial's benefit is gone; if the benefit comes mostly from the few remaining heavy infections, or is larger at low burden than proportional, the result moves.
- What would happen without the charity: India's programme is ten years old and the charity is leaving it.
- The split of the Nutrition and Safe Water lines between their programmes, which the accounts don't give.

### What isn't modelled

The Accelerator's pilots; deworming's effects on anaemia and school attendance (they count only through income); dual tests finding more HIV in pregnancy; prevalence surveys letting governments stop treating where worms are gone. Smaller harms (stomach upsets from iron; money tied up in dispenser areas being closed) are in a net share of the modelled value.

### How this model was checked

The model passed the site's mechanical checks (preflight and every invariant of the normalization rules, scripts/audit-model.ts). The independent audit by a separate reviewer, the usual next step, could not be run in this build; the model should get one before it is published.

### Sources

- Evidence Action, [audited consolidated financial statements 2025](https://assets.evidenceaction.org/web/uploads/Financial-Documents/Evidence-Action-2025-Consolidated-FS.pdf) and [Form 990 for 2025](https://assets.evidenceaction.org/web/uploads/Financial-Documents/2025-EA-Form-990-PD.pdf).
- Evidence Action, [2025 in review](https://www.evidenceaction.org/2025-in-review), [Deworm the World](https://evidenceaction.org/dewormtheworld), [Equal Vitamin Access](https://www.evidenceaction.org/programs/equal-vitamin-access), [Syphilis-Free Start](https://www.evidenceaction.org/maternal-syphilis).
- Evidence Action, [reducing dispensers in Kenya](https://www.evidenceaction.org/insights/were-reducing-our-chlorine-dispenser-program-in-kenya-heres-why-2) (June 2025) and [an update on dispensers in Uganda and Malawi](https://www.evidenceaction.org/insights/following-the-evidence-even-when-its-hard-an-update-on-chlorine-dispensers-in-uganda-and-malawi) (March 2026); [lessons from Zambia's syphilis scale-up](https://www.evidenceaction.org/insights/closing-the-last-mile-gap-in-maternal-syphilis-lessons-from-zambias-national-scale-up) (February 2026).
- Hamory et al. 2021, [Twenty-year economic impacts of deworming](https://doi.org/10.1073/pnas.2023185118), PNAS; Miguel and Kremer 2004, [Worms](https://doi.org/10.1111/j.1468-0262.2004.00481.x), Econometrica; Campbell et al. 2023, [worm prevalence in Chhattisgarh and Himachal Pradesh](https://doi.org/10.4269/ajtmh.23-0072); Montresor et al. 2009, [cost of school deworming](https://doi.org/10.1016/j.trstmh.2009.10.007).
- Kremer et al. 2022, [Water treatment and child mortality: a meta-analysis](https://www.nber.org/papers/w30835); Crider et al. 2023, [adoption of chlorination](https://doi.org/10.1289/EHP10839); Lowe et al. 2026, [in-line chlorination in Odisha](https://doi.org/10.1371/journal.pwat.0000440).
- De-Regil et al. 2011, [intermittent iron supplementation in children](https://doi.org/10.1002/14651858.CD009085.pub2), Cochrane; Low et al. 2013, [daily iron in school-age children](https://doi.org/10.1503/cmaj.130628), CMAJ.
