// The site's two forms, both posted to /api/suggest (worker/index.ts) and emailed from forms@charityevals.org:
// "Suggest a charity" (/suggest) and a charity's correction (/for-charities, `kind=correction`). This file
// only checks what was posted and words the email; sending is in index.ts. Nothing is stored.

export type Kind = "suggestion" | "correction";
export type Fields = { kind: Kind; charity: string; website: string; why: string; email: string };

/** Where each form lives: the Worker sends a browser without JavaScript back there. */
export const FORM_PAGE: Record<Kind, string> = { suggestion: "/suggest", correction: "/for-charities" };

export const MIN_FILL_MS = 3_000; // bots post instantly; people take longer than this to fill the form in

const CHARITY_ID = /^[a-z0-9-]{2,80}$/;

/** The form's kind: anything but "correction" is a suggestion, as before kinds existed. */
export function kindOf(form: FormData): Kind {
  return String(form.get("kind") ?? "") === "correction" ? "correction" : "suggestion";
}

export function validate(form: FormData, now = Date.now()): { fields?: Fields; error?: string; spam?: boolean } {
  const get = (k: string) => String(form.get(k) ?? "").trim();
  // Honeypot: a field people never see. Anything in it is a bot.
  if (get("company_url")) return { spam: true };
  // The page script stamps when the form was opened; without JavaScript there's no stamp, and the
  // honeypot alone has to do. A stamp that says the form was filled in instantly is a bot.
  const started = Number(get("started"));
  if (started && now - started < MIN_FILL_MS) return { spam: true };
  const kind = kindOf(form);
  const fields = { kind, charity: get("charity"), website: get("website"), why: get("why"), email: get("email") };
  if (kind === "correction") {
    // The charity comes from the page's list (its id), so anything else isn't one of ours.
    if (!CHARITY_ID.test(fields.charity)) return { error: "Please pick the charity the correction is about." };
    if (fields.why.length < 10) return { error: "Please say what is wrong, and where the right figure can be found." };
  } else if (fields.charity.length < 2 || fields.charity.length > 200) return { error: "Please give the charity's name." };
  if (fields.website && (!/^https?:\/\/\S+\.\S+/i.test(fields.website) || fields.website.length > 300))
    return { error: kind === "correction" ? "The source should be a full address, starting with https://." : "The website should be a full address, starting with https://." };
  if (fields.why.length > 4000) return { error: "Please keep the note under 4,000 characters." };
  if (fields.email && (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email) || fields.email.length > 200))
    return { error: "That email address doesn't look right." };
  return { fields };
}

/** The email's subject and lines. */
export function message(f: Fields): { subject: string; lines: string[] } {
  if (f.kind === "correction")
    return {
      subject: `Correction: ${f.charity}`,
      lines: [
        `Charity: ${f.charity} (https://charityevals.org/${f.charity})`,
        `Source: ${f.website || "(not given)"}`,
        `From: ${f.email || "(no email given)"}`,
        "",
        f.why,
      ],
    };
  return {
    subject: `Charity suggestion: ${f.charity.slice(0, 120)}`,
    lines: [`Charity: ${f.charity}`, `Website: ${f.website || "(not given)"}`, `From: ${f.email || "(no email given)"}`, "", f.why || "(no note)"],
  };
}
