// PostToolUse hook: formats the file edited by the agent and flags a pending type check.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import * as prettier from "prettier";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const marker = path.join(
  root,
  "node_modules/.cache/claude-hooks/typecheck-pending",
);

const input = JSON.parse(readFileSync(0, "utf8"));
const filePath = input.tool_input?.file_path;
if (typeof filePath !== "string") process.exit(0);

const file = path.resolve(filePath);
const relative = path.relative(root, file);
if (relative.startsWith("..") || path.isAbsolute(relative)) process.exit(0);

const info = await prettier.getFileInfo(file, {
  ignorePath: [
    path.join(root, ".prettierignore"),
    path.join(root, ".gitignore"),
  ],
  resolveConfig: true,
});
if (info.ignored || info.inferredParser === null) process.exit(0);

try {
  const source = readFileSync(file, "utf8");
  const options = (await prettier.resolveConfig(file)) ?? {};
  const formatted = await prettier.format(source, {
    ...options,
    filepath: file,
  });
  if (formatted !== source) writeFileSync(file, formatted);
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(`Prettier não formatou ${relative}:\n${message}`);
  process.exit(2);
}

mkdirSync(path.dirname(marker), { recursive: true });
writeFileSync(marker, "");
