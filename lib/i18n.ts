export const locales = ["en", "es"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "en";
export const LOCALE_COOKIE = "skf_lang";

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/**
 * Localized URL slugs. The app folder structure uses the English slug;
 * proxy.ts rewrites the Spanish slugs onto those folders.
 */
export const routes = {
  home: { en: "", es: "" },
  guide: { en: "free-guide", es: "guia-gratis" },
  guideThanks: { en: "free-guide/thank-you", es: "guia-gratis/gracias" },
  coaching: { en: "coaching", es: "coaching" },
  coachingThanks: { en: "coaching/thank-you", es: "coaching/gracias" },
  privacy: { en: "privacy", es: "privacidad" },
  terms: { en: "terms", es: "terminos" },
} as const satisfies Record<string, Record<Locale, string>>;

export type RouteKey = keyof typeof routes;

export function href(lang: Locale, key: RouteKey, hash?: string) {
  const slug = routes[key][lang];
  return `/${lang}${slug ? `/${slug}` : ""}${hash ? `#${hash}` : ""}`;
}

/** Find which route a slug (without locale) belongs to, in a given locale. */
export function routeForSlug(slug: string, lang: Locale): RouteKey | undefined {
  const clean = slug.replace(/^\/+|\/+$/g, "");
  return (Object.keys(routes) as RouteKey[]).find((k) => routes[k][lang] === clean);
}

/** The same page in another language, e.g. /en/free-guide -> /es/guia-gratis. */
export function switchLocalePath(pathname: string, target: Locale) {
  const [, first, ...rest] = pathname.split("/");
  const current = first && isLocale(first) ? first : defaultLocale;
  const slug = rest.join("/");
  const key = routeForSlug(slug, current) ?? routeForSlug(slug, "en") ?? "home";
  return href(target, key);
}
