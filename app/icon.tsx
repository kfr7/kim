import { ImageResponse } from "next/og";
import { loadGoogleFont } from "@/lib/og-font";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const font = await loadGoogleFont("Playfair Display", 600, "K");
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#965B6D", borderRadius: 14, color: "#FFF9F6", fontSize: 46, fontFamily: "Playfair", paddingBottom: 4 }}>
        K
      </div>
    ),
    { ...size, fonts: font ? [{ name: "Playfair", data: font, weight: 600 }] : undefined },
  );
}
