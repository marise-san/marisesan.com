// Stop hook: runs the type check when code was edited and returns failures to the agent.
import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, rmSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { stripVTControlCharacters } from "node:util";

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  "../..",
);
const marker = path.join(
  root,
  "node_modules/.cache/claude-hooks/typecheck-pending",
);

const input = JSON.parse(readFileSync(0, "utf8"));
if (!existsSync(marker)) process.exit(0);

const result = spawnSync(
  process.execPath,
  [path.join(root, "node_modules/astro/bin/astro.mjs"), "check"],
  {
    cwd: root,
    encoding: "utf8",
    env: { ...process.env, NO_COLOR: "1", FORCE_COLOR: "0" },
  },
);

if (result.status === 0) {
  rmSync(marker, { force: true });
  process.exit(0);
}

if (input.stop_hook_active === true) {
  console.log(
    JSON.stringify({
      systemMessage:
        "A checagem de tipos ainda falha; ela roda de novo no próximo turno.",
    }),
  );
  process.exit(0);
}

const output = stripVTControlCharacters(
  `${result.stdout ?? ""}${result.stderr ?? ""}`,
).trim();
console.error(
  `A checagem de tipos falhou. Corrija antes de encerrar o turno:\n${output}`,
);
process.exit(2);
