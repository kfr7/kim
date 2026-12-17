import type { Dictionary } from "@/content/en";
import { DumbbellIcon, HeartIcon, TargetIcon } from "./Icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons = { dumbbell: DumbbellIcon, target: TargetIcon, heart: HeartIcon };

export function PhilosophyCard({ icon, title, text }: { icon: string; title: string; text: string }) {
  const Icon = icons[icon as keyof typeof icons] ?? HeartIcon;
  return (
    <article className="card h-full bg-blush/60 p-7 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_-28px_rgb(80_60_55/0.45)] md:p-8">
      <span className="grid h-14 w-14 place-items-center rounded-full border border-rose/40 bg-cream text-rose">
        <Icon className="h-7 w-7" />
      </span>
      <h3 className="mt-6 text-[1.375rem] md:text-[1.5rem]">{title}</h3>
      <p className="mt-3 text-espresso/80">{text}</p>
    </article>
  );
}

export function PhilosophySection({ t }: { t: Dictionary["philosophy"] }) {
  return (
    <section aria-labelledby="philosophy-title" className="section">
      <div className="container-site">
        <Reveal>
          <SectionHeading id="philosophy-title" label={t.label} title={t.title} align="center" />
          <p className="mx-auto mt-5 max-w-2xl text-center text-[1.0625rem] text-espresso/80">{t.intro}</p>
        </Reveal>
        <ul className="mt-12 grid gap-5 md:grid-cols-3 md:gap-6">
          {t.pillars.map((p, i) => (
            <li key={p.title}>
              <Reveal delay={i * 80} className="h-full">
                <PhilosophyCard {...p} />
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
