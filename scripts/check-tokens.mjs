// Fails if a color is written literally outside src/design/.
// Pages and components must use the semantic CSS variables from the tokens.
import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";

const root = resolve(process.argv[2] ?? "src");
const tokensDir = resolve(root, "design");
const checkedExtensions = new Set([".astro", ".css"]);
const patterns = [
  {
    // Hex colors; skips HTML entities (&#123;) and words like #efeitos.
    regex: /(?<![\w&])#(?:[0-9a-f]{8}|[0-9a-f]{6}|[0-9a-f]{3,4})(?![\w-])/gi,
    label: "cor hexadecimal",
  },
  { regex: /\b(?:rgba?|hsla?)\(/gi, label: "função de cor" },
];

const entries = await readdir(root, { recursive: true, withFileTypes: true });
const failures = [];

for (const entry of entries) {
  if (!entry.isFile()) continue;
  const path = join(entry.parentPath, entry.name);
  if (path.startsWith(tokensDir)) continue;
  if (!checkedExtensions.has(extname(entry.name))) continue;

  const lines = (await readFile(path, "utf8")).split("\n");
  lines.forEach((line, index) => {
    for (const { regex, label } of patterns) {
      for (const match of line.matchAll(regex)) {
        const shown = relative(process.cwd(), path).replaceAll("\\", "/");
        failures.push(`${shown}:${index + 1}: ${label} "${match[0]}"`);
      }
    }
  });
}

if (failures.length > 0) {
  console.error("Cor literal fora dos tokens (use as variáveis --color-*):");
  for (const failure of failures) console.error(`- ${failure}`);
  process.exit(1);
}

console.log("Nenhuma cor literal fora dos tokens.");
