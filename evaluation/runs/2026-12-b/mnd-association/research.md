# Research log: MND Association (blind backtest 2026-12-b)

Build date: 2026-12-01. Builder: main session. Research notes by a sonnet subagent at
/tmp/bt/mnd-association/scratch/mnd-association/research-notes.md.

## Blind-rule incidents

1. 2026-12-01, reading sandbox docs/normalization.md section 2.10 (the shared doc the skill points to for
   the next-dollar rule): the table and "Before → after" paragraph name "Motor Neurone Disease Association
   (research part)" as a SoGive upper-bound past-average model and print its figure (healthy years per
   $1,000 before/after the slider). The sandbox scrub removed "MND Association" text but missed the long
   name. I read the line before I knew it was there. Not used: the model is built from the charity's own
   accounts and the literature, and no row, range or check is anchored on that figure. What it tells me
   that I cannot unlearn: SoGive models the charity's research share as a past average and calls its
   model an upper bound.

## Sources and numbers

Most sources are in the research notes (accounts FY2024 via Charity Commission register PDF, impact report
2024, Thumbprint Spring/Summer 2026, papers by DOI), retrieved 2026-12-01; local text copies
/tmp/bt/mnd-association/scratch/acc1.txt and impact.txt. Added by the builder on 2026-12-01:

- NINDS "Focus on Amyotrophic Lateral Sclerosis", https://ninds.nih.gov/current-research/focus-disorders/focus-amyotrophic-lateral-sclerosis
  (via web search summary, 2026-12-01): NIH RCDC estimates for ALS, $ millions: FY2020 107, FY2021 120,
  FY2022 151, FY2023 219, FY2024 234. Used: anchor of world MND research funding (public US share).
- Web search 2026-12-01, "ALS drug development industry investment": no reliable global total; ALS
  Association: a drug costs $1-3 billion over at least 10 years; 53 drug programmes with an ALS focus in 2022
  (secondary source); Target ALS ~$12m in 151 grants 2025. Used: anchors for the judgment of world funding.
- Park, Kim and Song (2022), Front Neurol, doi:10.3389/fneur.2022.864339 (Consensus abstract and excerpt):
  GBD 2019 MND: DALYs 1,034,606 (979,910-1,085,401); deaths 39,081; YLD 57,068.01; YLL 977,538.58;
  prevalent 268,673. "The YLD and YLL values of MND were 57,068.01 ... and 977,538.58". Used: burden,
  deaths per DALY (39,081 / 1,034,606 = 0.0378), YLD share (57,068 / 1,034,606 = 0.0552).
- Zhao et al. (2025) Front Neurol doi:10.3389/fneur.2025.1641887 (GBD 2021, age >=65): "the age peak of the
  prevalence of MND was shifted forward ... to 75-79 years"; age at diagnosis "closer to 70 years nowadays".
  Song et al. (2026) AJCEI doi:10.62347/krda1363: "The highest burden was 75-84 years"; "YLLs making up over
  95 percent of DALYs" (age 50+). Liu et al. (2026) JNNP doi:10.1136/jnnp-2026-338675: ALS burden "peaking at
  ages 70-79". Used: anchors for the age split of MND deaths (judgment).
- No blind-rule incident in these searches (no evaluator figure for the charity appeared).
- ONS, National life tables, UK 2021 to 2023 (web search summary 2026-12-01),
  https://www.ons.gov.uk/peoplepopulationandcommunity/birthsdeathsandmarriages/lifeexpectancies/bulletins/nationallifetablesunitedkingdom/2021to2023 :
  life expectancy at 65: 18.5 years (men), 21.0 (women). Used: anchor for remaining life at the ages people
  with MND die (about 13 years at 72-74; judgment from the age-65 figures).

## Round-1 fixes (research model)
- NICE draft guidance (GID-HST10062, 19 Nov 2026) as reported by the round-1 auditor: "should not be used"; list price £16,674 a vial; final guidance expected 17 March 2027. NICE pages return 403 to web-fetch (project page, html-content-5/6/7); curl was blocked by the environment. Not verified by the builder; the rows say so.
- A search-engine summary claimed NICE concluded tofersen "fails to meet HST criterion 1" and was routed to the TA programme; unverified synthesis, contradicts the auditor's reading of the draft (HST, £100k/QALY). Not used; listed in the report as an open question.
- MND Association news, 17 April 2026 (search snippet): NICE started its appraisal; Biogen supplies tofersen free in early access while the NHS administers it.
