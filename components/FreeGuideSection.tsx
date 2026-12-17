import Image from "next/image";
import { href, type Locale } from "@/lib/i18n";
import { guideFor } from "@/lib/site";
import type { Dictionary } from "@/content/en";
import { PrimaryButton } from "./Buttons";
import { CheckIcon } from "./Icons";
import { Reveal } from "./Reveal";

export function GuideCover({ alt, sizes, priority = false }: { alt: string; sizes: string; priority?: boolean }) {
  const g = guideFor("es");
  return (
    <div className="relative mx-auto w-full max-w-[26rem] rotate-[-1.5deg] rounded-[1rem] bg-white p-2.5 shadow-[0_30px_60px_-30px_rgb(80_60_55/0.55)]">
      <div className="relative aspect-[1200/1090] overflow-hidden rounded-[0.7rem]">
        <Image src={g.cover} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      </div>
    </div>
  );
}

export function FreeGuideSection({ lang, t }: { lang: Locale; t: Dictionary["guide"] }) {
  return (
    <section id="guide" aria-labelledby="guide-title" className="section bg-pink/70">
      <div className="container-site grid items-center gap-12 md:grid-cols-2 md:gap-16">
        <Reveal>
          <GuideCover alt={t.coverAlt} sizes="(min-width: 768px) 420px, 90vw" />
        </Reveal>
        <Reveal>
          <p className="eyebrow mb-4">{t.label}</p>
          <h2 id="guide-title" className="text-[2rem] md:text-[2.875rem]">
            {t.title}
          </h2>
          <p className="mt-5 text-[1.0625rem] font-medium">{t.question}</p>
          <p className="mt-3 text-[1.0625rem] text-espresso/85">{t.text}</p>
          <p className="mt-7 font-serif text-xl italic">“{t.guideName}”</p>
          <ul className="mt-4 space-y-2.5">
            {t.benefits.map((b) => (
              <li key={b} className="flex gap-3">
                <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-plum" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          <PrimaryButton href={href(lang, "guide")} track="guide_cta_click" trackLocation="guide_section" className="mt-8 w-full sm:w-auto">
            {t.cta}
          </PrimaryButton>
          {t.languageNote && <p className="mt-3 text-sm text-espresso/80">{t.languageNote}</p>}
        </Reveal>
      </div>
    </section>
  );
}
