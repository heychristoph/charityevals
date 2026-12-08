# The next dollar, by forecast (trial)

A second way to get a past average's `@next_dollar.<charity>` figure (docs/normalization.md 2.10), beside
room × use × run: forecast one outcome with and without extra money, and divide the gap per dollar by
the model's average. One agent, a few searches, one answer per question, three repeats; every forecast
is dated and recorded so it can be scored when the outcome is known. Trial results:
evaluation/next-dollar-forecast/. Until the trial is decided, the stored figure stays room × use × run,
and a forecast figure is recorded beside it, not in facts/.

**Cheap by design.** Work from the model, its write-up, the research notes and the current row's note.
At most five fresh searches, only for what moves within months: the funding gap, reserves, last
year's revenue and spending, a funder arriving or leaving, the latest count of the outcome.

## 1. The question

- **Outcome**: one count the model's past average already divides by (people moved, pledges won,
  animals out of a system, projects funded) that the charity will publish again. Where the model's
  own outcome arrives after the horizon (papers, laws), take the nearest earlier row the model counts
  and keep its conversion.
- **Horizon**: two reporting years of money, starting next year; the outcome is counted over the same
  two years, moved later by the model's lag row (whole years).
- **Branches**: donors give the charity, unrestricted, on top of what it would otherwise receive:
  $0; the stated funding gap each year (no stated gap: 20–50% of its budget); twice that. A gap
  under about 10% of the budget is too small to move a forecast: use the larger amount and assume the
  first dollar does as much per dollar as the increment.
- **Framing**, written into the question: the money is given now, for certain, and known to the
  charity and its other funders. Each branch is its own hypothetical, "all things considered": what
  the charity spends inside the horizon and what it holds, what other funders then give, what the
  extra work achieves. The gap between branches is what the money causes, so ask what changes because
  of the money, never how charities with more money differ.

## 2. One run

Research all branches together, then state, as p10 / p50 / p90:

1. the outcome with $0 extra (the only number that will be scored: it is the branch most likely to
   happen);
2. the **gap** to each other branch, directly. Branch quantiles don't subtract: the branches share
   most of their uncertainty;
3. a consistency pass: the gap can't exceed what the money could buy at the best past price by much;
   twice the money gives at most twice the gap; the $0 branch fits the last counts and the budget.

## 3. The ratio

    next dollar = (gap caused ÷ extra dollars) ÷ (the model's caused outcome per dollar)

- **Average**: the count the model uses ÷ the cost it divides by, times the model's own
  counterfactual and own-share rows (best values). Write the arithmetic.
- **Gap caused**: decide which case applies and say so.
  - *More units* (more participants, grants, sites): the new units are counted like the old ones, so
    the model's counterfactual and share rows apply to both sides and cancel: use counts per dollar.
  - *More pressure on the same pool* (campaigns on companies already counted): the gap is itself the
    caused change: divide by the average after those rows. The ratio is then as uncertain as the
    model's counterfactual row; say so in the note.
- A marginal unit worth less than an average one (a smaller company, a shorter stay) is a stated
  judged factor, 1 by default.
- Money held past the horizon counts nothing: a low ratio from reserves says "not now", as the room
  factor did.

## 4. Three repeats

Independent runs, required: each run is a separate fresh subagent, started from a blind copy of the
repo without the charity's stored next-dollar figure, this trial's results or the other runs (made as
evaluation/next-dollar-forecast/README.md describes). Never write two runs in one session: they share
context and understate the noise. A run that saw another run's numbers is void. Each starts from different evidence: (A) the outside view (returns
curves of normalization.md 2.10, similar organisations' cost as they grew); (B) bottom-up (what the
increment buys by the charity's own plan and prices); (C) funders and scenarios (who else funds it,
what they do in each branch, a weighted mix).

- best = the median of the three p50 ratios, from the gap branch (the doubled branch is a check on
  the curve, and the first-dollar assumption);
- low, high = the medians of the p10 and p90 ratios, stretched to cover every run's p50; `interval` 0.8;
- **fall back to room × use × run** when: no counted outcome the charity will publish again; the
  repeats' p50s differ by more than the hand-set range is wide; in two runs the gap's p10 is zero or
  below; or the figure would rest on one judged row more than on the forecast.

## 5. Output

- A row shaped like facts/next_dollar.json's (`value` low / best / high, `interval` 0.8, `source` with
  `retrieved`, a note naming outcome, horizon, branches and the three ratios; `explainer` with the
  arithmetic), compared with the hand-set figure.
- A record per run in evaluation/next-dollar-forecast/runs/: question, branch, p10 / p50 / p90, date made, date and source it resolves by. Score the $0 branch when it resolves (inside
  p10–p90 about 8 times in 10); a gap resolves only if the charity really receives about that much.

## Known limits

- A gap is never observed: only one branch happens. Resolution checks the forecaster's level, not the
  ratio.
- Small gaps sit inside the baseline's range and inside run-to-run noise.
- One precise figure anchors readers: always give the range and the repeats' spread.
