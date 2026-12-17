/**
 * Analytics helpers (client side). Events go to Google Analytics 4 when
 * NEXT_PUBLIC_GA_ID is set; otherwise they are dropped. Never pass names,
 * emails or form answers here.
 */
type Params = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export function track(event: string, params: Params = {}) {
  if (typeof window === "undefined") return;
  window.gtag?.("event", event, params);
}

const ATTR_KEY = "skf_attribution";
export type Attribution = {
  utm_source?: string;
  utm_medium?: string;
  utm_campaign?: string;
  utm_content?: string;
  referrer?: string;
  landing?: string;
};

/** Remember where the visitor came from (first touch, refreshed by new UTM links). */
export function captureAttribution() {
  try {
    const url = new URL(window.location.href);
    const utm: Attribution = {};
    for (const k of ["utm_source", "utm_medium", "utm_campaign", "utm_content"] as const) {
      const v = url.searchParams.get(k);
      if (v) utm[k] = v.slice(0, 100);
    }
    const existing = localStorage.getItem(ATTR_KEY);
    if (Object.keys(utm).length || !existing) {
      let referrer = "";
      if (document.referrer) {
        const r = new URL(document.referrer);
        if (r.host !== window.location.host) referrer = r.host;
      }
      localStorage.setItem(
        ATTR_KEY,
        JSON.stringify({ ...utm, referrer, landing: url.pathname }),
      );
    }
  } catch {
    /* storage unavailable */
  }
}

export function getAttribution(): Attribution {
  try {
    return JSON.parse(localStorage.getItem(ATTR_KEY) ?? "{}");
  } catch {
    return {};
  }
}
