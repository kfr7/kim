"use client";

import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { captureAttribution, track } from "@/lib/analytics";
import type { Dictionary } from "@/content/en";

const CONSENT_KEY = "skf_analytics_consent";
const listeners = new Set<() => void>();
function readConsent() {
  try {
    return localStorage.getItem(CONSENT_KEY);
  } catch {
    return "unavailable";
  }
}
function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function loadGtag(id: string, granted: boolean) {
  if (window.gtag) return;
  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    // eslint-disable-next-line prefer-rest-params
    window.dataLayer!.push(arguments);
  };
  window.gtag("consent", "default", {
    analytics_storage: granted ? "granted" : "denied",
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
  });
  window.gtag("js", new Date());
  window.gtag("config", id, { send_page_view: false, anonymize_ip: true });
  const s = document.createElement("script");
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
  document.head.appendChild(s);
}

/**
 * Loads Google Analytics (only when NEXT_PUBLIC_GA_ID is set), records page
 * views, remembers UTM attribution, and tracks clicks on [data-track] elements.
 */
export function AnalyticsProvider({ gaId, t, lang }: { gaId?: string; t: Dictionary["consent"]; lang: string }) {
  const pathname = usePathname();
  const consent = useSyncExternalStore(subscribe, readConsent, () => "server");
  const askConsent = Boolean(gaId) && consent === null;

  useEffect(() => {
    captureAttribution();
    if (!gaId) return;
    loadGtag(gaId, readConsent() === "granted");
  }, [gaId]);

  useEffect(() => {
    if (!gaId) return;
    track("page_view", { page_path: pathname, page_location: window.location.href, language: lang });
  }, [pathname, gaId, lang]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-track]");
      if (!el) return;
      track(el.dataset.track!, {
        location: el.dataset.trackLocation,
        network: el.dataset.trackNetwork,
        language: lang,
      });
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [lang]);

  function choose(granted: boolean) {
    try {
      localStorage.setItem(CONSENT_KEY, granted ? "granted" : "denied");
    } catch {}
    window.gtag?.("consent", "update", { analytics_storage: granted ? "granted" : "denied" });
    listeners.forEach((l) => l());
  }

  if (!askConsent) return null;
  return (
    <div role="region" aria-label={t.label} className="fixed inset-x-3 bottom-3 z-50 mx-auto max-w-xl rounded-[1rem] border border-line bg-cream p-4 shadow-[0_20px_50px_-20px_rgb(80_60_55/0.45)] sm:inset-x-6 sm:bottom-6">
      <p className="text-sm leading-relaxed">{t.text}</p>
      <div className="mt-3 flex gap-2">
        <button type="button" onClick={() => choose(true)} className="btn btn-primary !min-h-11 flex-1 !py-2 !text-sm">
          {t.accept}
        </button>
        <button type="button" onClick={() => choose(false)} className="btn btn-secondary !min-h-11 flex-1 !py-2 !text-sm">
          {t.decline}
        </button>
      </div>
    </div>
  );
}
