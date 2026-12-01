### Summary

An idea for a new charity, never founded: an organisation that researches which policies would speed up economic growth in a poor country and lobbies the government to adopt them. Charity Entrepreneurship (now Ambitious Impact) looked at it in 2020 and did not recommend it, mainly because it judged the chance of success low. Ambitious Impact's own figure, at its best-guess inputs, is $83 per DALY-equivalent; in our view the idea comes to about **{{result}} years of healthy life per 1,000 dollars**, at the chance of success Ambitious Impact assumed. This is a purely theoretical estimate: no charity has done the work, so nothing here rests on results.

### What the charity does

Nothing yet: no charity was founded to run this idea. Ambitious Impact pictured a small team (four staff) that would study growth research, find policies with a good chance of raising a country's growth rate, and argue for them with the government, running for up to ten years and closing after five if success looked unlikely.

### How the impact happens

If the charity finds suitable policies and the government adopts them, the economy grows faster for some years and people's incomes rise. Ambitious Impact models the smallest change that counts as a "growth acceleration" in the economics literature (Pritchett, Hausmann and Rodrik, 2016): growth two percentage points a year faster for eight years, starting ten years after the charity begins, in a country with the average population and income of sub-Saharan Africa. It counts no health effects of the higher incomes.

### How the model works

The model re-implements the point-estimate tab of Ambitious Impact's spreadsheet year by year: the charity's costs (a set-up year, then the running cost, with later years counted only in expectation), and each year's extra income from the faster growth, weighted by the chance that the policies are found and adopted (1%, which the report calls a reference point rather than its belief) and by the share of the gain that would not have come from other policies anyway (80%). Both are discounted to today. The benefit over the cost gives a benefit-cost ratio of 132 to 1, and the income worth one DALY (2.8 years of a person's income) over that ratio gives Ambitious Impact's $83 per DALY-equivalent. Every cell reproduces the sheet.

The report itself quotes $62 per DALY-equivalent (176 to 1): the same formula over the mean of 1,000 random draws of the inputs, rather than at the best-guess inputs. The model takes the best guess, as the site does for every evaluator; the simulation's spread becomes the range.

### What drives the result

The size of the growth acceleration, the chance of success and the years a won policy counts before it would have come anyway move the result most, with the charity's share of the good the government's policies do. The result is a long shot by construction: in nearly every draw the charity doesn't succeed and adds nothing, so the likely range shown on the page is close to zero while the expected value is positive.

### Where we differ from Ambitious Impact

- **Income into healthy years**: Ambitious Impact counts 2.8 years of a person's income as one DALY (GiveWell's figure in its Fortify Health model at the time). Our view values a year of doubled income at the site's shared value of income and healthy year (Your values), so it moves with those settings like every income model.
- **Years the policies count**: Ambitious Impact counts all eight years of faster growth as the charity's. Our view counts them only until the country would have adopted such policies anyway, the site's shared setting ({{row:years_counted}} years by default).
- **Credit shared with the government**: the government adopts and carries out the policies, so the charity is credited the site's shared share of the good done with resources it brings in.
- **Discounting** uses the site's shared rate (Ambitious Impact's 4% is the default).
- **Staff pay below market** is counted as part of the cost when credit by share of resources is on.
- **Missing data**: an idea-stage projection, so it carries the site's missing-data discount.

### Biggest uncertainties

Whether any organisation can find policies that reliably raise growth, and get them adopted, is the crux: the report says that if its 1% is off by a factor of ten, the estimate looks very different. Growth research is technical and the field is crowded with governments, international organisations and banks. Recommended policies could also lower growth, which the range of the growth acceleration allows.

### What isn't modelled

- The lasting gain: Ambitious Impact counts each year's extra growth as a share of that year's income and nothing after the eight years, though a country that grew faster stays richer.
- Health effects of higher incomes, and any harms of growth (such as environmental damage), are left out, as in Ambitious Impact's sheet.
- A charity could work in a country chosen for its promise, or in several countries; the model takes one average country.
- The value of learning whether growth policy work is tractable, which the report thought high.
- What the founders and the money would have done otherwise, which the site leaves out for every charity.

### Sources

- Charity Entrepreneurship, [Health and Development Policy: Growth Policy](https://3394c0c6-1f1a-4f86-a2db-df07ca1e24b2.filesusr.com/ugd/9475db_d25a6bda420043ada0b3c400b340b3ec.pdf) (October 2020), by Ali Ladak.
- Its [cost-effectiveness spreadsheet](https://docs.google.com/spreadsheets/d/1I2oODK-XZVl6KVTX754kTW3RGlIEhKRIqQfoVELadSw/edit) (tabs CEA, CEA point estimate, Uncertainty analysis).
