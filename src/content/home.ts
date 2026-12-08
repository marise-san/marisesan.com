// Loads the home page content and checks that both languages list the
// same items, so a language left behind fails the build.
import { getEntry, type CollectionEntry } from "astro:content";
import { locales, type Locale } from "../i18n/locales.ts";

export type HomeContent = CollectionEntry<"home">["data"];
export type Area = HomeContent["areas"]["list"][number];
export type FeaturedWork = Area["featured"][number];
export type Work = Area["items"][number];
export type Diagram = NonNullable<FeaturedWork["diagrams"]>[number];
export type FlowDiagram = Extract<Diagram, { kind: "flow" }>;
export type PyramidDiagram = Extract<Diagram, { kind: "pyramid" }>;

/** Profile links, the same in every language. */
export const profileLinks = {
  linkedin: "https://www.linkedin.com/in/marise-san/",
  github: "https://github.com/marise-san",
} as const;

/** Lists whose items must exist in every language, matched by id. */
const pairedLists: Record<string, (content: HomeContent) => string[]> = {
  "areas.list": (content) => content.areas.list.map((area) => area.id),
  "areas.featured": (content) =>
    content.areas.list.flatMap((area) =>
      area.featured.map((work) => `${area.id}/${work.id}`),
    ),
  "areas.items": (content) =>
    content.areas.list.flatMap((area) =>
      area.items.map((work) => `${area.id}/${work.id}`),
    ),
  "timeline.items": (content) => content.timeline.items.map((item) => item.id),
  "stack.groups": (content) => content.stack.groups.map((group) => group.id),
};

async function load(locale: Locale): Promise<HomeContent> {
  const entry = await getEntry("home", locale);
  if (!entry) {
    throw new Error(`Conteúdo ausente: src/content/home/${locale}.yaml`);
  }
  return entry.data;
}

function checkParity(all: Record<Locale, HomeContent>): void {
  const problems: string[] = [];
  const [reference, ...others] = locales;
  for (const [list, ids] of Object.entries(pairedLists)) {
    const expected = ids(all[reference]).join(", ");
    for (const locale of others) {
      const actual = ids(all[locale]).join(", ");
      if (actual !== expected) {
        problems.push(
          `${list}: ${reference} tem [${expected}], ${locale} tem [${actual}]`,
        );
      }
    }
  }
  if (problems.length > 0) {
    throw new Error(
      `Os idiomas não têm os mesmos itens:\n- ${problems.join("\n- ")}`,
    );
  }
}

/** Home content for one language, after checking every language. */
export async function getHome(locale: Locale): Promise<HomeContent> {
  const entries = await Promise.all(locales.map(load));
  const all = Object.fromEntries(
    locales.map((current, index) => [current, entries[index]]),
  ) as Record<Locale, HomeContent>;
  checkParity(all);
  return all[locale];
}
