/** Load a Google Font as TTF data for ImageResponse (build time). */
export async function loadGoogleFont(family: string, weight: number, text: string, italic = false) {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${encodeURIComponent(family)}:${italic ? "ital," : ""}wght@${italic ? "1," : ""}${weight}&text=${encodeURIComponent(text)}`;
    const css = await (await fetch(url)).text();
    const src = css.match(/src: url\((.+?)\) format\('(opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}
