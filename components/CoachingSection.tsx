import { href, type Locale } from "@/lib/i18n";
import type { Dictionary } from "@/content/en";
import { PrimaryButton } from "./Buttons";
import { Reveal } from "./Reveal";

export function CoachingSection({ lang, t }: { lang: Locale; t: Dictionary["coaching"] }) {
  return (
    <section id="coaching" aria-labelledby="coaching-title" className="section">
      <div className="container-site">
        <Reveal>
          <div className="card relative overflow-hidden bg-white/70 px-6 py-12 md:px-16 md:py-16">
            <div aria-hidden className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-blush" />
            <div className="relative grid gap-10 md:grid-cols-[1.2fr_0.8fr] md:items-end">
              <div>
                <p className="eyebrow mb-4">{t.label}</p>
                <h2 id="coaching-title" className="text-[2rem] md:text-[2.875rem]">
                  {t.title}
                </h2>
                <p className="mt-3 font-serif text-xl italic text-plum">{t.subtitle}</p>
                <div className="mt-6 max-w-[38rem] space-y-4 text-[1.0625rem] text-espresso/85">
                  {t.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </div>
              <div className="rounded-[1rem] border border-line bg-cream p-6 md:p-7">
                <span className="inline-block rounded-full bg-pink px-3.5 py-1.5 text-xs font-semibold tracking-[0.18em] text-espresso">
                  {t.badge}
                </span>
                <p className="mt-4 text-[1.0625rem] font-medium">{t.waitlistText}</p>
                <PrimaryButton href={href(lang, "coaching")} track="coaching_cta_click" trackLocation="coaching_section" className="mt-6 w-full">
                  {t.cta}
                </PrimaryButton>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
