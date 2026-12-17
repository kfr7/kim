import Link from "next/link";
import { href, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/en";
import { SocialLinks } from "./SocialLinks";
import { CurrentYear } from "./CurrentYear";

export function Footer({ lang, t, social }: { lang: Locale; t: Dictionary["footer"]; social: Dictionary["community"] }) {
  const explore = [
    { label: t.about, href: href(lang, "home", "about") },
    { label: t.guide, href: href(lang, "guide") },
    { label: t.coaching, href: href(lang, "coaching") },
    { label: t.contact, href: href(lang, "home", "connect") },
  ];
  return (
    <footer className="bg-espresso text-cream/85">
      <div className="container-site grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:py-16">
        <div>
          <p className="font-serif text-lg font-semibold tracking-[0.22em] text-cream">SOY KIMI FIT</p>
          <p className="mt-3 font-serif text-xl italic text-cream">Strong Body, Soft Energy.</p>
          <p className="mt-2 text-sm">{t.categories}</p>
        </div>
        <nav aria-label={t.explore}>
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-pink">{t.explore}</h2>
          <ul className="space-y-2.5">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1 hover:text-white transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-pink">{t.follow}</h2>
          <SocialLinks labels={social} variant="plain" location="footer" />
        </div>
        <nav aria-label={t.legal}>
          <h2 className="mb-4 font-sans text-xs font-semibold uppercase tracking-[0.18em] text-pink">{t.legal}</h2>
          <ul className="space-y-2.5">
            <li>
              <Link href={href(lang, "privacy")} className="inline-block py-1 hover:text-white transition-colors">
                {t.privacy}
              </Link>
            </li>
            <li>
              <Link href={href(lang, "terms")} className="inline-block py-1 hover:text-white transition-colors">
                {t.terms}
              </Link>
            </li>
          </ul>
        </nav>
      </div>
      <div className="border-t border-cream/15">
        <p className="container-site py-6 text-sm text-cream/70">
          © <CurrentYear initial={new Date().getFullYear()} /> {t.rights}
        </p>
      </div>
    </footer>
  );
}
