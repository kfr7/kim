import type { Metadata } from "next";
import { href, isLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { guideFor, site } from "@/lib/site";
import { GuideCover } from "@/components/FreeGuideSection";
import { SecondaryButton } from "@/components/Buttons";
import { DownloadIcon } from "@/components/Icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/free-guide/thank-you">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, "guideThanks", { title: t.meta.guideThanksTitle, noindex: true });
}

export default async function GuideThanksPage({ params }: PageProps<"/[lang]/free-guide/thank-you">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  const guide = guideFor(lang);
  return (
    <section aria-labelledby="page-title" className="section bg-blush">
      <div className="container-site grid items-center gap-12 md:grid-cols-[1.1fr_0.9fr] md:gap-16">
        <div>
          <p className="eyebrow mb-4">{t.guideThanks.label}</p>
          <h1 id="page-title" className="text-[2.25rem] md:text-[3.25rem]">
            {t.guideThanks.title}
          </h1>
          <p className="mt-5 max-w-[32rem] text-[1.0625rem] text-espresso/85">{t.guideThanks.text}</p>
          <a
            href={guide.file}
            target="_blank"
            rel="noopener"
            data-track="guide_download"
            data-track-location="thank_you"
            className="btn btn-primary mt-8 w-full sm:w-auto"
          >
            <DownloadIcon className="h-5 w-5" />
            {t.guideThanks.download}
          </a>
          {t.guideThanks.languageNote && <p className="mt-3 text-sm text-espresso/80">{t.guideThanks.languageNote}</p>}
          <div className="mt-12 border-t border-line pt-8">
            <h2 className="text-[1.5rem] md:text-[1.75rem]">{t.guideThanks.nextTitle}</h2>
            <p className="mt-3 max-w-[34rem] text-espresso/85">{t.guideThanks.nextText}</p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <SecondaryButton href={href(lang, "coaching")} track="coaching_cta_click" trackLocation="guide_thank_you">
                {t.guideThanks.coachingCta}
              </SecondaryButton>
              <a
                href={site.social.instagram.url}
                target="_blank"
                rel="noopener noreferrer"
                data-track="social_link_click"
                data-track-location="guide_thank_you"
                data-track-network="instagram"
                className="btn text-plum underline-offset-4 hover:underline"
              >
                {t.guideThanks.instagramCta}
              </a>
            </div>
          </div>
        </div>
        <div className="w-full max-w-[24rem] justify-self-center">
          <GuideCover alt={t.guide.coverAlt} sizes="(min-width: 768px) 384px, 80vw" />
        </div>
      </div>
    </section>
  );
}
