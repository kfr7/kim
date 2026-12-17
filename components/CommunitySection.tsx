import Image from "next/image";
import { site } from "@/lib/site";
import type { Dictionary } from "@/content/en";
import { Reveal } from "./Reveal";
import { SocialLinks } from "./SocialLinks";

export function CommunitySection({ t }: { t: Dictionary["community"] }) {
  return (
    <section id="connect" aria-labelledby="connect-title" className="section">
      <div className="container-site">
        <Reveal>
          <div className="mx-auto max-w-2xl text-center">
            <p className="eyebrow mb-4">{t.label}</p>
            <h2 id="connect-title" className="text-[2rem] md:text-[2.875rem]">
              {t.title}
            </h2>
            <p className="mt-4 text-[1.0625rem] text-espresso/85">{t.text}</p>
          </div>
        </Reveal>
        <Reveal>
          <ul className="mx-auto mt-10 grid max-w-3xl grid-cols-3 gap-2.5 md:gap-4">
            {site.photos.community.map((p, i) => (
              <li key={p.src} className="relative aspect-[4/5] overflow-hidden rounded-[0.875rem] bg-pink">
                <Image src={p.src} alt={t.photoAlts[i] ?? ""} fill sizes="(min-width: 768px) 240px, 30vw" className="object-cover object-top" />
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal>
          <div className="mx-auto mt-8 max-w-4xl">
            <SocialLinks labels={t} location="community" />
          </div>
          <div className="mt-12 text-center">
            <p className="font-serif text-2xl italic md:text-[1.75rem]">{t.slogan}</p>
            <p className="mt-3 font-script text-[2.25rem] leading-none text-plum">{t.signature}</p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
