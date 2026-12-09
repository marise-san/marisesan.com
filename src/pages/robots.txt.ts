// robots.txt. Crawling is always allowed, so crawlers can read the noindex
// meta of a test build; the sitemap is announced only when SITE_INDEX=true.
import type { APIRoute } from "astro";
import { SITE_INDEX } from "astro:env/server";

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error("Defina site no astro.config.mjs.");
  const lines = ["User-agent: *", "Allow: /"];
  if (SITE_INDEX) {
    lines.push("", `Sitemap: ${new URL("/sitemap.xml", site).href}`);
  }
  return new Response(`${lines.join("\n")}\n`, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
};
