// Generates public/og.png (1200x630), the share image, from the design
// tokens and the site fonts. Runs on demand (`npm run og`), not in the build:
// it needs Edge or Chrome, set with BROWSER or found in the usual places.
import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join, resolve } from "node:path";
import { pathToFileURL } from "node:url";
import { areas, semanticColors } from "../src/design/tokens.ts";

const width = 1200;
const height = 630;
const output = resolve("public/og.png");

const colors = new Map(
  semanticColors().map(({ name, value }) => [name, value]),
);
function color(name: string): string {
  const value = colors.get(name);
  if (!value) throw new Error(`Cor semântica desconhecida: ${name}`);
  return value;
}

function fontUrl(pkg: string, file: string): string {
  return pathToFileURL(resolve("node_modules/@fontsource", pkg, "files", file))
    .href;
}

const bars = Object.values(areas)
  .map((area) => `<span style="background: ${color(area.neon)}"></span>`)
  .join("");

const html = `<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<style>
  @font-face {
    font-family: "Chakra Petch";
    font-weight: 600;
    src: url("${fontUrl("chakra-petch", "chakra-petch-latin-600-normal.woff2")}");
  }
  @font-face {
    font-family: "IBM Plex Mono";
    font-weight: 400;
    src: url("${fontUrl("ibm-plex-mono", "ibm-plex-mono-latin-400-normal.woff2")}");
  }
  * { box-sizing: border-box; margin: 0; }
  html, body { width: ${width}px; height: ${height}px; overflow: hidden; }
  body {
    display: flex;
    flex-direction: column;
    justify-content: center;
    padding: 0 96px;
    background-color: ${color("bg-page")};
    background-image:
      linear-gradient(${color("divider")} 1px, transparent 1px),
      linear-gradient(90deg, ${color("divider")} 1px, transparent 1px);
    background-size: 40px 40px;
    color: ${color("text")};
  }
  h1 {
    font-family: "Chakra Petch", sans-serif;
    font-weight: 600;
    font-size: 136px;
    line-height: 1;
    letter-spacing: -0.02em;
  }
  .bars {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 16px;
    width: 720px;
    margin: 40px 0 56px;
  }
  .bars span { height: 20px; }
  p {
    font-family: "IBM Plex Mono", monospace;
    font-size: 36px;
    color: ${color("text-muted")};
  }
</style>
</head>
<body>
  <h1>Marise Santana</h1>
  <div class="bars">${bars}</div>
  <p>marisesan.com</p>
</body>
</html>`;

function findBrowser(): string {
  const candidates = [
    process.env["BROWSER"],
    "C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Microsoft/Edge/Application/msedge.exe",
    "C:/Program Files/Google/Chrome/Application/chrome.exe",
    "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
    "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge",
    "/usr/bin/google-chrome",
    "/usr/bin/chromium",
    "/usr/bin/microsoft-edge",
  ];
  const found = candidates.find((path) => path && existsSync(path));
  if (!found) {
    console.error(
      "Edge ou Chrome não encontrado. Defina BROWSER com o caminho.",
    );
    process.exit(1);
  }
  return found;
}

/**
 * Waits until the file exists and its size stops changing: Edge's launcher
 * may exit before the browser has written the screenshot.
 */
function waitForFile(path: string, timeoutMs: number): boolean {
  const pause = new Int32Array(new SharedArrayBuffer(4));
  let lastSize = -1;
  for (let waited = 0; waited < timeoutMs; waited += 250) {
    const size = existsSync(path) ? statSync(path).size : -1;
    if (size > 0 && size === lastSize) return true;
    lastSize = size;
    Atomics.wait(pause, 0, 0, 250);
  }
  return false;
}

mkdirSync(dirname(output), { recursive: true });
rmSync(output, { force: true });
const dir = mkdtempSync(join(tmpdir(), "og-image-"));
const page = join(dir, "og.html");
writeFileSync(page, html);
execFileSync(findBrowser(), [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--allow-file-access-from-files",
  "--virtual-time-budget=3000",
  `--window-size=${width},${height}`,
  `--screenshot=${output}`,
  pathToFileURL(page).href,
]);
const created = waitForFile(output, 20_000);
rmSync(dir, { recursive: true, force: true });
if (!created) {
  console.error("O navegador não gerou a imagem.");
  process.exit(1);
}
console.log(`Imagem gerada: ${output}`);
