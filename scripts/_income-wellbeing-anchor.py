"""Rule income-wellbeing-anchor (2 Dec 2026, owner): income, health and life satisfaction on one consistent scale.
People whose income doubles report about 0.3 points more life satisfaction (0-10) while it lasts (McGuire 2026,
Happier Lives Institute: "Income is irrelevant or almost all you need for wellbeing, depending on which study you
believe"). The site's WELLBY rate stays calibrated on depression (0.0652815 healthy years a point-year, so a
depression SD-year counts the same in WELLBYs and through the GBD disability weights), and the value of a healthy
year in doubled-income years becomes 1 / (0.3 x 0.0652815) = 51.06, in place of GiveWell's 2.3: a doubled-income
year is worth 0.3 points of life satisfaction for a year, 0.0196 healthy years. Health (DALYs), deaths (in healthy
years through the child-death slider) and life satisfaction don't move; everything counted as income falls to
2.3 / 51.06 = 1/22.2 of what it was. GiveWell's evaluator views keep its 2.3. Multiples
of cash that stand for lives saved were split into deaths and income first (value-mix, 2.27), so they keep their
deaths."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
URL = "https://forum.effectivealtruism.org/posts/6BRM4iW9Ck88ynn2k/income-is-irrelevant-or-almost-all-you-need-for-wellbeing"
D = 0.0652815  # healthy years per WELLBY (depression calibration, unchanged)
BEST, LOW, HIGH = (round(1 / (p * D), 4) for p in (0.3, 0.4, 0.2))  # 51.0614, 38.296, 76.5921
SCALE = BEST / 2.3


def rep(path, old, new):
    p = ROOT / path
    s = p.read_text()
    assert s.count(old) == 1, (path, s.count(old), old[:80])
    s = s.replace(old, new)
    if path.endswith(".json"):
        json.loads(s)
    p.write_text(s)


# --- the fact: life satisfaction per doubling of income
rep("facts/wellby_factors.json", """    {
      "id": "household_spillover_ratio_psychotherapy",""", """    {
      "id": "ls_points_per_doubling",
      "domain": "positive",
      "label": "Points of life satisfaction (0–10) per doubling of a person's income",
      "unit": "points / doubling",
      "format": "number",
      "value": { "low": 0.2, "best": 0.3, "high": 0.4 },
      "kind": "estimate",
      "source": {
        "title": "McGuire (Happier Lives Institute), \\"Income is irrelevant or almost all you need for wellbeing, depending on which study you believe\\", EA Forum, November 2026 (Wealth and wellbeing: a living review)",
        "url": "%s",
        "quote": "Killingsworth (2021): ~0.3; Clark et al. (2018): ~0.2 points per doubling; Sacks et al. (2010): ~0.3 to 0.4 per doubling; Oparina et al. (2026): 0.3 points",
        "note": "Studies of individuals, across and within countries: Kahneman and Deaton (2010) 0.3 to 0.4, Redfern et al. (2019, Ghana and Kenya) 0.42, Akay et al. (2008, rural Ethiopia) about 0.3. Correlations, not causal estimates: controlling for individual characteristics shrinks them by 40%% to 80%%, and correcting noisy self-reported income doubles or triples panel estimates (Kaiser 2020); comparisons between countries give more before controls (about 0.6) and 0.24 with them. Range: the review's 0.2 to 0.4 for individuals.",
        "retrieved": "2026-12-02"
      },
      "explainer": "How much more satisfied with their life people say they are when their income is twice as high, on the 0–10 scale WELLBYs count in: about 0.3 points in studies of individuals, rich and poor countries alike. The site's value of a healthy year in doubled-income years is set from it, so income, health and life satisfaction sit on one scale."
    },
    {
      "id": "household_spillover_ratio_psychotherapy",""" % URL)

# --- the slider's default: a healthy year in doubled-income years
rep("assumptions/default.json", """      "value": {
        "low": 1,
        "best": 2.3,
        "high": 4
      },
      "kind": "judgment",
      "source": {
        "title": "GiveWell, Moral Weights (March 2025, updated July 2025)",
        "url": "https://www.givewell.org/how-we-work/our-criteria/cost-effectiveness/moral-weights",
        "note": "\\"We have assigned a moral weight of 2.3 to averting one year of healthy life lost to disability\\"; a doubling of consumption for a year is 1."
      },
      "explainer": "How health compares with income. The default, 2.3, is the charity evaluator GiveWell's, whose values draw on surveys of how people in Ghana and Kenya trade income against health and survival."
    },""", """      "value": {
        "low": %s,
        "best": %s,
        "high": %s
      },
      "slider": {
        "low": 1,
        "high": 100
      },
      "kind": "judgment",
      "source": {
        "title": "Calibrated on life satisfaction: about 0.3 points per doubling of income (McGuire, Happier Lives Institute, 2026; facts: wellby_factors.ls_points_per_doubling) at the site's rate for a point of life satisfaction (0.0652815 healthy years, calibrated on depression)",
        "url": "%s",
        "note": "Default = 1 / (0.3 points per doubling × 0.0652815 healthy years per point-year) = %s doubled-income years per healthy year; range from 0.4 and 0.2 points per doubling (src/engine/wellby-calibration.test.ts keeps it in step). Owner, 2 December 2026; until then GiveWell's 2.3 (Moral Weights, 2025: \\"We have assigned a moral weight of 2.3 to averting one year of healthy life lost to disability\\"; https://www.givewell.org/how-we-work/our-criteria/cost-effectiveness/moral-weights), which GiveWell's own figures keep and the slider still reaches."
      },
      "explainer": "How health compares with income. The default, about 51, puts income, health and life satisfaction on one scale: people whose income doubles report about 0.3 points more life satisfaction (McGuire, Happier Lives Institute, 2026), and a point of life satisfaction for a year is worth 24 days of healthy life (set so that treating depression counts the same as better health or as more life satisfaction). So a doubled income for a year is worth about a week of healthy life.\\n\\nThe charity evaluator GiveWell uses 2.3, from surveys of how people in Ghana and Kenya trade income against health and survival: set it there to value income as GiveWell does."
    },""" % (LOW, BEST, HIGH, URL, BEST))

# --- the value set that leans on health a little more keeps its lean (2.885 / 2.3 of the default)
rep("assumptions/default.json", '"uov_per_daly": 2.885,', '"uov_per_daly": %s,' % round(2.885 * SCALE, 2))
rep("assumptions/default.json", "A healthy year is worth 2.9 years of double income,",
    "A healthy year is worth %d years of double income (a quarter more than by default)," % round(2.885 * SCALE))

# --- the test that keeps the default in step
rep("src/engine/wellby-calibration.test.ts", """  it("holds at any healthy-year rate: the WELLBY unit converts in healthy years (its units of value cancel)", () => {""",
    """  it("the healthy-year rate's default makes a doubled-income year worth 0.3 points of life satisfaction (owner, 2026-12-02)", () => {
    const perDoubling = (read("facts/wellby_factors.json").rows as (Row & { value: { low: number; best: number; high: number } })[]).find((r) => r.id === "ls_points_per_doubling")!.value;
    const rate = assumption("uov_per_daly").value as { low: number; best: number; high: number };
    expect(rate.best).toBeCloseTo(1 / (perDoubling.best * best(assumption("daly_per_wellby").value)), 3);
    expect(rate.low).toBeCloseTo(1 / (perDoubling.high * best(assumption("daly_per_wellby").value)), 3);
    expect(rate.high).toBeCloseTo(1 / (perDoubling.low * best(assumption("daly_per_wellby").value)), 3);
  });

  it("holds at any healthy-year rate: the WELLBY unit converts in healthy years (its units of value cancel)", () => {""")
rep("src/engine/wellby-calibration.test.ts", "// year\": neither moves with that slider.\n",
    "// year\": neither moves with that slider. Since 2026-12-02 that slider is set from it in turn: a doubled-income\n"
    "// year is worth 0.3 points of life satisfaction (McGuire 2026), so income, health and wellbeing share one scale.\n")
rep("src/lib/assumption-state.test.ts", 'expect(parseShare("?values=uov_per_daly:2.3")).toBeUndefined();',
    'expect(parseShare("?values=uov_per_daly:%s")).toBeUndefined();' % BEST)

# --- the methodology page
rep("src/pages/method.astro", """  <h2 id="people">People</h2>
  <Setting client:load ids={["uov_per_daly", "daly_per_child_death"]} />""", """  <h2 id="people">People</h2>
  <p>
    Income, health and life satisfaction sit on one scale. People whose income doubles report about 0.3 points more life satisfaction on a 0–10 scale (<a href="%s">McGuire, Happier Lives Institute, 2026</a>), and a point of life satisfaction for a year is worth about 24 days of healthy life (below), so a year of doubled income is worth about a week of healthy life: a healthy year is about 51 years of doubled income. GiveWell values income about 22 times higher (2.3); set the slider there to see its view.
  </p>
  <Setting client:load ids={["uov_per_daly", "daly_per_child_death"]} />""" % URL)

# --- the rules
rep("docs/normalization.md", "`healthy years = UoV / $uov_per_daly` (default 2.3, GiveWell's).",
    "`healthy years = UoV / $uov_per_daly` (default %s since 2026-12-02, calibrated on life satisfaction (below); GiveWell's 2.3\n"
    "in its evaluator views and until then)." % BEST)
rep("docs/normalization.md", "\n### 2.2 Health: DALYs (`daly`)\n", """
**Calibrated on life satisfaction (owner, 2026-12-02).** People whose income doubles report about 0.3 points more
life satisfaction (0–10) while it lasts: 0.2 to 0.4 in studies of individuals (McGuire, Happier Lives Institute,
2026, "Income is irrelevant or almost all you need for wellbeing, depending on which study you believe",
https://forum.effectivealtruism.org/posts/6BRM4iW9Ck88ynn2k/income-is-irrelevant-or-almost-all-you-need-for-wellbeing;
`@wellby_factors.ls_points_per_doubling`, 0.3, 0.2–0.4). A point of life satisfaction for a year is 0.0652815
healthy years (2.3, calibrated on depression), so a doubled-income year is 0.3 × 0.0652815 = 0.0196 healthy years:

```
$uov_per_daly = 1 / (@wellby_factors.ls_points_per_doubling × $daly_per_wellby) = 1 / (0.3 × 0.0652815) = %s
range %s–%s (0.4 and 0.2 points per doubling); slider 1–100, GiveWell's 2.3 within it
```

Income, health and life satisfaction then agree three ways: depression counts the same in WELLBYs and through the
GBD weights, a doubling counts the same as income and as life satisfaction, and so health and income are on the
scale the life-satisfaction evidence implies. GiveWell's 2.3 values income 22 times higher than that; the two
can't both hold with the depression anchor. Moving the WELLBY rate instead (a point-year worth 1.45 healthy years)
was tried and set aside: WELLBY-measured mental health would have counted 22 times the same therapy measured in
DALYs. What moves: everything counted as income, in units of value, falls to 2.3 / %s = 1/22.2 (cash, deworming's
and nutrition's later earnings, AIM's income rows, money moved in proportion to its destinations' income share);
DALYs, WELLBYs and deaths don't move (deaths are in healthy years through `$daly_per_child_death`, whose
`$life_value_multiplier` cancels `$uov_per_daly`; INV-10), nor the deaths and health inside a multiple of cash,
split first by what it buys (2.27). The "Big bets" value set keeps its lean on health
(2.885 / 2.3 of the default). GiveWell's evaluator views keep 2.3.
src/engine/wellby-calibration.test.ts keeps the default in step with the facts.

### 2.2 Health: DALYs (`daly`)
""" % (BEST, LOW, HIGH, BEST))
rep("docs/normalization.md",
    "| Healthy year vs doubled-income year | `$uov_per_daly` (in rows only with the evaluator's implied rate pinned, or inside `$life_value_multiplier`) | 2.3 (1–4), GiveWell's (Moral Weights, 2025; 2 until November 2026) | judgment, assumptions |",
    "| Healthy year vs doubled-income year | `$uov_per_daly` (in rows only with the evaluator's implied rate pinned, or inside `$life_value_multiplier`) | %s (%s–%s; slider 1–100), calibrated on life satisfaction since 2026-12-02 (2.1); GiveWell's 2.3 (Moral Weights, 2025) until then and in its evaluator views; 2 until November 2026 | judgment, assumptions |" % (BEST, LOW, HIGH))
print("income-wellbeing-anchor applied", BEST, LOW, HIGH, round(2.885 * SCALE, 2))
