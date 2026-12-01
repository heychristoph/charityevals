# Backtest report: audit-samaritans-purse-charityevals (batch 2026-12-b)

Task: round-1 audit (audit-cea skill) of `samaritans-purse-charityevals` in the blind sandbox. The model was not edited. Findings are in `sandbox/audits/samaritans-purse-charityevals/audit-r1.md`.

## Verdict
**Fix needed**: 3 high, 0 medium, 8 low.

- Result as audited: 0.2280 years of healthy life per $1,000 (page range 0.109–0.520, 0% at or below zero); cause median 0.5695 (×0.40).
- With the shoebox count corrected: 0.0462 (range 0.0286–0.0912).
- With the three fixes that move numbers (1, 3, 4): 0.0467.

### High
1. **`occ_boxes` is 109,000,000; the source says about 10,900,000.** This is the FAC report p. 12, and the row's own quote, the summary and the write-up all say 10.9 million. The shoebox branch was 89% of the result. Fixing it moves the result from 0.228 to 0.046 (−80%).
2. **No `gaps` list**: a blocking preflight line (Convention 14).
3. **Donated goods and services ($371.3M of ministry expense) are counted as cost.** Convention 2 and normalization.md 2.24 put them in the credit share instead, as World Vision, Americares and Direct Relief do. Fixing it moves the result +7.7% after fix 1. It is a rule breach, so it is high even though the effect is small.

### Low
Relief food lacks `implementation_adj` (−4.8%); typed history figures in the write-up; a structural 0 filed as observed; a growth passthrough applied inconsistently in the consumption stand-ins; the staff pay gap differs from the template; no shared survival fact for the heart surgery survivors; a TOMS citation mix-up; the aid branch's goods counted over a full year.

After the fix the result is under a tenth of the cause median. The gap is traced to the shoebox valuation, the evangelism lines that get no value and the US relief, so it is a note, not a finding.

## Sources I could not access
None that matter. The FAC single-audit PDF, the Form 990 XML, the 2025 Year-End Report and the fact sheet were all fetched and checked. The NIST pound definition was not fetched (it is a constant). Cunha 2014 was not re-checked.

## Skill: unclear, missing or wrong
- **`scripts/fetch.sh` writes outside the sandbox by default.** With no `out` argument it saves to `$TMPDIR/charityevals-fetch/`, which is outside the blind run's allowed folders. I passed an `out` path in scratch. The skill should say to do that in blind runs.
- **"Any breach of section 2's rules" is high regardless of size.** That makes a +8% credit-convention breach (finding 3) and a structural 0 filed as observed (finding 6) formally high. I graded finding 6 low because it carries no number. The skill could say whether a breach with no effect on the result stays high.
- **There is no scratch-evaluation tool.** Section 4 asks for every fix's effect to be computed. `scripts/audit-model.ts` on a scratch copy only gives the headline, so I wrote a small evaluator that prints every row's value with overrides. A `--set row=value` flag on audit-model, or a row dump, would help.
- **Convention 2 is silent on goods that exist only because of the programme.** The shoeboxes are packed only for OCC, which is closer to "mobilised" than to the convention's co-funder list ("donated goods"). The convention's own list settles it as co-funder, but a sentence on in-kind gifts made only for the programme would remove the doubt.

## Not modelled or improvised
These are parts of the charity's work or of the result that the model leaves out, folds into a catch-all or models with a stand-in. Shares are of programme spending ($1,153M) unless marked as a share of the result. Result shares are after the shoebox fix (0.046).

| Item | Handling | Rough share |
|---|---|---|
| Evangelism in Christian education and other ministry (Bibles, pastor training, outreaches) | cost kept, no value | about 80% of $103M, about 7% of spending |
| The Greatest Journey discipleship course inside the OCC line | cost kept, no value; its volunteer teachers are in the partner share | part of OCC's $490M (not split) |
| Relief abroad other than food (shelter, winter kits, health care, livelihoods, recovery) | costed at South Sudan's cost per person fed (stand-in); valued as about 60 kg of food per person | most of the $279M non-water relief abroad (about 24% of spending); relief is about 35% of the result |
| Deaths and illness averted by relief outside famine settings, and the relief's own health care | catch-all `ue_other_relief_share` | +3% of the result |
| Famine-setting share, crisis death rate, share averted | judgments (no mortality surveys of SP's sites) | relief deaths about 7% of the result |
| Consumption of Sudan, South Sudan and DRC | stand-in: Kenya, Uganda, Malawi and Zambia survey means × 0.55 | relief and aid branches |
| Myanmar, Jamaica, Gaza and Syria consumption | stand-in: Ukraine and Lebanon national accounts | half of the relief food's value |
| Shoebox recipients' countries | stand-in: 45% Sub-Saharan Africa, the rest the mean of Honduras, Peru and the Philippines (income means) | shoeboxes about 44% of the result |
| Shoebox value to the child | judgment, 35% of US retail (no study of the boxes) | top driver (0.035–0.060) |
| Water branch cost | judged $60 a person (no water spending split) | about $16M, 1.4%; about 4.5% of the result |
| Medical: surgery vs outpatient split, unit costs, risks | judgments; cataract and cleft through a share; dental care not separately | $72M, 6%; about 10% of the result |
| Children's Heart Project share and count | judgments (60% of the line, 70 children) | $4.7M, 0.4%; <1% of the result |
| Children's other projects and the faith lines' material aid | stand-in: valued as generic aid at $60 a person | about $24M, 2%; about 4% of the result |
| US disaster relief households and value | judgments (9,000 households, half of spending reaches them) | $185M, 16%; about 1% of the result |
| Wellbeing beyond goods, food-aid price effects, proselytism harms | catch-all signed shares | +2%, −1%, −1% of the result |
| Donated goods and volunteers as co-funders | not done (in cost instead; finding 3) | $371M of cost |
