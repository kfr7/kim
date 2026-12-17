import Image from "next/image";
import { site } from "@/lib/site";
import type { Dictionary } from "@/content/en";
import { Reveal } from "./Reveal";

export function AboutSection({ t }: { t: Dictionary["about"] }) {
  const photo = site.photos.about;
  return (
    <section id="about" aria-labelledby="about-title" className="section bg-blush">
      <div className="container-site grid items-center gap-10 md:grid-cols-[0.85fr_1.15fr] md:gap-16">
        <Reveal className="order-2 md:order-1">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-[24rem] overflow-hidden rounded-[1.25rem] bg-pink md:max-w-none">
            <Image
              src={photo.src}
              alt={t.imageAlt}
              fill
              sizes="(min-width: 1200px) 440px, (min-width: 768px) 38vw, 90vw"
              className="object-cover object-[50%_30%]"
            />
          </div>
        </Reveal>
        <Reveal className="order-1 md:order-2">
          <p className="eyebrow mb-4">{t.label}</p>
          <h2 id="about-title" className="text-[2rem] md:text-[3rem]">
            {t.title}
          </h2>
          <div className="mt-6 max-w-[36rem] space-y-4 text-[1.0625rem] text-espresso/85">
            {t.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <p className="mt-6 max-w-[36rem] font-serif text-xl italic leading-snug text-espresso md:text-2xl">{t.closing}</p>
          <p className="mt-5 font-script text-[2.25rem] leading-none text-plum">{t.signature}</p>
        </Reveal>
      </div>
    </section>
  );
}
