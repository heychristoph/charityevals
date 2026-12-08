# Next dollar by forecast: trial on three charities (8 December 2026)

Can a charity's "next dollar vs past average" figure come from forecasts instead of the hand-set
room × use × run (docs/normalization.md 2.10)? The procedure,
.claude/skills/build-cea/references/next-dollar-forecast.md, copies FutureSearch's published method
(not its product): one agent, a few searches, one resolvable outcome forecast under each of a set of
alternatives ($0, the funding gap, twice the gap), every alternative its own hypothetical, p10 / p50 /
p90, three repeats. No live figure changed: facts/next_dollar.json and the models are as they were.

## Results

| Charity | Outcome, horizon | Hand-set | Forecast (80% range) | Three runs' p50 | Spread | Flag |
|---|---|---|---|---|---|---|
| [The Humane League](the-humane-league.md) | hens out of cages, 2028–29 | 51% (30–80%) | 40% (9–94%) | 21%, 40%, 42% | 21 points | fall back: rests on the model's judged 30% counterfactual |
| [Wild Animal Initiative](wild-animal-initiative.md) | research projects funded or started, 2027–28 | 32% (15–60%) | 47% (15–84%) | 45%, 47%, 52% | 7 points | none |
| [High Impact Professionals](high-impact-professionals.md) | career transitions, 2027–28 | 48% (20–95%) | 44% (11–85%) | 40%, 44%, 54% | 14 points | none |

Every forecast is inside the hand-set range; every forecast range is as wide or wider. The one real
move, Wild Animal Initiative (32% → 47%), comes from the refresh searches (a main funder left the
field and its grants were cut by two thirds), which the room factor would also pick up if redone.

The 21 forecasts are in [forecasts.json](forecasts.json) with the dates and sources they resolve by
(2029–2030).

## Cost

- One agent, one session, about 20 minutes by the clock for the three charities, reading the repo and
  running the checks included: 4 searches and 4 pages read in all (4 more failed, most on rate
  limits), against a budget of 5 searches a charity.
- Tokens weren't metered. Rough estimate: 15,000–25,000 a charity as run here (the model's rows and
  note, the refresh, three runs written out). With a fresh subagent for each run, as the procedure
  asks, about 60,000–100,000 a charity. Either is small beside building the model.

## What the trial did not test

- **The repeats weren't independent.** One agent wrote all three in one session, each from different
  starting evidence (outside view, bottom-up, funders) but knowing the others. Three share one $0
  branch. The spreads above (7–21 points) understate real run-to-run noise; FutureSearch's own check
  was separate runs.
- **Accuracy.** Nothing resolves before 2029. FutureSearch's backtests rest on searching the web as it
  stood on a past date, which we don't have.
- Web pages were read through a summariser, not verbatim; one figure rests on a search summary.

## Verdict

Worth adopting as a check and a record, not as the source of the stored figure.

For:
- It is cheap, and it reuses what the model already holds.
- One causal question replaces three factors that overlap (reserves, other funders' reactions and
  what the money buys all sit in "what happens with and without the money"), and the scenario mix
  shows why a figure is what it is (High Impact Professionals: 23–44% if its grant is renewed, 64–78%
  if not).
- The $0 forecasts are the dated, scoreable record docs/evaluator-review-todo.md asks for ("check past
  estimates against what happened").
- It forces the refresh that moved Wild Animal Initiative.

Against:
- **The gap is never observed.** Only one branch happens, so resolution scores the forecaster's level,
  never the ratio. The method doesn't make the next-dollar figure checkable.
- **The gap is small beside the baseline.** The Humane League's is 3% of a count known to within a
  factor of three; it is a judged elasticity written as a forecast. The linearity assumption (the
  first dollar does what the average dollar of a $4M gap does) carries the result.
- **Where money adds pressure, not units**, the ratio divides by the model's own counterfactual row
  and is as uncertain as that row. That is the "conditional read as causal" failure in our terms, and
  it covers most past averages built on won pledges and laws.
- The ranges are wider than the hand-set ones without being better founded.
- With the same evidence, the same model lands near the hand-set figure: the method is the same
  judgment in a different order.

Suggested next step, if any: run the three with fresh subagents (true repeats) and add a $0-branch
forecast to each new build's record; keep room × use × run in facts/next_dollar.json until some $0
branches have resolved; use the forecast only for charities whose money adds counted units and whose
gap is over a fifth of the budget.
