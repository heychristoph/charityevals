# Helpers for scripts/_pledge-cost.py (raw row editing, as scripts/_coalition-credit.py).
def block(text, rid):
    ms = list(re.finditer(rf'^( *)"id": "{re.escape(rid)}",\n', text, re.M))
    assert len(ms) == 1, (rid, len(ms))
    pad = len(ms[0].group(1))
    prev = text.rfind("\n", 0, ms[0].start() - 1) + 1
    line = text[prev:ms[0].start() - 1]
    assert line.strip() == "{", (rid, line)
    bpad = len(line) - len(line.lstrip())
    step = pad - bpad
    start = prev + bpad
    close = re.compile(rf'^ {{{bpad}}}\}}', re.M).search(text, ms[0].end())
    return start, close.end(), bpad, step


def dump(obj, bpad, step):
    return json.dumps(obj, indent=step, ensure_ascii=False).replace("\n", "\n" + " " * bpad)


def edit_row(text, rid, fn):
    s, e, bpad, step = block(text, rid)
    obj = json.loads(text[s:e])
    fn(obj)
    return text[:s] + dump(obj, bpad, step) + text[e:]


def add_after(text, rid, *objs):
    s, e, bpad, step = block(text, rid)
    add = "".join(",\n" + " " * bpad + dump(o, bpad, step) for o in objs)
    return text[:e] + add + text[e:]


def replace_once(text, old, new):
    assert text.count(old) == 1, (old[:70], text.count(old))
    return text.replace(old, new)


files = {}


def get(path):
    if path not in files:
        files[path] = (ROOT / path).read_text()
    return files[path]


def put(path, text):
    files[path] = text


def setf(formula, explainer=None, label=None):
    def fn(o):
        o["formula"] = formula
        if explainer is not None:
            o["explainer"] = explainer
        if label is not None:
            o["label"] = label
    return fn


def row(id, label, formula, section="outcome", fmt="number", explainer=None, unit=None, **kw):
    o = {"id": id, "section": section, "label": label, "format": fmt}
    if unit:
        o["unit"] = unit
    o["formula"] = formula
    o.update(kw)
    if explainer:
        o["explainer"] = explainer
    return o


def judged(id, label, low, best, high, explainer, section="outcome", fmt="percent", domain="share"):
    return {"id": id, "domain": domain, "section": section, "label": label, "format": fmt,
            "value": {"low": low, "best": best, "high": high}, "kind": "judgment", "explainer": explainer}


UOV = "$uov_per_ln_consumption / @public_funds.compliance_cost_payer_multiple"
FX = "@fx.usd_per_eur_2025 * @cpi.usa_2024 / @cpi.usa_2025"
LMIC = "@survey_consumption.lmy_na_consumption_per_person_2024 * @survey_consumption.survey_to_na_world_median"
US = "@united_states.ce_expenditure_per_person_2024"
UK = "@united_kingdom.consumption_per_person_2024 * @survey_consumption.survey_to_na_gbr"
HEN_WHY = ("A pledge's compliance cost (docs/normalization.md 2.21, as for a won law: the resource cost is the same whoever forces the change, and customers pay): "
           "the hen-years credited before the evidence adjustment (which is about the benefit), times the shared cost of a cage-free hen-year "
           "(@compliance_costs.cage_free_cost_per_hen_year_eur at the enriched-cage gap, scaled by @compliance_costs.cage_free_battery_cost_ratio for battery hens), "
           "valued as money lost by those who bear it: the shared payer multiple times spending per person in the country, on the log scale; in low- and "
           "middle-income countries the cost is @compliance_costs.cost_price_level_lmic of the euro figure and the payers' spending is the national-accounts "
           "average of those countries on the survey scale. Over the same side effects as the hens' gain.")
BRO_WHY = ("A pledge's compliance cost (docs/normalization.md 2.21): the broilers credited before the evidence adjustment, times the shared extra cost of a bird raised to "
           "the Better Chicken Commitment (@compliance_costs.broiler_ecc_cost_per_bird_eur; a bird under the space-only standard costs the share "
           "@compliance_costs.broiler_space_only_cost_share of it), valued as money lost by those who bear it (shared payer multiple times spending per person, log scale).")


def hen_cost(basis, batt, hic=None, hic_cons=None, mult="unmodelled_benefits_adj"):
    """Formula for a hen branch: basis hen-years; hic = share in rich countries (None: all low and middle income; "1": all rich)."""
    if hic == "1":
        pay = f"1 / {hic_cons}"
    elif hic is None:
        pay = f"@compliance_costs.cost_price_level_lmic / payer_consumption_lmic"
    else:
        pay = f"({hic} / {hic_cons} + (1 - {hic}) * @compliance_costs.cost_price_level_lmic / payer_consumption_lmic)"
    mix = "1" if batt == "0" else "@compliance_costs.cage_free_battery_cost_ratio" if batt == "1" else f"({batt} * @compliance_costs.cage_free_battery_cost_ratio + 1 - {batt})"
    return (f"-{basis} * {mix} * @compliance_costs.cage_free_cost_per_hen_year_eur * {FX} * {pay} * {UOV}" + (f" * (1 + {mult})" if mult else ""))


def bro_cost(basis, full, pay, mult=None):
    f = f"{full} + (1 - {full}) * @compliance_costs.broiler_space_only_cost_share" if full not in (None, "1") else ("1" if full == "1" else "@compliance_costs.broiler_space_only_cost_share")
    m = f" * (1 + {mult})" if mult else ""
    return f"-{basis} * ({f}) * @compliance_costs.broiler_ecc_cost_per_bird_eur * {FX} * {pay} * {UOV}{m}"


def payer_rows(us=False, lmic=True, uk=False, sec="outcome"):
    out = []
    if us or uk:
        out.append(row("payer_consumption_hic", "Spending per person of the people who pay in rich countries (survey scale)", US if us else UK, sec, "usd",
                       "The site's figure for the payers of a won rule's compliance cost (docs/normalization.md 2.21): US household spending per person (Consumer Expenditure Survey)." if us else
                       "The site's European figure (UK household consumption per person on the survey scale), standing in for the rich countries' shoppers, as in Animal Policy International's model."))
    if lmic:
        out.append(row("payer_consumption_lmic", "Spending per person of the people who pay in low- and middle-income countries (survey scale)", LMIC, sec, "usd",
                       "National-accounts household consumption per person of the low- and middle-income countries together, times the survey-to-accounts ratio (median of the site's countries): the scale the payers' loss is valued on (docs/normalization.md 2.21)."))
    return out


def tail_rows(prefix_total, per_dollar_extra=" * marginal_vs_past_average", marginal=True):
    pd = "compliance_uov / cost_total * donor_cost_share" + (" * marginal_vs_past_average" if marginal else "")
    return [
        row("compliance_uov_per_donor_dollar", "Pledges' compliance costs per dollar you give, units of value (negative)", pd, "species", "small", unit="uov / $"),
        row("ced_from_uov", "Compliance costs, in chicken-equivalent pain days per dollar you give (negative)",
            "compliance_uov_per_donor_dollar / ($chicken_vs_person * $daly_per_sad * $uov_per_daly)", "species",
            explainer="The bridge from units of value into this model's unit (docs/normalization.md 2.6): the headline multiplies the unit's conversion back, so the people's cost reaches healthy years through the shared money conversion, not the animal one."),
    ]


def add_before(text, rid, *objs):
    s, e, bpad, step = block(text, rid)
    add = "".join(dump(o, bpad, step) + ",\n" + " " * bpad for o in objs)
    return text[:s] + add + text[s:]


def egg_side(path, leak="se_leakage_share", unm="unmodelled_benefits_adj", sec="adjustments", subst_id="se_substitution_share", label_sub=None, where=""):
    """Egg branches: the leakage row reads the egg figure; a substitution row beside it, both summed in the side-effects row."""
    t = get(path)

    def f(o):
        o["formula"] = "@sad_factors.egg_market_leakage_share"
        o["explainer"] = ("The shared figure (@sad_factors.egg_market_leakage_share): when a buyer stops taking caged eggs, some are still produced and sold to other buyers for a while "
                          "(Norwood and Lusk's 0.91 eggs per egg not bought leaves about 9%). A harm, so negative: −9%, from −20% to −3%. Dearer eggs moving buyers to chicken are the next row" + where + ".")
        o["label"] = "Side effect: caged eggs sold elsewhere, as a share of the hens' gain"
    t = edit_row(t, leak, f)
    sub = {"id": subst_id, "section": sec, "label": label_sub or "Side effect: dearer cage-free eggs moving buyers to chicken, as a share of the hens' gain", "format": "percent",
           "side_effect": "added", "formula": "@sad_factors.egg_to_chicken_substitution_share",
           "explainer": "The shared figure (@sad_factors.egg_to_chicken_substitution_share): cage-free eggs cost 10-13% more, buyers switch a little to chicken meat (more animals per calorie): −5%, from −12% to 0. Egg branches only; a broiler branch keeps its own more-birds row (docs/normalization.md 2.21)."}
    t = add_after(t, leak, sub)

    def g(o):
        assert leak in o["formula"], o["formula"]
        o["formula"] = o["formula"].replace(leak, f"{leak} + {subst_id}", 1)
    t = edit_row(t, unm, g)
    put(path, t)


def costed(path, payers, branches, extra_rows=(), anchor="outcome_total", cu_formula=None, marginal=True, tail=True, total_row=True):
    """Add payer rows, branch cost rows (list of row dicts), the total, the per-dollar and the ced bridge; ced_per_donor_dollar adds it."""
    t = get(path)
    rows = list(payers) + list(extra_rows) + list(branches)
    total = cu_formula or " + ".join(b["id"] for b in branches)
    if total_row:
        rows.append(row("compliance_uov", "Pledges' compliance costs, units of value (negative)", total, "outcome", unit="uov"))
    t = add_after(t, anchor, *rows)
    if tail:
        t = add_before(t, "ced_per_donor_dollar", *tail_rows(None, marginal=marginal))

        def f(o):
            o["formula"] += " + ced_from_uov"
        t = edit_row(t, "ced_per_donor_dollar", f)
    put(path, t)


def mixpay(hic, cons="payer_consumption_hic"):
    return f"({hic} / {cons} + (1 - {hic}) * @compliance_costs.cost_price_level_lmic / payer_consumption_lmic)"


def hen_cost2(b, e, evid, hic, hic_cons, mult):
    """Branch with battery and enriched hen-years given as SADs rows: b and e are their SADs expressions."""
    S1, S2 = "@sad_factors.sads_per_hen_year_cage_to_aviary", "@sad_factors.sads_per_hen_year_enriched_to_aviary"
    pay = "1 / " + hic_cons if hic == "1" else (f"@compliance_costs.cost_price_level_lmic / payer_consumption_lmic" if hic is None else mixpay(hic, hic_cons))
    return (f"-({b} / {S1} * @compliance_costs.cage_free_battery_cost_ratio + {e} / {S2}) / {evid} * @compliance_costs.cage_free_cost_per_hen_year_eur * {FX} * {pay} * {UOV}" + (f" * (1 + {mult})" if mult else ""))


IMP_WHY = (" Our view only (ACE's and Ambitious Impact's published views carry no compliance cost or market side effect): the same pledge cost and the same egg market figures as our own models.")


def imp(path, anchor, payers, branches, edits, per_dollar, ced_edit, side=True, se_adj="se_leakage_share + se_substitution_share", extra=()):
    """An import, our view only: rows in an ours section (so the evaluator view is untouched), the shared egg side effects and the cost."""
    t = get(path)
    rows = list(payers) + list(extra)
    if side:
        rows += [{"id": "se_leakage_share", "section": None, "label": "Side effect: caged eggs sold elsewhere, as a share of the hens' gain", "format": "percent", "side_effect": "added",
                  "formula": "@sad_factors.egg_market_leakage_share", "explainer": "The shared figure (@sad_factors.egg_market_leakage_share): −9%, from −20% to −3%." + IMP_WHY},
                 {"id": "se_substitution_share", "section": None, "label": "Side effect: dearer cage-free eggs moving buyers to chicken, as a share of the hens' gain", "format": "percent", "side_effect": "added",
                  "formula": "@sad_factors.egg_to_chicken_substitution_share", "explainer": "The shared figure (@sad_factors.egg_to_chicken_substitution_share): −5%, from −12% to 0." + IMP_WHY},
                 row("se_market_adj", "Egg market side effects, as a share of the whole gain", se_adj, None, "percent", "The two shared egg figures, added (weighted by the hens' share of the gain where the model has other branches).")]
    rows += branches
    rows.append(row("compliance_uov", "Pledges' compliance costs, units of value (negative)", " + ".join(b["id"] for b in branches), None, unit="uov"))
    rows.append(row("compliance_uov_per_donor_dollar", "Pledges' compliance costs per dollar you give, units of value (negative)", per_dollar, None, "small", unit="uov / $"))
    rows.append(row("ced_from_uov", "Compliance costs, in chicken-equivalent pain days per dollar you give (negative)",
                    "compliance_uov_per_donor_dollar / ($chicken_vs_person * $daly_per_sad * $uov_per_daly)", None,
                    explainer="The bridge from units of value into this model's unit (docs/normalization.md 2.6)." + IMP_WHY))
    sec = json.loads(t[block(t, anchor)[0]:block(t, anchor)[1]]).get("section")
    for r in rows:
        r["section"] = sec
        if not r["id"].startswith("payer_") and r["id"] not in [x["id"] for x in extra]:
            r.setdefault("explainer", "Ours, not the source's." + IMP_WHY)
            r["published"] = 0  # the evaluator view keeps ACE's/AIM's own number: no cost, no market side effect
        if r["id"] in ("compliance_uov",) or r["id"].endswith("_compliance_uov"):
            r["explainer"] = r.get("explainer", "") + IMP_WHY
    t = add_after(t, anchor, *rows)
    for rid, old, new in edits:
        t = edit_row(t, rid, lambda o, old=old, new=new: o.update({"formula": (lambda f: (f.count(old) == 1 or (_ for _ in ()).throw(AssertionError((rid, old, f)))) and f.replace(old, new))(o["formula"])}))
    t = edit_row(t, "ced_per_donor_dollar", lambda o: o.update({"formula": ced_edit(o["formula"])}))
    put(path, t)
