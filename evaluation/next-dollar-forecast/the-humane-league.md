# The Humane League: next dollar by forecast (trial, 8 December 2026)

Procedure: .claude/skills/build-cea/references/next-dollar-forecast.md. Current figure
(facts/next_dollar.json `the_humane_league`): 51% (30–80%), room 0.85 × use 0.6 × run 1.0. Not changed.

## Question

- **Outcome**: hens moved out of cages in the year, as The Humane League's annual report counts them
  (7.5 million in 2025, the count our campaign model starts from).
- **Money** 2027 and 2028; **outcome** summed over 2028 and 2029 (the model's lag row: 1 year).
- **Branches**: $0; +$4.4M a year (ACE's gap: it can spend $28.7M against $24.3M projected revenue),
  $8.8M in all; +$8.8M a year, $17.6M in all.
- **Case**: more pressure on the same pool. The companies are already counted, so the gap is the
  caused change, and the average is taken after the model's counterfactual and share rows.

## The model's average

7,500,000 hens × 0.30 (wouldn't have switched yet) × 0.87 (its share among the groups) ÷ $21,682,964
(2025 total expenses) = **0.090 hens caused per dollar**. A simplification: the 0.30 and 0.87 are the
campaign model's rows for the companies it pressed itself (5.5M of the 7.5M), used here for the whole
count and the whole budget, as an unrestricted dollar spreads over every programme.

## Refresh (2 searches, 1 page, 8 December 2026)

- No 2026 annual count yet. A Q3 2026 highlights post (EA Forum repost, not checked against the
  original): 35 companies reported on pledges covering 100 million hens.
- impact.thehumaneleague.org: no 2026 count, no finances. No newer gap than ACE's 2025 review.
- So the baseline rests on 2025's count and our note that most pledges were due by 2025.

## Three runs

Hens in 2028 + 2029, millions. $0 branch, all runs: **10.5 (5–18)**: the count falls from 7.5M a year
as the due pledges are met and the harder rest remains.

| Run, starting from | Gap +$4.4M/yr: p10 / p50 / p90 | Ratio p10 / p50 / p90 | Gap +$8.8M/yr p50 | Ratio |
|---|---|---|---|---|
| A outside view: logarithmic returns over a 20-fold budget give 1 ÷ ln 20 = 0.33 more caused switches per 1% more budget; 10% held or offset | 0.04 / 0.165 / 0.42 | 5% / 21% / 53% | 0.26 | 16% |
| B bottom-up: half the money funds about three more escalated campaigns (60% won, 0.2M hens each, 70% not otherwise by 2029), a fifth goes to Alliance grants (0.08M), the rest to work outside this count | 0.08 / 0.33 / 0.80 | 10% / 42% / 101% | 0.52 | 33% |
| C funders and scenarios: 75% spent inside the horizon, 15% offset by its large funders; then 35% same campaigns on laggards (0.6 of average), 45% newer regions (0.3), 20% a large holdout falls (1.2) | 0.07 / 0.317 / 0.75 | 9% / 40% / 94% | 0.475 | 30% |

Arithmetic, run B: 0.33M ÷ $8.8M = 0.0375 hens per dollar; ÷ 0.090 = 42%.
Run A: baseline caused 10.5M × 0.30 × 0.87 = 2.74M; +20.3% budget × 0.9 × 0.33 = +6.0% = 0.165M.

## Result

- **40% (9–94%)**, `interval` 0.8: median p50 of 21%, 40%, 42%; low and high the medians of the p10s and p90s.
- Repeats' p50 spread: 21 points (the hand-set range is 50 wide): not flagged on spread.
- Doubled branch: 30% (16–33%): returns fall further past ACE's stated ceiling.
- **Flagged, fall back**: the ratio divides by the model's judged 0.30 (0.1–0.6), which moves it
  threefold either way, more than the runs differ. The forecast adds little here beyond the hand-set
  51%, which it sits inside.
- The gap (0.3M hens) is 3% of the $0 branch and far inside its range (5–18M): it can't be told from
  noise when the count resolves.

Row, if adopted (not written to facts/):

```json
{ "id": "the_humane_league", "value": { "low": 0.09, "best": 0.4, "high": 0.94 }, "interval": 0.8,
  "kind": "estimate",
  "source": { "title": "charityevals forecast, evaluation/next-dollar-forecast/the-humane-league.md", "retrieved": "2026-12-08",
    "note": "Hens out of cages in 2028-29 with $0, +$4.4M and +$8.8M a year in 2027-28; three runs 21%, 40%, 42%." },
  "explainer": "Forecast gap 0.32M hens ÷ $8.8M ÷ 0.090 hens caused per dollar on average = 40%, from 9% to 94%." }
```
