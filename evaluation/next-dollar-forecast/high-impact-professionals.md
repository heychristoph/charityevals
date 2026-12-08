# High Impact Professionals: next dollar by forecast (trial, 8 December 2026)

Procedure: .claude/skills/build-cea/references/next-dollar-forecast.md. Current figure
(facts/next_dollar.json `high_impact_professionals`): 48% (20–95%), room 0.8 × use 0.6 × run 1.0. Not changed.

## Question

- **Outcome**: high-impact career transitions it reports for the year (53 for 2025, after it
  tightened the count).
- **Money and outcome** 2027 and 2028 (transitions follow the help within months: no lag shift).
- **Branches**: $0; +$100,000 a year, $200,000 in all (no stated gap: about 40% of a 2026 budget we
  put near $230,000 for 2.5 full-time staff); +$200,000 a year, $400,000 in all.
- **Case**: more units. New participants' moves are counted like the old ones, so the model's 30%
  share caused and its mobiliser's share cancel: counts per dollar on both sides.

## The model's average

53 transitions ÷ $150,000 (our estimate of 2025 spending) = **353 per $1M** ($2,830 each).

## Refresh (1 search, 1 page, 8 December 2026)

- Its 2025 report post (January 2026): 50+ transitions on 1.6 full-time staff; a Coefficient Giving
  grant "extended HIP's runway by two years"; two directors hired for 2026; plans to scale
  participation. No budget, no 2026 count, no stated gap, no word on renewal.
- So the baseline carries a real chance that the main grant, ending about early 2027, isn't renewed
  in full.

## Three runs

Transitions in 2027 + 2028. $0 branch, all runs: **115 (55–165)**: about 67 a year if funded at
2.5 staff (65%), about 40 a year or fewer if not (35%).

| Run, starting from | Gap +$100k/yr: p10 / p50 / p90 | Ratio p10 / p50 / p90 | Gap +$200k/yr p50 | Ratio |
|---|---|---|---|---|
| A outside view: careers organisations' cost per move rises as they grow; transitions ∝ budget^0.55; +48% on an expected $210,000 a year gives 1.48^0.55 = 1.24 | 8 / 28 / 55 | 11% / 40% / 78% | 51 | 36% |
| B bottom-up: one more programme hire runs about 130 more accelerator places a year at a 15% transition rate (22% in 2025), 60% in the first year, 3 from alumni follow-up, 10% offset (31); 50 if the grant lapses and the money keeps the core running; 0.65 × 31 + 0.35 × 50 | 12 / 38 / 65 | 17% / 54% / 92% | 60 | 42% |
| C funders and scenarios: 55% renewed in full, the money buys marketing and lighter programmes, a fifth offset by a funder that sizes grants to the gap (16); 30% part-renewed, it fills the core (45); 15% no institutional money, it keeps one person working (55) | 8 / 31 / 60 | 11% / 44% / 85% | 50 | 35% |

Arithmetic, run C: 0.55 × 16 + 0.30 × 45 + 0.15 × 55 = 30.6; 31 ÷ $200,000 = 155 per $1M; ÷ 353 = 44%.

## Result

- **44% (11–85%)**, `interval` 0.8: median p50 of 40%, 44%, 54%.
- Repeats' p50 spread: 14 points (the hand-set range is 75 wide): not flagged.
- Doubled branch: 36% (35–42%).
- Close to the hand-set 48%. What the forecast adds: the ratio is a mix of two worlds, 23–44% if
  the grant is renewed (expansion into less ready professionals) and 64–78% if it isn't (the money
  keeps proven work running). The hand-set factors average over that without showing it.
- The gap (about 30 transitions) is a quarter of the $0 branch and inside its range (55–165).
- The average rests on our estimate of spending ($120,000–200,000), which moves the ratio by a third.

Row, if adopted (not written to facts/):

```json
{ "id": "high_impact_professionals", "value": { "low": 0.11, "best": 0.44, "high": 0.85 }, "interval": 0.8,
  "kind": "estimate",
  "source": { "title": "charityevals forecast, evaluation/next-dollar-forecast/high-impact-professionals.md", "retrieved": "2026-12-08",
    "note": "Career transitions reported for 2027-28 with $0, +$100,000 and +$200,000 a year; three runs 40%, 44%, 54%." },
  "explainer": "Forecast gap 31 transitions ÷ $200,000 = 155 per $1M, against 353 per $1M on average = 44%, from 11% to 85%." }
```
