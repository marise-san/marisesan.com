// Fails if the build output exposes infrastructure details: IP addresses,
// e-mails, host and port, internal domains or server paths. Reads visible
// text, attribute values and JSON-LD; inline <style> is skipped.
import { readdir, readFile } from "node:fs/promises";
import { extname, join, relative, resolve } from "node:path";
import { Parser } from "htmlparser2";

const dir = resolve(process.argv[2] ?? "dist");
const markupExtensions = new Set([".html", ".svg"]);
const octet = String.raw`(?:25[0-5]|2[0-4]\d|1?\d?\d)`;

/** Each rule names what it finds and the pattern that finds it. */
const rules = [
  {
    name: "endereço IPv4",
    pattern: new RegExp(String.raw`\b(?:${octet}\.){3}${octet}\b`, "g"),
  },
  {
    name: "endereço IPv6",
    pattern: /(?<![\w:])(?:[0-9a-f]{0,4}:){2,7}[0-9a-f]{1,4}(?![\w:])/gi,
  },
  { name: "e-mail", pattern: /[\w.+-]+@[\w-]+(?:\.[\w-]+)+/g },
  {
    name: "host com porta",
    pattern: /\b(?:localhost|[a-z0-9-]+(?:\.[a-z0-9-]+)+):\d{2,5}\b/gi,
  },
  {
    name: "domínio interno",
    pattern: /\blocalhost\b|\b[\w-]+\.(?:local|internal|lan|corp|intranet)\b/gi,
  },
  {
    name: "caminho Unix de servidor",
    pattern: /(?<![\w.:/])\/(?:etc|var|srv|opt|home|root|usr)\//g,
  },
  { name: "caminho Windows", pattern: /\b[a-z]:\\/gi },
  { name: "caminho de rede", pattern: /\\\\[\w.-]+\\/g },
];

/** Returns the text a reader or a crawler gets from one document. */
function extractText(source) {
  const chunks = [];
  let buffer = "";
  let styleDepth = 0;
  const flush = () => {
    if (buffer.trim()) chunks.push(buffer);
    buffer = "";
  };
  const parser = new Parser({
    onopentag(name, attributes) {
      flush();
      if (name.toLowerCase() === "style") styleDepth += 1;
      for (const value of Object.values(attributes)) {
        if (value.trim()) chunks.push(value);
      }
    },
    ontext(text) {
      if (styleDepth === 0) buffer += text;
    },
    onclosetag(name) {
      flush();
      if (name.toLowerCase() === "style") styleDepth -= 1;
    },
  });
  parser.write(source);
  parser.end();
  flush();
  return chunks;
}

/** Shows the match with a little context, on one line. */
function excerpt(text, index, length) {
  const start = Math.max(0, index - 30);
  const end = Math.min(text.length, index + length + 30);
  return text.slice(start, end).replace(/\s+/g, " ").trim();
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
    if (!markupExtensions.has(extname(entry.name).toLowerCase())) continue;
    const path = join(entry.parentPath, entry.name);
    const shown = relative(dir, path).replaceAll("\\", "/");
    for (const text of extractText(await readFile(path, "utf8"))) {
      for (const { name, pattern } of rules) {
        for (const match of text.matchAll(pattern)) {
          const context = excerpt(text, match.index, match[0].length);
          failures.push(`${shown}: ${name} "${match[0]}" em "${context}"`);
        }
      }
    }
  }

  if (failures.length > 0) {
    console.error("Dado de infraestrutura encontrado no build:");
    for (const failure of failures) console.error(`- ${failure}`);
    process.exit(1);
  }
  console.log("Nenhum dado de infraestrutura no build.");
}

await main();
