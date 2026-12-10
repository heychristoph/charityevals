# Audit: high-impact-professionals-charityevals, round 4 (scoped verification of rule talent-to-labs)
Result: 2.898 years of healthy life per 1,000 dollars (as audit-model prints it). Verdict: pass.
Model-sha: Model-sha: 64ba3750fb3b2297703ba9481870f8013b667eb0ee17ae424d2ff3f6a4b2e10e
Rules: 0.15.3
Scope: Scoped verification of rule talent-to-labs (rules 0.15.3, commit 0ef6b27d, docs/normalization.md 2.19), which moved the headline 2.853 → 2.898. Checked: the move is the rule's and nothing else changed; the new rows and shared facts; the write-up paragraph; leftover backfire text.
Previous round (r3): pass.

Findings: none.

Checks:
1. The move is the rule's: careers_backfire_share is removed, the (1 + backfire + side benefits) factor becomes (1 + side benefits), and the explainer, routes entry and write-up bullet say why. Nothing else changed.
2. No talent harm is added, correctly: career_employer_value reads MATS, Epoch AI, FAR.AI and SecureBio, and each of those models carries its own speedup_safety_dollars_lost chain in healthy years (MATS also counts talent to laboratories). Unmodelled named employers take the average of the modelled ones.
3. Write-up bullet "Speeding up AI" reads true. No text left naming careers_backfire_share or the netting claim.
