import { NextResponse, type NextRequest } from "next/server";
import { defaultLocale, isLocale, LOCALE_COOKIE, routeForSlug, routes, type Locale } from "@/lib/i18n";

function preferredLocale(req: NextRequest): Locale {
  const cookie = req.cookies.get(LOCALE_COOKIE)?.value;
  if (cookie && isLocale(cookie)) return cookie;
  const header = req.headers.get("accept-language") ?? "";
  const langs = header
    .split(",")
    .map((part) => {
      const [tag, q] = part.trim().split(";q=");
      return { tag: tag.toLowerCase().slice(0, 2), q: q ? Number(q) : 1 };
    })
    .sort((a, b) => b.q - a.q);
  for (const { tag } of langs) if (isLocale(tag)) return tag;
  return defaultLocale;
}

export function proxy(req: NextRequest) {
  const { pathname } = req.nextUrl;
  const [, first, ...rest] = pathname.split("/");
  const slug = rest.join("/").replace(/\/$/, "");

  // No locale in the URL: send the visitor to their language (query string, e.g. UTM tags, is kept).
  if (!first || !isLocale(first)) {
    const lang = preferredLocale(req);
    const bare = [first, ...rest].filter(Boolean).join("/");
    const key = routeForSlug(bare, "en") ?? routeForSlug(bare, "es");
    const url = req.nextUrl.clone();
    url.pathname = key ? `/${lang}${routes[key][lang] ? `/${routes[key][lang]}` : ""}` : `/${lang}${bare ? `/${bare}` : ""}`;
    return NextResponse.redirect(url);
  }

  const lang = first;
  const own = routeForSlug(slug, lang);
  if (own) {
    // Localized slug: serve the matching app folder (folders use English slugs).
    const internal = routes[own].en;
    if (internal !== slug) {
      const url = req.nextUrl.clone();
      url.pathname = `/${lang}/${internal}`;
      return NextResponse.rewrite(url);
    }
    return NextResponse.next();
  }

  // Slug from the other language (e.g. /es/free-guide): redirect to this language's slug.
  const other = routeForSlug(slug, lang === "en" ? "es" : "en");
  if (other) {
    const url = req.nextUrl.clone();
    url.pathname = `/${lang}${routes[other][lang] ? `/${routes[other][lang]}` : ""}`;
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/((?!api|_next|_vercel|icon|apple-icon|guides|images|.*\\..*).*)"],
};
