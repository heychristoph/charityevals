### Summary

An idea for a new charity, never founded: an organisation that researches which policies would speed up economic growth in a poor country and lobbies the government to adopt them. Charity Entrepreneurship (now Ambitious Impact) looked at it in 2020 and did not recommend it, mainly because it judged the chance of success low. Ambitious Impact's own figure, at its best-guess inputs, is $83 per DALY-equivalent. In our view the idea comes to about **{{result}} years of healthy life per 1,000 dollars**, at the chance of success Ambitious Impact assumed. The largest difference is a correction of Ambitious Impact's arithmetic against its own scenario: its sheet counts only each year's increment of growth, not the lasting income gap that years of faster growth build. This is a purely theoretical estimate: no charity has done the work, so nothing here rests on results.

### What the charity does

Nothing yet: no charity was founded to run this idea. Ambitious Impact pictured a small team (four staff) that would study growth research, find policies with a good chance of raising a country's growth rate, and argue for them with the government. It would run for up to ten years and close after five if success looked unlikely.

### How the impact happens

If the charity finds suitable policies and the government adopts them, the economy grows faster for some years and people's incomes rise. Ambitious Impact models the smallest change that counts as a "growth acceleration" (Hausmann, Pritchett and Rodrik, 2005): growth two percentage points a year faster for eight years. The faster growth starts ten years after the charity begins, in a country with the average population and income of sub-Saharan Africa. It counts no health effects of the higher incomes.

### How the model works

The model re-implements the point-estimate tab of Ambitious Impact's spreadsheet year by year, and every cell reproduces the sheet:

- **Costs:** a set-up year, then the running cost, with years after the fifth counted only in expectation.
- **Benefit:** each year's extra income from the faster growth, weighted by two figures:
  - the chance that the policies are found and adopted (1%, which the report calls a reference point rather than its belief);
  - in Ambitious Impact's view, the share of the gain that would not have come from other policies anyway (80%).

Costs and benefit are both discounted to today. The benefit over the cost gives a benefit-cost ratio of 132 to 1. The income worth one DALY (2.8 years of a person's income) over that ratio gives Ambitious Impact's $83 per DALY-equivalent.

The report itself quotes $62 per DALY-equivalent (176 to 1): the same formula over the mean of 1,000 random draws of the inputs, rather than at the best-guess inputs. The model takes the best guess, as the site does for every evaluator; the simulation's spread becomes the range.

Our view counts the income gap instead of the yearly increments. With the charity, the policies start in year 11; without it, the same policies would come some years later anyway. Each year, the gap between the two paths is the number of years of faster growth one path has had and the other hasn't. Each such year adds about two percent to everyone's income in log terms, for a growing population. The yearly gaps are discounted to today and valued as years of a person's income.

### What drives the result

The size of the growth acceleration, the chance of success and the years a won policy counts before it would have come anyway move the result most, with the charity's share of the good the government's policies do. The result is a long shot by construction: in nearly every draw the charity doesn't succeed and adds nothing. So the likely range shown on the page is close to zero while the expected value is positive.

### Where we differ from Ambitious Impact

- **The income gap the faster growth builds (a correction of Ambitious Impact's arithmetic):** Ambitious Impact states its scenario as growth two points faster sustained for eight years. Its sheet, though, counts only two points of each year's income, never the gap that eight faster years build: about 17% after eight years, and it stays. Its own source on growth episodes (Pritchett, Sen, Kar and Raihan, 2016) values them by that gap. Our view counts the gap until the same policies would have come anyway, the site's shared setting ({{row:years_counted}} years by default), after which it closes.
- **Income into healthy years:** Ambitious Impact counts 2.8 years of a person's income as one DALY (GiveWell's figure in its Fortify Health model at the time). Our view values a year of income as a year of doubled income at the site's shared value of income and healthy year (Your values), so it moves with those settings like every income model. For a gain spread thinly over everyone, a year of income is closer to one unit of log consumption than to a doubling. On that reading our view may understate the benefit by about 1.44 times; the site's rule decides it.
- **Growth of the benefit:** Ambitious Impact grows each year's benefit with the whole economy. Our view grows it with the number of people, since no benefit grows with the economy in our view, and here the economy's growth is in substance population growth.
- **Would the growth have come anyway:** Ambitious Impact cuts the benefit by 80% for other policies the country might have adopted, and our view also counts the policies only until they would have come anyway. Our view asks that question once, through the years counted, and keeps the 80% only in the evaluator view.
- **Credit shared with the government:** the government adopts and carries out the policies, so the charity is credited the site's shared share of the good done with resources it brings in.
- **Discounting** uses the site's shared rate (Ambitious Impact's 4% is the default).
- **Staff pay below market** is counted as part of the cost when credit by share of resources is on.
- **Missing data:** an idea-stage projection, so it carries the site's missing-data discount.

### Biggest uncertainties

Whether any organisation can find policies that reliably raise growth, and get them adopted, is the crux. The report says that if its 1% is off by a factor of ten, the estimate looks very different. Growth research is technical, and the field is crowded with governments, international organisations and banks. Recommended policies could also lower growth, which the range of the growth acceleration allows.

### What isn't modelled

- Health effects of higher incomes, and growth's harms (more meat eaten and more emissions as incomes rise, environmental damage), are left out, as in Ambitious Impact's sheet; a row in the model makes this step visible.
- The gain after the same policies would have come anyway: the model takes the gap to close as the later path catches up.
- A charity could work in a country chosen for its promise, or in several countries; the model takes one average country.
- The value of learning whether growth policy work is tractable, which the report thought high.
- What the founders and the money would have done otherwise, which the site leaves out for every charity.

### Sources

- Charity Entrepreneurship, [Health and Development Policy: Growth Policy](https://3394c0c6-1f1a-4f86-a2db-df07ca1e24b2.filesusr.com/ugd/9475db_d25a6bda420043ada0b3c400b340b3ec.pdf) (October 2020), by Ali Ladak.
- Its [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/1I2oODK-XZVl6KVTX754kTW3RGlIEhKRIqQfoVELadSw/edit) (tabs CEA, CEA point estimate, Uncertainty analysis).
- Hausmann, Pritchett and Rodrik (2005), "Growth Accelerations", Journal of Economic Growth 10(4): 303–329.
- Pritchett, Sen, Kar and Raihan (2016), "Trillions gained and lost", Economic Modelling 55: 279–291.
