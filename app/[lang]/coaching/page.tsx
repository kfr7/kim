import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { FormPageLayout } from "@/components/FormPageLayout";
import { LeadForm } from "@/components/LeadForm";

export async function generateMetadata({ params }: PageProps<"/[lang]/coaching">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, "coaching", { title: t.meta.coachingTitle, description: t.meta.coachingDescription });
}

export default async function CoachingPage({ params }: PageProps<"/[lang]/coaching">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return (
    <FormPageLayout
      label={t.coachingPage.label}
      title={t.coachingPage.title}
      intro={t.coachingPage.intro}
      formTitle={t.coachingPage.formTitle}
      aside={
        <div className="max-w-[32rem] border-l-2 border-rose pl-5">
          <p className="font-serif text-xl italic text-plum">{t.coaching.subtitle}</p>
          {t.coaching.paragraphs.map((p) => (
            <p key={p} className="mt-3 text-espresso/85">
              {p}
            </p>
          ))}
        </div>
      }
    >
      <LeadForm type="waitlist" lang={lang} t={t.form} />
    </FormPageLayout>
  );
}
