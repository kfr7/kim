"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { Dictionary } from "@/content/en";

type Item = { label: string; href: string };

export function MobileNavigation({ items, cta, t }: { items: Item[]; cta: Item; t: Dictionary["nav"] }) {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    panelRef.current?.querySelector<HTMLElement>("a")?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open]);

  const close = () => setOpen(false);

  return (
    <div className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        aria-label={open ? t.closeMenu : t.openMenu}
        onClick={() => setOpen((o) => !o)}
        className="relative grid h-11 w-11 place-items-center rounded-lg text-espresso hover:bg-blush"
      >
        <span aria-hidden className="relative block h-3.5 w-6">
          <span className={`absolute left-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`} />
          <span className={`absolute left-0 top-1.5 h-[1.5px] w-6 bg-current transition-opacity duration-200 ${open ? "opacity-0" : ""}`} />
          <span className={`absolute left-0 h-[1.5px] w-6 bg-current transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`} />
        </span>
      </button>
      <div
        id="mobile-menu"
        ref={panelRef}
        hidden={!open}
        className="fixed inset-x-0 top-16 bottom-0 z-40 overflow-y-auto bg-cream px-6 pb-10 pt-6"
      >
        <nav aria-label={t.menu}>
          <ul className="flex flex-col">
            {items.map((i) => (
              <li key={i.href} className="border-b border-line">
                <Link href={i.href} onClick={close} className="block py-4 font-serif text-2xl text-espresso">
                  {i.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <Link
          href={cta.href}
          onClick={close}
          data-track="guide_cta_click"
          data-track-location="mobile_menu"
          className="btn btn-primary mt-8 w-full"
        >
          {cta.label}
        </Link>
      </div>
    </div>
  );
}
