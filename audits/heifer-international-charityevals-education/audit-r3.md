# Audit: heifer-international-charityevals-education, round 3
Result: 2.110e-6 uov/$ = 0.000917 years of healthy life per 1,000 dollars (range 0–0.0153, 64% of draws at or below zero, as audit-model prints them: the page's); cause median 0.936 (×0.00098). Verdict: pass.
Model-sha: 94d2b7d8c2c6a6b8ad2c54bba50f6d53f16b84d8192fcd5503ce7e1aa4bf6179
Rules: 0.5.1
Scope: unchanged from rounds 1 and 2. The model covers Form 990 line 4b, education and awareness, at $31,780,795 for fiscal year 2025. This round is a scoped verification of round 2's highs and medium and of the changes made for them (`git diff 91b44a0b 9a823ff8`), plus any new high or medium those changes introduced. No full re-audit.
Preflight: pass. Lows: `money_moved` and `careers_changed` have no range (structural zeros, waiver right), and generated/ is stale (run `npx tsx scripts/summaries.ts`).
Previous round: #1 (high) resolved; #2 (high) resolved; #3 (medium) resolved; low #4 fixed. Lows don't re-open a round.

| # | R2 finding | Status | Check |
|---|---|---|---|
| 1 (high) | `evidence_adj` asked again what three judged rows answer | resolved | It is now `{low 0.8, best 1, high 1}`, kind judgment. The explainer names where the fade (`support_shift_per_person`), the correlational link (`budget_response`) and whether it works at all (`p_success`) are priced, and keeps 0.8 for what they may miss. The three rows' explainers are unchanged and still carry those reasons, so each question is now asked once (Convention 5). |
| 2 (high) | `us_oda` at the pre-cut 2024 $63.3B | resolved | It is now 29,000,000,000, labelled 2025 preliminary. I checked it against the OECD document itself, not only the press. DCD(2026)8, 9 April 2026, p. 4: "followed by the United States (USD 29.0 billion)". The fall is "-56.9%". The Al Jazeera quote in the row is verified too ("just short of $29bn in 2025"). The explainer now gives the base as the budget in place when the year's education could act on it. That is right, since `budget_response` is proportional. See low #1 for the source and wording. |
| 3 (medium) | Donated media cut the credit for mail-only reach | resolved (option b) | `donated_psa` is removed. `attribution_share_shared` has formula `1`, and its explainer says why: the media reach is not counted, so it neither costs nor shares credit. `cost_total` still excludes the donated advertising (row note: $185,836,936 less $6,934,453), so cost and credit are on the same basis. No formula still names `donated_psa` (preflight passes). |
| 4 (low) | Joint-appeal pieces against whole-piece `pieces_per_person` | fixed | The explainer now reads "programme-paid pieces' worth". The arithmetic holds: $4.9M of $12.5M of joint costs is 39%, so 8 joint pieces count as about 3, as it says. |

New findings from the changes:

| # | Severity | Category | Row | Finding | Evidence | Fix | Effect on result |
|---|---|---|---|---|---|---|---|
| 1 | low | source | `us_oda` | The row cites a press report, but the OECD's own note can now be fetched. Its explainer also pairs the 56.9% fall with the nominal $63.3B. The 56.9% is "in real terms" (DCD(2026)8 key messages). In nominal terms, $63.3B → $29.0B is a 54.2% fall, so $63.3B × (1 − 0.569) = $27.3B, not $29.0B. | DCD(2026)8 p. 4, "United States (USD 29.0 billion)", and its key messages, "Total ODA fell by 23.1%, in real terms … with its ODA falling by 56.9%" (fetched from the EC Knowledge4Policy copy). | Set `source` to "OECD Development Co-operation Directorate, Preliminary official development assistance levels in 2025, DCD(2026)8, 9 April 2026 (copy hosted by EC Knowledge4Policy)". Use url https://knowledge-for-policy.ec.europa.eu/sites/default/files/DCD%282026%298.en_.pdf, page "p. 4" and quote "followed by the United States (USD 29.0 billion)". Keep Al Jazeera in `note`. In the explainer, write "(US ODA fell 56.9% in real terms from 2024's $63.3 billion)". | none (value unchanged) |

The changes add no high or medium finding.

## Sources checked
| Row | URL | Status | Note |
|---|---|---|---|
| `us_oda` | https://www.aljazeera.com/news/2026/4/9/us-led-historic-foreign-aid-decline-in-2025-amid-trump-cuts-oecd | verified | "The US contributed about $63bn in official development assistance in 2024, which was cleaved to just short of $29bn in 2025, according to OECD." |
| `us_oda` (primary) | https://knowledge-for-policy.ec.europa.eu/sites/default/files/DCD%282026%298.en_.pdf | verified | DCD(2026)8, 9 April 2026, p. 4: "followed by the United States (USD 29.0 billion)", and "United States (-56.9%): due to a decline in its overall aid programme". The fall is in real terms. |
| `us_oda` (note) | https://www.oecd.org/en/about/news/press-releases/2026/04/international-aid-fell-sharply-in-2025-says-oecd.html | unreachable | 403 to the fetcher, as the row's note says. The DCD(2026)8 copy above replaces it. |

## Drivers
1. `support_shift_per_person`: judgment, ×0.2 to ×4 (0.00018–0.0037). Anchored on Scotto et al. 2017 and Gilens 2001.
2. `budget_response`: judgment, ×0.2 to ×4. Anchored on Heinrich, Kobayashi and Bryant 2016, with no numeric elasticity from a study.
3. `$mobiliser_share`: shared slider.
4. `$missing_data_discount`: shared slider. It is right here, since the branch is thin.
5. `pieces_per_person` and `cost_per_piece`: judgments that set reach.

Peers: the result is under a tenth of the cause's median (×0.00098). The gap traces to the chain rather than to scope or counting. The model counts thin, mail-only reach and a half-point shift per person. That shift then goes through a loose budget response, a 40% chance that the link works at all, the shared mobiliser share and the missing-data discount. The evidence supports this, so the gap is noted, not a finding. Heifer's own data would improve the model most: a count of the people its mail and materials reach, and how often.

Livelihoods model (`heifer-international-charityevals`), not re-audited: `audit-receipt.ts` prints Model-sha 7f4b25068c3c88329f812be174fd407768b1e4aa386a3692b177151a6e49d7b6. That is the sha in audits/heifer-international-charityevals/audit-r2.md. audit-model still prints its 0.0958 (range 0.0131–0.484, 0% at or below zero), so the round-2 receipt still matches.

Re-stamped (2 Dec 2026), rule value-mix: Multiples of cash split by what they buy, 1 at the defaults (docs/normalization.md 2.27). Mechanical: headline unchanged, against 6b6868f4.
