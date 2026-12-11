"""Rule cattle-lows-fixes (Dec 2026): the fixes from the audit of rule cattle-lows
(inventory/rule-changes/cattle-lows-audit-r1.md).

- The lives-added channel's ruminant term in three parts: dairy cows by milk (as rule cattle-lows), sheep and goats by
  sheep and goat meat, beef animals by beef and buffalo meat. lives.bovine_supply_* (beef, buffalo, sheep and goat
  pooled) become lives.beef_supply_* (beef and buffalo) and lives.sheep_goat_supply_* (FAOSTAT items 2731 and 2732, the
  figures already in their notes); new sad_factors.meal_cattle_sheep_part.
- Notes and the rules document say what the site now does (2.4, 2.25); the meal note names the calves slaughtered young.

  npx tsx scripts/rule-change.ts cattle-lows-fixes --apply scripts/_cattle-lows-fixes.py
"""
import json
import sys
from pathlib import Path

sys.dont_write_bytecode = True
root = Path(__file__).resolve().parent.parent
src = (root / "scripts/_cattle-transport-fixes.py").read_text()
head = src[: src.index('# --- lives.bovine_supply_*')]
bovine = src[src.index('OWID = '): src.index('def bovine_facts')]
facts = src[src.index('# --- 1. The shared cattle'): src.index('# --- the dairy serving')]
facts = facts.replace("ctf.restate()\n", "")
facts = facts.replace("pigs_py, dairy_py, beef_py, small_ruminants_py, other_mammals_py = 0.17, 0.0067, 0.037, 0.136, 0.26",
                      "pigs_py, dairy_py, beef_py, small_ruminants_py, other_mammals_py = 0.17, 0.0067, 0.037 - 0.0067, 0.136, 0.26")
assert "0.037 - 0.0067" in facts
# Only the figures are wanted here: the notes are not rewritten.
facts = facts.replace('def renote(row, txt):\n', 'def renote(row, txt):\n    return\n').replace("assert ex2 != ex\n", "")
ns = {"__file__": str(root / "scripts/_cattle-transport-fixes.py")}
exec(head + bovine, ns)
exec(facts, ns)
g = ns
R, load, save, sub1 = g["R"], g["load"], g["save"], g["sub1"]
assert R(g["meal"]) == 0.08683, g["meal"]
sheep_share = g["sheep_part"] / g["cattle_days"]
dairy_share = g["dairy_part"] / g["cattle_days"]

# --- facts/sad_factors.json: the sheep and goat part; the meal note names the calves slaughtered young ------------------
sf_path, sf = load("facts/sad_factors.json")
by = {r["id"]: r for r in sf["rows"]}
d = by["meal_cattle_dairy_part"]
assert d["value"] == R(dairy_share), (d["value"], dairy_share)
d["explainer"] = ("How much of the meal's ruminant suffering is dairy cows and their calves: the lives-added channel scales this part by each "
                  "group's milk, sheep and goats' part (meal_cattle_sheep_part) by its sheep and goat meat, and the rest by its beef and buffalo meat.")
if "meal_cattle_sheep_part" not in by:
    i = next(n for n, r in enumerate(sf["rows"]) if r["id"] == "meal_cattle_dairy_part")
    sf["rows"].insert(i + 1, {
        "id": "meal_cattle_sheep_part", "domain": "share",
        "label": "Sheep and goats' part of the meal's cattle, sheep and goat share",
        "unit": "share", "format": "percent", "value": R(sheep_share), "kind": "estimate",
        "source": {"title": "Computed from the rebuilt meal (sad_factors.sads_per_meal_replaced, rule cattle-lows-fixes)",
                   "note": f"Sheep and goats {g['sheep_part']:.3f} days (0.136 a person-year x {g['sheep_animal']:.2f}: their life and journeys) over the "
                           f"cattle, sheep and goat part {g['cattle_days']:.3f} (dairy cows {g['dairy_part']:.3f}, beef animals {g['beef_part']:.3f}), all at "
                           f"the cattle weight: {sheep_share:.4f}."},
        "explainer": "How much of the meal's ruminant suffering is sheep and goats: the lives-added channel scales this part by each group's sheep and goat meat.",
    })
m = by["sads_per_meal_replaced"]
CALVES = (" The slaughter count also holds about 10 million calves killed young (6 to 20 million: the EU's 4.0 million, Eurostat 2023, and New "
          "Zealand's bobby calves), already in the dairy part, and the 0.0067 includes dairy lives that end outside it (buffalo, India's cows); the "
          "two offset within 0.03% of the meal, so neither is taken out (rule cattle-lows audit).")
note = m["source"]["note"]
k = note.find(" Before: ")
if CALVES not in note:
    m["source"]["note"] = note[:k] + CALVES + note[k:]
save(sf_path, sf)

# --- facts/lives.json: beef and buffalo, sheep and goats apart -------------------------------------------------------------
lv_path, lv = load("facts/lives.json")
rows = lv["rows"]
for grp, (beef, small) in g["BOVINE"].items():
    i = next(n for n, r in enumerate(rows) if r["id"] == f"bovine_supply_{grp}")
    old = rows[i]
    label = g["GROUP_LABEL"][grp]
    base = {"domain": "positive", "section": old["section"], "unit": "kg / person / year", "format": "number", "kind": "observed"}
    beef_row = {"id": f"beef_supply_{grp}", **{k2: base[k2] for k2 in ("domain", "section")},
                "label": f"Beef and buffalo meat available per person a year, {label}", "unit": base["unit"], "format": "number", "value": R(beef), "kind": "observed",
                "source": {"title": "FAO Food Balance Sheets via Our World in Data: beef and buffalo meat, food available for consumption, kilograms per person per year, 2023",
                           "url": old["source"]["url"], "retrieved": old["source"]["retrieved"],
                           "note": f"{beef:.3f} kg (2023, FAOSTAT item 2731, as Our World in Data's chart carries it). Scales the meal's beef animals (the cattle share less its dairy and sheep and goat parts) by meat; dairy cows go by milk (dairy_supply) and sheep and goats by theirs (sheep_goat_supply), rule cattle-lows-fixes. This vintage's 2023 pig figures sit up to 4% below the pig_supply rows retrieved on 2026-11-18, so the ratios are each taken within one vintage."},
                "explainer": "Scales the beef animals a person eats, and their suffering, from the world's average diet to this group's."}
    sheep_row = {"id": f"sheep_goat_supply_{grp}", **{k2: base[k2] for k2 in ("domain", "section")},
                 "label": f"Sheep and goat meat available per person a year, {label}", "unit": base["unit"], "format": "number", "value": R(small), "kind": "observed",
                 "source": {"title": "FAO Food Balance Sheets via Our World in Data: sheep and goat meat, food available for consumption, kilograms per person per year, 2023",
                            "url": old["source"]["url"], "retrieved": old["source"]["retrieved"],
                            "note": f"{small:.3f} kg (2023, FAOSTAT item 2732, as Our World in Data's chart carries it). Scales the meal's sheep and goats (sad_factors.meal_cattle_sheep_part of the cattle share), rule cattle-lows-fixes."},
                 "explainer": "Scales the sheep and goats a person eats, and their suffering, from the world's average diet to this group's."}
    rows[i:i + 1] = [beef_row, sheep_row]
for grp in g["BOVINE"]:
    r = next(r for r in rows if r["id"] == f"dairy_supply_{grp}")
    r["source"]["note"] = r["source"]["note"].replace("as bovine_supply scales the rest by meat", "as beef_supply and sheep_goat_supply scale the rest by meat")
save(lv_path, lv)

# --- assumptions: three parts -------------------------------------------------------------------------------------------------
ap = root / "assumptions/default.json"
t = ap.read_text()
D, S = "@sad_factors.meal_cattle_dairy_part", "@sad_factors.meal_cattle_sheep_part"
for grp in ("low_income", "lower_middle_income", "upper_middle_income", "high_income"):
    old = f"(1 - {D}) * @lives.bovine_supply_{grp} / @lives.bovine_supply_world)"
    t = sub1(t, old, f"{S} * @lives.sheep_goat_supply_{grp} / @lives.sheep_goat_supply_world + (1 - {D} - {S}) * @lives.beef_supply_{grp} / @lives.beef_supply_world)")
assert "bovine_supply" not in t
EXPL = "scaled to this group's fish, poultry, pig meat, beef, buffalo, sheep and goat meat and, for dairy cows, milk (FAO)"
assert t.count(EXPL) == 5, t.count(EXPL)
t = t.replace(EXPL, "scaled to this group's fish, poultry and pig meat, beef and buffalo, sheep and goat meat and, for dairy cows, milk (FAO)")
ap.write_text(t)
json.loads(t)

# --- docs/normalization.md 2.4 and 2.25 ---------------------------------------------------------------------------------------
dp = root / "docs/normalization.md"
t = dp.read_text()
t = sub1(t, "stored to four figures: fish 0.5732, chickens 0.3574, pigs and other non-ruminant mammals 0.0397, and cattle, sheep and\ngoats 0.0296",
         "stored to four figures: fish 0.5740, chickens 0.3579, pigs and other non-ruminant mammals 0.0398, and cattle, sheep and\ngoats 0.0283")
t = sub1(t, "0.0870 SADs a\nmeal (`lives.sads_per_person_year` 95.2);",
         "0.0868 SADs a\nmeal (`lives.sads_per_person_year` 95.1; beef animals are FAOSTAT's cattle slaughtered less the culled dairy cows, which\nare the dairy part, rule cattle-lows);")
t = sub1(t, "read the cattle share too, scaled by the group's beef,\nbuffalo, sheep and goat meat over the world's (`lives.bovine_supply_*`, FAOSTAT):",
         "read the cattle share too, in three parts over the world's: dairy cows (`sad_factors.meal_cattle_dairy_part`)\nby the group's milk (`lives.dairy_supply_*`), sheep and goats (`meal_cattle_sheep_part`) by their meat\n(`lives.sheep_goat_supply_*`) and beef animals by beef and buffalo meat (`lives.beef_supply_*`, all FAOSTAT):")
t = sub1(t, "Animals (`$animal_dalys_per_person_year_<g>`): ACE's 2,820 suffering-adjusted days for a year of the world's\naverage diet (the sheet the meal models' species shares come from), scaled to the group's fish, poultry and pig\nmeat (FAO),",
         "Animals (`$animal_dalys_per_person_year_<g>`): a person-year of the world's average diet, about 95 suffering-adjusted\ndays (`lives.sads_per_person_year`, 2.4), each species' share scaled to the group's fish, poultry, pig, beef and\nbuffalo, sheep and goat meat and, for dairy cows, milk (FAO),")
dp.write_text(t)

et = root / "src/lib/exchange-rates.test.ts"
t = et.read_text()
t = sub1(t, "a replaced meal's 0.0870 SADs", "a replaced meal's 0.0868 SADs")
et.write_text(t)
print(json.dumps({"dairy": dairy_share, "sheep": sheep_share, "beef": 1 - dairy_share - sheep_share}))
