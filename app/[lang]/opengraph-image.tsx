import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { getDictionary } from "@/lib/dictionary";
import { isLocale, locales } from "@/lib/i18n";
import { loadGoogleFont } from "@/lib/og-font";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Soy Kimi Fit · Strong Body, Soft Energy.";

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export default async function OgImage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang: raw } = await params;
  const lang = isLocale(raw) ? raw : "en";
  const t = getDictionary(lang);
  const photo = await readFile(join(process.cwd(), "public/images/hero-kimi.jpg"));
  const src = `data:image/jpeg;base64,${photo.toString("base64")}`;
  const text = `SOY KIMI FIT Strong Body, Soft Energy. ${t.meta.ogTagline} kimberlyvanessa.com`;
  const [serif, serifItalic, sans] = await Promise.all([
    loadGoogleFont("Playfair Display", 500, text),
    loadGoogleFont("Playfair Display", 500, text, true),
    loadGoogleFont("Montserrat", 500, text),
  ]);
  const fonts = [
    serif && { name: "Playfair", data: serif, weight: 500 as const, style: "normal" as const },
    serifItalic && { name: "Playfair", data: serifItalic, weight: 500 as const, style: "italic" as const },
    sans && { name: "Montserrat", data: sans, weight: 500 as const, style: "normal" as const },
  ].filter(Boolean) as { name: string; data: ArrayBuffer; weight: 500; style: "normal" | "italic" }[];

  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#FFF9F6", color: "#503C37" }}>
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", padding: "0 64px", width: 720 }}>
          <div style={{ fontFamily: "Playfair", fontSize: 26, letterSpacing: 8 }}>SOY KIMI FIT</div>
          <div style={{ display: "flex", flexDirection: "column", fontFamily: "Playfair", fontSize: 84, lineHeight: 1.05, marginTop: 36 }}>
            <span>Strong Body,</span>
            <span style={{ fontStyle: "italic", color: "#965B6D" }}>Soft Energy.</span>
          </div>
          <div style={{ fontFamily: "Montserrat", fontSize: 26, marginTop: 36, color: "#806762" }}>{t.meta.ogTagline}</div>
          <div style={{ fontFamily: "Montserrat", fontSize: 22, marginTop: 14, color: "#8A5866" }}>kimberlyvanessa.com</div>
        </div>
        <div style={{ display: "flex", width: 480, height: 630, background: "#F1E4E1", alignItems: "flex-end", justifyContent: "center" }}>
          {/* eslint-disable-next-line jsx-a11y/alt-text */}
          <img src={src} width={400} height={560} style={{ objectFit: "cover", objectPosition: "50% 15%", borderTopLeftRadius: 200, borderTopRightRadius: 200 }} />
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length ? fonts : undefined },
  );
}
