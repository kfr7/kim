import Image from "next/image";
import { site } from "@/lib/site";
import type { Dictionary } from "@/content/en";
import { Reveal } from "./Reveal";

export function TransformationSection({ t }: { t: Dictionary["transformation"] }) {
  if (!site.showTransformation) return null;
  const photos = [
    { ...site.photos.progressThen, label: t.thenLabel, alt: t.thenAlt, position: "object-[50%_35%]" },
    { ...site.photos.progressNow, label: t.nowLabel, alt: t.nowAlt, position: "object-[40%_60%]" },
  ];
  return (
    <section aria-labelledby="transformation-title" className="section bg-blush">
      <div className="container-site grid items-center gap-12 md:grid-cols-[0.9fr_1.1fr] md:gap-16">
        <Reveal>
          <p className="eyebrow mb-4">{t.label}</p>
          <h2 id="transformation-title" className="text-[2rem] md:text-[2.875rem]">
            {t.title}
          </h2>
          <div className="mt-6 max-w-[34rem] space-y-4 text-[1.0625rem] text-espresso/85">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </Reveal>
        <Reveal>
          <div className="grid grid-cols-2 gap-3 md:gap-5">
            {photos.map((p) => (
              <figure key={p.src} className="min-w-0">
                <div className="relative aspect-[3/4] overflow-hidden rounded-[1rem] bg-pink">
                  <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 300px, 45vw" className={`object-cover ${p.position}`} />
                </div>
                <figcaption className="mt-3 text-center font-serif text-lg italic">{p.label}</figcaption>
              </figure>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
