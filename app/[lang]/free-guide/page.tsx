import type { Metadata } from "next";
import { isLocale, type Locale } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionary";
import { pageMetadata } from "@/lib/metadata";
import { FormPageLayout } from "@/components/FormPageLayout";
import { LeadForm } from "@/components/LeadForm";
import { GuideCover } from "@/components/FreeGuideSection";
import { CheckIcon } from "@/components/Icons";

export async function generateMetadata({ params }: PageProps<"/[lang]/free-guide">): Promise<Metadata> {
  const { lang } = await params;
  if (!isLocale(lang)) return {};
  const t = getDictionary(lang);
  return pageMetadata(lang, "guide", { title: t.meta.guideTitle, description: t.meta.guideDescription });
}

export default async function FreeGuidePage({ params }: PageProps<"/[lang]/free-guide">) {
  const lang = (await params).lang as Locale;
  const t = getDictionary(lang);
  return (
    <FormPageLayout
      label={t.guidePage.label}
      title={t.guidePage.title}
      intro={t.guidePage.intro}
      formTitle={t.guidePage.formTitle}
      aside={
        <div className="space-y-8">
          <div className="max-w-[22rem]">
            <GuideCover alt={t.guide.coverAlt} sizes="(min-width: 768px) 352px, 80vw" priority />
          </div>
          <ul className="space-y-2.5">
            {t.guide.benefits.map((b) => (
              <li key={b} className="flex gap-3">
                <CheckIcon className="mt-1 h-5 w-5 shrink-0 text-plum" />
                <span>{b}</span>
              </li>
            ))}
          </ul>
          {t.guide.languageNote && <p className="text-sm text-espresso/80">{t.guide.languageNote}</p>}
        </div>
      }
    >
      <LeadForm type="guide" lang={lang} t={t.form} />
    </FormPageLayout>
  );
}
