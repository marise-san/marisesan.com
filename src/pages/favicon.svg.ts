import type { APIRoute } from "astro";
import { decoratives, resolve } from "../design/tokens.ts";

// Chamfered square, the same shape as AreaMark, in the magenta neon.
const fill = resolve(decoratives["neon-ai-software"]);
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 10 10"><polygon points="0,0 7,0 10,3 10,10 0,10" fill="${fill}"/></svg>
`;

export const GET: APIRoute = () =>
  new Response(svg, {
    headers: { "Content-Type": "image/svg+xml; charset=utf-8" },
  });
