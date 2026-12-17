import { site } from "@/lib/site";

export function LegalPage({ title, updated, sections }: { title: string; updated: string; sections: { h: string; p: string[] }[] }) {
  const fill = (s: string) => s.split("{email}");
  return (
    <article className="container-site max-w-3xl py-12 md:py-20">
      <h1 className="text-[2.25rem] md:text-[3rem]">{title}</h1>
      <p className="mt-3 text-sm text-taupe">{updated}</p>
      <div className="mt-10 space-y-9">
        {sections.map((s) => (
          <section key={s.h}>
            <h2 className="text-[1.375rem] md:text-[1.5rem]">{s.h}</h2>
            {s.p.map((para) => {
              const parts = fill(para);
              return (
                <p key={para} className="mt-3 text-espresso/85">
                  {parts.map((part, i) => (
                    <span key={i}>
                      {part}
                      {i < parts.length - 1 && (
                        <a href={`mailto:${site.email}`} className="text-plum underline underline-offset-2">
                          {site.email}
                        </a>
                      )}
                    </span>
                  ))}
                </p>
              );
            })}
          </section>
        ))}
      </div>
    </article>
  );
}
