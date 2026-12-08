# Next dollar: forecast vs hand-set, blind and independent (8 December 2026)

Can a charity's "next dollar vs past average" figure come from forecasts instead of the hand-set
room × use × run (docs/normalization.md 2.10)? Both methods were run on three charities, three times
each, every run a fresh agent (Claude Fable) that saw neither the other runs nor the stored figure.
The forecast runs follow .claude/skills/build-cea/references/next-dollar-forecast.md, after
FutureSearch's published method (not its product): one counted outcome forecast at $0, the funding
gap and twice the gap, p10 / p50 / p90. Each run is in [runs/](runs/). No live figure changed.

## Results

Best = median of the three runs; range = median of the runs' lows and highs; spread = largest minus
smallest best.

| Charity | Stored now | Hand-set, 3 blind runs | Spread | Forecast, 3 blind runs | Spread |
|---|---|---|---|---|---|
| The Humane League | 51% (30–80%) | 42% (22–72%): 42, 42, 36 | 6 pts | 40% (11–80%): 40, 42, 25 | 17 pts |
| Wild Animal Initiative | 32% (15–60%) | 38% (18–76%): 36, 41, 38 | 5 pts | 36% (11–65%): 38, 29, 36 | 9 pts |
| High Impact Professionals | 48% (20–95%) | 51% (25–85%): 51, 51, 52 | 1 pt | 38% (9–76%): 42, 38, 34 | 8 pts |

- **Repeatability:** hand-set repeats 2–6 times more tightly, and its ranges are narrower.
- **Level:** the methods agree within 2 points for two charities; for High Impact Professionals the
  forecast is 13 points lower (it weighs the risk that its main grant isn't renewed).
- **Stored figures:** blind hand-set reruns land 9 points below The Humane League's stored 51% and 6
  above Wild Animal Initiative's 32%: the stored figures carry one analyst's judgment, not noise-free.
- **Accuracy:** unknown for both. Only the forecasts' $0 branch can ever be scored (2029–2030); the gap,
  which sets the ratio, is never observed.

## How the runs were kept blind

- A copy of the repo without the three charities' rows in facts/next_dollar.json, text quoting them in
  models, write-ups and normalization.md 2.10, this trial's earlier results and git history.
- A first batch for Wild Animal Initiative and High Impact Professionals saw a figure the scrub missed
  (normalization.md's trial sentence, the HIP write-up's range) and was thrown away and redone.
- Remaining leak: two other rows' notes quote Wild Animal Initiative's room (0.5) and run (1.05); two
  hand-set WAI runs saw them (their run factor matches 1.05, their room doesn't).
- The earlier single-session trial (three "repeats" by one agent) understated the spread and is replaced.

## Cost

About 80–100k tokens and 1–2 minutes per run for either method; forecast runs used more tool calls
(11–16 vs 7–13). Several web reads failed on rate limits, so some runs rest on the model and write-up.

## Verdict

Keep room × use × run as the stored method. The forecast doesn't beat it on repeatability and can't
be checked on the ratio. What's worth keeping: the independent-runs rule (for both methods: the
hand-set figures moved 6–9 points between analysts), and the $0-branch forecasts as a dated record to
score later.
