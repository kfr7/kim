import { ImageResponse } from "next/og";
import { loadGoogleFont } from "@/lib/og-font";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default async function AppleIcon() {
  const font = await loadGoogleFont("Playfair Display", 600, "SOYKIMIFT ");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", background: "#FFF9F6", color: "#503C37", fontFamily: "Playfair" }}>
        <div style={{ fontSize: 96, color: "#965B6D", lineHeight: 1 }}>K</div>
        <div style={{ fontSize: 17, letterSpacing: 4, marginTop: 10 }}>SOY KIMI FIT</div>
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Playfair", data: font, weight: 600 }] : undefined },
  );
}
