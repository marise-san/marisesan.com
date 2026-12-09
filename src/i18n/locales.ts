// Site languages. Portuguese is the default and has no URL prefix.

export const locales = ["pt-br", "en"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "pt-br";

/** Value of the `lang` and `hreflang` attributes. */
export const htmlLang: Record<Locale, string> = {
  "pt-br": "pt-BR",
  en: "en",
};

/** Value of the Open Graph `og:locale` property. */
export const ogLocale: Record<Locale, string> = {
  "pt-br": "pt_BR",
  en: "en_US",
};

/** Routes that are the same page in every language, without locale prefix. */
export const pagePaths = ["/", "/design-system/"] as const;
export type PagePath = (typeof pagePaths)[number];

/** URL of a page in a given language. */
export function localizedPath(locale: Locale, path: PagePath): string {
  return locale === defaultLocale ? path : `/${locale}${path}`;
}

/** Absolute URLs of a page in every language, plus x-default. */
export function pageAlternates(
  path: PagePath,
  site: URL | string,
): Array<{ hreflang: string; href: string }> {
  const absolute = (locale: Locale) =>
    new URL(localizedPath(locale, path), site).href;
  return [
    ...locales.map((locale) => ({
      hreflang: htmlLang[locale],
      href: absolute(locale),
    })),
    { hreflang: "x-default", href: absolute(defaultLocale) },
  ];
}

/** The other language; the site has exactly two. */
export function otherLocale(locale: Locale): Locale {
  return locale === "pt-br" ? "en" : "pt-br";
}
