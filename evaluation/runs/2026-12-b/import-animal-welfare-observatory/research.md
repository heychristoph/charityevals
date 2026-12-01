# Research log: import of ACE's CEA of Animal Welfare Observatory (blind backtest, batch 2026-12-b)

Date: 2026-12-01. Runner: cloud session. Sandbox: /tmp/bt/import-animal-welfare-observatory/sandbox.

## Sources read

1. https://animalcharityevaluators.org/charity-review/animal-welfare-observatory/ (ACE review, via web-fetch subagent; HTTP 200, first ~40k of 74k chars verbatim, rest as summary).
   - Review labelled 2025 ("our 2025 evaluation methods", "ACE's 2025 SADs values", "at a Glance (2025)"); Recommended Charity.
   - ECC: ~48 broiler chickens helped / $; 30 SADs averted / $. Cage-Free: ~8 hens / $; 26 SADs / $. Two programmes = 69% of AWO's expenditure.
   - At a glance: helps ~32 animals per dollar; revenue (2024) $2.1M; can absorb $2.5M/yr in 2026 and 2027.
   - Summary-only (not verified verbatim): ECC range 4-126, Cage-Free range 8-67; BOTECs for fish/shrimp/ban advocacy (little credence).
   - Links: CEA sheet https://docs.google.com/spreadsheets/d/1CAcmf4dXPk9tNWit25C7A7GJqEGNtnN-unXKZoyzvx4/edit ; ToC doc https://docs.google.com/document/d/1EHleLLmh3eGvPJLo9hpRisj3KYZPOFVAuMRNaFQ6qdo/edit (not read); Financials sheet https://docs.google.com/spreadsheets/d/1HbriwgdhTDeoEkMeNwqA6rCcHCx9A4SJygn5CMT9Sds/edit .
   - No publication date on the page.
2. https://animalcharityevaluators.org/charity-reviews/evaluating-charities/process-archive/2026-evaluation-process/animal-welfare-observatory/ (evaluation supplement; HTTP 200).
   - ECC "48 chickens per dollar", "30 SADs averted per dollar (range: 4–126)"; Cage-free "eight laying hens per dollar", "26 SADs averted per dollar (range: 8–67)".
   - ToC table "Program expenses (% total expenditures)": ECC 40%, Farmed Aquatic Animal Welfare 31%, Cage-Free Eggs 28%.
   - BOTECs ("very little credence"): EU farmed fish policy ~309 fishes, 15 SADs/$; Spanish farmed fish policy ~70 fishes, 3 SADs/$; shrimp advocacy ~159 shrimps, 1 SAD/$; laying hen cage-free ban advocacy ~71 hens, 215 SADs/$.
   - RFMF: up to ~$2.5M/yr in 2026-27, ~$700k above projected 2025 revenue; funding capacity $2.9M.
   - Org health: no decision-relevant concerns; board fully independent; 95% staff confidence in leadership; 2.8% recurring revenue (low); 23 staff.
3. https://animalcharityevaluators.org/blog/announcing-our-2025-charity-recommendations/ : recommendations announced November 4, 2025 (post dated Nov 2, 2025); AWO newly recommended in 2025. -> source.published = 2025-11-04.
4. CEA sheet export (xlsx) https://docs.google.com/spreadsheets/d/1CAcmf4dXPk9tNWit25C7A7GJqEGNtnN-unXKZoyzvx4/export?format=xlsx -> scratch/sheet/cea.xlsx, dump.jsonl (cols A:Z). Tabs: Contextual information, European Chicken Commitment CEA, Cage-Free Eggs CEA. All rows read (89 non-empty rows).
   - Contextual information!A2: "part of ACE's 2025 evaluation"; "we use our own 2025 SADs values".
   - Cell comments ECC!C42, D42, D43: after publication ACE fixed swapped C23/D23; D43 changed 126 -> 134, D42 198 -> 210, C42 7 -> 6. The page's 4-126 range predates the fix.
   - Links in sheet: F5/F21/F37 "Commitments to date - ACE" (https://docs.google.com/spreadsheets/d/12iOvQAaWNCe8-bAi510N5h5GwFl44By40Vh6Wyr7Lok/edit, not read: private ACE tracker, figures are pasted in the CEA); F26/F42 "[Public] ACE - SADs 2025" (https://docs.google.com/spreadsheets/d/1AlQDf29GO67U7sP-wE3fLipQHCdRPBaVuWGph7kviOw/edit, not read; the 3.05 figure is the shared fact's own value); F16 RP review of GiveWell's discount rate.
   Numbers taken (B best / C conservative / D optimistic):
   ECC tab
   - B5 114,999,000 broilers/yr in engaged companies' supply chains (charity's data)
   - B6 0 stated deadline; B7 10 (C 15, D 5) expected date; B8 25 (C 20, D 40) date without accountability; B9 0.3 (0.2, 0.4) p implement; B10 0.64 SADs/chicken
   - B13 0.1 (0.2, 0.05) others' contribution; B14 0.85 (0.9, 0.8) expenses from other years; B15 0.5 partly compliant
   - B16 0.2143532189 = 1-avg discount factor at 1.4%; B17 17,563,766.71 SADs; B18 27,443,385.48 animals
   - Lidl Germany: B21 50,000,000; B22 5; B23 10 (15, 5); B24 25 (20, 40); B25 0.3 (0.2, 0.4); B26 0.64; B29 0.8 (0.85, 0.7); B30 0.8 (0.9, 0.7); B31 0.5; B32 0.2143532189; B33 2,262,662.73; B34 3,535,410.515; B35 19,826,429.44
   - B38 146,615.3738 (typed; note says EUR 135,469 x 1.0822 = 146,604.6, so the typed figure doesn't match its note; not used in the bottom line)
   - B39 =600778*1.0822 = 650,161.9516; B42 47.64781439 chickens/$; B43 30.49460121 SADs/$ (C 3.84, D 134.18)
   Cage-Free tab
   - New commitments: B5 80,000 hens (400,000 total, liquid eggs only ~20%); B6 3; B7 4.5 (9, 5); B8 12 (10, 15); B9 0.9 (0.75, 0.95); B10 3.05; B13 0.1 (0.15, 0.1); B14 0.5 (0.75, 0.4); B15 0.5; B16 0.1078537508; B17 330,607.0963; B18 108,395.7693
   - Accountability strong: B21 5,665,000; B22 0; B23 1.5 (2, 1); B24 4 (4, 5); B25 0.9 (0.75, 0.95); B26 3.05; B29 0.1 (0.15, 0.1); B30 0.5 (0.75, 0.4); B31 0.5; B32 0.03742412629; B33 8,419,760.961; B34 2,760,577.364
   - Accountability light: B37 =11114000-B21 = 5,449,000; B38 0; B39 3 (4, 2); B40 5 (5, 6); B41 0.8 (0.65, 0.9); B42 3.05; B45 0.1 (0.15, 0.1); B46 0.75 (0.8, 0.5); B47 0.5; B48 0.05403261896; B49 2,829,862.366; B50 927,823.7267
   - B53 102,106.6522 (typed; EUR 94,351 x 1.0822); B54 =418399*1.0822 = 452,791.3978; B59 8.385311379 hens/$; B60 25.57519971 SADs/$ (C 7.78, D 66.89)
5. Financials sheet export https://docs.google.com/spreadsheets/d/1HbriwgdhTDeoEkMeNwqA6rCcHCx9A4SJygn5CMT9Sds/export?format=xlsx -> scratch/fin/. Tabs Financials, Future Plans, Discount Table.
   - Financials!B4:E4 years 2022-2025; row 6 revenue 1,643,356 / 1,761,065 / 460,752 / 2,167,365; row 7 expenditure 830,557 / 1,338,285 / 1,607,847 / 1,606,446; row 8 programmatic 230,079 / 320,683 / 377,325 / 488,251; FTE 17/21/22/23; E13 reserves 722,115 (=663,220.98 EUR x 1.0888); E19 45% of D7; target 5 months.
   - Check: CEA full costs 650,162 + 452,791 = 1,102,953 = 68.6% of D7 1,607,847 (ACE's "69%"), so column D is 2024. Direct costs 146,615 + 102,107 = 248,722 of 2024 programmatic 377,325.
   - Future Plans: RFMF $691,388/yr (2026-27): 1 corporate accountability & new commitments $283,088 (mod/high); 2 expand animal welfare program $108,880 (high); 3 internal systems $130,656; 4 comms & fundraising $92,548; 5 EU advocacy $43,552 (high); 6 org health $32,664. Funding capacity $2,858,753.

## Not read / not accessible
- ACE's "Commitments to date" tracker and the 2025 SADs sheet linked from the CEA (figures are pasted into the CEA; the contextual tab says the SADs sheet is "available upon request").
- Theory of change Google Doc (not needed for numbers).
- Second half of the review page only as a summary.

## Blind-rule log
- No other evaluator's figure for this charity surfaced in any fetch. Nothing read outside the sandbox and scratch.

## Shared data used (sandbox facts)
- @sad_factors.sads_per_broiler_bcc 0.64 (2025 SADs), @sad_factors.sads_per_hen_year_enriched_to_aviary 3.05 (2025 SADs), @sad_factors.commitment_fulfilment_broiler 0.3, @sad_factors.commitment_fulfilment_cage_free (blinded explainer; value read by engine), @sad_factors.cage_crate_market_leakage_share -0.1, @fx.usd_per_eur_2024 1.0823 (ACE 1.0822), @aim_sads.chicken_2025 0.347334, @aim_sads.chicken_2024, @staff_pay.share_advocacy / gap_advocacy, $win_years_counted, $discount_rate, $mobiliser_share.
