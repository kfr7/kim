"use client";

import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, locales, switchLocalePath, type Locale } from "@/lib/i18n";
import { track } from "@/lib/analytics";

export function LanguageSwitcher({ lang, label, className = "" }: { lang: Locale; label: string; className?: string }) {
  const pathname = usePathname() ?? `/${lang}`;
  return (
    <div role="group" aria-label={label} className={`flex items-center text-sm font-semibold ${className}`}>
      {locales
        .slice()
        .reverse()
        .map((l, i) => {
          const active = l === lang;
          return (
            <span key={l} className="flex items-center">
              {i > 0 && <span aria-hidden className="px-1 text-mocha">|</span>}
              {active ? (
                <span aria-current="true" className="px-1.5 py-2 text-espresso underline decoration-rose decoration-2 underline-offset-[6px]">
                  {l.toUpperCase()}
                </span>
              ) : (
                <a
                  href={switchLocalePath(pathname, l)}
                  hrefLang={l}
                  lang={l}
                  className="px-1.5 py-2 text-taupe hover:text-espresso transition-colors"
                  onClick={(e) => {
                    document.cookie = `${LOCALE_COOKIE}=${l};path=/;max-age=31536000;samesite=lax`;
                    track("language_switch", { from: lang, to: l });
                    // Keep the visitor on the same section.
                    const hash = window.location.hash;
                    if (hash) {
                      e.preventDefault();
                      window.location.href = switchLocalePath(pathname, l) + hash;
                    }
                  }}
                >
                  {l.toUpperCase()}
                  <span className="sr-only"> ({l === "en" ? "English" : "Español"})</span>
                </a>
              )}
            </span>
          );
        })}
    </div>
  );
}
