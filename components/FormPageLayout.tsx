import type { ReactNode } from "react";

export function FormPageLayout({
  label,
  title,
  intro,
  aside,
  formTitle,
  children,
}: {
  label: string;
  title: string;
  intro: string;
  aside?: ReactNode;
  formTitle: string;
  children: ReactNode;
}) {
  return (
    <section aria-labelledby="page-title" className="relative overflow-hidden">
      <div aria-hidden className="absolute inset-x-0 top-0 h-[20rem] bg-blush md:h-full md:w-[46%]" />
      <div className="container-site relative grid gap-10 py-10 md:grid-cols-[0.95fr_1.05fr] md:grid-rows-[auto_1fr] md:gap-x-16 md:gap-y-10 md:py-20">
        <div className="md:pt-4">
          <p className="eyebrow mb-4">{label}</p>
          <h1 id="page-title" className="text-[2.25rem] md:text-[3.25rem]">
            {title}
          </h1>
          <p className="mt-5 max-w-[32rem] text-[1.0625rem] text-espresso/85">{intro}</p>
        </div>
        <div className="card self-start bg-white p-6 shadow-[0_24px_60px_-40px_rgb(80_60_55/0.5)] md:col-start-2 md:row-span-2 md:row-start-1 md:p-9">
          <h2 className="mb-6 text-[1.5rem] md:text-[1.75rem]">{formTitle}</h2>
          {children}
        </div>
        {aside && <div>{aside}</div>}
      </div>
    </section>
  );
}
