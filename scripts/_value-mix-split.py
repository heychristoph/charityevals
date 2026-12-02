"""Rule value-mix (2 Dec 2026, owner): a multiple of cash that stands for lives saved is split into its deaths and
its income before the value of income is recalibrated, so deaths keep moving with the value of a life
(docs/normalization.md 2.27). This part: GiveWell's counterfactual values of a dollar of Global Fund or PMI, Gavi
and domestic government spending, and the site's values of a dollar of a rich country's aid budget and of humanitarian
aid, read by every model that values funding they displace, bring in or move, are multiplied by
$<kind>_value_multiplier (1 at the defaults and in the evaluators' views: nothing moves now)."""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PAT = re.compile(r"@givewell_shared\.cf_value_(global_fund|gavi|government)(_india)?\b|@aid_value\.(oda|humanitarian)_vs_cash\b")


def wrap(m):
    return f"({m.group(0)} * ${m.group(1) or m.group(3)}_value_multiplier)"


n_files = n = 0
for p in sorted((ROOT / "models").rglob("*.json")):
    raw = p.read_text()
    out, k = [], 0
    for line in raw.split("\n"):
        if line.lstrip().startswith('"formula":') and PAT.search(line) and "_value_multiplier" not in line:
            line, c = PAT.subn(wrap, line)
            k += c
        out.append(line)
    if k:
        s = "\n".join(out)
        json.loads(s)
        p.write_text(s)
        n_files += 1
        n += k
print(f"value-mix: {n} reads of shared multiples of cash (GiveWell's counterfactual values, aid) in {n_files} models")

# --- GiveWell sheets that state a health programme's value only as a multiple of cash (grants, value of
# information, incubation): a row splits the multiple by what the programme buys, and the result reads it.
GW = ROOT / "models/grants/givewell"
MIXES = {
    "new_incentives": ("vaccination incentives", [
        "new-incentives-cost-effectiveness-november-2022", "new-incentives-june-2019-endline-updated-ni-early-2018",
        "new-incentives-ni-early-2018-with-baseline-rates", "new-incentives-expected-cost-effectiveness-2017-rct",
        "idinsight-value-model-new-incentives-endline-rct", "idinsight-model", "ird-global-mcct-value-information-evaluation",
        "ird-global-operational-funding-threshold-2023", "ird-global-zm-mccts-value-information"]),
    "water": ("chlorinated water", [
        "development-innovation-lab-dil-bridge-funding-water-vouchers-value", "development-innovation-lab-water-vouchers-value-information",
        "evidence-action-india-water-pilot-expansion-2023", "uduma-ilc-pilot-in-mali-option-value-february",
        "johns-hopkins-university-chobi7-bangladesh-voi"]),
    "vas": ("vitamin A supplementation", ["atlas-ai-atlasai-target-pop-optionality-voi"]),
    "top_charities": ("the health programmes GiveWell funds", [
        "clinton-health-access-initiative-chai-incubator-threshold", "clinton-health-access-initiative-chai-ppm-2024",
        "clinton-health-access-initiative-chai-msupply-voi-2025", "evidence-action-accelerator-renewal-november-2021",
        "evidence-action-rough-beta", "evidence-action-india", "international-rescue-committee-voi-irc-mini-incubator-june-27-2024",
        "johns-hopkins-university-ca-code-voi-threshold", "j-pal-vouchers-option-value-2024", "wehi-voi-walter-eliza-hall-iron-repletion"]),
}
GW_PINS = {"uov_per_daly": 2.3, "daly_per_child_death": 50.54461739130435}


def pin_givewell(raw):
    """GiveWell's own view keeps its weights, so the split is 1 there and the sheet still reproduces."""
    m = json.loads(raw)
    ev = m.get("evaluator")
    if not ev:
        return raw
    a = ev.setdefault("assumptions", {})
    # A split that reads only the value of health pins only GiveWell's healthy-year rate (an unread pin is an error).
    deaths = re.search(r"\$(life|global_fund|gavi|government|government_general|oda|humanitarian)_value_multiplier", raw)
    pins = GW_PINS if deaths else {"uov_per_daly": GW_PINS["uov_per_daly"]}
    missing = {k: v for k, v in pins.items() if k not in a}
    if not missing:
        return raw
    a.update(missing)
    i = raw.index('"evaluator":')
    j = i + len('"evaluator":')
    # re-serialise the evaluator object in place, keeping the rest of the file as it is
    depth, k = 0, raw.index("{", j)
    for k2 in range(k, len(raw)):
        c = raw[k2]
        if c == "{":
            depth += 1
        elif c == "}":
            depth -= 1
            if depth == 0:
                break
    indent = raw[raw.rindex("\n", 0, i) + 1:i]
    nxt = raw.index("\n", k) + 1
    step = len(raw[nxt:]) - len(raw[nxt:].lstrip(" ")) - len(indent)
    new = json.dumps(ev, indent=step, ensure_ascii=False).replace("\n", "\n" + indent)
    return raw[:k] + new + raw[k2 + 1:]


def add_mix(mid, row, out_old, out_new):
    p = GW / f"{mid}.json"
    raw = p.read_text()
    assert raw.count(out_old) == 1, (mid, raw.count(out_old), out_old)
    raw = raw.replace(out_old, out_new)
    i = raw.index('"id": "cash_benchmark"')
    start = raw.rindex("\n", 0, raw.rindex("{", 0, i)) + 1
    ind = raw[start:raw.index("{", start)]
    nxt = raw.index("\n", start) + 1
    step = len(raw[nxt:]) - len(raw[nxt:].lstrip(" ")) - len(ind)
    body = json.dumps(row, indent=step, ensure_ascii=False).replace("\n", "\n" + ind)
    raw = raw[:start] + ind + body + ",\n" + raw[start:]
    raw = pin_givewell(raw)
    json.loads(raw)
    p.write_text(raw)


for k, (what, ids) in MIXES.items():
    for mid in ids:
        add_mix(mid, {
            "id": "value_mix",
            "label": f"Multiple of cash split by what it buys: its deaths at your value of a life ({what})",
            "format": "multiple",
            "formula": f"@value_mix.{k}_deaths * $life_value_multiplier + 1 - @value_mix.{k}_deaths",
            "explainer": f"**Changed for consistency.** GiveWell states this programme's value only as a multiple of cash, "
                         f"worked out at its own values of a life and of income. The site splits it as GiveWell's full "
                         f"analyses of {what} do (@value_mix.{k}_deaths in deaths averted, the rest income), so its deaths "
                         f"move with your value of a life and its income stays income (docs/normalization.md 2.27). "
                         f"1 at the defaults and in GiveWell's view."},
            "* cash_benchmark)", "* cash_benchmark * value_mix)")

add_mix("miraclefeet-monitoring-may-2023-voi-vet-complete", {
    "id": "value_mix",
    "label": "Multiple of cash split by what it buys: its healthy years at your value of a healthy year (clubfoot treatment)",
    "format": "multiple",
    "formula": "@value_mix.clubfoot_health * $health_value_multiplier + 1 - @value_mix.clubfoot_health",
    "explainer": "**Changed for consistency.** GiveWell states clubfoot treatment's value only as a multiple of cash, worked "
                 "out at its own values of health and income. The site splits it: mostly disability averted "
                 "(@value_mix.clubfoot_health), valued at your value of a healthy year, the rest income "
                 "(docs/normalization.md 2.27). 1 at the defaults and in GiveWell's view."},
    "* cash_benchmark)", "* cash_benchmark * value_mix)")

# --- Two sheets that start from a typed multiple for deaths of children under five alone (the other parts are
# worked out from it in proportion): that multiple is all deaths.
for mid in ["against-malaria-foundation-insecticide-treated-net-itn-2026-05",
            "international-rescue-committee-global-vaccines-based-on-new-incentives"]:
    p = GW / f"{mid}.json"
    raw = p.read_text()
    m = json.loads(raw)
    row = next(r for r in m["rows"] if r["id"].startswith("initial_cost_effectiveness_in_terms_of_multiples_o"))
    rid = row["id"]
    fin = next(r for r in m["rows"] if r["id"].startswith("final_cost_effectiveness_in_terms_of_multiples_o"))
    old = f'"formula": "{fin["formula"]}"'
    assert raw.count(old) == 1, mid
    raw = raw.replace(old, old.replace(f"{rid} /", f"{rid} * $life_value_multiplier /", 1))
    raw = pin_givewell(raw)
    json.loads(raw)
    p.write_text(raw)
print("value-mix: GiveWell's multiples of cash for health programmes split")

# --- GiveWell's own view keeps GiveWell's weights wherever the split is read.
for p in sorted(GW.glob("*.json")):
    raw = p.read_text()
    if "_value_multiplier" in raw or "value_mix" in raw:
        new = pin_givewell(raw)
        if new != raw:
            json.loads(new)
            p.write_text(new)

# --- Teaching at the Right Level's governments pay from education budgets, whose other uses are education:
# income, not GiveWell's mix for government health spending.
TARL = ROOT / "models/global-health/teaching-at-the-right-level-africa-tlycs.json"
rep_old = "(total_cost_core - nonprofit_cost_core) / (total_cost_core * cost_multiplier) * (@givewell_shared.cf_value_government * $government_value_multiplier)"
raw = TARL.read_text()
assert raw.count(rep_old) == 1
raw = raw.replace(rep_old, "(total_cost_core - nonprofit_cost_core) / (total_cost_core * cost_multiplier) * @givewell_shared.cf_value_government")
json.loads(raw)
TARL.write_text(raw)
raw = TARL.read_text()
old = "the site's one figure for redirected government money (docs/normalization.md 2.20). A cost of the resources TaRL"
assert raw.count(old) == 1
raw = raw.replace(old, "the site's one figure for redirected government money (docs/normalization.md 2.20), all of it income: "
                       "education budgets would otherwise buy education, so the split of GiveWell's figure for health "
                       "budgets into deaths and income (2.27) doesn't apply. A cost of the resources TaRL")
json.loads(raw)
TARL.write_text(raw)
print("value-mix: GiveWell's own view pinned; TaRL's education budgets kept as income")

# --- Evidence Action India counts in under-five life-equivalents at GiveWell's weights, a unit (its alternative use
# of government money is typed in it): the split goes on the result, so the unit no longer moves with the value
# of a life.
EAI = GW / "evidence-action-india.json"
raw = EAI.read_text()
for old, new in [
    ('"formula": "@moral_weights.uov_per_death_under5 * $life_value_multiplier / @cash.uov_per_dollar"',
     '"formula": "@moral_weights.uov_per_death_under5 / @cash.uov_per_dollar"'),
    ("GiveWell's current moral weight, 116.25 units of value, times the weight on a life under Your values.",
     "GiveWell's current moral weight, 116.25 units of value, a unit the whole sheet counts in (its alternative "
     "use of government money is typed in it too); the result is split by what it buys instead (row \\\"Multiple "
     "of cash split by what it buys\\\", docs/normalization.md 2.27)."),
]:
    assert raw.count(old) == 1, old[:60]
    raw = raw.replace(old, new)
json.loads(raw)
EAI.write_text(raw)

# --- Government money outside health programmes: a tax's running costs, enforcement, revenue raised, safety nets.
GENERAL = ["lead-exposure-elimination-project-leep-2024", "lead-exposure-elimination-project-leep",
           "lead-exposure-elimination-project-aim", "vehicle-emissions-advocacy-aim", "radius-institute-aim",
           "center-for-alcohol-policy-solutions-aim", "concentric-policies-aim", "tax-justice-network-charityevals",
           "ai-first-lmic-ai-growth-tax-think-tank-charityevals", "world-food-programme-charityevals-systems"]
for mid in GENERAL:
    (p,) = (ROOT / "models").rglob(f"{mid}.json")
    raw = p.read_text()
    assert "$government_value_multiplier" in raw, mid
    raw = raw.replace("$government_value_multiplier", "$government_general_value_multiplier")
    json.loads(raw)
    p.write_text(raw)
print("value-mix: government money outside health programmes at its own split")
