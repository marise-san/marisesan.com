// Fails the build if any declared color pair is below its minimum contrast.
import { contrastPairs, formatRatio } from "../src/design/contrast.ts";

const pairs = contrastPairs();
const failures = pairs.filter((pair) => !pair.passes);

if (failures.length > 0) {
  console.error("Contraste abaixo do mínimo:");
  for (const pair of failures) {
    console.error(
      `- ${pair.foreground} sobre ${pair.background}: ` +
        `${formatRatio(pair.ratio)}:1, mínimo ${pair.minimum}:1 (${pair.level})`,
    );
  }
  process.exit(1);
}

console.log(`Contraste conferido: ${pairs.length} pares no mínimo exigido.`);
