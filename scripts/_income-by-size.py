"""Rule income-by-size (2 Dec 2026, owner): an income gain counts by its size per person. A gain of a share x of a
person's consumption for a year is ln(1 + x) of log-consumption (a doubling ln 2), at the shared value of income.
Most of Ambitious Impact's sheets already count consumption doublings as log2(1 + x), which is that rule; three of
its imports instead turned "years of income" (a GDP gain or loss divided by income per person) into one doubling
each. A year of income spread thinly over many people (a few hundredths of each one's income) is one unit of
log-consumption (ln(1 + x) / x -> 1 as x -> 0), so those three now count it at 1/ln 2 = 1.44 times what they did:
growth-policy-advocacy-aim, health-rd-advocacy-aim, radius-institute-aim. normalization.md 2.26 and decision item 4."""
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
AIM = "models/grants/ambitious-impact/"


def rep(path, old, new, count=1):
    p = ROOT / path
    s = p.read_text()
    assert s.count(old) == count, (path, s.count(old), old[:80])
    s = s.replace(old, new)
    if path.endswith(".json"):
        json.loads(s)
    p.write_text(s)


def row_set(path, rid, **fields):
    """Set fields of one row (found by id) in a model file, keeping the file's layout."""
    p = ROOT / path
    raw = p.read_text()
    i = raw.index(f'"id": "{rid}"')
    start = raw.rindex("\n  {", 0, i) + 1
    end = raw.index("\n  }", i) + 4
    block = raw[start:end]
    row = json.loads(block)
    for k, v in fields.items():
        row[k] = v
    new = "\n".join("  " + l for l in json.dumps(row, indent=1, ensure_ascii=False).split("\n"))
    raw = raw[:start] + new + raw[end:]
    json.loads(raw)
    p.write_text(raw)


def row_insert_before(path, before_id, row):
    p = ROOT / path
    raw = p.read_text()
    i = raw.index(f'"id": "{before_id}"')
    start = raw.rindex("\n  {", 0, i) + 1
    new = "\n".join("  " + l for l in json.dumps(row, indent=1, ensure_ascii=False).split("\n")) + ",\n"
    raw = raw[:start] + new + raw[start:]
    json.loads(raw)
    p.write_text(raw)


THIN = ("A gain of a share x of a person's consumption for a year is ln(1 + x) of log-consumption (docs/normalization.md "
        "2.26, by its size per person); ")

# --- growth-policy-advocacy-aim: the income gap is already in log units; it was valued as if each unit were a doubling.
g = AIM + "growth-policy-advocacy-aim.json"
row_insert_before(g, "our_vs_aim_dalys", {
    "id": "doublings_per_log_unit",
    "label": "Doublings of consumption per unit of log consumption",
    "section": "income_gap",
    "format": "number",
    "formula": "1 / ln(2)",
    "published": 1,
    "explainer": "**Changed for consistency.** The income gap above is in units of log consumption (people × ln of the "
                 "income ratio); a doubling is ln 2 of it, so a unit is 1/ln 2 = 1.44 doublings, each valued at the "
                 "shared rate (row \"One year of doubled consumption to DALYs\"). A small raise for everyone counts by "
                 "its size, the site's rule for every income gain (docs/normalization.md 2.26). The evaluator view "
                 "keeps Ambitious Impact's 1."})
rep(g, '"formula": "discounted_log_income_gap * one_year_of_doubled_consumption_to_dalys / (',
       '"formula": "discounted_log_income_gap * doublings_per_log_unit * one_year_of_doubled_consumption_to_dalys / (')
rep(g, "Our view counts the gap: a unit of log income for one person for a year is about a year of that person's income "
       "(ln(1 + s) ≈ s for a small share s), valued as Ambitious Impact values a year of income, at the shared doubling "
       "rate (row \\\"One year of doubled consumption to DALYs\\\").",
       "Our view counts the gap in units of log income, people × years (a unit for one person for a year is about a year "
       "of that person's income, ln(1 + s) ≈ s for a small share s), each 1/ln 2 doublings at the shared doubling rate "
       "(rows \\\"Doublings of consumption per unit of log consumption\\\" and \\\"One year of doubled consumption to "
       "DALYs\\\"; docs/normalization.md 2.26).")
rep(g, " For a gain spread thinly over a whole population (a small share of everyone's income), a year of income is worth "
       "about one unit of log consumption rather than ln 2, so on the site's log-consumption rule our view may understate "
       "this benefit by about 1.44 times; that is a question for the site's rule (decision 2026-10-31, item 4), kept as "
       "the rule states it here.",
       " The income gap is in units of log consumption, not doublings: the income gap section's row \\\"Doublings of "
       "consumption per unit of log consumption\\\" converts it (docs/normalization.md 2.26).")
rep("writeups/growth-policy-advocacy-aim.md",
    "Our view values a year of income as a year of doubled income at the site's shared value of income and healthy year "
    "(Your values), so it moves with those settings like every income model. For a gain spread thinly over everyone, a "
    "year of income is closer to one unit of log consumption than to a doubling. On that reading our view may understate "
    "the benefit by about 1.44 times; the site's rule decides it.",
    "Our view values the income gap by its size per person, the site's rule for every income gain: a raise of a small "
    "share of everyone's income is that share of log consumption, so a year of income spread thinly over everyone is one "
    "unit of log consumption (1.44 doublings), at the site's shared value of income and healthy year (Your values), so it "
    "moves with those settings like every income model.")

# --- health-rd-advocacy-aim and radius-institute-aim: GDP losses over income per person, spread thinly.
for f, who, x in [
    ("health-rd-advocacy-aim", "the world's", "drug resistance's GDP loss is about 0.3% of world GDP a year in 2020 and the share averted a small part of it"),
    ("radius-institute-aim", "Brazil's", "the crash costs averted are a fraction of a percent of Brazil's GDP a year"),
]:
    p = AIM + f + ".json"
    row_set(p, "income_years_per_daly",
            label="Years of income spread over everyone, worth one healthy year",
            formula="$uov_per_daly / $uov_per_ln_consumption",
            explainer=("**Changed for consistency.** Ambitious Impact counts one DALY as 2.8 years of income, kept in the "
                       "evaluator view. " + THIN + "the income here is a GDP gain over income per person, spread over "
                       + who + " people roughly in proportion to income, so each person gains a tiny share x (" + x +
                       "), and a year of income spread so thinly is ln(1 + x)/x = one unit of log-consumption (1.44 "
                       "doublings), not a doubling. That unit is worth the shared value of income in units of value, "
                       "converted to healthy years at the shared rate ({{row:income_years_per_daly}} years of income per "
                       "healthy year at your values), so this model moves with both sliders like every income model "
                       "(docs/normalization.md, decision of 2026-10-31, 4)."))
rep(AIM + "health-rd-advocacy-aim.json", "at the site's value of a doubled income instead of 2.8 years",
    "at the site's value of income (one unit of log-consumption per year of income spread over everyone) instead of 2.8 years")
rep(AIM + "radius-institute-aim.json", "the income at the site's value of income (a doubling a year) over Brazil's GDP per person",
    "the income at the site's value of income (one unit of log-consumption per year of income spread over everyone) over Brazil's GDP per person")

# --- the rule
rep("docs/normalization.md",
    "4. **AIM's DALY-equivalents are decomposed** (scripts/aim-shared-rates.py): income at\n"
    "   `ln(2) * $uov_per_ln_consumption / $uov_per_daly` (AIM's 1/2.3 or 1/2.5 pinned), deaths at",
    "4. **AIM's DALY-equivalents are decomposed** (scripts/aim-shared-rates.py): income at\n"
    "   `ln(2) * $uov_per_ln_consumption / $uov_per_daly` per doubling (AIM's 1/2.3 or 1/2.5 pinned), each gain counted\n"
    "   by its size per person (2.26, since 2026-12-02: a year of income spread thinly is one unit of log-consumption,\n"
    "   1/ln 2 doublings), deaths at")
rep("docs/normalization.md", "\n## 3. Invariants\n", """
### 2.26 Income gains by their size per person (2 December 2026, owner)

A gain of a share x of a person's consumption for a year is **ln(1 + x) of log-consumption**, worth
`$uov_per_ln_consumption` units of value each (a doubling, x = 1, is ln 2: one unit of value at GiveWell's weight).
That is GiveWell's log-consumption rule, the site's own templates' (`ln(1 + gain / consumption)` per person-year)
and Ambitious Impact's doublings (log2(1 + x)), so most models already follow it. What it rules out is counting
a sum of money divided by income per person, "years of income", as that many doublings: the same money is worth
more as a small raise for many people than as a doubling for a few, since each extra dollar to the same person
matters less. A year of income spread thinly over many people (a GDP gain or loss, a few hundredths of each
person's income) is ln(1 + x)/x → **one unit of log-consumption**, 1/ln 2 = 1.44 doublings; a year of income to
the same people is a doubling (ln 2). Between the two, a model counts the gain per person at its size.

Life satisfaction rises with the log of income too (about 0.3 points of 0–10 life satisfaction per doubling
among individuals, McGuire 2026, "Income is irrelevant or almost all you need for wellbeing, depending on which
study you believe", https://forum.effectivealtruism.org/posts/6BRM4iW9Ck88ynn2k/income-is-irrelevant-or-almost-all-you-need-for-wellbeing),
so the rule holds on a wellbeing reading as well. A country-wide gain has the weakest evidence: between
countries, getting richer raises reported wellbeing less clearly (the Easterlin paradox) and people compare
their income with others'; the models of growth and GDP gains say so in their write-ups.

Applied by scripts/_income-by-size.py: growth-policy-advocacy-aim (its income gap, already in log units, had
been valued as doublings), health-rd-advocacy-aim and radius-institute-aim (GDP losses over income per person,
spread thinly) now count 1/ln 2 times their income; the evaluator views keep Ambitious Impact's figures. Every
other model already counted income by its size. inventory/rule-changes/income-by-size.md lists what moved.

## 3. Invariants
""")

rep(".claude/skills/audit-cea/references/checklist.md",
    "- [ ] Household size from `@household_size.<place>`, not a typed or study-sample figure without reason.\n",
    "- [ ] Household size from `@household_size.<place>`, not a typed or study-sample figure without reason.\n"
    "- [ ] Income by its size per person: a gain of a share x of a person's income for a year is ln(1 + x) of\n"
    "      log-consumption (a doubling ln 2); money over income per person (\"years of income\") spread thinly over\n"
    "      many people is one unit each, not a doubling (normalization.md 2.26).\n")
print("income-by-size applied")
