### Summary

Fortify Health helps flour mills in India add iron to the wheat flour they sell, paying for the iron premix, the dosing machines and the training. The Happier Lives Institute (HLI) estimates the next three years of its open-market programme at 21.65 WELLBYs per $1,000 (HLI's own figure, "22 WBp1k"); on our scale that is **{{result}} years of healthy life per $1,000**.

HLI calls its report a "shallow exploration" and rates both its evidence and the depth of its analysis as low. It counts two wellbeing effects: anaemic people feel better while they eat fortified flour, and children whose mothers ate it while pregnant grow up a little less anxious and depressed. It counts no deaths averted.

### What the charity does

Fortify Health works with wheat flour mills (about 100 by late 2024, some 2% of India's mills). It gives them the micronutrient premix and microdosers, trains staff and tests the flour; the mills sell the fortified flour on the open market at the usual price. It also supports government and institutional programmes such as school meals, which HLI's estimate leaves out, costs and effects both.

### How the impact happens

1. **People reached.** Fortify Health's production forecasts for July 2024 to June 2027, less 22% of flour wasted and 10% for mills that might have fortified anyway, at about 205 g of flour a day: 4.0 to 8.8 million people fed for a year, 6.25 million on average. HLI cuts the budget by 30%, since the programme's costs have come in under budget before.
2. **Less anaemia.** About 40% of the people fed are anaemic. A trials review (Field et al. 2021, the Cochrane review) finds iron-fortified flour may cut anaemia by 27%; HLI halves that for replicability (× 0.51). HLI puts the wellbeing cost of a year with anaemia at 0.049 standard deviations (from studies linking anaemia and depression, heavily discounted for reverse causation), or about 0.1 points of life satisfaction.
3. **Children exposed in the womb.** About 1.7% of the people fed are pregnant each year. A trial of 60 mg iron pills in pregnancy in China found the children 0.11 standard deviations less anxious and depressed at about age 12 (Zhu et al.); HLI turns that into about 3 WELLBYs per child, then scales it to fortification's 3.7 mg a day by the square root of the dose (× 0.25) and for replicability (× 0.51): 0.38 WELLBYs per pregnancy.
4. **Harm.** HLI takes 5% off for weak evidence that extra iron may harm people who aren't iron-deficient.

### How the model works

HLI's calculations sheet couldn't be opened for this import, so the model rebuilds the chain from the report's Tables 4 to 10, each input quoted on its row. Every figure the tables show reproduces. Two inputs carry more digits than the report prints, set to what the tables' own totals imply: the anaemic share (40.11%, printed 40.1%) and the share of people pregnant (1.713%, printed 1.71%). HLI's bottom line averages the three years' cost-effectiveness (the years get cheaper per person as the programme grows) rather than dividing total WELLBYs by total cost, which would give 23.4.

Our steps follow HLI's bottom line: the children's benefit, which comes years later, is discounted; a ×1 row records what HLI leaves out; and with credit by share of resources on, staff's forgone pay and the mills' own costs share the outcome. The site's conversion then turns WELLBYs into years of healthy life, counts the result at the share the site gives to results nobody has measured for this charity, and discounts it for the estimate's age.

### What drives the result

- **The in-utero effect.** It is more than half of HLI's WELLBYs and rests on one trial of high-dose pills with a borderline result (p = 0.054), scaled down 75% for dose by an assumed square-root curve.
- **How much anaemia costs in wellbeing.** HLI's 0.049 standard deviations comes from correlations heavily discounted by judgment.
- **Cost per person**, which falls from {{row:cost_per_person_2024}} to {{row:cost_per_person_2026}} over the three years in Fortify Health's forecasts.
- **The exchange rate between WELLBYs and healthy years** (Your values), and how much an unmeasured result counts.

### Where we differ from HLI

- **Exchange rate (changed for consistency):** every HLI model converts WELLBYs at the site's one rate (0.065 healthy years per WELLBY at the default, calibrated on depression). HLI compares charities with GiveDirectly's cash transfers, which implies about 0.575; the evaluator view converts at that rate.
- **Discounting:** the children's benefit comes years after the spending (we take its middle about {{row:inutero_benefit_delay_years}} years later, range {{range:inutero_benefit_delay_years}}), so it counts less at the shared discount rate. HLI doesn't discount.
- **Effects HLI leaves out** (deaths, a lasting gain for children anaemic now, iron deficiency without anaemia, earnings) get a row at ×1: reviews of fortification find almost no evidence on deaths or illness.
- **Staff pay and the mills' own costs:** with credit by share of resources, staff's forgone pay and the mills' own work count as contributions. Fortify Health pays for the premix and machines itself, so the mills' fortification is counted as Fortify Health's own delivery, not resources it mobilises.
- **Missing data:** the reach is mostly a forecast and the effects come from studies of other things than fortified flour's effect on wellbeing, so the whole result counts as not measured for this charity.

### Biggest uncertainties

Whether iron at fortification's dose has any effect on a child's later mental health; whether anaemia's link to depression is causal; whether Fortify Health's forecasts of production and cost hold as it grows; and how much flour the people reached actually eat. HLI expects cost-effectiveness to rise if costs keep falling (37 or 39 to 68 WELLBYs per $1,000 in its scenarios), which this model doesn't count.

### What isn't modelled

Fortify Health's government and institutional programmes; deaths averted; lasting benefits for children who are anaemic now; benefits for people iron-deficient but not anaemic; and any effect on malaria, schooling or earnings.

### Sources

- Happier Lives Institute, [Ironing out wellbeing: a shallow exploration into the wellbeing cost-effectiveness of fortifying wheat with iron](https://www.happierlivesinstitute.org/report/how-iron-fortification-impacts-happiness-a-charity-evaluation-of-fortify-health/) (November 2024), and its [PDF](https://www.happierlivesinstitute.org/wp-content/uploads/2025/11/HLI-Fortifying-wheat-with-iron-Fortify-Health.pdf), Tables 4 to 10.
- Field et al. (2021), Cochrane review of wheat flour fortification with iron.
- Zhu et al. (2022), [14-year follow-up of a trial of antenatal micronutrient supplementation](https://doi.org/10.1016/j.clnu.2022.12.001), Clinical Nutrition.
- Das et al. (2013), [Micronutrient fortification of food and its impact on woman and child health](https://doi.org/10.1186/2046-4053-2-67), Systematic Reviews.
- [Fortify Health](https://www.fortifyhealth.global).
