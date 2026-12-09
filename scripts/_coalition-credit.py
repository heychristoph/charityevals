"""Rule coalition-credit (9 Dec 2026; docs/normalization.md 2.24, "Shared credit"): groups that claim the same outcome
read one split of it, and the cage-free counterfactuals are one value each.

1. facts/coalition_credit.json: per pool (Brazil's school meals, US institutional meals, Tesco's shrimp stunning, US
   cage-free pledges) each group's share, at most 100% in all (src/engine/coalition-credit.test.ts). Every model that
   credits the pool reads its own group's row instead of a typed share. Imports with no share row of their own (the
   Sociedade, Greener by Default, Sinergia's school meals, Shrimp Welfare Project's Tesco shrimp) take it in our view
   only (`published` 1 keeps ACE's view); The Humane League's and Aquatic Life Institute's own rows read it with ACE's
   figure in `published`.
2. facts/cage_free_counterfactual.json: `pledge_not_law_share_us` (1 - the share of Americans under a cage-free sales
   law) for the pledge stage, `cage_free_accountability_counterfactual` (0.2) for every accountability branch.
Models are edited by exact raw replacement of one row's text (or one formula string), never re-serialised.
"""
import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
M = ROOT / "models/animal-welfare"
RULE = "Rule coalition-credit (9 Dec 2026)"

# ---------------------------------------------------------------------------------------------------------- facts
NAMES = {
    "svb": "Sociedade Vegetariana Brasileira", "mercy_for_animals": "Mercy For Animals",
    "humane_world": "Humane World for Animals (with Humane Society International)", "sinergia": "Sinergia Animal",
    "others": "other groups and municipalities", "greener_by_default": "Greener by Default",
    "aquatic_life_institute": "Aquatic Life Institute", "shrimp_welfare_project": "Shrimp Welfare Project",
    "the_humane_league": "The Humane League", "compassion_in_world_farming": "Compassion in World Farming",
    "animal_equality": "Animal Equality",
}
POOLS = [
    ("brazil_school_meals", "Plant-based school meals in Brazil",
     [("svb", .35), ("mercy_for_animals", .30), ("humane_world", .20), ("sinergia", .10), ("others", .05)],
     "Our judgment (owner decision, 9 December 2026): one split of the credit for Brazilian school meals going plant-based, so the groups' models together never credit more than all of it (the five shares add to 100%; a test checks it). Resources: Sociedade Vegetariana Brasileira's programme is about $88,000 a year over 15 years in nine cities; Alimentação Consciente Brasil is Mercy For Animals and Humane World for Animals together; Sinergia's meat-reduction campaign is $248,000 across 25 institutions in several countries, so a small Brazilian school part. No Brazilian programme budgets are published. Each range is half to one and a half times the share."),
    ("us_institutional_meals", "Plant-based meals in US hospitals, universities, schools and food service companies",
     [("humane_world", .45), ("greener_by_default", .25), ("others", .30)],
     "Our judgment (owner decision, 9 December 2026): one split of the credit for US institutional menus going plant-based. Humane World for Animals' own estimate of its share was 60%, naming Greener by Default, the Better Food Foundation, the Good Food Institute and campus groups as the rest; Greener by Default's one hospital engagement carries 90% of its impact and overlaps the same hospitals. The Better Food Foundation, the Good Food Institute, Mercy For Animals' government and food service contracts and campus groups are in 'others'. Each range is half to one and a half times the share."),
    ("tesco_shrimp_stunning", "Tesco's 2024 shrimp stunning policy",
     [("mercy_for_animals", .40), ("aquatic_life_institute", .20), ("shrimp_welfare_project", .40)],
     "Our judgment (owner decision, 9 December 2026): the three groups that claim Tesco's August 2024 stunning policy (Mercy For Animals 50%, Aquatic Life Institute 24% by ACE's sheet, Shrimp Welfare Project 50% of its stunner programmes) share one credit that adds to 100%. Aquatic Life Institute keeps its own rows for Marks and Spencer and Waitrose, which nobody else claims. Whether Shrimp Welfare Project's stunner shrimp are Tesco's is taken from its 520 million shrimp a year, the same figure as Tesco's. Each range is half to one and a half times the share."),
    ("us_cage_free_pledges", "US corporate cage-free pledges and their accountability",
     [("humane_world", .25), ("the_humane_league", .25), ("mercy_for_animals", .20), ("compassion_in_world_farming", .10), ("animal_equality", .10), ("others", .10)],
     "Our judgment (owner decision, 9 December 2026), provisional: one split of the credit for the US cage-free pledges of 2015-2017 and the pressure that keeps them. The groups' shares of US corporate-campaign resources, from the budgets in their models (Humane World for Animals' corporate team, The Humane League's $3.37 million on US accountability, Mercy For Animals, Compassion in World Farming, Animal Equality), not checked against Form 990s. The Humane League's own estimate (ACE's: others 11-15%, so 87%) is replaced in our view only; ACE's view stays as published. Compassion in World Farming's and Animal Equality's rows have no US cage-free model reading them (Compassion's accountability model is the EU broiler tracker); Lever Foundation's cage-free work is in Asia. Ideas such as AI pledge accountability are theoretical and never ranked; they would share this pool. Each range is half to one and a half times the share."),
]
fact_rows = []
for pool, label, items, expl in POOLS:
    assert abs(sum(b for _, b in items) - 1) < 1e-9, pool
    for key, best in items:
        fact_rows.append({
            "id": f"{pool}_{key}", "domain": "share",
            "label": f"{label}: {NAMES[key]}'s share of the credit", "unit": "share", "format": "percent",
            "value": {"low": round(best * 0.5, 4), "best": best, "high": round(min(best * 1.5, 1), 4)},
            "kind": "judgment", "explainer": expl,
        })
(ROOT / "facts/coalition_credit.json").write_text(json.dumps({
    "id": "coalition_credit",
    "label": "Credit shared among the groups behind one outcome (ours): each pool's shares add to at most 100%",
    "rows": fact_rows}, indent=2, ensure_ascii=False) + "\n")
(ROOT / "facts/cage_free_counterfactual.json").write_text(json.dumps({
    "id": "cage_free_counterfactual",
    "label": "Cage-free pledges: what would have happened anyway (ours)",
    "rows": [
        {"id": "pledge_not_law_share_us", "domain": "share",
         "label": "Share of US pledged hens whose cage-free switch the pledge, not a state law, brought", "unit": "share", "format": "percent",
         "value": {"low": 0.73, "best": 0.77, "high": 0.8}, "kind": "judgment",
         "explainer": "One minus the share of Americans living in states with a cage-free sales law (23%, from 23% to 27%: @farm_animal_laws.us_sales_law_population_share): hens in those states would have gone cage-free by law whatever the pledge. 77%, from 73% to 80%. Abroad the share is 1. Timing and demand (a switch that would have come later anyway) are the years counted (Convention 5), so no further cut here; one value for every cage-free model's pledge stage."},
        {"id": "cage_free_accountability_counterfactual", "domain": "share",
         "label": "Share of a pressed cage-free pledge's switches in a year that would not have come that year anyway", "unit": "share", "format": "percent",
         "value": {"low": 0.05, "best": 0.2, "high": 0.45}, "kind": "judgment",
         "explainer": "Our judgment, one question per switch: would it have come this year anyway? Pressed pledges are kept at 92% against 77% for all due cage-free pledges (the Open Wing Alliance's tracker; the site's shared rate), about 0.16 of an average pressed pledge's switches; most pledge-driven switches follow deadlines and would have come a little later, so 0.2, from 0.05 to 0.45. The years brought forward are the years counted (Convention 5). One value for every cage-free accountability branch (Humane World for Animals, The Humane League, the Open Wing Alliance's UK work); The Humane League's and the Alliance's branches had 0.3."},
    ]}, indent=2, ensure_ascii=False) + "\n")


# ----------------------------------------------------------------------------------------------- raw row editing
def load(name):
    p = M / f"{name}.json"
    return p, p.read_text()


def block(text, rid):
    """(start, end, brace indent, step) of the row object with this id: from its `{` to its closing `}`."""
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
    s = json.dumps(obj, indent=step, ensure_ascii=False)
    return s.replace("\n", "\n" + " " * bpad)


def edit_row(text, rid, fn):
    s, e, bpad, step = block(text, rid)
    obj = json.loads(text[s:e])
    fn(obj)
    return text[:s] + dump(obj, bpad, step) + text[e:]


def add_after(text, rid, obj):
    s, e, bpad, step = block(text, rid)
    return text[:e] + ",\n" + " " * bpad + dump(obj, bpad, step) + text[e:]


def replace_once(text, old, new):
    assert text.count(old) == 1, (old[:70], text.count(old))
    return text.replace(old, new)


def to_formula(obj, formula, published=None, explainer=None, keep_source=True, share=False):
    """A typed input row becomes a calculated one reading a shared fact; `published` keeps the evaluator's figure."""
    out = {}
    for k, v in obj.items():
        if k == "domain" and share:
            out[k] = v
            continue
        if k in ("domain", "value", "kind"):
            continue
        if k == "source" and not keep_source:
            continue
        out[k] = v
        if k == "format":
            out["formula"] = formula
            if published is not None:
                out["published"] = published
    if "formula" not in out:
        out["formula"] = formula
        if published is not None:
            out["published"] = published
    if explainer is not None:
        out["explainer"] = explainer
    obj.clear()
    obj.update(out)


files = {}


def get(name):
    if name not in files:
        files[name] = load(name)[1]
    return files[name]


def put(name, text):
    files[name] = text


# 1. Brazil's school meals -------------------------------------------------------------------------- the imports
SHARE_ROW = lambda section, label, key, why: {
    "id": "coalition_share", "section": section, "label": label, "format": "percent",
    "formula": f"@coalition_credit.{key}", "published": 1,
    "explainer": f"{RULE}: our view takes only this group's share of the credit for the outcome, {why} (@coalition_credit; the groups' shares add to at most 100%). ACE's view credits it in full (1).",
}

t = get("sociedade-vegetariana-brasileira")
t = add_after(t, "mobiliser_share", SHARE_ROW("donor", "Share of the credit for Brazil's plant-based school meals that is this charity's, among the groups behind them", "brazil_school_meals_svb", "Mercy For Animals, Humane World for Animals and Sinergia press the same Brazilian schools"))
t = replace_once(t, '"formula": "(sads_per_dollar * donor_cost_share * marginal_vs_past_average) * mobiliser_share"', '"formula": "(sads_per_dollar * donor_cost_share * marginal_vs_past_average) * mobiliser_share * coalition_share"')
put("sociedade-vegetariana-brasileira", t)

t = get("greener-by-default")
t = add_after(t, "mobiliser_share", SHARE_ROW("species", "Share of the credit for US institutions' plant-based menus that is this charity's, among the groups behind them", "us_institutional_meals_greener_by_default", "Humane World for Animals and others work with the same hospitals, colleges and food service companies"))
t = replace_once(t, '"formula": "(ced_shrimp + ced_chicken + ced_fish + ced_pig) * mobiliser_share"', '"formula": "(ced_shrimp + ced_chicken + ced_fish + ced_pig) * mobiliser_share * coalition_share"')
put("greener-by-default", t)

t = get("sinergia-animal")
t = add_after(t, "mr_meals", {**SHARE_ROW("meat_reduction", "Share of the credit for Brazil's plant-based school meals that is Sinergia's, among the groups behind them", "brazil_school_meals_sinergia", "Sociedade Vegetariana Brasileira, Mercy For Animals and Humane World for Animals press the same Brazilian schools"), "id": "mr_coalition_share"})
t = replace_once(t, '"formula": "mr_meals * @sad_factors.sads_per_meal_replaced"', '"formula": "mr_meals * @sad_factors.sads_per_meal_replaced * mr_coalition_share"')
put("sinergia-animal", t)

# 2. Tesco's shrimp stunning ----------------------------------------------------------------------------------
t = get("aquatic-life-institute")
t = edit_row(t, "p1_of_success_contributed_by_ali_3", lambda o: to_formula(
    o, "@coalition_credit.tesco_shrimp_stunning_aquatic_life_institute", published=o["value"],
    explainer=f"{RULE}: ACE's 24% for this institute's part of Tesco's policy (20% to 28%) is replaced in our view by its share of one credit that Mercy For Animals and Shrimp Welfare Project also claim (@coalition_credit: 20%, 40%, 40%, adding to 100%). Its Marks and Spencer and Waitrose rows stay: no one else claims them. ACE's view keeps its figure. " + (o.get("explainer") or "")))
put("aquatic-life-institute", t)

t = get("shrimp-welfare-project")
t = add_after(t, "p1_number_of_shrimps_covered_annually", {
    "id": "p1_coalition_share", "domain": "share", "section": "p1_program_1_hsi_cea",
    "label": "Share of the credit for the stunner commitments that is this charity's, among the groups behind them (Tesco's shrimp at the shared split, the rest in full)",
    "format": "percent",
    "formula": "1 - p1_number_of_shrimps_covered_annually / p1_total_number_of_shrimps_produced_annually_covere * (1 - @coalition_credit.tesco_shrimp_stunning_shrimp_welfare_project)",
    "published": 1,
    "explainer": f"{RULE}: the 520 million shrimp a year that Tesco's policy covers are also claimed by Mercy For Animals and Aquatic Life Institute, so in our view this charity takes its share of that credit (@coalition_credit: 40%) on those shrimp and all of the other commitments' (nobody else claims them). ACE's view credits it in full (1)."})
t = replace_once(t, '"formula": "p1_total_number_of_shrimps_produced_annually_covere * p1_likelihood_of_stunners_being_deployed * p1_duration_of_impact * p1_years_discount * p1_wait_discount"', '"formula": "p1_total_number_of_shrimps_produced_annually_covere * p1_likelihood_of_stunners_being_deployed * p1_duration_of_impact * p1_years_discount * p1_wait_discount * p1_coalition_share"')
put("shrimp-welfare-project", t)

# 3. The Humane League's ACE model: US accountability, our view only -------------------------------------------
t = get("the-humane-league")
t = edit_row(t, "p1_contribution_made_by_other_organisations_to_this_2_shared", lambda o: to_formula(
    o, "1 - @coalition_credit.us_cage_free_pledges_the_humane_league", published=o["value"], share=True,
    explainer=f"{RULE}: ACE's estimate that others contribute 11% of the US accountability work (5% to 20%) is replaced in our view by one minus this charity's share of the credit for the US cage-free pledges, which Humane World for Animals, Mercy For Animals, Compassion in World Farming, Animal Equality and others also claim (@coalition_credit: 25%, adding to 100%). ACE's view keeps its figure. " + (o.get("explainer") or "")))
put("the-humane-league", t)

# 4. Our own models -------------------------------------------------------------------------------------------
# Mercy For Animals
t = get("mercy-for-animals-charityevals")
t = edit_row(t, "shr_attribution_share_shared", lambda o: to_formula(
    o, "@coalition_credit.tesco_shrimp_stunning_mercy_for_animals",
    explainer=f"{RULE}: reads its share of the one credit for Tesco's August 2024 shrimp stunning policy that Aquatic Life Institute and Shrimp Welfare Project also claim (@coalition_credit: 40%, 20%, 40%, adding to 100%), 40% from 20% to 60%, applied to the Albert Heijn shrimp as well. Before: a typed 50% (25% to 80%) among the groups behind the shrimp policies."))
t = edit_row(t, "hen_attribution_share_shared", lambda o: to_formula(
    o, "@coalition_credit.us_cage_free_pledges_mercy_for_animals",
    explainer=f"{RULE}: reads its share of the one credit for the US cage-free pledges that Humane World for Animals, The Humane League, Compassion in World Farming, Animal Equality and others also claim (@coalition_credit: 20%, from 10% to 30%, the groups' shares adding to 100%), applied to the hens in Brazil and Mexico too. Before: a typed 20% (10% to 35%) from the same budgets. Each group's credit is its own share, so the groups' models together never count a hen more than once."))
t = edit_row(t, "hen_counterfactual_adj", lambda o: to_formula(
    o, "hen_us_share * @cage_free_counterfactual.pledge_not_law_share_us + (1 - hen_us_share)",
    explainer=f"{RULE}: the one question of the pledge stage, would a state law rather than the pledge have brought the switch, answered for the hens' countries: the US part by the share of pledged hens outside states with cage-free sales laws (@cage_free_counterfactual.pledge_not_law_share_us, 77%), the hens in Brazil, Mexico, Canada and India (no such laws counted) in full. That a switch would have come later anyway, from premium and organic brands or demand, is the years counted (Convention 5), not cut here. Before: a typed 55% (35% to 80%) cutting for laws, brands and timing together."))
t = edit_row(t, "hen_counterfactual_adj", lambda o: o.update({"label": "Share of the hens' switches not due to state laws (the US part), the rest abroad in full"}))
t = add_after(t, "hen_switches_cap", {
    "id": "hen_us_share", "domain": "share", "section": "reach",
    "label": "Share of the hens credited that are in the US", "format": "percent",
    "value": {"low": 0.55, "best": 0.7, "high": 0.85}, "kind": "judgment",
    "explainer": "Our judgment, the share the model's beneficiaries field already uses: MFA's 125 million hens are about the size of the US cage-free flock, mostly US, with its affiliates' wins in Brazil and Mexico (about 9% each) and a little in Canada and India. 70%, from 55% to 85%."})
put("mercy-for-animals-charityevals", t)

t = get("mercy-for-animals-charityevals-plant-based")
t = edit_row(t, "sch_attribution_share_shared", lambda o: to_formula(
    o, "@coalition_credit.brazil_school_meals_mercy_for_animals",
    explainer=f"{RULE}: reads its share of the one credit for Brazilian school meals going plant-based that Sociedade Vegetariana Brasileira, Humane World for Animals and Sinergia also claim (@coalition_credit: 35%, 30%, 20%, 10% and 5% others, adding to 100%), 30% from 15% to 45%. Before: a typed 45% (20% to 75%) while the Sociedade and Sinergia credited themselves 100%. Its US government and food service shares (50%, 75%) are among 'others' of the US pool and stay typed: they are about 1.5 million meals against Humane World's 98.7 million."))
put("mercy-for-animals-charityevals-plant-based", t)

# Humane World for Animals
t = get("humane-society-of-the-united-states-charityevals-plant-based")
t = edit_row(t, "attribution_share_shared", lambda o: to_formula(
    o, "(us_meals_committed * us_new_share * us_meal_mix * us_attribution_share_shared + intl_meals_committed * intl_attribution_share_shared) / (us_meals_committed * us_new_share * us_meal_mix + intl_meals_committed)",
    explainer=f"{RULE}: the US meals' share and the meals abroad's, weighted by their SADs (the US meal mix). Before: one typed 60% (35% to 85%) for everything."))
t = add_after(t, "attribution_share_shared", {
    "id": "us_attribution_share_shared", "section": "adjustments",
    "label": "Humane World for Animals' share among the groups pressing US institutions for the same menus", "format": "percent",
    "formula": "@coalition_credit.us_institutional_meals_humane_world",
    "explainer": f"{RULE}: its share of the one credit for US institutional menus that Greener by Default (an ACE import, credited in our view at its share) and others (the Better Food Foundation, the Good Food Institute, campus groups, Mercy For Animals' contracts) also claim (@coalition_credit: 45%, 25%, 30%), 45% from 22% to 68%. Before: a typed 60% for every meal."})
t = add_after(t, "us_attribution_share_shared", {
    "id": "intl_attribution_share_shared", "section": "adjustments",
    "label": "Humane World for Animals' share among the groups behind the plant-based meals abroad", "format": "percent",
    "formula": "intl_brazil_share * @coalition_credit.brazil_school_meals_humane_world + (1 - intl_brazil_share) * intl_other_attribution_share_shared",
    "explainer": f"{RULE}: the Brazilian part of the 2.3 million meals abroad at its share of the one credit for Brazilian school meals (@coalition_credit: 20%, with Sociedade Vegetariana Brasileira, Mercy For Animals and Sinergia), the rest at the typed share below."})
t = add_after(t, "intl_attribution_share_shared", {
    "id": "intl_brazil_share", "domain": "share", "section": "adjustments",
    "label": "Brazil's share of the meals a year abroad", "format": "percent",
    "value": {"low": 0.1, "best": 0.2, "high": 0.4}, "kind": "judgment",
    "explainer": "Our judgment: the 2.3 million meals are in Brazil, Canada, India, South Africa, Thailand, the UK and Viet Nam; the charity gives no split. Brazil is the one with school meals, taken as a fifth, from a tenth to two fifths (the model's beneficiaries field puts about 1% of its result in Brazil)."})
t = add_after(t, "intl_brazil_share", {
    "id": "intl_other_attribution_share_shared", "domain": "share", "section": "adjustments",
    "label": "Humane World for Animals' share among the groups behind the meals abroad outside Brazil", "format": "percent",
    "value": {"low": 0.35, "best": 0.6, "high": 0.85}, "kind": "judgment",
    "explainer": "Our judgment, as before the shared split: other groups work with the same institutions, but the commitments counted are those it engaged directly. 60%, 35% to 85%."})
put("humane-society-of-the-united-states-charityevals-plant-based", t)

t = get("humane-society-of-the-united-states-charityevals-farm-animals")
t = edit_row(t, "acc_attribution_share_shared", lambda o: to_formula(
    o, "@coalition_credit.us_cage_free_pledges_humane_world",
    explainer=f"{RULE}: reads its share of the one credit for the US cage-free pledges and their accountability that The Humane League, Mercy For Animals, Compassion in World Farming, Animal Equality and others also claim (@coalition_credit: 25%, 25%, 20%, 10%, 10%, 10%, adding to 100%), 25% from 12.5% to 37.5%. Before: a typed 25% (12% to 45%) from the same budgets (The Humane League's $3.4 million on US accountability, Animal Charity Evaluators' 2025 review, and Humane World's own corporate team, which named Subway, Bloomin' Brands, Caribou Coffee, Krispy Kreme, Conagra, White Castle and Golden Corral among the companies that reached 100% in 2025, 2025 Annual Report p. 9)."))
t = edit_row(t, "acc_counterfactual_adj", lambda o: to_formula(
    o, "@cage_free_counterfactual.cage_free_accountability_counterfactual",
    explainer=f"{RULE}: the one value for every cage-free accountability branch (@cage_free_counterfactual: 0.2, from 0.05 to 0.45): pressed pledges are kept at 92% against 77% for all due cage-free pledges (the Open Wing Alliance's tracker), about 0.16 of an average pressed pledge's switches; this pool is every pledge-driven switch in the year, so 0.2. The years brought forward are the years counted (Convention 5). Unchanged in value."))
put("humane-society-of-the-united-states-charityevals-farm-animals", t)

# The Humane League's own builds
US_COST = 3372446 / (3372446 + 1604910)
for name in ("the-humane-league-charityevals-corporate-campaigns", "the-humane-league-charityevals-other-programmes"):
    t = get(name)
    t = edit_row(t, "thl_acc_share", lambda o: to_formula(
        o, "thl_us_cost_share * @coalition_credit.us_cage_free_pledges_the_humane_league + (1 - thl_us_cost_share) * thl_global_share",
        explainer=f"{RULE}: the US part of the work (by cost, {US_COST:.2f}) at its share of the one credit for the US cage-free pledges that Humane World for Animals, Mercy For Animals, Compassion in World Farming, Animal Equality and others also claim (@coalition_credit: 25%, adding to 100%), the global part at ACE's: other groups contribute 15% of The Humane League's global accountability work, and Alliance members press the same companies. The switches at companies Alliance members pressed and THL UK's are taken out of the pool, so what is left is THL's own campaigns. Before: ACE's 87% for both parts, which with Humane World's 25% and Mercy For Animals' 20% for the same pledges (Subway among them) added to more than 100%."))
    t = add_after(t, "thl_acc_share", {
        "id": "thl_us_cost_share", "domain": "share", "section": "adjustments",
        "label": "Share of The Humane League's cage-free accountability cost that is the US programme", "format": "percent",
        "value": round(US_COST, 3), "kind": "observed",
        "source": {"title": "Animal Charity Evaluators, The Humane League review: cage-free accountability programmes' costs", "url": "https://animalcharityevaluators.org/charity-review/the-humane-league/", "note": "US $3,372,446 and global $1,604,910 a year: 3.37 / 4.98."},
        "explainer": "The two programmes' costs as ACE lists them, the weights of the US and global shares of the work."})
    t = add_after(t, "thl_us_cost_share", {
        "id": "thl_global_share", "domain": "share", "section": "adjustments",
        "label": "The Humane League's share among the groups on the global accountability work", "format": "percent",
        "value": {"low": 0.7, "best": 0.85, "high": 0.95}, "kind": "judgment",
        "explainer": "ACE's estimate: other groups contribute 15% of the global accountability work (5-20% by ACE's bounds), so The Humane League's share is 0.85; the low end, 0.7, allows for Alliance members' part in its global campaigns."})
    t = edit_row(t, "acc_counterfactual_share", lambda o: to_formula(
        o, "@cage_free_counterfactual.cage_free_accountability_counterfactual",
        explainer=f"{RULE}: the one value for every cage-free accountability branch (@cage_free_counterfactual: 0.2, from 0.05 to 0.45): one question per switch, would it have come this year anyway. Pressed pledges are kept at 92% (the Open Wing Alliance's tracker, 2025 Fair and Fowl report) against 77% for all due cage-free pledges, (0.92 - 0.77) / 0.92, about 0.16, for an average pressed pledge; the switches credited here come from companies that had stalled or gone silent (Subway, Walmart, Ahold Delhaize; REWE dropped its deadline), where pressure matters more. Before: 0.3 (0.1 to 0.6), against 0.2 for Humane World's and the UK's. Each switch credited counts the shared years."))
    put(name, t)

t = get("the-humane-league-charityevals-other-programmes")
t = edit_row(t, "new_counterfactual_adj", lambda o: to_formula(
    o, "(new_us_share * @cage_free_counterfactual.pledge_not_law_share_us + (1 - new_us_share)) * (1 - later_pressed_share * acc_counterfactual_share)", share=True,
    explainer=f"{RULE}: the pledge stage's one question, would a state law rather than the pledge have brought the switch: the US part by the share of pledged hens outside states with cage-free sales laws (@cage_free_counterfactual.pledge_not_law_share_us, 77%), the rest abroad in full; then the share later pressed, as before. That a pledge would have come anyway later is the shared years counted. Before: 1 less the later-pressed share."))
t = add_after(t, "new_counterfactual_adj", {
    "id": "new_us_share", "domain": "share", "section": "adjustments",
    "label": "Share of the hens under the new commitments that are in the US", "format": "percent",
    "value": {"low": 0.2, "best": 0.5, "high": 0.8}, "kind": "judgment",
    "explainer": "Our judgment: THL's report counts four companies' new commitments 'around the world' without naming them or their countries; the US is half, from a fifth to four fifths (the battery-cage share above, 70%, also says mostly US and non-European)."})
put("the-humane-league-charityevals-other-programmes", t)

t = get("the-humane-league-charityevals-owa-grants")
t = edit_row(t, "owaacc_counterfactual_adj", lambda o: to_formula(
    o, "@cage_free_counterfactual.cage_free_accountability_counterfactual",
    explainer=f"{RULE}: the one value for every cage-free accountability branch (@cage_free_counterfactual: 0.2, from 0.05 to 0.45): one question per switch, would it have come this year anyway. Pressed pledges are kept at 92% against 77% for all due cage-free pledges (the Open Wing Alliance's tracker, 2025 Fair and Fowl report), (0.92 - 0.77) / 0.92 = 0.16; the switches credited here come from companies that had stalled or gone silent (REWE dropped its deadline; Best Western had gone quiet at about 70% cage-free). Before: 0.3 (0.1 to 0.6)."))
t = edit_row(t, "ukacc_counterfactual_adj", lambda o: to_formula(
    o, "@cage_free_counterfactual.cage_free_accountability_counterfactual",
    explainer=f"{RULE}: the one value for every cage-free accountability branch (@cage_free_counterfactual: 0.2, from 0.05 to 0.45). Most UK switches follow the 2025 pledge deadlines and would have come a little later; pressure moves the laggards (Iceland, at 29% cage-free in 2024, restored its pledge after THL UK's campaign). Pressed pledges are kept at 92% against 77% for hens in general, (0.92 - 0.77) / 0.92 = 0.16. Unchanged in value."))
put("the-humane-league-charityevals-owa-grants", t)

# Asia outreach (an idea): outside the US, no law to cut for
t = get("cage-free-outreach-asia-charityevals")
t = edit_row(t, "counterfactual_adj", lambda o: to_formula(
    o, "1",
    explainer=f"{RULE}: 1. The pledge stage's question is whether a law rather than the pledge would have brought the switch; no cage-free sales law is counted in South Korea (@cage_free_counterfactual covers the US only; abroad 1). That other groups already press the same companies is the attribution share below (Convention 2), and that a pledge would have come later anyway is the years counted (Convention 5), so cutting for them here counted them twice. Before: a typed 60% (30% to 85%) for the work 'already under way' of the Open Wing Alliance, KARA, Lever and the Korean Animal Welfare Association."))
put("cage-free-outreach-asia-charityevals", t)

for name, text in files.items():
    json.loads(text)
    (M / f"{name}.json").write_text(text)
print("coalition-credit:", len(files), "models edited, 2 fact files written")
