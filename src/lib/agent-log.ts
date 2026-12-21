// What the charity desk agent has sent, as the public /agent page lists it: agent/sent.json, one entry per
// message, added when the message goes out. Only what a reader needs to check the agent: the day, the
// charity, the kind of message and the charity's page. Never a message's text, a person's name or an email
// address: the schema is strict, so a field like that fails the tests (agent-log.test.ts).
import { z } from "zod";
import sent from "../../agent/sent.json";

export const SENT_KINDS = {
  notice: "Notice that the charity's page exists",
  reminder: "Reminder",
  "correction-live": "Correction published",
  reply: "Reply",
} as const;

const SITE = "https://charityevals.org";

export const SentEntry = z
  .object({
    /** The day it was sent, UTC. */
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    /** The charity's id (charities/<id>.json). */
    charity: z.string().regex(/^[a-z0-9-]+$/),
    kind: z.enum(Object.keys(SENT_KINDS) as [keyof typeof SENT_KINDS, ...(keyof typeof SENT_KINDS)[]]),
    /** The charity's page the message linked to. */
    url: z.string().regex(/^https:\/\/charityevals\.org\/[a-z0-9-]+(\/[a-z0-9-]+)?$/),
  })
  .strict()
  .refine((e) => e.url === `${SITE}/${e.charity}` || e.url.startsWith(`${SITE}/${e.charity}/`), "url is the charity's own page")
  .refine((e) => !Number.isNaN(Date.parse(e.date)), "date is a real day");
export type SentEntry = z.infer<typeof SentEntry>;

export const SentLog = z.array(SentEntry);

/** The log, newest first. */
export function sentLog(entries: unknown = sent): SentEntry[] {
  return [...SentLog.parse(entries)].sort((a, b) => b.date.localeCompare(a.date));
}
