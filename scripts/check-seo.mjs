// Fails if a page in the build output lacks its metadata: title,
// description, canonical, hreflang pairs, Open Graph, or a robots meta that
// does not match SITE_INDEX (noindex unless SITE_INDEX=true).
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

async function main() {
  let entries;
  try {
    entries = await readdir(dir, { recursive: true, withFileTypes: true });
  } catch {
    console.error(`Pasta não encontrada: ${dir}`);
    process.exit(1);
  }

  const failures = [];
  let pages = 0;
  for (const entry of entries) {
    if (!entry.isFile() || !entry.name.endsWith(".html")) continue;
    pages += 1;
    const path = join(entry.parentPath, entry.name);
    const shown = relative(dir, path).replaceAll("\\", "/");
    const head = readHead(await readFile(path, "utf8"));
    for (const problem of checkPage(head))
      failures.push(`${shown}: ${problem}`);
  }

  if (failures.length > 0) {
    console.error("Metadados com problema no build:");
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
  }
  const mode = indexable ? "indexáveis" : "com noindex";
  console.log(`Metadados conferidos: ${pages} páginas, ${mode}.`);
}

await main();
