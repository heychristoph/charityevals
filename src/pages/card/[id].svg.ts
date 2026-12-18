// /card/<id>.svg: a charity's card as a vector image (src/lib/card.ts). The page's Embed snippet uses the PNG,
// which every site builder takes; this is for sites and documents that want it sharp at any size.
import type { APIRoute, GetStaticPaths } from "astro";
import { cardIds, cardOf } from "../../lib/card";
import { cardSvg } from "../../lib/card-image";

export const getStaticPaths: GetStaticPaths = () => cardIds().map((id) => ({ params: { id } }));

export const GET: APIRoute = ({ params }) => new Response(cardSvg(cardOf(params.id!)!), { headers: { "Content-Type": "image/svg+xml" } });
