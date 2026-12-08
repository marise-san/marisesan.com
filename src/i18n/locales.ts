// Site languages. Portuguese is the default and has no URL prefix.

export const locales = ["pt-br", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt-br";

/** Value of the `lang` and `hreflang` attributes. */
export const htmlLang: Record<Locale, string> = {
  "pt-br": "pt-BR",
  en: "en",
};

/** Route that is the same page in every language, without locale prefix. */
export type PagePath = "/" | "/design-system/";

/** URL of a page in a given language. */
export function localizedPath(locale: Locale, path: PagePath): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** The other language; the site has exactly two. */
export function otherLocale(locale: Locale): Locale {
  return locale === "pt-br" ? "en" : "pt-br";
}
