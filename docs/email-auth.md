# Mail authentication (SPF, DKIM, DMARC)

DNS for both domains is in Cloudflare. Checked 18 December 2026 with public DNS.

## Current records

| | charityevals.com | charityevals.org |
| --- | --- | --- |
| Mail | Google Workspace (MX `smtp.google.com`) | Cloudflare Email Routing (MX `route1-3.mx.cloudflare.net`) |
| Sends mail | Workspace users (the growth agent's inbox will be here) | the Worker's suggestion form, from `forms@charityevals.org` (`worker/index.ts`, `send_email` binding) |
| SPF | `v=spf1 include:_spf.mx.cloudflare.net include:_spf.google.com ~all` | `v=spf1 include:_spf.mx.cloudflare.net ~all` |
| DKIM | `google._domainkey` (Workspace) | `cf2024-1._domainkey` (Cloudflare) |
| DMARC | `v=DMARC1; p=none; rua=mailto:christoph@charityevals.com` | none |

`.org` does send mail (the suggestion form), so it must not get `p=reject` before reports show that
mail passes.

## Steps (founder, Cloudflare DNS, about 15 minutes)

Before the growth agent sends anything from `.com`:

1. `.com`: SPF and DKIM are in place. Send a test mail from Workspace to a Gmail address and check
   "Show original": SPF, DKIM and DMARC all `PASS`, DKIM `d=charityevals.com`.
2. `.org`: add `_dmarc` TXT `v=DMARC1; p=none; rua=mailto:christoph@charityevals.com`. Cross-domain
   reports need `.com` to accept them: add TXT `charityevals.org._report._dmarc.charityevals.com` =
   `v=DMARC1`. Send one suggestion from the site's form and check its headers the same way.
3. After two weeks of reports with no failures from our own senders:
   - `.com`: `v=DMARC1; p=quarantine; rua=mailto:christoph@charityevals.com`
   - `.org`: the same, `p=quarantine`.
4. Optional, after another clean month: `p=reject` on both.

Check with `dig +short TXT _dmarc.charityevals.com` (and `.org`).
