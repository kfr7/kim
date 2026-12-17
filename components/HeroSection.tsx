import Image from "next/image";
import { href, type Locale } from "@/lib/i18n";
import { site } from "@/lib/site";
import type { Dictionary } from "@/content/en";
import { PrimaryButton, SecondaryButton } from "./Buttons";

export function HeroSection({ lang, t }: { lang: Locale; t: Dictionary["hero"] }) {
  const photo = site.photos.hero;
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-y-0 right-0 hidden w-[38%] bg-blush md:block" />
      <div className="container-site relative grid items-center gap-10 pb-14 pt-10 md:grid-cols-[1.08fr_0.92fr] md:gap-14 md:pb-24 md:pt-20">
        <div>
          <p className="eyebrow mb-5 leading-relaxed">{t.label}</p>
          <h1 id="hero-title" className="text-[2.6rem] leading-[1.05] sm:text-[3rem] md:text-[4.25rem] lg:text-[4.75rem]">
            <span className="block">{t.titleA}</span>
            <span className="block italic text-plum">{t.titleB}</span>
          </h1>
          <p className="mt-6 max-w-[34rem] text-[1.0625rem] text-espresso/85 md:text-lg">{t.text}</p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <PrimaryButton href={href(lang, "guide")} track="guide_cta_click" trackLocation="hero">
              {t.primary}
            </PrimaryButton>
            <SecondaryButton href={href(lang, "coaching")} track="coaching_cta_click" trackLocation="hero">
              {t.secondary}
            </SecondaryButton>
          </div>
        </div>
        <div className="relative mx-auto w-full max-w-[24rem] md:max-w-[27rem] lg:max-w-[29rem]">
          <div aria-hidden className="absolute -left-4 top-6 h-full w-full rounded-[1.5rem] border border-rose/50" />
          <div className="relative aspect-[4/5] overflow-hidden rounded-[1.5rem] bg-pink">
            <Image
              src={photo.src}
              alt={t.imageAlt}
              fill
              priority
              fetchPriority="high"
              sizes="(min-width: 1024px) 464px, (min-width: 768px) 432px, 90vw"
              className="object-cover object-[20%_20%]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
