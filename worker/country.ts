/**
 * GET /api/country: the visitor's country as Cloudflare sees it, for the donate box on charity pages
 * (src/components/DonateBox.tsx), which shows where a gift is tax-deductible. Nothing is stored or logged;
 * the answer is never cached, since it belongs to the one visitor.
 */
export function country(request: Request): Response {
  const cf = (request.cf as { country?: string } | undefined)?.country;
  return Response.json({ country: cf && /^[A-Z]{2}$/.test(cf) && cf !== "XX" && cf !== "T1" ? cf : null }, { headers: { "Cache-Control": "private, no-store" } });
}
