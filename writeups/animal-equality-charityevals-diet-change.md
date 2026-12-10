### Summary

Animal Equality's Love Veg programme gives away a plant-based cookbook and recipes on its websites in its eight countries. We model it for 2025 against the meals its readers stop eating. The result is **{{result}} years of healthy life per $1,000**. Each cookbook reader is credited the small pooled effect of randomised persuasion trials, for the months the change lasts; each other website visit a small fraction of a meal. More than half the result comes from the side effects of eating fewer animal products (emissions avoided, eaters' health and land returned to nature) rather than from the animals spared.

### What the charity does

In 2025 the cookbook was downloaded {{row:kit_downloads}} times and the Love Veg sites had more than a million visits; Love Veg has some 307,000 newsletter subscribers and ran 52 cooking workshops in Mexico. Animal Equality also works on food policy: Mexico's dietary guidelines, Colima's 2026 law favouring legumes in state food purchasing, and plant-based school menus in Spain.

### How the impact happens

A reader who asks for a cookbook eats somewhat fewer animal products for a while. Each meal not eaten lowers production by a little less than one meal (the site's production response), sparing the fish, chickens and pigs behind the site's figure for a replaced meal, and avoids the meal's emissions, its health effects and the land it needs.

### How the model works

The cost is Love Veg's share ({{row:line_share}}, a shared judgment read by every model of Animal Equality) of the network's 2025 programme spending, with management and fundraising spread over it: about {{row:cost_total}}. The cookbook branch multiplies the downloads by the pooled effect of 112 randomised persuasion interventions (a shared figure, in standard deviations), the spread of animal-product meals a week among readers ({{row:kit_sd_meals_per_week}} meals, a judgment) and the years the change lasts ({{row:kit_years_lasting}}). The website branch counts the visits beyond the downloads at {{row:web_meals_per_visit}} meals each. Each branch takes its own evidence, counterfactual and delivery steps and the missing-data step. The replaced meal is the site's figure times the readers' meal mix ({{row:meal_mix_vs_reference}}: {{row:us_reader_share}} of readers in the US at the site's US ratio, {{row:us_meal_mix}}, the rest at the reference meal). Emissions, health and land use read the site's shared US figures as stand-ins. The year's downloads and visits are set against the year's cost: more money buys more of the same at about the same price, so the result is a unit cost and takes no next-dollar step.

### What drives the result

The value you put on a species kept from extinction moves the result most, through the land spared. Then how long a reader's change lasts, the missing-data step, the size of the trials' effect and the shared health effect of eating less meat.

### Biggest uncertainties

- Whether the trials' small, short-lived effect holds for a downloaded cookbook, and how long it lasts.
- How many readers would have changed anyway with other free guides.
- Where the readers are: US figures stand in for Mexico's, Brazil's and India's food.

### What isn't modelled

The newsletter, the workshops and the food-policy work are a catch-all share; so is readers swapping beef for chicken or eggs, which spares fewer animals or none. Education talks, iAnimal virtual reality, general media and rescues are modelled separately ([other programmes](/animal-equality/animal-equality-charityevals-other-programmes)).

### How this model was checked

The model passes the mechanical checks (scripts/preflight.ts, the lint, invariant and simulation checks). Three coincidental matches with unrelated shared facts are waived in src/engine/normalization-waivers.json. Preflight leaves one medium open: the site's US meal ratio (docs/normalization.md, diet change) is typed into this model as a labelled judgment; a proposal to make it one shared fact is filed.

Round 1 of the independent audit (audit-cea, December 2026) found 1 high and 4 low issues. The result was 0.00033 years of healthy life per $1,000 then. All were fixed:

- **High.** The model counts a year's downloads and visits against that year's cost, which is a unit cost. It no longer takes the charity's next-dollar step, which about doubled the result.
- **Lows.**
  - The evidence step no longer gives the missing-data step's reason.
  - The readers' meal mix is built from the site's US ratio and a judged US share of readers.
  - The website quote uses the report's own wording.
  - This section was updated.

Round 2 of the audit (December 2026) confirmed these fixes, checked the waivers and found 2 medium and 1 low issue. All were fixed without changing a value:

- **Medium.** This section described the US meal ratio by comparison with other models; it now cites the site's rule.
- **Medium.** The filed proposal for a shared US meal ratio listed the models that type it; it now says how to find them.
- **Low.** The model's source link is now its own page.

Round 3 verifies these fixes.

### Sources

- [Animal Equality, 2025 Annual Impact Report](https://animalequality.org/2025-annual-impact-report/)
- [Animal Equality, audited financial statements 2025 (US)](https://animalequality.org/app/uploads/2026/08/Animal-Equality-2025-Financial-statements.pdf)
- [Animal Equality, Form 990 for 2025](https://projects.propublica.org/nonprofits/organizations/472420444)
- [Green, Smith and Mathur (2025), Meaningfully reducing consumption of meat and animal products is an unsolved problem: a meta-analysis, Appetite](https://doi.org/10.1016/j.appet.2025.108233)
- [Faunalytics (2014), Study of current and former vegetarians and vegans](https://faunalytics.org/a-summary-of-faunalytics-study-of-current-and-former-vegetarians-and-vegans/)
