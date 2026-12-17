import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { site } from "@/lib/site";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { PhilosophySection } from "@/components/PhilosophySection";
import { FreeGuideSection } from "@/components/FreeGuideSection";
import { CoachingSection } from "@/components/CoachingSection";
import { TransformationSection } from "@/components/TransformationSection";
import { CommunitySection } from "@/components/CommunitySection";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, "home", { title: t.meta.homeTitle, description: t.meta.homeDescription });
}

export default async function Home({ params }: PageProps<"/[lang]">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        inLanguage: ["en", "es"],
      },
      {
        "@type": "Person",
        "@id": `${site.url}/#kimi`,
        name: site.fullName,
        alternateName: [site.personName, site.name],
        url: `${site.url}/${lang}`,
        image: `${site.url}${site.photos.hero.src}`,
        sameAs: [site.social.instagram.url, site.social.tiktok.url],
        knowsAbout: ["Strength training", "Fitness", "Healthy habits"],
      },
    ],
  };
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <HeroSection lang={lang} t={t.hero} />
      <AboutSection t={t.about} />
      <PhilosophySection t={t.philosophy} />
      <FreeGuideSection lang={lang} t={t.guide} />
      <CoachingSection lang={lang} t={t.coaching} />
      <TransformationSection t={t.transformation} />
      <CommunitySection t={t.community} />
    </>
  );
}
