// Fails if a page in the build output lacks its metadata: title,
// description, canonical, hreflang pairs, Open Graph, or a robots meta that
// does not match SITE_INDEX (noindex unless SITE_INDEX=true). Also checks
// that the sitemap lists exactly the built pages, with their hreflang pairs,
// and that robots.txt matches SITE_INDEX.
import { readdir, readFile } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { Parser } from "htmlparser2";

const dir = resolve(process.argv[2] ?? "dist");
const site = "https://marisesan.com/";
const indexable = process.env.SITE_INDEX === "true";
const hreflangs = ["pt-BR", "en", "x-default"];
const openGraph = [
  "og:type",
  "og:site_name",
  "og:title",
  "og:description",
  "og:url",
  "og:locale",
  "og:locale:alternate",
  "og:image",
  "og:image:width",
  "og:image:height",
  "og:image:alt",
];

/** Reads the title, meta tags and link tags of one document's head. */
function readHead(source) {
  const head = { title: "", meta: new Map(), canonical: [], alternates: [] };
  let inTitle = false;
  const parser = new Parser({
    onopentag(name, attributes) {
      if (name === "title") inTitle = true;
      if (name === "meta") {
        const key = attributes["property"] ?? attributes["name"];
        if (key) head.meta.set(key, attributes["content"] ?? "");
      }
      if (name === "link" && attributes["rel"] === "canonical") {
        head.canonical.push(attributes["href"] ?? "");
      }
      if (name === "link" && attributes["rel"] === "alternate") {
        head.alternates.push(attributes);
      }
    },
    ontext(text) {
      if (inTitle) head.title += text;
    },
    onclosetag(name) {
      if (name === "title") inTitle = false;
    },
  });
  parser.write(source);
  parser.end();
  return head;
}

/** Returns the problems found in one page. */
function checkPage(head) {
  const problems = [];
  const filled = (value) => typeof value === "string" && value.trim() !== "";
  const absolute = (url) => typeof url === "string" && url.startsWith(site);

  if (!filled(head.title)) problems.push("sem <title>");
  if (!filled(head.meta.get("description"))) problems.push("sem description");

  if (head.canonical.length !== 1 || !absolute(head.canonical[0])) {
    problems.push(`canonical ausente, repetido ou fora de ${site}`);
  } else if (head.meta.get("og:url") !== head.canonical[0]) {
    problems.push("og:url diferente do canonical");
  }

  for (const lang of hreflangs) {
    const link = head.alternates.find((item) => item["hreflang"] === lang);
    if (!link || !absolute(link["href"])) {
      problems.push(`hreflang ${lang} ausente ou fora de ${site}`);
    }
  }

  for (const property of openGraph) {
    if (!filled(head.meta.get(property))) problems.push(`sem ${property}`);
  }
  if (!absolute(head.meta.get("og:image"))) {
    problems.push(`og:image fora de ${site}`);
  }
  if (head.meta.get("twitter:card") !== "summary_large_image") {
    problems.push("twitter:card diferente de summary_large_image");
  }

  const robots = head.meta.get("robots");
  if (indexable && robots !== undefined) {
    problems.push(`meta robots "${robots}" com SITE_INDEX=true`);
  }
  if (!indexable && robots !== "noindex, nofollow") {
    problems.push(`meta robots "${robots ?? ""}" sem SITE_INDEX=true`);
  }
  return problems;
}

/** Reads each <url> of the sitemap: its loc and its hreflang links. */
function readSitemap(source) {
  const urls = [];
  let current = null;
  let inLoc = false;
  const parser = new Parser(
    {
      onopentag(name, attributes) {
        if (name === "url") current = { loc: "", alternates: [] };
        if (name === "loc") inLoc = true;
        if (name === "xhtml:link" && current)
          current.alternates.push(attributes);
      },
      ontext(text) {
        if (inLoc && current) current.loc += text.trim();
      },
      onclosetag(name) {
        if (name === "loc") inLoc = false;
        if (name === "url" && current) {
          urls.push(current);
          current = null;
        }
      },
    },
    { xmlMode: true },
  );
  parser.write(source);
  parser.end();
  return urls;
}

/** URL of a built page, from its path in dist/ (en/index.html → /en/). */
function pageUrl(shown) {
  return new URL(shown.replace(/(^|\/)index\.html$/, "$1"), site).href;
}

/** Returns the problems of the sitemap against the built pages. */
function checkSitemap(urls, pageUrls) {
  const problems = [];
  const listed = new Set(urls.map((url) => url.loc));
  for (const url of pageUrls) {
    if (!listed.has(url)) problems.push(`página fora do sitemap: ${url}`);
  }
  for (const { loc, alternates } of urls) {
    if (!pageUrls.has(loc)) problems.push(`URL sem página no dist/: ${loc}`);
    for (const lang of hreflangs) {
      const link = alternates.find((item) => item["hreflang"] === lang);
      if (!link || !pageUrls.has(link["href"])) {
        problems.push(`${loc}: par ${lang} ausente ou sem página`);
      }
    }
  }
  return problems;
}

/** Returns the problems of robots.txt against SITE_INDEX. */
function checkRobots(source) {
  const problems = [];
  const lines = source.split(/\r?\n/).map((line) => line.trim());
  if (!lines.includes("User-agent: *") || !lines.includes("Allow: /")) {
    problems.push("sem User-agent: * e Allow: /");
  }
  if (lines.some((line) => /^Disallow:\s*\/\s*$/i.test(line))) {
    problems.push("Disallow: / impede a leitura do noindex");
  }
  const sitemapLine = `Sitemap: ${new URL("/sitemap.xml", site).href}`;
  const hasSitemap = lines.includes(sitemapLine);
  if (indexable && !hasSitemap) {
    problems.push(`sem "${sitemapLine}" com SITE_INDEX=true`);
  }
  if (!indexable && lines.some((line) => line.startsWith("Sitemap:"))) {
    problems.push("linha Sitemap sem SITE_INDEX=true");
  }
  return problems;
}

/** Reads a file of dist/, or returns undefined if it is missing. */
async function readOptional(name) {
  try {
    return await readFile(join(dir, name), "utf8");
  } catch {
    return undefined;
  }
}

async function main() {
  let entries;
  try {
    entries = await readdir(dir, { recursive: true, withFileTypes: true });
  } catch {
    console.error(`Pasta não encontrada: ${dir}`);
    process.exit(1);
  }

  const failures = [];
  const pageUrls = new Set();
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
    const path = join(entry.parentPath, entry.name);
    const shown = relative(dir, path).replaceAll("\\", "/");
    pageUrls.add(pageUrl(shown));
    const head = readHead(await readFile(path, "utf8"));
    for (const problem of checkPage(head))
      failures.push(`${shown}: ${problem}`);
  }

  const sitemap = await readOptional("sitemap.xml");
  if (sitemap === undefined) failures.push("sitemap.xml ausente");
  else {
    for (const problem of checkSitemap(readSitemap(sitemap), pageUrls)) {
      failures.push(`sitemap.xml: ${problem}`);
    }
  }

  const robots = await readOptional("robots.txt");
  if (robots === undefined) failures.push("robots.txt ausente");
  else {
    for (const problem of checkRobots(robots)) {
      failures.push(`robots.txt: ${problem}`);
    }
  }

  if (failures.length > 0) {
    console.error("Metadados com problema no build:");
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
  }
  const mode = indexable ? "indexáveis" : "com noindex";
  console.log(
    `Metadados conferidos: ${pageUrls.size} páginas, ${mode}, com sitemap e robots.`,
  );
}

await main();
