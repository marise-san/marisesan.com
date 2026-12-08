// Content contract. Each language has one YAML file per collection; a
// missing field, a wrong type or an unknown field fails the build.
import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const text = z.string().trim().min(1);
const id = z
  .string()
  .regex(/^[a-z0-9-]+$/, "use letras minúsculas, números e hífens");

const home = defineCollection({
  loader: glob({ pattern: "*.yaml", base: "./src/content/home" }),
  schema: z
    .object({
      hero: z
        .object({
          name: text,
          role: text,
          location: text,
          summary: text,
          linkedinLabel: text,
          profile: z
            .object({
              file: text,
              command: text,
              lines: z
                .array(
                  z
                    .object({
                      key: text,
                      value: z.union([text, z.array(text).min(1)]),
                    })
                    .strict(),
                )
                .min(1),
            })
            .strict(),
        })
        .strict(),
      timeline: z
        .object({
          title: text,
          items: z
            .array(
              z
                .object({
                  id,
                  period: text,
                  title: text,
                  place: text,
                  text: text.optional(),
                })
                .strict(),
            )
            .min(1),
        })
        .strict(),
      stack: z
        .object({
          title: text,
          groups: z
            .array(
              z
                .object({ id, name: text, items: z.array(text).min(1) })
                .strict(),
            )
            .min(1),
        })
        .strict(),
      contact: z
        .object({
          title: text,
          text,
          linkedinLabel: text,
          githubLabel: text,
        })
        .strict(),
    })
    .strict(),
});

export const collections = { home };
