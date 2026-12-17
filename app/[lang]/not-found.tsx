"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import en from "@/content/en";
import es from "@/content/es";

export default function NotFound() {
  const lang = usePathname()?.startsWith("/es") ? "es" : "en";
  const t = (lang === "es" ? es : en).notFound;
  return (
    <section className="section">
      <div className="container-site max-w-2xl text-center">
        <p className="font-serif text-[5rem] italic leading-none text-rose">404</p>
        <h1 className="mt-4 text-[2rem] md:text-[2.75rem]">{t.title}</h1>
        <p className="mt-4 text-espresso/85">{t.text}</p>
        <Link href={`/${lang}`} className="btn btn-primary mt-8">
          {t.home}
        </Link>
      </div>
    </section>
  );
}
