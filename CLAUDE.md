# Agent rules

Before any UI, page or copy change, read:

- `DESIGN.md`: visual rules (Title, No Eyebrow, One Sentence Dek, Sentence Case, Hairline Over Box, One Blue).
- `PRODUCT.md`: who the site is for and its voice.
- `CONTRIBUTING.md`: workflow, sign-off, review.

Before writing a page, add it to the Readers table in `PRODUCT.md` (who lands there, their question in their words) and write for that person. Most are donors, not researchers.

Checks before opening a PR that adds or changes a page:

- First screen answers the reader's question in plain words; no statistics terms above the first section heading.
- Reader review: a fresh subagent, told only who the reader is, reads the rendered page and lists every word or sentence that reader wouldn't get. Fix all of them before the PR.
- Title: short noun phrase, six words or fewer, nothing above it.
- Dek: one sentence.
- No uppercase or tracked labels, no boxed cards, no badges.
- Reading pages: left-aligned single column, same width as other pages.
- `src/lib/design-rules.test.ts` must pass.
