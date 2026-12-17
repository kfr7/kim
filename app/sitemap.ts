import type { MetadataRoute } from "next";
import { href, locales, type RouteKey } from "@/lib/i18n";
import { site } from "@/lib/site";

const pages: { key: RouteKey; priority: number }[] = [
  { key: "home", priority: 1 },
  { key: "guide", priority: 0.9 },
  { key: "coaching", priority: 0.8 },
  { key: "privacy", priority: 0.2 },
  { key: "terms", priority: 0.2 },
];

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.flatMap(({ key, priority }) =>
    locales.map((lang) => ({
      url: `${site.url}${href(lang, key)}`,
      changeFrequency: "monthly" as const,
      priority,
      alternates: {
        languages: Object.fromEntries(locales.map((l) => [l, `${site.url}${href(l, key)}`])),
      },
    })),
  );
}
