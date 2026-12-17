import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/en";
import { BrandWordmark } from "./BrandWordmark";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { MobileNavigation } from "./MobileNavigation";

export function navItems(lang: Locale, t: Dictionary["nav"]) {
  return [
    { label: t.home, href: href(lang, "home") },
    { label: t.about, href: href(lang, "home", "about") },
    { label: t.guide, href: href(lang, "home", "guide") },
    { label: t.coaching, href: href(lang, "home", "coaching") },
    { label: t.connect, href: href(lang, "home", "connect") },
  ];
}

export function Header({ lang, t }: { lang: Locale; t: Dictionary["nav"] }) {
  const items = navItems(lang, t);
  return (
    <header className="sticky top-0 z-40 border-b border-line/70 bg-cream/90 backdrop-blur supports-[backdrop-filter]:bg-cream/80">
      <div className="container-site flex h-16 items-center justify-between gap-4">
        <BrandWordmark href={href(lang, "home")} />
        <nav aria-label={t.mainNav} className="hidden lg:block">
          <ul className="flex items-center gap-5 xl:gap-7 text-[0.875rem] font-medium">
            {items.map((i) => (
              <li key={i.href}>
                <Link href={i.href} className="py-2 text-espresso/85 hover:text-plum transition-colors">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2 sm:gap-4">
          <LanguageSwitcher lang={lang} label={t.language} />
          <Link
            href={href(lang, "guide")}
            data-track="guide_cta_click"
            data-track-location="header"
            className="btn btn-primary hidden lg:inline-flex !min-h-11 !px-5 !text-sm"
          >
            {t.cta}
          </Link>
          <MobileNavigation items={items} cta={{ label: t.cta, href: href(lang, "guide") }} t={t} />
        </div>
      </div>
    </header>
  );
}
