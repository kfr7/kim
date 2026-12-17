import type { Metadata } from "next";
import { href, isLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { PrimaryButton } from "@/components/Buttons";
import { CheckIcon } from "@/components/Icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/coaching/thank-you">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, "coachingThanks", { title: t.meta.coachingThanksTitle, noindex: true });
}

export default async function CoachingThanksPage({ params }: PageProps<"/[lang]/coaching/thank-you">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang).coachingThanks;
  const sig = getDictionary(lang).about.signature;
  return (
    <section aria-labelledby="page-title" className="section bg-blush">
      <div className="container-site max-w-3xl text-center">
        <span className="mx-auto grid h-16 w-16 place-items-center rounded-full bg-cream text-plum">
          <CheckIcon className="h-8 w-8" />
        </span>
        <p className="eyebrow mb-4 mt-6">{t.label}</p>
        <h1 id="page-title" className="text-[2.25rem] md:text-[3.25rem]">
          {t.title}
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-[1.0625rem] text-espresso/85">{t.text}</p>
        <p className="mt-5 font-script text-[2.25rem] leading-none text-plum">{sig}</p>
        <div className="card mx-auto mt-12 max-w-xl bg-cream p-7 text-left md:p-8">
          <h2 className="text-[1.5rem]">{t.guideTitle}</h2>
          <p className="mt-2 text-espresso/85">{t.guideText}</p>
          <PrimaryButton href={href(lang, "guide")} track="guide_cta_click" trackLocation="coaching_thank_you" className="mt-5 w-full sm:w-auto">
            {t.guideCta}
          </PrimaryButton>
        </div>
      </div>
    </section>
  );
}
