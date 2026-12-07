// Fails if the build output ships JavaScript to the browser.
// JSON-LD (<script type="application/ld+json">) is the only allowed script.
import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";
import { Parser } from "htmlparser2";

const dir = resolve(process.argv[2] ?? "dist");
const scriptExtensions = new Set([".js", ".mjs"]);
const markupExtensions = new Set([".html", ".svg"]);
const urlAttributes = new Set([
  "href",
  "src",
  "action",
  "formaction",
  "xlink:href",
]);

/** Normalizes a URL the way browsers do before reading its scheme. */
function isJavaScriptUrl(value) {
  const normalized = value
    .replace(/[\t\n\r]/g, "")
    .replace(/^[\u0000- ]+/, "")
    .toLowerCase();
  return normalized.startsWith("javascript:");
}

/** Returns the problems found in one HTML or SVG document. */
function checkMarkup(source) {
  const problems = [];
  const parser = new Parser({
    onopentag(name, attributes) {
      const tag = name.toLowerCase();
      if (tag === "script") {
        const type = (attributes["type"] ?? "").trim().toLowerCase();
        if (type !== "application/ld+json") {
          problems.push(
            `<script> não permitido (type="${attributes["type"] ?? ""}")`,
          );
        }
      }
      for (const [rawName, value] of Object.entries(attributes)) {
        const attribute = rawName.toLowerCase();
        if (attribute.startsWith("on")) {
          problems.push(`atributo ${attribute} em <${tag}>`);
        }
        if (urlAttributes.has(attribute) && isJavaScriptUrl(value)) {
          problems.push(`URL javascript: em ${attribute} de <${tag}>`);
        }
      }
    },
  });
  parser.write(source);
  parser.end();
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
  for (const entry of entries) {
    if (!entry.isFile()) continue;
    const path = join(entry.parentPath, entry.name);
    const extension = extname(entry.name).toLowerCase();
    const shown = relative(dir, path).replaceAll("\\", "/");
    if (scriptExtensions.has(extension)) {
      failures.push(`${shown}: arquivo JavaScript`);
    } else if (markupExtensions.has(extension)) {
      const problems = checkMarkup(await readFile(path, "utf8"));
      for (const problem of problems) failures.push(`${shown}: ${problem}`);
    }
  }

  if (failures.length > 0) {
    console.error("JavaScript encontrado no build:");
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
  }
  console.log("Nenhum JavaScript no build.");
}

await main();
