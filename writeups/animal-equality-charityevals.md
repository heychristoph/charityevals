### Summary

Animal Equality is an international farmed-animal protection group, founded in Spain in 2006, with national organisations in the US, the UK, Germany, Italy, Spain, Mexico, Brazil and India. Its corporate campaigns press food companies to take hens and sows out of cages and crates, backed by its undercover investigations. We model these campaigns for 2025 across the whole network. The result is **{{result}} years of healthy life per $1,000**. Most of it comes from US hens leaving cages under pledges that the US groups jointly hold companies to, at Animal Equality's shared part of that credit; the rest from the switches at companies it pressed in its other countries, and a little from sows under new gestation-crate policies. What the switches cost egg buyers and the cage-free hens' extra feed take about a quarter off the gain.

### What the charity does

In 2025 Animal Equality ran a year-long campaign against Ahold Delhaize (Food Lion, Stop & Shop, Giant, Hannaford), which ended in March 2026 with a renewed cage-free commitment covering 5 to 7 million hens and a commitment on thousands of breeding sows by 2028. It pressed Aldi and Marriott in several countries, a US hotel chain with the Open Wing Alliance, Denny's and IHOP on gestation crates, and Accor's hotels in the Americas on male chicks. Outside the US it monitors retailers' cage-free progress (Mercadona in Spain, hotel groups in India) and campaigns with companies in Mexico and Brazil. Its US return reports 15 investigations in the year, which feed both the campaigns and the legal work.

### How the impact happens

A campaign moves hens out of cages sooner than the company would have moved them. We count the hens that left cages in the year under pledges, the share of them that wouldn't have moved yet without the pressure (the site's figure for holding companies to pledges already made), and the years a won pledge counts (the site's one figure). Each hen-year out of a cage counts the site's shared suffering-adjusted days for a battery or an enriched cage. Animal Equality is credited only its share: for the US, its row in the site's shared split of US cage-free credit, so the groups' credits add to at most the whole; elsewhere, a judged share among the groups pressing the same companies.

### How the model works

The cost is the corporate campaigns' share ({{row:line_share}}, a shared judgment that every model of Animal Equality reads, so the lines add up) of the network's 2025 programme spending, with management and fundraising spread over it: about {{row:cost_total}}. The network publishes no consolidated accounts, so the total adds the US organisation's audited accounts to the UK, German, Italian and Spanish organisations' own reports (Spain's and Italy's are 2024 accounts carried to 2025), takes off once the US grants to the European organisations (Europe's Schedule F figure scaled to the audited grant total, since part of it is the US organisation's own spending there), and adds a judged amount for Mexico, Brazil and India beyond the US grants.

There are three branches. The US branch takes the year's US switches under pledges ({{row:us_hens_switched}} hens: the year's rise in USDA's count of US cage-free hens, a shared figure, less the share in states whose cage-free sales laws would have moved them anyway), Animal Equality's shared part of the US credit ({{row:us_attribution_share_shared}}) and the site's share brought forward by the pressure ({{row:us_counterfactual_adj}}). The international branch takes a judged {{row:intl_hens_switched}} hens at the companies it pressed outside the US, at {{row:intl_attribution_share_shared}} of the credit. The pig branch takes the sows under the new policies ({{row:pig_sows}}), the share still crated, and a judged share of pig pledges kept ({{row:pig_implementation_adj}}), since the site has no shared record for pig pledges; as for any new pledge, the part later accountability work will be credited with comes off ({{row:pig_counterfactual_adj}} is left). Switches that law rather than a company drove (Germany's colony-cage phase-out, US state sales laws, Proposition 12 pork) are left out of every branch. Each branch takes the missing-data step. Compliance costs (the shared extra cost of a cage-free hen-year, valued as money lost by the people who pay: US, European or middle-income shoppers, each at their own consumption), the extra emissions, and the shared egg-market side effects come off. The year counts at the charity's next-dollar figure, {{row:marginal_vs_past_average}}. Other wins without a count (male chicks at Accor, foie gras and horse-slaughter pressure) are a catch-all of {{row:other_wins_share}}.

### What drives the result

The result moves most with the weight on a chicken's suffering against a person's and the suffering a caged hen is spared, both shared across the site; then with how many of the year's switches the pressure brought forward, Animal Equality's share of the US credit, the missing-data step and the years a won pledge counts. The US branch carries about seven tenths of the result.

### Biggest uncertainties

- How many of the year's US switches the groups' pressure brought forward, and Animal Equality's part of it; nobody measures either.
- How many hens left cages at the companies it pressed outside the US: it publishes no count.
- The network's spending outside the US, and how it splits between campaigns, laws and outreach.

### What isn't modelled

Investigations' effects beyond the campaigns (on public attitudes, prosecutions and suppliers dropped) are left out here. Where they feed laws they are in our model of Animal Equality's legal work; what their viewers and readers then eat is in the media branch of our model of its [other programmes](/animal-equality/animal-equality-charityevals-other-programmes). Backlash from disruptive protests is left out. The sows' compliance cost has no shared figure and is not counted, which flatters the small pig branch a little. Education, the iAnimal virtual-reality programme, media and rescues are modelled separately in that model.

### How this model was checked

The model passes the mechanical checks (scripts/preflight.ts, the lint, invariant and simulation checks). One medium lint finding stays open. The canonical implementation row is only an average, and the hen branches count switches already made, so the site's rate of pledges kept doesn't apply to them. Round 1 of the audit checked this and found it a false positive.

Round 1 of the independent audit (audit-cea, December 2026) found 1 high, 1 medium and 6 low issues. The result was 0.0015 years of healthy life per $1,000 then. All were fixed:

- **High.** The charity's other programmes (education, iAnimal, general media and rescues) had no model. They now have [their own](/animal-equality/animal-equality-charityevals-other-programmes), which the charity's spending line points to.
- **Medium.** The US switch count took no share off for hens that state cage-free sales laws would have moved anyway. It is now the year's rise in USDA's cage-free count, a new shared fact, times the site's pledge share (77%).
- **Lows.**
  - European egg buyers are now valued at European consumption.
  - The US grants to Europe are now Schedule F's figure scaled to the audited grant total, which moves all four models of Animal Equality by about 1%.
  - The pig policies take the new-pledge recipe for later accountability.
  - The Humane League's count is quoted as theirs ("around the globe").
  - Switches that law drove (Germany's colony-cage phase-out) are named as left out.
  - This section was updated.

Together, the round's fixes lowered the result by about a seventh (0.0015 → 0.0013). That includes the larger US base, the lows and a 1% higher cost.

Round 2 of the audit (December 2026) confirmed these fixes and found 1 high and 1 low issue. Both were fixed:

- **High.** The new shared USDA count of US cage-free hens added in 2025 was still typed as a copy in another model of the US cage-free pool. That model now reads the shared fact, with the same value, and the fact's note says that each reader applies its own pledge-stage step. This model's result did not change.
- **Low.** This section now credits the round's fixes together for the fall in the result.

Also changed, without a value change: the other programmes' model now counts what viewers and readers of the investigations eat (its media branch), so this model's note on the investigations' wider effects points there.

Round 3 verifies these fixes.

### Sources

- [Animal Equality, audited financial statements 2025 (US)](https://animalequality.org/app/uploads/2026/08/Animal-Equality-2025-Financial-statements.pdf)
- [Animal Equality, Form 990 for 2025](https://projects.propublica.org/nonprofits/organizations/472420444)
- [Animal Equality, 2025 Annual Impact Report](https://animalequality.org/2025-annual-impact-report/)
- [Animal Equality, Ahold Delhaize agreement (3 March 2026)](https://animalequality.org/news/2026/03/03/campaign-ends-as-ahold-delhaize-agrees-to-improving-standards-for-animals/)
- [Animal Equality Germany, Wirkungsbericht 2025](https://animalequality.de/app/uploads/2026/07/Wirkungsbericht-AnimalEquality-2025.pdf)
- [Animal Equality Italia, Bilancio Sociale 2024](https://animalequality.it/app/uploads/2025/06/Bilancio_Sociale_2024_Animal_Equality.pdf)
- [Fundación Igualdad Animal, Memoria social 2024](https://igualdadanimal.org/app/uploads/2025/09/fundacion-igualdad-animal-memoria-social-2024.pdf)
- [The Humane League, 2025 Annual Report](https://act.thehumaneleague.org/annual-report-2025)
