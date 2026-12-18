// /card/<id>.png: a charity's card (src/lib/card.ts), 1200×630: what the Embed snippet shows, at half that
// size, and the charity page's social preview.
import type { APIRoute, GetStaticPaths } from "astro";
import { cardIds, cardOf } from "../../lib/card";
import { cardSvg, png } from "../../lib/card-image";

export const getStaticPaths: GetStaticPaths = () => cardIds().map((id) => ({ params: { id } }));

export const GET: APIRoute = async ({ params }) => new Response(new Uint8Array(await png(cardSvg(cardOf(params.id!)!))), { headers: { "Content-Type": "image/png" } });
