# Logos

Every charity on the site that isn't an idea, and every evaluator with a website, shows its own logo
next to its name (rankings, its page, similar charities). Without one the site falls back to the name's
initials. `npm run check` fails for a missing logo and names the command that fixes it. Ideas have no
organisation and no logo: their pages show initials, and the check exempts them.

## Where they live

- `public/logos/<id>.webp`: 128px square WebP, at most 20 KB, re-encoded by sharp (no SVG reaches the site).
  Evaluators are keyed `owner-<id>`.
- `generated/logos.json`: each logo's source URL, kind, source size and fetch date.
- `scripts/fetch-logos.ts` fetches and encodes them. Logos are trademarks of their owners, shown only to
  identify each charity.

## Adding a charity (build-cea, import-cea)

1. `npx tsx scripts/fetch-logos.ts --only <id>`: the charity's own icon from its `website` (apple-touch-icon,
   declared icons, then its header logo or a square og:image).
2. Look at the file. A CMS default (WordPress, Squarespace, Wix), a generic globe, a photo, someone else's
   mark or a blur is not its logo.
3. If the fetch failed or picked wrong (a 16px favicon, a bot wall, a site that draws its logo inline), find
   the charity's own logo file on its site and run `--source <id>=<url>` (`--bg <id>=#rrggbb` for a white
   mark, on its brand colour). Add the URL to `OVERRIDES` in the script, with the reason, so a full re-run
   keeps it. When this machine can't fetch the URL (rate limit), save the file by hand and add
   `--saved <id>=<file>`: the manifest still records the URL.
4. No website, or a site that is gone (a closed charity): its incubator's directory or a giving platform's
   copy of its logo, recorded the same way.

In a batch run, builders never commit `generated/`; `scripts/merge-branch.py` runs
`fetch-logos.ts --missing` after each merge and stages `public/logos/`. One it can't fetch fails the check:
fix it by step 3, and look at every new logo before the wave ends.

## Why the check exists

Logos were fetched by hand in two batches (2026-11-04 and 2026-11-18) and no step called the script after
that, so the 35 charities added up to 2026-12-03 all went out with initials.
