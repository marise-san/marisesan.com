// Content contract. Each language has one YAML file per collection; a
// missing field, a wrong type or an unknown field fails the build.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { areas as areaTokens, type AreaName } from "./design/tokens.ts";

const text = z.string().trim().min(1);
const id = z
  .string()
  .regex(/^[a-z0-9-]+$/, "use letras minúsculas, números e hífens");

const areaNames = Object.keys(areaTokens) as [AreaName, ...AreaName[]];

const link = z.strictObject({ label: text, href: z.url() });

const diagram = z.discriminatedUnion("kind", [
  /** Steps in sequence. */
  z.strictObject({
    kind: z.literal("flow"),
    title: text,
    steps: z.array(z.strictObject({ name: text, detail: text })).min(2),
  }),
  /** Levels from the top (narrowest) to the base. */
  z.strictObject({
    kind: z.literal("pyramid"),
    title: text,
    levels: z.array(text).min(2),
  }),
]);

const workFields = {
  id,
  title: text,
  context: text,
  summary: text,
  points: z.array(text).min(1).optional(),
  tags: z.array(text).min(1),
  link: link.optional(),
};

const work = z.strictObject(workFields);

const featuredWork = z.strictObject({
  ...workFields,
  principle: z.strictObject({ label: text, text }).optional(),
  diagrams: z.array(diagram).min(1).optional(),
});

const area = z.strictObject({
  id: z.enum(areaNames),
  summary: text,
  featured: z.array(featuredWork).min(1),
  items: z.array(work),
});

const home = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/home" }),
  schema: z.strictObject({
    meta: z.strictObject({ title: text, description: text }),
    hero: z.strictObject({
      name: text,
      role: text,
      location: text,
      summary: text,
      linkedinLabel: text,
      workLabel: text,
      profile: z.strictObject({
        file: text,
        command: text,
        lines: z
          .array(
            z.strictObject({
              key: text,
              value: z.union([text, z.array(text).min(1)]),
            }),
          )
          .min(1),
      }),
    }),
    areas: z.strictObject({
      title: text,
      list: z
        .array(area)
        .refine(
          (list) =>
            list.length === areaNames.length &&
            areaNames.every((name) => list.some((item) => item.id === name)),
          `cada área aparece uma vez: ${areaNames.join(", ")}`,
        ),
    }),
    timeline: z.strictObject({
      title: text,
      items: z
        .array(
          z.strictObject({
            id,
            period: text,
            title: text,
            place: text,
            text: text.optional(),
          }),
        )
        .min(1),
    }),
    stack: z.strictObject({
      title: text,
      groups: z
        .array(z.strictObject({ id, name: text, items: z.array(text).min(1) }))
        .min(1),
    }),
    contact: z.strictObject({
      title: text,
      text,
      linkedinLabel: text,
      githubLabel: text,
    }),
  }),
});

export const collections = { home };
