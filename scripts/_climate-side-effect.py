import json, re, glob, os
root = '/home/user/charityevals'
os.chdir(root)
models = ["ai-diet-coach-charityevals","ai-plant-based-menus-charityevals","align-ai-models-animal-welfare-charityevals","alt-protein-scale-up-funding-charityevals","animal-clauses-ai-policy-charityevals","animal-equality-charityevals-diet-change","animal-equality-charityevals-other-programmes","automated-violation-reporting-charityevals","free-vegan-food-charityevals","good-food-institute-charityevals","humane-society-of-the-united-states-charityevals-plant-based","mercy-for-animals-charityevals-plant-based","peta-charityevals-vegan-outreach","project-slingshot-charityevals","supermarket-plant-protein-ratio-charityevals","prosocial-movement-charityevals","alt-protein-scale-up-funding-aim","supermarket-plant-protein-ratio-aim"]
paths = {os.path.basename(p)[:-5]: p for p in glob.glob('models/**/*.json', recursive=True)}
for mid in models:
    p = paths[mid]; s = open(p).read()
    m = json.loads(s)
    row = next(r for r in m['rows'] if r['id'] == 'tco2e_bridged')
    old_f = row['formula']
    assert 'climate_side_effect' not in s
    # formula: append the weight row
    old = '"formula": ' + json.dumps(old_f)
    assert s.count(old) == 1, (mid, old)
    s = s.replace(old, '"formula": ' + json.dumps(old_f + ' * climate_side_effect'))
    # insert the new row before tco2e_bridged
    i = s.index('"id": "tco2e_bridged"')
    start = s.rindex('{', 0, i)
    line_start = s.rindex('\n', 0, start) + 1
    indent = s[line_start:start]
    new = {"id": "climate_side_effect", "section": row['section'], "label": "Side effect: the climate, counted at the side-effects setting", "format": "percent", "formula": "1", "side_effect": "added",
           "explainer": "The greenhouse gases are a side effect of this programme, whose aim lies elsewhere: they count at the side-effects setting (docs/normalization.md 2.16), once, and the tonnes' conversion then counts their non-death damages in full (rule climate-side-effect)."}
    body = json.dumps(new, indent=2).replace('\n', '\n' + indent)
    s = s[:start] + body + ',\n' + indent + s[start:]
    json.loads(s)
    open(p, 'w').write(s)

# engine
p = 'src/engine/model.ts'; s = open(p).read()
old = "          row.node = withRowWeights(node, weighted);\n"
assert s.count(old) == 1
s = s.replace(old, "          // Greenhouse gases in a model whose cause isn't climate are a side effect (docs/normalization.md 2.16):\n          // its tonnes carry the weight once, so the tonnes' conversion reads its own non-death weight as 1.\n          const once = tonnesSideEffect && row.formula.includes(\"@climate.nondeath_damages_vs_deaths\") ? withAssumptionAt(node, SIDE_EFFECT_WEIGHT, 1) : node;\n          row.node = withRowWeights(once, weighted);\n")
old = "    const resolved: ResolvedRow[] = [];\n"
assert s.count(old) == 1
s = s.replace(old, "    const tonnesSideEffect = (file.cause ?? parent?.cause) !== \"climate\";\n" + old, 1)
old = "/** An input row's value in a view:"
assert s.count(old) == 1
s = s.replace(old, "/** A formula with one assumption read as a fixed number. */\nexport function withAssumptionAt(n: Node, name: string, value: number): Node {\n  const walk = (x: Node): Node => {\n    switch (x.type) {\n      case \"ref\": return x.scope === \"assumption\" && x.name === name ? { type: \"num\", value } : x;\n      case \"neg\": { const a = walk(x.arg); return a === x.arg ? x : { ...x, arg: a }; }\n      case \"bin\": { const l = walk(x.left), r = walk(x.right); return l === x.left && r === x.right ? x : { ...x, left: l, right: r }; }\n      case \"call\": { const args = x.args.map(walk); return args.every((a, i) => a === x.args[i]) ? x : { ...x, args }; }\n      default: return x;\n    }\n  };\n  return walk(n);\n}\n\n" + old)
open(p, 'w').write(s)

# docs
p = 'docs/normalization.md'; s = open(p).read()
old = "`1 + $side_effect_weight × ratio` on the heat part, the one place it enters (every tonne and every tco2e bridge copy\nalike); air-pollution deaths are not multiplied."
assert s.count(old) == 1, 'doc1'
s = s.replace(old, "`1 + $side_effect_weight × ratio` on the heat part, the one place it enters (every tonne and every tco2e bridge copy\nalike), except where the tonnes are themselves a side effect (2.16: a model whose cause isn't climate), whose\nbridge reads it as `1 + ratio`, so the weight applies once; air-pollution deaths are not multiplied.")
old = "our builds' unmodelled-benefit shares. Failure, no effect and backfire stay in the main chain."
assert s.count(old) == 1, 'doc2'
s = s.replace(old, old + "\n\n**Greenhouse gases outside climate** (owner decision 2026-12-11, rule climate-side-effect): in a model whose\ncause isn't climate (diet change, cage-free, aid, housing) the tonnes are a side effect: a tagged row on\nthe tonnes' path (`tco2e_total`, or `climate_side_effect` = 1 on `tco2e_bridged` where a share upstream is\nalready tagged), and the bridge's own non-death weight reads 1 there (src/engine/model.ts), so the whole climate\npart counts at the setting once. At 100% nothing moves; a test checks every such bridge is 0 at 0%.")
open(p, 'w').write(s)
print('ok')
