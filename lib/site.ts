/**
 * Site-wide settings. Edit these values to update links, files and status
 * without touching any page code.
 */
export const site = {
  name: "Soy Kimi Fit",
  url: (process.env.NEXT_PUBLIC_SITE_URL ?? "https://kimberlyvanessa.com").replace(/\/$/, ""),
  personName: "Kimi",
  fullName: "Kimberly Vanessa",
  legalName: "Kimberly Vanessa Montepeque",
  legalLocation: "California, United States",
  email: "kimberlyvanessagym@gmail.com",
  social: {
    instagram: { handle: "@soykimifit", url: "https://www.instagram.com/soykimifit/" },
    // TikTok handle not yet confirmed as changed; keep the current account.
    tiktok: { handle: "@kim.montepeque", url: "https://www.tiktok.com/@kim.montepeque" },
  },
  /** Free guide files per language. null = not available in that language yet. */
  guide: {
    es: {
      file: "/guides/una-semana-conmigo-en-el-gym.pdf",
      cover: "/images/guide-cover-es.jpg",
    },
    en: null as null | { file: string; cover: string },
  },
  coaching: {
    /** "waitlist" while coaching is being developed; switch to "open" at launch. */
    status: "waitlist" as "waitlist" | "open",
  },
  /** Show the personal transformation section. */
  showTransformation: true,
  photos: {
    hero: { src: "/images/hero-kimi.jpg", width: 1200, height: 1500 },
    about: { src: "/images/about-kimi.jpg", width: 720, height: 1024 },
    progressThen: { src: "/images/progress-2018.jpg", width: 800, height: 800 },
    progressNow: { src: "/images/progress-now.jpg", width: 1320, height: 2052 },
    community: [
      { src: "/images/community-1.jpg", width: 1320, height: 1996 },
      { src: "/images/community-2.jpg", width: 1320, height: 1914 },
      { src: "/images/community-3.jpg", width: 1920, height: 2560 },
    ],
  },
} as const;

export function guideFor(lang: "en" | "es") {
  return site.guide[lang] ?? site.guide.es;
}
