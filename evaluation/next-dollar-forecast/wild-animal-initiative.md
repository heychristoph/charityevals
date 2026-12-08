# Wild Animal Initiative: next dollar by forecast (trial, 8 December 2026)

Procedure: .claude/skills/build-cea/references/next-dollar-forecast.md. Current figure
(facts/next_dollar.json `wild_animal_initiative`): 32% (15–60%), room 0.5 × use 0.6 × run 1.05. Not changed.

## Question

- **Outcome**: research projects funded or started in the year: grants and fellowships awarded plus
  staff projects started. ACE's model counts papers, which arrive years later; projects are the nearest
  earlier row it counts, kept at its conversion (73 papers from 91 projects, 0.80 each).
- **Money and outcome** 2027 and 2028 (no lag shift: a grant round follows within the year).
- **Branches**: $0; +$3M a year (ACE's gap: it can spend $6.9M), $6M in all; +$6M a year, $12M in all.
- **Case**: more units. New grants are counted like old ones, so ACE's 95% counterfactual-funding row
  cancels: counts per dollar on both sides.

## The model's average

72 grants + 19 staff projects = 91 projects ÷ $10,209,773 (the model's cost, 2023–2025, operating
costs included) = **8.91 projects per $1M** (7.15 papers per $1M).

## Refresh (1 search, 2 pages, 8 December 2026)

- Rethink Priorities' post on five wild animal welfare organisations (August, read as 2026): 2026
  budget $4.28M; room for more funding in 2027 of $1.4M–6.1M; it "reports the greatest capacity to
  absorb more".
- Its 2024 review and 2025 plans (November 2024): yearly regranting cut from $2.0M to $0.67M after
  Open Philanthropy left the field; above target it would restore grantmaking to $2M.
- From a search summary, pages not opened (rate-limited): its Open Philanthropy grant was $2M a
  year; The Navigation Fund covers about $1M and decides in late 2026 whether to fund 2027.
- This is newer than the hand-set note (reserves over twice 2024's spending): money now limits the
  grants programme, which holds 58 of the model's 73 papers.

## Three runs

Projects in 2027 + 2028. $0 branch, all runs: **34 (18–52)**: about $0.7M of grants a year at $65,000
each (11 a year) plus 6 staff projects a year.

| Run, starting from | Gap +$3M/yr: p10 / p50 / p90 | Ratio p10 / p50 / p90 | Gap +$6M/yr p50 | Ratio |
|---|---|---|---|---|
| A outside view: a grant-maker scales near its average (a granted dollar carries little new overhead: 15 grants per $1M granted against 8.9 projects per $1M of all cost), weaker marginal proposals 0.8; 55% spent inside the horizon | 8 / 25 / 48 | 15% / 47% / 90% | 30 | 28% |
| B bottom-up: grants back to $2M a year ($1.0M more in 2027, $1.3M in 2028) at $80,000 = 29, one more researcher = 2 projects, 10% offset by other funders | 10 / 28 / 45 | 19% / 52% / 84% | 36 | 34% |
| C funders and scenarios: 40% the new funder stays (gap 29), 35% it steps back and the money backfills cuts (30), 25% another funder fills the field and the money goes to reserves (8) | 6 / 24 / 44 | 11% / 45% / 82% | 27 | 25% |

Arithmetic, run A: 25 projects ÷ $6M = 4.17 per $1M; ÷ 8.91 = 47%.
Run C: 0.40 × 29 + 0.35 × 30 + 0.25 × 8 = 24.1.

## Result

- **47% (15–84%)**, `interval` 0.8: median p50 of 45%, 47%, 52%.
- Repeats' p50 spread: 7 points (the hand-set range is 45 wide): not flagged.
- Doubled branch: 28% (25–34%): past its stated ceiling most of the money waits.
- Above the hand-set 32%, inside its range. The difference is the refreshed evidence (a funder left,
  grants were cut), not the method: the room factor would move the same way if redone today.
- The gap (25 projects) is 70% of the $0 branch (34): large enough to see, if the money came.
- Not counted: marginal grants may yield fewer papers each than 0.80 (judged factor left at 1).

Row, if adopted (not written to facts/):

```json
{ "id": "wild_animal_initiative", "value": { "low": 0.15, "best": 0.47, "high": 0.84 }, "interval": 0.8,
  "kind": "estimate",
  "source": { "title": "charityevals forecast, evaluation/next-dollar-forecast/wild-animal-initiative.md", "retrieved": "2026-12-08",
    "note": "Research projects funded or started in 2027-28 with $0, +$3M and +$6M a year; three runs 45%, 47%, 52%." },
  "explainer": "Forecast gap 25 projects ÷ $6M = 4.2 per $1M, against 8.9 per $1M on average = 47%, from 15% to 84%." }
```
