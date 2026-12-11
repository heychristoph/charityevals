"""Rule cattle-lows (Dec 2026): the two lows left open by the audit of the cattle rules
(inventory/rule-changes/cattle-transport-audit-r2.md, findings 1 and 2).

1. Culled dairy cows out of the beef count: beef animals a person-year are FAOSTAT's cattle slaughtered (298.2 million
   in 2023 over 8.06 billion people, 0.037) less the dairy cows culled (0.0067), which the dairy part already counts with
   their whole life and journey: 0.0303. The meal, its four shares, the alternative-protein meal and the person-year follow.
2. The lives-added channel scales the meal's dairy cows by each group's milk, not its meat: new facts
   lives.dairy_supply_* (FAOSTAT milk excluding butter, item 2848, 2023, via Our World in Data) and
   sad_factors.meal_cattle_dairy_part (the dairy cows' part of the cattle share); the five animal_dalys_per_person_year_*
   rows split their cattle term into the dairy part x the milk ratio and the rest x the beef, buffalo, sheep and goat ratio.

  npx tsx scripts/rule-change.ts cattle-lows --apply scripts/_cattle-lows.py
The meal's computation is rule cattle-transport-fixes' (scripts/_cattle-transport-fixes.py, section 3), run here with
beef_py changed; facts are re-serialised (they round-trip exactly), assumptions edited by raw string replacement.
"""
import json
import re
import sys
from pathlib import Path

sys.dont_write_bytecode = True
root = Path(__file__).resolve().parent.parent
src = (root / "scripts/_cattle-transport-fixes.py").read_text()

# The fixes script's definitions, the facts module and the meal-mix judgments, without its writes.
head = src[: src.index('# --- lives.bovine_supply_*')]
bovine = src[src.index('OWID = '): src.index('def bovine_facts')]
facts = src[src.index('# --- 1. The shared cattle'): src.index('# --- the dairy serving')]
facts = facts.replace("ctf.restate()\n", "")
OLD_BEEF = "pigs_py, dairy_py, beef_py, small_ruminants_py, other_mammals_py = 0.17, 0.0067, 0.037, 0.136, 0.26"
assert facts.count(OLD_BEEF) == 1
facts = facts.replace(OLD_BEEF, "pigs_py, dairy_py, beef_py, small_ruminants_py, other_mammals_py = 0.17, 0.0067, 0.037 - 0.0067, 0.136, 0.26")
OLD_TXT = "beef animals 0.037 x {beef_animal:.1f} ("
assert facts.count(OLD_TXT) == 1
facts = facts.replace(OLD_TXT, "beef animals 0.0303 x {beef_animal:.1f} (FAOSTAT's 298.2 million cattle slaughtered in 2023 over 8.06 billion people, "
                               "0.037, less the dairy cows culled, 0.0067, which are the dairy part; ")
facts = facts.replace("(0.08982 before rule cattle-transport)", "(0.08695 before rule cattle-lows, 0.08982 before rule cattle-transport)")
assert "0.08695 before rule cattle-lows" in facts
facts = facts.replace("old_py = 95.03", "old_py = 95.21")
# A note is restated after the rules' shared prefix, keeping what came before.
facts = facts.replace(
    '    assert note.startswith(OLD_PREFIX), (row["id"], note[:80])\n',
    '    assert note.startswith(NEW_PREFIX), (row["id"], note[:80])\n')
assert 'note.startswith(NEW_PREFIX)' in facts
ns = {"__file__": str(root / "scripts/_cattle-transport-fixes.py")}
exec(head + bovine, ns)
ns["NEW_PREFIX"], NEXT = ns["NEW_PREFIX"], ("Restated with cattle's own figures and live transport (rule cattle-transport, docs/normalization.md 2.4, 10 Dec 2026; "
                                            "corrected by rules cattle-transport-fixes the same day and cattle-lows, 11 Dec 2026): ")
facts = facts.replace('    src["note"] = NEW_PREFIX + txt', '    src["note"] = NEXT + txt')
assert 'NEXT + txt' in facts
ns["NEXT"] = NEXT
exec(facts, ns)
g = ns
R, load, save, sub1, by, sf, sf_path = g["R"], g["load"], g["save"], g["sub1"], g["by"], g["sf"], g["sf_path"]

# --- the dairy cows' part of the cattle share ---------------------------------------------------------------------
dairy_part_share = g["dairy_part"] / g["cattle_days"]
rows = sf["rows"]
if not any(r["id"] == "meal_cattle_dairy_part" for r in rows):
    i = next(n for n, r in enumerate(rows) if r["id"] == "meal_sads_share_cattle")
    rows.insert(i + 1, {
        "id": "meal_cattle_dairy_part", "domain": "share",
        "label": "Dairy cows' part of the meal's cattle, sheep and goat share",
        "unit": "share", "format": "percent", "value": R(dairy_part_share), "kind": "estimate",
        "source": {"title": "Computed from the rebuilt meal (sad_factors.sads_per_meal_replaced, rule cattle-lows)",
                   "note": f"Dairy cows {g['dairy_part']:.3f} days (0.0067 a person-year x {g['dairy_cow_total']:.0f}: her life, calves sold, journeys) "
                           f"over the cattle, sheep and goat part {g['cattle_days']:.3f} (beef animals {g['beef_part']:.3f}, sheep and goats "
                           f"{g['sheep_part']:.3f}), all at the cattle weight: {dairy_part_share:.4f}."},
        "explainer": "How much of the meal's ruminant suffering is dairy cows and their calves: the lives-added channel scales this part by each group's milk and the rest by its beef, buffalo, sheep and goat meat.",
    })
else:
    next(r for r in rows if r["id"] == "meal_cattle_dairy_part")["value"] = R(dairy_part_share)
save(sf_path, sf)

# --- lives: the person-year and the milk supply ---------------------------------------------------------------------
MILK = {"low_income": 30.954767, "lower_middle_income": 77.821976, "upper_middle_income": 63.242123, "high_income": 192.08466, "world": 87.994286}
MILK_URL = "https://ourworldindata.org/grapher/per-capita-milk-consumption"
lv_path, lv = load("facts/lives.json")
lby = {r["id"]: r for r in lv["rows"]}
py = lby["sads_per_person_year"]
py["value"] = R(g["person_year"])
g["renote"](py, f"the rebuilt person-year (see sad_factors.sads_per_meal_replaced): fish {g['units'][0]:.1f}, birds {g['units'][1]:.1f}, pigs and other mammals "
                f"{g['units'][2]:.1f}, cattle, sheep and goats {g['units'][3]:.1f} in 2024 units.")
for grp, kg in MILK.items():
    rid = f"dairy_supply_{grp}"
    if rid in lby:
        continue
    i = next(n for n, r in enumerate(lv["rows"]) if r["id"] == f"bovine_supply_{grp}")
    bov = lv["rows"][i]
    lv["rows"].insert(i + 1, {
        "id": rid, "domain": "positive", "section": bov["section"],
        "label": f"Milk available per person a year, {g['GROUP_LABEL'][grp]}",
        "unit": "kg / person / year", "format": "number", "value": R(kg), "kind": "observed",
        "source": {"title": "FAO Food Balance Sheets via Our World in Data: milk excluding butter, food available for consumption, kilograms per person per year, 2023",
                   "url": MILK_URL, "retrieved": "2026-12-11",
                   "note": f"{kg:.3f} kg (2023, FAOSTAT item 2848, as Our World in Data's chart carries it). Scales the meal's dairy cows (sad_factors.meal_cattle_dairy_part of the cattle share) by milk, as bovine_supply scales the rest by meat (rule cattle-lows)."},
        "explainer": "Scales the dairy cows a person's milk keeps, and their suffering, from the world's average diet to this group's.",
    })
save(lv_path, lv)

# --- assumptions: the cattle term split into dairy (milk) and the rest (meat) ----------------------------------------
ap = root / "assumptions/default.json"
t = ap.read_text()
D = "@sad_factors.meal_cattle_dairy_part"
for grp in ("low_income", "lower_middle_income", "upper_middle_income", "high_income"):
    old = f"@sad_factors.meal_sads_share_cattle * @lives.bovine_supply_{grp} / @lives.bovine_supply_world / "
    t = sub1(t, old, f"@sad_factors.meal_sads_share_cattle * ({D} * @lives.dairy_supply_{grp} / @lives.dairy_supply_world + (1 - {D}) * "
                     f"@lives.bovine_supply_{grp} / @lives.bovine_supply_world) / ")
EXPL = "scaled to this group's fish, poultry, pig meat and beef, buffalo, sheep and goat meat (FAO)"
assert t.count(EXPL) == 5, t.count(EXPL)
t = t.replace(EXPL, "scaled to this group's fish, poultry, pig meat, beef, buffalo, sheep and goat meat and, for dairy cows, milk (FAO)")
ap.write_text(t)
json.loads(t)
print(json.dumps({"meal": [g["old_meal"], R(g["meal"])], "person_year": [95.21, R(g["person_year"])], "share": [R(x) for x in g["share"]],
                  "dairy_part_share": dairy_part_share, "alt": [g["alt_low"], g["alt"], g["alt_high"]],
                  "alt_share": {s: R(v) for s, v in g["alt_share"].items()}}, indent=1))
