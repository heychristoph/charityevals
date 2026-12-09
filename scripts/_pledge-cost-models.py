# ------------------------------------------------------------------------------------------------------- facts
def fact_append(path, rows):
    d = json.loads(get(path))
    d["rows"].extend(rows)
    put(path, json.dumps(d, indent=2, ensure_ascii=False) + "\n")


API_SRC = {"title": "Animal Policy International, The Cost of Cage-Free Egg Imports (November 2026)",
           "url": "https://www.animalpolicyinternational.org/_files/ugd/71ce25_663c9ebe1509429e8cfc42b91d2a5b24.pdf", "page": "p. 4",
           "quote": "Van Horne and Bondt (2023) estimate that production costs in barn or aviary systems are 15% higher than in enriched cages and 21% higher than in barren battery cages.",
           "retrieved": "2026-11-18"}
fact_append("facts/compliance_costs.json", [
    {"id": "cage_free_battery_cost_ratio", "domain": "positive", "label": "Cost of moving a battery-caged hen cage-free, over an enriched-caged one (ratio)", "unit": "ratio", "format": "multiple",
     "value": {"low": 1.3, "best": 1.4, "high": 1.5}, "kind": "estimate", "source": API_SRC,
     "explainer": "21% over 15%: Animal Policy International's central estimate uses the enriched-cage gap, and the battery-cage gap is a fifth wider (Van Horne and Bondt 2023). Cross-check: Matthews and Sumner (2015, Poultry Science 94:552, PubMed abstract) find total cost 36% above a conventional cage for an aviary and 13% above for an enriched cage, so battery to aviary +36% against enriched to aviary about +20%, a ratio of 1.4 to 1.8 on their bases; as shares of a barn hen's cost the ratio is about 1.3. 1.4, from 1.3 to 1.5. One figure for every model costing a hen out of a battery cage (it replaces Animal Policy International's own typed row)."},
    {"id": "broiler_ecc_cost_per_bird_eur", "domain": "positive", "label": "Extra cost of raising a broiler to the European Chicken Commitment (Better Chicken Commitment) standard, per bird (euros)", "unit": "eur / bird", "format": "number",
     "value": {"low": 0.35, "best": 0.5, "high": 1.0}, "kind": "estimate",
     "source": {"title": "Wageningen Social and Economic Research (2025), Costs of the European Chicken Commitment in six EU countries (report 2025-138), Tables S.1-S.2, commissioned by Eurogroup for Animals",
                "url": "https://www.poultryworld.net/poultry/broilers/economics-of-slow-growing-broilers/",
                "page": "Tables S.1-S.2", "quote": "total costs after slaughter increase on average by 28 cents per kg carcass weight (18%), ranging from 25 cents (15%) in France to 32 cents (19%) in the Netherlands",
                "note": "The report's tables (read by an earlier investigation for this site: ECC adds 18.5% at farm, EUR 0.18-0.21 per kg live weight; 15.9% per kg carcass, +31 cents; 19.4% per kg meat, +46-49 cents) were not reopened when the figure was made a fact; the quote is a trade summary of the same study found on 9 December 2026 (the link). The industry-funded AVEC study (RSK ADAS) puts costs per kg of meat at +37.5%, not comparable per bird.",
                "retrieved": "2026-12-09"},
     "explainer": "About EUR 0.50 a bird: +EUR 0.31 per kg carcass for a bird of about 1.6 kg of carcass, plus the dearer slow-growing chick and the lower stocking density, which the per-kilogram figures include. From EUR 0.35 to EUR 1.0 (Nature Food's upper figure is USD 1 a kg). A won rule or a pledge costs this per bird raised to the standard; models scale it for birds under part of the standard (broiler_space_only_cost_share)."},
    {"id": "broiler_space_only_cost_share", "domain": "share", "label": "Cost of the lower stocking density alone, as a share of the full Better Chicken Commitment's cost", "unit": "share", "format": "percent",
     "value": {"low": 0.2, "best": 0.4, "high": 0.7}, "kind": "judgment",
     "explainer": "Our judgment (no study splits the cost; the Wageningen tables price the whole standard): the slower-growing breed and its feed take most of the extra cost of the full standard, the lower density (38 to 30 kg per square metre, about a fifth fewer birds per barn) the rest, so a bird under the space-only part costs 40% of the full figure (broiler_ecc_cost_per_bird_eur), from 20% to 70%. Read by every pledge branch whose birds are credited at the space-only SADs (sads_per_broiler_space_only)."},
    {"id": "cost_price_level_lmic", "domain": "share", "label": "Cost of keeping a hen cage-free or a bird to the commitment in a low- or middle-income country, as a share of the euro figure", "unit": "share", "format": "percent",
     "value": {"low": 0.3, "best": 0.5, "high": 0.8}, "kind": "judgment",
     "explainer": "Our judgment: feed is priced on the world market, while labour and housing are cheaper, so a hen-year costs about half the EU's in low- and middle-income countries, from 30% to 80%. Where it is read, the payers' spending is that of the low- and middle-income countries (the national-accounts average, times the survey ratio: US$2,114 at the defaults), so the cost is a bigger share of their consumption."},
])
t = get("facts/sad_factors.json")
d = json.loads(t)
old = next(r for r in d["rows"] if r["id"] == "cage_crate_market_leakage_share")
i = d["rows"].index(old)
d["rows"][i:i + 1] = [
    {"id": "egg_market_leakage_share", "domain": "signed", "label": "Caged eggs still sold to other buyers after a cage-free win, as a share of the hens' gain", "unit": "share", "format": "percent",
     "value": {"low": -0.2, "best": -0.09, "high": -0.03}, "kind": "judgment",
     "source": {"title": "charityevals' judgment, anchored on Norwood and Lusk (2011), Compassion, by the Pound, figure 8.2 (production_response_eggs)", "url": "https://reducing-suffering.org/comments-on-compassion-by-the-pound", "page": "Figure 8.2", "note": "One minus @sad_factors.production_response_eggs (0.91, from 0.97 to 0.8): -(1 - 0.91) = -9%, from -3% to -20%. Stored, as facts hold no formulas.", "retrieved": "2026-12-09"},
     "explainer": "When a buyer stops taking caged eggs, some are still produced and sold to other buyers for a while (Norwood and Lusk: a fall of 0.91 eggs per egg not bought), so fewer hens leave cages than the win covers: -(1 - production_response_eggs) = -9%, from -20% (the short run, barns already built) to -3%. A harm, so negative. The dearer eggs' move to chicken is egg_to_chicken_substitution_share. Replaces the bundled cage_crate_market_leakage_share (-10%, -25% to 0) on every egg branch."},
    {"id": "pork_market_leakage_share", "domain": "signed", "label": "Crated pork still sold to other buyers after a crate-free win, as a share of the sows' gain", "unit": "share", "format": "percent",
     "value": {"low": -0.4, "best": -0.26, "high": -0.1}, "kind": "judgment",
     "source": {"title": "charityevals' judgment, anchored on Norwood and Lusk (2011), Compassion, by the Pound, figure 8.2 (production_response_pork)", "url": "https://reducing-suffering.org/comments-on-compassion-by-the-pound", "page": "Figure 8.2", "note": "One minus @sad_factors.production_response_pork (0.74, from 0.85 to 0.6): -26%, from -10% to -40%. Stored, as facts hold no formulas.", "retrieved": "2026-12-09"},
     "explainer": "As egg_market_leakage_share, for pork: Norwood and Lusk's 0.74 pounds of pork production per pound not bought leaves 26% sold elsewhere: -(1 - production_response_pork) = -26%, from -40% to -10%. The old shared -10% was the egg figure applied to pork."},
    {"id": "egg_to_chicken_substitution_share", "domain": "signed", "label": "Dearer cage-free eggs moving buyers to chicken meat, as a share of the hens' gain", "unit": "share", "format": "percent",
     "value": {"low": -0.12, "best": -0.05, "high": 0}, "kind": "judgment",
     "explainer": "Our judgment (no study of egg-to-chicken switching found; USDA ERS's old cross-price elasticity of egg quantity with chicken price, 0.62, is unverified): cage-free costs raise the price of eggs by 10 to 13% (the cost of a hen-year over the retail value of 300 eggs); at a demand elasticity of -0.2 that is about 2% fewer egg meals, of which about a third become chicken meals. A chicken meal costs about 0.10 SADs (sads_per_meal_replaced 0.0898, in the same units) against 0.04 for a cage-free hen's egg meal: about 6 meals per hen-year at a net 0.06 each, 0.36 of the 7.84 SADs a hen-year gains: -5%, from -12% to 0. A harm, so negative. Read on egg (hen) branches only; broiler branches keep their own more-birds rows."},
]
put("facts/sad_factors.json", json.dumps(d, indent=2, ensure_ascii=False) + "\n")

M = "models/animal-welfare/"
# ------------------------------------------------------------------------------------------------------ Lever
p = M + "lever-foundation-charityevals.json"
egg_side(p)
costed(p, payer_rows(uk=True),
       [row("egg_compliance_uov", "New cage-free policies: compliance costs, units of value (negative)",
            hen_cost("egg_hen_years / evidence_adj", "battery_share", "hic_hen_share", "payer_consumption_hic"), explainer=HEN_WHY),
        row("prod_compliance_uov", "Producer shifts: compliance costs, units of value (negative)",
            hen_cost("prod_hen_years / evidence_adj", "battery_share", "hic_hen_share", "payer_consumption_hic"), explainer=HEN_WHY)],
       extra_rows=[judged("hic_hen_share", "Share of the hens in rich countries (Hong Kong and the rest of the world), where the payers are", 0, 0.07, 0.15,
                          "Our judgment from the beneficiary split (Hong Kong 5%, the rest of the world 5%, the other 90% in mainland China, the Philippines, Thailand, Malaysia and Indonesia): about 7% of the hens are in rich countries, from 0 to 15%; the rest pay at low- and middle-income prices.")])

# ------------------------------------------------------------------------------------------------ THL corporate
p = M + "the-humane-league-charityevals-corporate-campaigns.json"
egg_side(p)
costed(p, payer_rows(us=True),
       [row("hen_compliance_uov", "Cage-free switches under pressed commitments: compliance costs, units of value (negative)",
            hen_cost("animals_per_year * discounted_years * total_adj / evidence_adj", "battery_share", "hic_hen_share", "payer_consumption_hic"), explainer=HEN_WHY)],
       extra_rows=[judged("hic_hen_share", "Share of the hens switched that are in rich countries (the US, mostly), where the payers are", 0.6, 0.8, 0.95,
                          "Our judgment: the hens at companies THL pressed itself are mostly American (its US programme is 68% of the accountability cost and the US pledges cover far more hens per dollar than the global ones), the rest in Latin America, Asia and Africa. 80%, from 60% to 95%; the payers in rich countries are valued at US household spending.")])

# ------------------------------------------------------------------------------------------- Asia (our idea)
p = M + "cage-free-outreach-asia-charityevals.json"
egg_side(p)
costed(p, payer_rows(uk=True, lmic=False),
       [row("hen_compliance_uov", "Korean cage-free pledges: compliance costs, units of value (negative)",
            hen_cost("hen_years_credited / evidence_adj", "battery_share", "1", "payer_consumption_hic"), explainer=HEN_WHY + " South Korea is a rich country: the payers are valued at the site's European stand-in for rich-country shoppers.")],
       marginal=False)

# ----------------------------------------------------------------------------------------- AI pledge accountability
p = M + "ai-pledge-accountability-charityevals.json"
egg_side(p)
costed(p, payer_rows(uk=True),
       [row("hen_compliance_uov", "Pledges kept in Asia-Pacific and Latin America: compliance costs, units of value (negative)",
            hen_cost("animals_affected_per_year * discounted_years * total_adj / evidence_adj", "battery_share", "hic_hen_share", "payer_consumption_hic"), explainer=HEN_WHY)],
       extra_rows=[judged("hic_hen_share", "Share of the hens in rich countries (Japan, Korea), where the payers are", 0.05, 0.12, 0.25,
                          "From the beneficiary split (Japan 8%, South Korea 4%): about 12% of the hens are in rich countries, from 5% to 25%; the rest, in Latin America and the rest of Asia, pay at low- and middle-income prices.")],
       marginal=False)

# --------------------------------------------------------------------------------------------- AI-readable data
p = M + "ai-readable-animal-data-charityevals.json"
egg_side(p, unm="egg_unmodelled_benefits_adj")
costed(p, payer_rows(us=True, lmic=False),
       [row("hen_compliance_uov", "Eggs bought cage-free: compliance costs, units of value (negative)",
            hen_cost("egg_animals_affected * discounted_years * total_adj / evidence_adj", "1", "1", "payer_consumption_hic", "egg_unmodelled_benefits_adj"), explainer=HEN_WHY + " All of these hens are in the US."),
        row("chk_compliance_uov", "Chicken bought from higher-welfare farms: compliance costs, units of value (negative)",
            bro_cost("chk_animals_affected * discounted_years * total_adj / evidence_adj", "chk_bcc_share", "1 / payer_consumption_hic", "chk_unmodelled_benefits_adj"), explainer=BRO_WHY + " The birds are in the US.")],
       marginal=False)

# ------------------------------------------------------------------------------------------------------- MFA
p = M + "mercy-for-animals-charityevals.json"
egg_side(p, unm="hen_unmodelled_benefits_adj")
costed(p, payer_rows(us=True),
       [row("hen_compliance_uov", "Hens out of cages: compliance costs, units of value (negative)",
            hen_cost("hen_switches_per_year * hen_discounted_years * hen_total_adj / hen_evidence_adj", "hen_battery_share", "hen_us_share", "payer_consumption_hic", "hen_unmodelled_benefits_adj"), explainer=HEN_WHY),
        row("br_compliance_uov", "Broilers under the Better Chicken Commitment: compliance costs, units of value (negative)",
            bro_cost("br_wins_per_year * br_share_not_yet_compliant * br_discounted_years * br_total_adj / br_evidence_adj", "1", mixpay("br_us_share")), explainer=BRO_WHY + " The more-birds side effect (br_se_more_birds_share) is a change in animals, not in the cost per bird, so it does not scale this row.")],
       extra_rows=[judged("br_us_share", "Share of the broilers credited that are in the US, where the payers are rich", 0.6, 0.8, 0.95,
                          "Our judgment: MFA's broiler commitments are mostly American (the Better Chicken Commitment's US companies), with some in Canada (rich) and Brazil and Mexico; 80% rich-country payers, from 60% to 95%. The hens' share is hen_us_share.")])

# ------------------------------------------------------------------------------------------------ HSUS farm animals
p = M + "humane-society-of-the-united-states-charityevals-farm-animals.json"
t = get(p)
SE = "se_leakage_share"
t = edit_row(t, SE, lambda o: o.update({
    "label": "Side effect: caged eggs sold elsewhere, as a share of the hens' gain", "formula": "@sad_factors.egg_market_leakage_share",
    "explainer": "The shared figure (@sad_factors.egg_market_leakage_share): when buyers or states stop taking caged eggs, some are still produced and sold elsewhere for a while (Norwood and Lusk's 0.91 eggs per egg not bought). A harm, so negative: −9%, from −20% to −3%."}))
t = add_after(t, SE,
              {"id": "se_substitution_share", "section": "adjustments", "label": "Side effect: dearer cage-free eggs moving buyers to chicken, as a share of the hens' gain", "format": "percent", "side_effect": "added",
               "formula": "@sad_factors.egg_to_chicken_substitution_share", "explainer": "The shared figure (@sad_factors.egg_to_chicken_substitution_share): −5%, from −12% to 0. Egg branches only."},
              {"id": "se_pork_leakage_share", "section": "adjustments", "label": "Side effect: crated pork sold elsewhere, as a share of the sows' gain", "format": "percent", "side_effect": "added",
               "formula": "@sad_factors.pork_market_leakage_share", "explainer": "The shared figure (@sad_factors.pork_market_leakage_share): Norwood and Lusk's 0.74 pounds of pork production per pound not bought leaves −26% (from −40% to −10%)."},
              row("def_egg_gain_share", "Defence: hens' share of the defended laws' gain", "def_hens * def_sads_per_hen_year / (def_hens * def_sads_per_hen_year + def_sows * def_sads_per_sow_year)", "adjustments", "percent",
                  "The share of the defence branch's SADs that are hens' (the rest sows'): the egg and the pork market side effects each apply to their part."))
egg_b = "(acc_outcome + intacc_outcome + int_outcome + def_outcome * def_egg_gain_share)"
pork_b = "(pig_outcome + def_outcome * (1 - def_egg_gain_share))"
t = edit_row(t, "unmodelled_benefits_adj", lambda o: o.update({
    "formula": f"(se_spillover_share * (acc_outcome + intacc_outcome + pig_outcome) + (se_leakage_share + se_substitution_share) * {egg_b} + se_pork_leakage_share * {pork_b}) / (acc_outcome + intacc_outcome + pig_outcome + int_outcome + def_outcome)",
    "explainer": "The spillover applies to the company branches; the egg leakage and the substitution to the hens' gain (including the hens of the defended laws), the pork leakage to the sows'."}))
t = edit_row(t, "def_compliance_uov", lambda o: o.update({"explainer": o["explainer"].split(" The company pledges in the other branches")[0] + " The company pledges in the other branches carry their own compliance costs (acc_, intacc_ and int_compliance_uov: the resource cost is the same whether a law or a pledge forces it, and customers pay)."}))
put(p, t)
costed(p, payer_rows(us=True),
       [row("acc_compliance_uov", "US cage-free pledges: compliance costs, units of value (negative)",
            hen_cost("acc_hens * acc_discounted_years * acc_total_adj / acc_evidence_adj", "acc_battery_share", "1", "payer_consumption_hic", "se_spillover_share + se_leakage_share + se_substitution_share"), explainer=HEN_WHY + " These hens are in the US."),
        row("intacc_compliance_uov", "Companies abroad: compliance costs, units of value (negative)",
            hen_cost("intacc_switched_per_year * intacc_discounted_years * intacc_total_adj / intacc_evidence_adj", "1", None, None, "se_spillover_share + se_leakage_share + se_substitution_share"), explainer=HEN_WHY + " These hens are in Latin America, so the payers are low- and middle-income."),
        row("int_compliance_uov", "Producer work abroad: compliance costs, units of value (negative)",
            hen_cost("int_hens * int_discounted_years * int_total_adj / int_evidence_adj", "1", None, None, "se_leakage_share + se_substitution_share"), explainer=HEN_WHY + " These hens are in Mexico, India, Viet Nam, Malaysia and Singapore, mostly low- and middle-income.")],
       cu_formula="def_compliance_uov + acc_compliance_uov + intacc_compliance_uov + int_compliance_uov", tail=False)
t = get(p)
t = replace_once(t, '"formula": "def_compliance_uov / cost_total * donor_cost_share * marginal_vs_past_average"', '"formula": "compliance_uov / cost_total * donor_cost_share * marginal_vs_past_average"')
t = edit_row(t, "compliance_uov_per_donor_dollar", lambda o: o.update({"label": "Compliance costs per dollar you give, units of value (negative)"}))
put(p, t)

# ------------------------------------------------------------------------------------------- THL other programmes
p = M + "the-humane-league-charityevals-other-programmes.json"
t = get(p)
t = edit_row(t, "se_leakage_share", lambda o: o.update({
    "label": "Side effect: caged eggs sold elsewhere, as a share of the hens' gain", "formula": "@sad_factors.egg_market_leakage_share",
    "explainer": "The shared figure (@sad_factors.egg_market_leakage_share): when buyers or states stop taking caged eggs, some are still produced and sold elsewhere for a while (Norwood and Lusk's 0.91 eggs per egg not bought). −9%, from −20% to −3%. Applied to the hens' branches only."}))
t = add_after(t, "se_leakage_share",
              {"id": "se_substitution_share", "section": "adjustments", "label": "Side effect: dearer cage-free eggs moving buyers to chicken, as a share of the hens' gain", "format": "percent", "side_effect": "added",
               "formula": "@sad_factors.egg_to_chicken_substitution_share", "explainer": "The shared figure (@sad_factors.egg_to_chicken_substitution_share): −5%, from −12% to 0. Egg branches only."},
              {"id": "se_pork_leakage_share", "section": "adjustments", "label": "Side effect: crated pork sold elsewhere, as a share of the sows' gain", "format": "percent", "side_effect": "added",
               "formula": "@sad_factors.pork_market_leakage_share", "explainer": "The shared figure (@sad_factors.pork_market_leakage_share): −26%, from −40% to −10%. The sows of the defended laws only."},
              row("def_egg_gain_share", "Defence: hens' share of the defended laws' gain", "def_hens * def_sads_per_hen_year / (def_hens * def_sads_per_hen_year + def_sows * def_sads_per_sow_year)", "adjustments", "percent",
                  "The share of the defence branch's SADs that are hens' (the rest sows'): the egg and the pork side effects each apply to their part."),
              row("egg_branches_share", "Hens' branches' share of the SADs before side effects", "(new_outcome + owanew_outcome + owaacc_outcome + vol_outcome + def_outcome * def_egg_gain_share) / branch_sads", "adjustments", "percent",
                  "The new pledges, the Alliance's pledges, the switches under pressure and the hens of the defended laws, over all branches: the egg leakage and substitution apply to these. Broiler policies and meals carry none (a meal's production response is already in its SADs)."))
t = edit_row(t, "unmodelled_benefits_adj", lambda o: o.update({
    "formula": "se_spillover_share + (se_leakage_share + se_substitution_share) * egg_branches_share + se_pork_leakage_share * def_outcome * (1 - def_egg_gain_share) / branch_sads",
    "explainer": "The spillover applies to every branch; the egg leakage and the substitution to the hens' branches, the pork leakage to the sows of the defended laws."}))
put(p, t)
EGG_ADJ = "se_spillover_share + se_leakage_share + se_substitution_share"
pr = payer_rows(us=True)
pr.insert(1, row("payer_consumption_eur", "Spending per person of the people who pay abroad in rich countries (survey scale)", UK, "outcome", "usd", "The site's European figure (UK household consumption per person on the survey scale), standing in for the rich countries outside the US, as in Animal Policy International's model."))
costed(p, pr,
       [row("new_compliance_uov", "New commitments: compliance costs, units of value (negative)",
            hen_cost("new_hens * new_share_not_compliant * new_discounted_years * new_total_adj / new_evidence_adj", "new_battery_share", "new_us_share", "payer_consumption_hic", EGG_ADJ), explainer=HEN_WHY + " The rich-country part is the US (new_us_share)."),
        row("vol_compliance_uov", "Switches under pressure: compliance costs, units of value (negative)",
            hen_cost("(vol_hens_switched - vol_member_switches_in_count - uk_switches_in_count) * vol_discounted_years * vol_total_adj / vol_evidence_adj", "vol_battery_share", "vol_hic_share", "payer_consumption_hic", EGG_ADJ), explainer=HEN_WHY),
        row("owanew_compliance_uov", "New pledges abroad: compliance costs, units of value (negative)",
            hen_cost2("owanew_sads_2024", "owanew_sads_2025", "owanew_evidence_adj", "owa_hic_share", "payer_consumption_eur", EGG_ADJ), explainer=HEN_WHY),
        row("owaacc_compliance_uov", "Pledges restored abroad: compliance costs, units of value (negative)",
            hen_cost2("owaacc_sads_2024", "owaacc_sads_2025", "owaacc_evidence_adj", "owa_hic_share", "payer_consumption_eur", EGG_ADJ), explainer=HEN_WHY),
        row("owabcc_compliance_uov", "Broiler policies abroad: compliance costs, units of value (negative)",
            bro_cost("owabcc_broilers * owabcc_discounted_years * owabcc_total_adj / owabcc_evidence_adj", "owabcc_full_standard_share", mixpay("owa_hic_share", "payer_consumption_eur"), "se_spillover_share"), explainer=BRO_WHY)],
       extra_rows=[judged("vol_hic_share", "Share of the switches under pressure that are in rich countries (the US, mostly), where the payers are", 0.6, 0.8, 0.95,
                          "Our judgment, as in THL's corporate-campaigns model (the same hens): 80%, from 60% to 95%; valued at US household spending."),
                   judged("owa_hic_share", "Share of the Alliance's pledges abroad that are in rich countries (Europe, Japan, Australia), where the payers are", 0.15, 0.3, 0.5,
                          "Our judgment: the Alliance's members work in more than 80 countries, most of its wins in Latin America, Asia and Africa and a part in Europe and other rich countries; 30%, from 15% to 50%. Rich-country payers are valued at the site's European stand-in.")],
       cu_formula="def_compliance_uov + new_compliance_uov + vol_compliance_uov + owanew_compliance_uov + owaacc_compliance_uov + owabcc_compliance_uov", tail=False)
t = get(p)
t = replace_once(t, '"formula": "def_compliance_uov / cost_total * donor_cost_share * marginal_vs_past_average"', '"formula": "compliance_uov / cost_total * donor_cost_share * marginal_vs_past_average"')
t = edit_row(t, "compliance_uov_per_donor_dollar", lambda o: o.update({"label": "Compliance costs per dollar you give, units of value (negative)"}))
put(p, t)

# ------------------------------------------------------------------------------------------------ OWA grants
p = M + "the-humane-league-charityevals-owa-grants.json"
t = get(p)
t = edit_row(t, "se_market", lambda o: o.update({"explainer":
    "Our judgment, as a share of the modelled result, one figure for all branches (the largest, the UK's broilers, is not eggs): for the hens' branches it is the two shared egg figures, caged eggs still sold elsewhere (@sad_factors.egg_market_leakage_share, −9%) and dearer cage-free eggs moving buyers to chicken (@sad_factors.egg_to_chicken_substitution_share, −5%), −14% together; for the broilers given more space, dearer chicken moves some buyers to other chicken or to pork and fewer birds are raised for the same meat (the other broiler models' more-birds rows are −5% and −8%). Weighted by the branches' gains that is about −10%, from −30% to +5%, kept as one typed row because the hens are a minor part of the result."}))
put(p, t)
HX = "se_spillover + se_market"
costed(p, payer_rows(uk=True),
       [row("owanew_compliance_uov", "New pledges abroad: compliance costs, units of value (negative)",
            hen_cost2("owanew_sads_2024", "owanew_sads_2025", "owanew_evidence_adj", "owa_hic_share", "payer_consumption_hic", HX), explainer=HEN_WHY),
        row("owaacc_compliance_uov", "Pledges restored abroad: compliance costs, units of value (negative)",
            hen_cost2("owaacc_sads_2024", "owaacc_sads_2025", "owaacc_evidence_adj", "owa_hic_share", "payer_consumption_hic", HX), explainer=HEN_WHY),
        row("ukacc_compliance_uov", "UK cage-free switches: compliance costs, units of value (negative)",
            hen_cost("ukacc_hens_switched * ukacc_discounted_years * ukacc_total_adj / ukacc_evidence_adj", "0", "1", "payer_consumption_hic", HX), explainer=HEN_WHY + " UK hens are out of enriched cages."),
        row("owabcc_compliance_uov", "Broiler policies abroad: compliance costs, units of value (negative)",
            bro_cost("owabcc_broilers * owabcc_discounted_years * owabcc_total_adj / owabcc_evidence_adj", "owabcc_full_standard_share", mixpay("owa_hic_share"), "se_spillover"), explainer=BRO_WHY),
        row("ukbcc_compliance_uov", "UK space commitments: compliance costs, units of value (negative)",
            bro_cost("ukbcc_chickens * ukbcc_share_not_yet_compliant * ukbcc_discounted_years * ukbcc_total_adj / ukbcc_evidence_adj", None, "1 / payer_consumption_hic", "se_spillover"), explainer=BRO_WHY + " The UK commitments are the space-only part."),
        row("ukjr_compliance_uov", "UK breed case: compliance costs, units of value (negative)",
            bro_cost("uk_broilers * ukjr_p_win * ukjr_discounted_years * ukjr_total_adj / ukjr_evidence_adj", "1", "1 / payer_consumption_hic", "se_spillover"), explainer=BRO_WHY + " The case would end fast-growing breeds: the full standard.")],
       extra_rows=[judged("owa_hic_share", "Share of the Alliance's pledges abroad that are in rich countries (Europe, Japan, Australia), where the payers are", 0.15, 0.3, 0.5,
                          "Our judgment: the Alliance's members work in more than 80 countries, most of its wins in Latin America, Asia and Africa and a part in Europe and other rich countries; 30%, from 15% to 50%. Rich-country payers are valued at the site's European stand-in (UK household consumption on the survey scale).")],
       cu_formula="apadef_compliance_uov + ukban_compliance_uov + owanew_compliance_uov + owaacc_compliance_uov + ukacc_compliance_uov + owabcc_compliance_uov + ukbcc_compliance_uov + ukjr_compliance_uov", tail=False, total_row=False)
t = get(p)
t = replace_once(t, '"formula": "apadef_compliance_uov + ukban_compliance_uov"', '"formula": "apadef_compliance_uov + ukban_compliance_uov + owanew_compliance_uov + owaacc_compliance_uov + ukacc_compliance_uov + owabcc_compliance_uov + ukbcc_compliance_uov + ukjr_compliance_uov"')
put(p, t)

# ------------------------------------------------------------------------------------------------------ CIWF main
p = M + "compassion-in-world-farming-charityevals.json"
t = get(p)
t = add_after(t, "se_extra_birds_share",
              {"id": "se_leakage_share", "section": "adjustments", "label": "Side effect: caged eggs sold elsewhere, as a share of the hens' gain (China hens)", "format": "percent", "side_effect": "added",
               "formula": "@sad_factors.egg_market_leakage_share", "explainer": "The shared figure (@sad_factors.egg_market_leakage_share): −9%, from −20% to −3%. Added in December 2026: the model had the hens' branch without it. Applied to the China hens only; the broiler branches have the more-birds row above."},
              {"id": "se_substitution_share", "section": "adjustments", "label": "Side effect: dearer cage-free eggs moving buyers to chicken, as a share of the hens' gain (China hens)", "format": "percent", "side_effect": "added",
               "formula": "@sad_factors.egg_to_chicken_substitution_share", "explainer": "The shared figure (@sad_factors.egg_to_chicken_substitution_share): −5%, from −12% to 0. Egg branches only."})
t = replace_once(t, '"formula": "(bcc_outcome + acc_outcome + cnhen_outcome + cnbro_outcome) * (1 + unmodelled_benefits_adj)"', '"formula": "(bcc_outcome + acc_outcome + cnhen_outcome + cnbro_outcome) * (1 + unmodelled_benefits_adj) + cnhen_outcome * (se_leakage_share + se_substitution_share)"')
t = replace_once(t, '"formula": "sads_per_donor_dollar * cnhen_outcome / (bcc_outcome + acc_outcome + cnhen_outcome + cnbro_outcome)"', '"formula": "sads_per_donor_dollar * cnhen_outcome * (1 + unmodelled_benefits_adj + se_leakage_share + se_substitution_share) / outcome_total"')
put(p, t)
costed(p, payer_rows(uk=True),
       [row("bcc_compliance_uov", "New commitments: compliance costs, units of value (negative)",
            bro_cost("bcc_chickens * bcc_share_not_yet_compliant * bcc_discounted_years * bcc_total_adj / bcc_evidence_adj", "1", mixpay("bro_hic_share"), "se_spillover_share"), explainer=BRO_WHY),
        row("acc_compliance_uov", "Accountability: compliance costs, units of value (negative)",
            bro_cost("acc_switched_per_year * acc_discounted_years * acc_total_adj / acc_evidence_adj", None, mixpay("bro_hic_share"), "se_spillover_share"), explainer=BRO_WHY + " The accountability branch's birds are credited at the space-only SADs."),
        row("cnhen_compliance_uov", "China hens: compliance costs, units of value (negative)",
            hen_cost("cn_birds * cn_hen_share * cn_share_not_yet_compliant * cn_discounted_years * cnhen_total_adj / cn_evidence_adj", "1", None, None, "se_spillover_share + se_leakage_share + se_substitution_share"), explainer=HEN_WHY + " China is a middle-income country."),
        row("cnbro_compliance_uov", "China broilers: compliance costs, units of value (negative)",
            bro_cost("cn_birds * (1 - cn_hen_share) * cn_share_not_yet_compliant * cn_discounted_years * cnbro_total_adj / cn_evidence_adj", None, "@compliance_costs.cost_price_level_lmic / payer_consumption_lmic", "se_spillover_share"), explainer=BRO_WHY + " China is a middle-income country; the award's standard is the space-only part.")],
       extra_rows=[judged("bro_hic_share", "Share of the broilers under the new commitments and the tracker that are in rich countries (Europe, the US), where the payers are", 0.6, 0.85, 1,
                          "Our judgment: the European and Better Chicken Commitments the tracker follows are mostly European and American companies' (a few in Brazil, India and elsewhere); 85%, from 60% to 100%. Rich-country payers are valued at the site's European stand-in.")])

# ------------------------------------------------------------------------------------------------------------ API
p = M + "animal-policy-international-charityevals.json"
t = get(p)
t = edit_row(t, "eu_battery_cost_ratio", lambda o: (o.pop("domain"), o.pop("value"), o.pop("kind"), o.pop("source"), o.update({
    "formula": "@compliance_costs.cage_free_battery_cost_ratio",
    "explainer": "The shared figure (@compliance_costs.cage_free_battery_cost_ratio, moved there in December 2026 so every model costing a hen out of a battery cage reads one value): 21% over 15%, 1.4, from 1.3 to 1.5."})))
t = add_after(t, "eu_battery_cost_ratio", row("egg_gain_share", "Hens' share of the SADs before side effects", "(eu_outcome + nz_outcome * nz_hens * nz_battery_share * nz_colony_gain_share * sads_per_hen_year / (nz_sows * nz_stall_gap_share * sads_per_sow_year + nz_hens * nz_battery_share * nz_colony_gain_share * sads_per_hen_year)) / (eu_outcome + uk_outcome + nz_outcome)", "outcome", "percent",
                                                          "The EU's hens and New Zealand's hens over all branches (the UK's and New Zealand's sows are the rest): the egg leakage and the substitution apply to the hens' part, the pork leakage to the sows'."))
t = edit_row(t, "se_leakage_share", lambda o: o.update({
    "label": "Side effect: caged eggs and crated pork still sold elsewhere, as a share of the animals' gain",
    "formula": "egg_gain_share * @sad_factors.egg_market_leakage_share + (1 - egg_gain_share) * @sad_factors.pork_market_leakage_share",
    "explainer": "The shared figures by species: when a market stops taking caged eggs or crated pork, some is still produced and sold elsewhere through the price response: −9% for eggs (@sad_factors.egg_market_leakage_share), −26% for pork (@sad_factors.pork_market_leakage_share), weighted by the hens' and sows' shares of the gain. A harm, so negative."}))
t = add_after(t, "se_leakage_share", {"id": "se_substitution_share", "section": "adjustments", "label": "Side effect: dearer cage-free eggs moving buyers to chicken, as a share of the animals' gain", "format": "percent", "side_effect": "added",
               "formula": "egg_gain_share * @sad_factors.egg_to_chicken_substitution_share", "explainer": "The shared figure for eggs (@sad_factors.egg_to_chicken_substitution_share, −5%) on the hens' part of the gain."})
t = edit_row(t, "unmodelled_benefits_adj", lambda o: o.update({"formula": "se_leakage_share + se_substitution_share", "explainer": "The leakage and the substitution above. Not counted: precedent for other countries and products (fish, broilers), which API argues for but no evidence sizes; any trade retaliation."}))
put(p, t)

# ----------------------------------------------------------------------------------------------------------- ASPCA
p = M + "aspca-charityevals-farm-animals.json"
t = get(p)
t = add_after(t, "se_leakage_share",
              row("egg_gain_share", "Hens' share of the SADs before side effects", "(def_outcome * def_hens * def_sads_per_hen_year / (def_hens * def_sads_per_hen_year + def_sows * def_sads_per_sow_year) + mkt_outcome) / (def_outcome + mkt_outcome)", "adjustments", "percent",
                  "The defended laws' hens and the market branch's hens over both branches: the egg leakage and the substitution apply to these, the pork leakage to the sows."),
              {"id": "se_substitution_share", "section": "adjustments", "label": "Side effect: dearer cage-free eggs moving buyers to chicken, as a share of the animals' gain", "format": "percent", "side_effect": "added",
               "formula": "egg_gain_share * @sad_factors.egg_to_chicken_substitution_share", "explainer": "The shared figure for eggs (@sad_factors.egg_to_chicken_substitution_share, −5%) on the hens' part of the gain."})
t = edit_row(t, "se_leakage_share", lambda o: o.update({
    "label": "Side effect: caged eggs and crated pork sold elsewhere, as a share of the animals' gain",
    "formula": "egg_gain_share * @sad_factors.egg_market_leakage_share + (1 - egg_gain_share) * @sad_factors.pork_market_leakage_share",
    "explainer": "The shared figures by species: when buyers or states stop taking caged eggs or crated pork, some is still produced and sold elsewhere for a while: −9% for eggs (@sad_factors.egg_market_leakage_share), −26% for pork (@sad_factors.pork_market_leakage_share), weighted by the hens' and sows' shares of the gain. A harm, so negative."}))
t = edit_row(t, "unmodelled_benefits_adj", lambda o: o.update({"formula": "se_leakage_share + se_substitution_share"}))
put(p, t)
costed(p, payer_rows(us=True, lmic=False),
       [row("mkt_compliance_uov", "Market branch: compliance costs, units of value (negative)",
            hen_cost("mkt_hen_years * mkt_total_adj / mkt_evidence_adj", "1", "1", "payer_consumption_hic", "unmodelled_benefits_adj"), explainer=HEN_WHY + " These hens are in the US.")],
       cu_formula="def_compliance_uov + mkt_compliance_uov", tail=False)
t = get(p)
t = replace_once(t, '"formula": "def_compliance_uov / cost_total * donor_cost_share * marginal_vs_past_average"', '"formula": "compliance_uov / cost_total * donor_cost_share * marginal_vs_past_average"')
put(p, t)

# ------------------------------------------------------------------------------------------------------------ ALE
p = M + "animal-law-enforcement-charityevals.json"
t = get(p)
t = edit_row(t, "leakage_share", lambda o: o.update({"formula": "@sad_factors.pork_market_leakage_share",
    "explainer": "Pork reared to the law costs French farms more, so a little production moves to countries that still dock (Spain docks 99% of pigs) and fewer pigs gain than the farms changed: the shared leakage figure for pork (facts: sad_factors.pork_market_leakage_share, −26%: one minus Norwood and Lusk's 0.74 pounds of pork production per pound not bought), applied to the pigs' gain and to the costs alike."}))
put(p, t)

# =============================================================================================== ACE and AIM imports
PD = "compliance_uov / cost_total * donor_cost_share * marginal_vs_past_average"
CE = lambda a, b: (lambda f: f.replace(a, b)) 
SE1 = "(1 + se_market_adj)"
S1 = "@sad_factors.sads_per_hen_year_cage_to_aviary"
S2 = "@sad_factors.sads_per_hen_year_enriched_to_aviary"

# Sinergia 2026
p = M + "sinergia-animal-ace-2026.json"
imp(p, "mobiliser_share", payer_rows(lmic=True),
    [row("hen_compliance_uov", "Cage-free commitments: compliance costs, units of value (negative)",
         hen_cost(f"(sads_new + sads_acc) / {S1}", "1", None, None, "se_market_adj") + " * mobiliser_share", explainer=HEN_WHY + " The hens are in Argentina and other Latin American and Asian countries: low- and middle-income payers.")],
    [("sads_per_donor_dollar", "* mobiliser_share", f"* mobiliser_share * {SE1}")], PD,
    lambda f: f + " + ced_from_uov")

# CHKD 2026
p = M + "ciftlik-hayvanlarini-koruma-dernegi-ace-2026.json"
imp(p, "mobiliser_share", payer_rows(lmic=True),
    [row("hen_compliance_uov", "Cage-free commitments: compliance costs, units of value (negative)",
         hen_cost("hen_years", "1", None, None, "se_market_adj") + " * mobiliser_share", explainer=HEN_WHY + " The hens are in Turkey, an upper-middle-income country: payers at the low- and middle-income average.")],
    [("sads_per_donor_dollar", "* mobiliser_share", f"* mobiliser_share * {SE1}")], PD,
    lambda f: f + " + ced_from_uov")

# CHKD 2024 review
p = M + "ciftlik-hayvanlarini-koruma-dernegi.json"
imp(p, "mobiliser_share", payer_rows(lmic=True),
    [row("hen_compliance_uov", "Cage-free commitments: compliance costs, units of value (negative)",
         hen_cost("p1_total_hens_helped_by_kafessiz_turkiye_in_2023", "1", None, None, "se_market_adj") + " * mobiliser_share", explainer=HEN_WHY + " The hens are in Turkey: payers at the low- and middle-income average.")],
    [("sads_per_donor_dollar", "* mobiliser_share", f"* mobiliser_share * {SE1}")], PD,
    lambda f: f + " + ced_from_uov")

# Sinergia 2025
p = M + "sinergia-animal.json"
imp(p, "mobiliser_share", payer_rows(lmic=True),
    [row("hen_compliance_uov", "Cage-free commitments: compliance costs, units of value (negative)",
         hen_cost("cf_hens_impacted", "1", None, None, "se_market_adj"), explainer=HEN_WHY + " The hens are in Latin America and Asia: low- and middle-income payers.")],
    [("sads_chicken", "(cf_sads + mr_sads", f"(cf_sads * {SE1} + mr_sads")], PD,
    lambda f: f.replace("(ced_chicken + ced_pig + ced_fish)", "(ced_chicken + ced_pig + ced_fish + ced_from_uov)"))

# THL ACE import
p = M + "the-humane-league.json"
EGG = "se_leakage_share + se_substitution_share"
HX = "side_effects_share + se_leakage_share + se_substitution_share"
pr = payer_rows(us=True)
pr.insert(1, row("payer_consumption_eur", "Spending per person of the people who pay in the UK and other rich countries abroad (survey scale)", UK, None, "usd", "The site's European figure (UK household consumption per person on the survey scale), as in Animal Policy International's model."))
imp(p, "mobiliser_share", pr,
    [row("us_compliance_uov", "US cage-free accountability: compliance costs, units of value (negative)", hen_cost(f"p1_sum_sads_averted / {S1}", "1", "1", "payer_consumption_hic", HX), explainer=HEN_WHY + " These hens are in the US."),
     row("global_compliance_uov", "Global cage-free accountability: compliance costs, units of value (negative)", hen_cost(f"p1_sum_sads_averted_2 / {S1}", "1", "global_hic_share", "payer_consumption_eur", HX), explainer=HEN_WHY),
     row("uk_compliance_uov", "UK cage-free accountability: compliance costs, units of value (negative)", hen_cost(f"p1_sum_sads_averted_3 / {S2}", "0", "1", "payer_consumption_eur", HX), explainer=HEN_WHY + " These hens are in the UK, out of enriched cages."),
     row("bcc_compliance_uov", "UK Better Chicken Commitment accountability: compliance costs, units of value (negative)", bro_cost("p2_sum_animals_helped", "1", "1 / payer_consumption_eur", "side_effects_share"), explainer=BRO_WHY + " These birds are in the UK.")],
    [("sads_per_donor_dollar", "(1 + side_effects_share)", "(1 + side_effects_share + se_market_adj)")], PD + " ",
    lambda f: f.replace("(ced_chicken + ced_chicken_2025)", "(ced_chicken + ced_chicken_2025 + ced_from_uov)"),
    se_adj="(se_leakage_share + se_substitution_share) * (p1_sum_sads_averted + p1_sum_sads_averted_2 + p1_sum_sads_averted_3) / sads_total",
    extra=[judged("global_hic_share", "Share of the global accountability hens that are in rich countries, where the payers are", 0.15, 0.3, 0.5,
                  "Our judgment, as for the Open Wing Alliance's pledges abroad: 30%, from 15% to 50%; the rest are in Latin America, Asia and Africa. Rich-country payers are valued at the site's European stand-in.", fmt="percent")])

# HSUS ACE 2016 and ASF ACE 2016
p = "models/grants/ace/humane-society-of-the-united-states-ace-2016.json"
imp(p, "mobiliser_share", payer_rows(us=True, lmic=False),
    [row("hen_compliance_uov", "Cage-free policies: compliance costs per programme dollar, units of value (negative)", hen_cost("cage_free_hen_years_per_dollar", "1", "1", "payer_consumption_hic", "se_market_adj"), explainer=HEN_WHY + " These hens are in the US."),
     row("bcc_compliance_uov", "Better Chicken Commitment policies: compliance costs per programme dollar, units of value (negative)", bro_cost("bcc_broilers_per_dollar", "1", "1 / payer_consumption_hic"), explainer=BRO_WHY + " These birds are in the US.")],
    [("sads_chicken", "(cage_free_hen_years_per_dollar * sads_per_cage_free_hen_year", f"(cage_free_hen_years_per_dollar * sads_per_cage_free_hen_year * {SE1}")], "compliance_uov * donor_cost_share",
    lambda f: f.replace("(ced_chicken + ced_chicken_2025 + ced_fish + ced_pig)", "(ced_chicken + ced_chicken_2025 + ced_fish + ced_pig + ced_from_uov)"))
p = "models/grants/ace/albert-schweitzer-foundation-ace-2016.json"
imp(p, "mobiliser_share", payer_rows(uk=True, lmic=False),
    [row("hen_compliance_uov", "Cage-free policies: compliance costs per programme dollar, units of value (negative)", hen_cost("cage_free_hen_years_per_dollar", "1", "1", "payer_consumption_hic", "se_market_adj"), explainer=HEN_WHY + " These hens are in Germany, a rich country: the payers are valued at the site's European stand-in.")],
    [("sads_chicken", "(cage_free_hen_years_per_dollar * sads_per_cage_free_hen_year", f"(cage_free_hen_years_per_dollar * sads_per_cage_free_hen_year * {SE1}")], "compliance_uov * donor_cost_share",
    lambda f: f.replace("(ced_chicken + ced_fish + ced_pig)", "(ced_chicken + ced_fish + ced_pig + ced_from_uov)"))

# AWO
p = M + "animal-welfare-observatory.json"
imp(p, "mobiliser_share", payer_rows(uk=True, lmic=False),
    [row("hen_compliance_uov", "Cage-free eggs: compliance costs, units of value (negative)", hen_cost("(p2_animals_helped + p2_animals_helped_2 + p2_animals_helped_3)", "0", "1", "payer_consumption_hic", "se_leakage_share + se_substitution_share") + " * mobiliser_share", explainer=HEN_WHY + " These hens are in Spain, a rich country: the payers are valued at the site's European stand-in."),
     row("bcc_compliance_uov", "European Chicken Commitment: compliance costs, units of value (negative)", bro_cost("(p1_animals_helped + p1_animals_helped_2)", "1", "1 / payer_consumption_hic") + " * mobiliser_share", explainer=BRO_WHY + " These birds are in Spain.")],
    [("sads_per_donor_dollar", "* marginal_vs_past_average) * mobiliser_share", "* marginal_vs_past_average * (1 + se_market_adj)) * mobiliser_share")], PD,
    lambda f: f + " + ced_from_uov",
    se_adj="(se_leakage_share + se_substitution_share) * (1 - p1_total_sads_averted / sads_total)")

# AIM Cage-free outreach Asia (the grant model: our rows are the hen bridge)
p = "models/grants/ambitious-impact/cage-free-outreach-asia-aim.json"
t = get(p)
t = edit_row(t, "se_leakage_share", lambda o: o.update({"label": "Side effect: caged eggs sold elsewhere, as a share of the hens' gain", "formula": "@sad_factors.egg_market_leakage_share",
    "explainer": "The shared figure (@sad_factors.egg_market_leakage_share): −9%, from −20% to −3%. Dearer eggs moving buyers to chicken are the next row. The published view keeps the −10% this row read before the figure was split.", "published": -0.1}))
put(p, t)
imp(p, "se_leakage_share", payer_rows(uk=True, lmic=False),
    [row("hen_compliance_uov", "Korean cage-free pledges: compliance costs per dollar you give, units of value (negative)", hen_cost("hen_years_per_donor_dollar", "1", "1", "payer_consumption_hic", None), explainer=HEN_WHY + " These hens are in South Korea, a rich country: the payers are valued at the site's European stand-in. Scaled by the market side effects with the hens' gain (in ced_per_donor_dollar).")],
    [], "compliance_uov",
    lambda f: f.replace("(ced_chicken + ced_from_tco2e) * (1 + se_leakage_share)", "(ced_chicken + ced_from_tco2e + ced_from_uov) * (1 + se_leakage_share + se_substitution_share)"), side=False)
t = get(p)
t = add_after(t, "se_leakage_share", {"id": "se_substitution_share", "section": "hen_bridge", "label": "Side effect: dearer cage-free eggs moving buyers to chicken, as a share of the hens' gain", "format": "percent", "side_effect": "added",
                                       "formula": "@sad_factors.egg_to_chicken_substitution_share", "explainer": "The shared figure (@sad_factors.egg_to_chicken_substitution_share): −5%, from −12% to 0. Our view only: the published view has no such row (the earlier −10% above already covered it).", "published": 0})
put(p, t)

# AIM Middle East
p = "models/grants/ambitious-impact/middle-east-cage-free-broiler-aim.json"
pr = payer_rows(uk=True)
imp(p, "mobiliser_share", pr,
    [row("hen_compliance_uov", "Cage-free campaigns: compliance costs per dollar you give, units of value (negative)",
         hen_cost("sads_per_dollar_credited * donor_cost_share / sads_per_hen_year", "1", "hic_hen_share", "payer_consumption_hic", "se_market_adj"), explainer=HEN_WHY + " Hen-years per dollar you give: the credited SADs over the SADs per hen-year.")],
    [("sads_per_donor_dollar", "sads_per_dollar_credited * donor_cost_share", f"sads_per_dollar_credited * donor_cost_share * {SE1}")], "compliance_uov",
    lambda f: "ced_chicken + ced_from_uov",
    extra=[judged("hic_hen_share", "Share of the hens in rich countries (the UAE, Saudi Arabia), where the payers are", 0.5, 0.7, 0.9,
                  "Our judgment: two of the three countries are high-income (the UAE, Saudi Arabia) and hold most of the hens; Egypt is lower-middle-income. 70%, from 50% to 90%. Rich-country payers are valued at the site's European stand-in.")])

# CIWF other: finance sector
p = M + "compassion-in-world-farming-charityevals-other.json"
t = get(p)
t = add_after(t, "bb_outcome",
              row("bb_hen_compliance_uov", "Finance sector, hens: compliance costs, units of value (negative)",
                  hen_cost2("bb_raw_hens * bb_total_adj", "bb_raw_hens_enr * bb_total_adj", "bb_evidence_adj", "1", "payer_consumption", None), explainer=HEN_WHY + " The five companies are rich-country companies: the payers are valued at the UK stand-in."),
              row("bb_broiler_compliance_uov", "Finance sector, broilers: compliance costs, units of value (negative)",
                  bro_cost("bb_chickens * discounted_years * bb_total_adj / bb_evidence_adj", None, "1 / payer_consumption"), explainer=BRO_WHY + " The birds under the lower stocking density are the space-only part."))
t = edit_row(t, "compliance_uov", lambda o: o.update({"formula": o["formula"] + " + bb_hen_compliance_uov + bb_broiler_compliance_uov", "label": "Compliance costs of the laws and of the investors' pledges, in units of value (negative)"}))
put(p, t)

# Project Slingshot: broiler pledges
p = M + "project-slingshot-charityevals.json"
t = get(p)
t = add_after(t, "brl_outcome",
              row("brl_compliance_uov", "Broilers: the pledges' compliance cost (units of value, negative)",
                  bro_cost("brl_broilers_per_year * scale_share_if_running * brl_discounted_years * brl_total_adj / brl_evidence_adj", "1", "1 / payer_consumption"), explainer=BRO_WHY + " The pledged birds are in the UK and the US: the payers are valued at the UK stand-in."))
t = edit_row(t, "compliance_uov", lambda o: o.update({"formula": "(" + o["formula"] + ") + brl_compliance_uov", "label": "The ban's and the pledges' compliance costs (units of value, negative)"}))
put(p, t)

# ai-consultation-engagement read the same typed ratio
p = M + "ai-consultation-engagement-charityevals.json"
t = get(p)
t = edit_row(t, "eu_battery_cost_ratio", lambda o: (o.pop("domain"), o.pop("value"), o.pop("kind"), o.pop("source", None), o.update({
    "formula": "@compliance_costs.cage_free_battery_cost_ratio",
    "explainer": "The shared figure (@compliance_costs.cage_free_battery_cost_ratio, moved there in December 2026): 21% over 15%, 1.4, from 1.3 to 1.5."})))
put(p, t)

# Stale statements the cost now contradicts
p = M + "ai-readable-animal-data-charityevals.json"
t = get(p)
t = replace_once(t, '''      "what": "Shoppers' higher prices for higher-welfare products",
      "handling": "left-out",
      "note": "Shoppers choose and pay the premium for a product they prefer, so it is not counted as a cost, as in the site's other models of welfare-certified buying."''',
 '''      "what": "Shoppers' higher prices for higher-welfare products",
      "handling": "stand-in",
      "note": "Counted since December 2026 as the resource cost of the change (hen_compliance_uov, chk_compliance_uov: docs/normalization.md 2.21), whoever forces it: a purchasing choice costs the same as a pledge or a law, and the shoppers who pay it bear it. Their preference for the product is not netted against it."''')
put(p, t)
p = M + "cage-free-outreach-asia-charityevals.json"
t = get(p)
t = replace_once(t, '''"note": "The companies' cost is outside the credit (the mobiliser's share); a higher egg price for consumers, a transfer to farms that pay more for housing and feed, is not counted. Would lower the result slightly."''',
 '''"note": "The extra cost of keeping hens cage-free, which falls on consumers in egg prices, is counted since December 2026 (hen_compliance_uov: docs/normalization.md 2.21); the companies' own cost of switching beyond it is outside the credit (the mobiliser's share)."''')
put(p, t)
p = M + "compassion-in-world-farming-charityevals-other.json"
t = get(p)
t = replace_once(t, "The corporate fish policies are voluntary purchases, not a rule's cost.", "The corporate fish policies are voluntary purchases, not a rule's cost; the finance-sector hen and broiler branches carry the pledge costs (bb_hen_compliance_uov, bb_broiler_compliance_uov).")
put(p, t)
