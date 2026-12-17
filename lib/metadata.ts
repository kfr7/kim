import type { Metadata } from "next";
import { href, locales, type Locale, type RouteKey } from "./i18n";
import { site } from "./site";

const ogAlt = { en: "Kimi of Soy Kimi Fit at the gym. Strong Body, Soft Energy.", es: "Kimi de Soy Kimi Fit en el gimnasio. Strong Body, Soft Energy." };

export function pageMetadata(
  lang: Locale,
  key: RouteKey,
  { title, description, noindex = false }: { title: string; description?: string; noindex?: boolean },
): Metadata {
  const languages: Record<string, string> = {};
  for (const l of locales) languages[l] = href(l, key);
  languages["x-default"] = href("en", key);
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: href(lang, key), languages },
    openGraph: {
      type: "website",
      siteName: site.name,
      title,
      description,
      url: href(lang, key),
      locale: lang === "es" ? "es_US" : "en_US",
      alternateLocale: lang === "es" ? ["en_US"] : ["es_US"],
      images: [{ url: `/${lang}/opengraph-image`, width: 1200, height: 630, alt: ogAlt[lang] }],
    },
    twitter: { card: "summary_large_image", title, description, images: [`/${lang}/opengraph-image`] },
    robots: noindex ? { index: false, follow: true } : undefined,
  };
}
