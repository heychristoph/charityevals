### Summary

The Resiliency Law Center, a small Puerto Rico non-profit law center that grew out of work at the University of Puerto Rico School of Law, gives free legal help and training to low-income communities, families, small businesses and nonprofits. This model counts that part of its work, which we judge at {{row:legal_share}} of its budget; its climate and energy advocacy is in [its other model](/resiliency-law-center/resiliency-law-center-charityevals). Each household's gain is valued as money in hand on the site's scale for Puerto Rican incomes. That comes to **{{result}} years of healthy life per $1,000**. It is mostly uncertainty: the center counts people served, not what they gained, so what a matter is worth to a household is our judgment.

### What the charity does

Its 2025 annual report counts 145 people served directly by its legal services, plus 22 nonprofits and 88 micro-entrepreneurs helped with compliance and organisation. The matters include house titles (many Puerto Rican families hold their homes without formal title, which blocks disaster aid that needs proof of ownership), FEMA, HUD and insurance claims and appeals, incorporating nonprofits and registering them for federal grants, and putting small businesses in order. Its training is a certification for community leaders (40 people, 18 workshops, with tests before and after) and community workshops with more than 500 attendances. Law students work with the staff.

### How the impact happens

- **Legal help.** About {{row:legal_clients}} clients a year ({{range:legal_clients}}, depending on how many of the nonprofits and small businesses are among the 145 people). Each matter that succeeds is worth {{row:legal_value_per_household}} to the household ({{range:legal_value_per_household}}), our judgment over the mix of titles, won claims, registrations and advice. {{row:implementation_adj}} of matters succeed ({{range:implementation_adj}}), since titles and appeals take years and many stall.
- **Training.** About {{row:train_participants}} different people a year ({{range:train_participants}}), each household gaining {{row:train_value_per_household}} ({{range:train_value_per_household}}) in knowledge of recovery funds, compliance and public hearings.

Each client or trainee stands for a household of {{row:household_size}} people. The households are poorer than the average Puerto Rican, at {{row:recipients_consumption_share}} of average consumption ({{range:recipients_consumption_share}}), so a dollar counts for more to them.

### How the model works

The gain is the log of the household's consumption with and without the value, the site's way of valuing money to people of different incomes. Puerto Rico's consumption per person is put on the US survey scale the site values US money on. The model then takes the share of clients who would not have found free help elsewhere, {{row:counterfactual_adj}} ({{range:counterfactual_adj}}), since Puerto Rico has other legal aid, but far less than the need. The staff get {{row:attribution_share_shared}} of the credit, the law students and the university's space the rest. The shared missing-data step applies, since nothing is measured. Benefits beyond money (security of tenure, students trained in community practice, nonprofits' stronger capacity) add {{row:unmodelled_benefits_adj}}.

### What drives the result

What a matter is worth to a household drives most of the range, then the shared missing-data step, the help clients would have got anyway, the share of matters that succeed and how poor the clients are.

### Biggest uncertainties

- **The value of a matter.** A regularised title or a won appeal can be worth thousands of dollars to a family; much of the work is advice worth little in money. No one has measured the mix.
- **The split of the budget.** The center doesn't publish its spending by programme; the share on legal services is our judgment from its annual reports.

### What isn't modelled

Health effects of a secured home or a won disaster-aid claim are left out, since none is measured for legal help of this kind.

### How this model was checked

The model passes the site's automatic checks. An independent audit is run before it is published; its rounds will be in audits/resiliency-law-center-charityevals-legal-services/.

### Sources

- Resiliency Law Center, annual report 2025 and its legal-services page; its Form 990-EZ for 2025 (IRS e-file).
- Giving Green (2026), Nonprofit Evaluation: Resiliency Law Center, for the budget.
- World Bank, Puerto Rico's household consumption and population (2024); Census Reporter, ACS 2024 1-year, for household size.
