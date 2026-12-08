import {
  effects,
  fonts,
  semanticColors,
  shape,
  spacing,
  typeScale,
} from "./tokens.ts";

/** Default weight of each font role; fails if no file ships that weight. */
function fontWeightLines(): string[] {
  return Object.entries(fonts).map(([role, token]) => {
    const shipped = token.files.some(
      (file) => file.weight === token.weight && file.style === "normal",
    );
    if (!shipped) {
      throw new Error(
        `Fonte "${role}": o peso ${token.weight} não está entre os arquivos.`,
      );
    }
    return `  --font-weight-${role}: ${token.weight};`;
  });
}

function entries(values: Record<string, string>, prefix: string): string[] {
  return Object.entries(values).map(
    ([name, value]) => `  --${prefix}${name}: ${value};`,
  );
}

/** CSS custom properties for the semantic tokens. */
export function tokensCss(): string {
  const lines = [
    ...semanticColors().map(
      ({ name, value }) => `  --color-${name}: ${value};`,
    ),
    ...fontWeightLines(),
    ...Object.entries(typeScale).flatMap(([step, token]) => [
      `  --text-${step}-size: ${token.size};`,
      `  --text-${step}-line-height: ${token.lineHeight};`,
    ]),
    ...entries(spacing, "space-"),
    ...entries(shape, ""),
    ...entries(effects, ""),
  ];
  return [
    `:root {\n${lines.join("\n")}\n}`,
    "@media (prefers-reduced-motion: reduce) {",
    "  :root {\n    --duration-transition: 0ms;\n  }",
    "}",
    "",
  ].join("\n");
}
