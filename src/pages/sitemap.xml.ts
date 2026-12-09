// Sitemap with every page in every language and its hreflang pairs.
import type { APIRoute } from "astro";
import {
  locales,
  localizedPath,
  pageAlternates,
  pagePaths,
} from "../i18n/locales.ts";

export const GET: APIRoute = ({ site }) => {
  if (!site) throw new Error("Defina site no astro.config.mjs.");
  const urls = pagePaths.flatMap((path) => {
    const alternates = pageAlternates(path, site)
      .map(
        ({ hreflang, href }) =>
          `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${href}"/>`,
      )
      .join("\n");
    return locales.map((locale) =>
      [
        "  <url>",
        `    <loc>${new URL(localizedPath(locale, path), site).href}</loc>`,
        alternates,
        "  </url>",
      ].join("\n"),
    );
  });
  const xml = [
    '<?xml version="1.0" encoding="UTF-8"?>',
    '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
    ...urls,
    "</urlset>",
    "",
  ].join("\n");
  return new Response(xml, {
    headers: { "Content-Type": "application/xml; charset=utf-8" },
  });
};
