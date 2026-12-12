import { ImageResponse } from "next/og";
import { meta, person } from "@/content/site";
import { LOCALES, type Locale } from "@/content/types";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Adonay Rodríguez · Software Engineer full-stack";

export function generateStaticParams() {
  return LOCALES.map((lang) => ({ lang }));
}

export default async function OpengraphImage({ params }: { params: Promise<{ lang: string }> }) {
  const lang = (await params).lang as Locale;
  const dots = Array.from({ length: 220 }, (_, i) => {
    const a = i * 2.399963;
    const r = 150 * Math.sqrt(i / 220);
    return { x: 880 + Math.cos(a) * r, y: 315 + Math.sin(a) * r * 0.95, o: 0.25 + ((i * 37) % 70) / 100 };
  });
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#04060a", color: "#f5f5f5", position: "relative" }}>
        <div style={{ position: "absolute", inset: 24, border: "1px solid rgba(255,255,255,0.18)", display: "flex" }} />
        {dots.map((d, i) => (
          <div
            key={i}
            style={{ position: "absolute", left: d.x, top: d.y, width: 4, height: 4, borderRadius: 4, background: `rgba(205,220,255,${d.o})` }}
          />
        ))}
        <div style={{ display: "flex", flexDirection: "column", justifyContent: "flex-end", padding: "0 0 80px 80px", width: 680 }}>
          <div style={{ fontSize: 20, letterSpacing: 3, color: "#8a93a3", textTransform: "uppercase", display: "flex" }}>
            {lang === "es" ? "Software engineer full-stack · Madrid" : "Full-stack software engineer · Madrid"}
          </div>
          <div style={{ fontSize: 84, fontWeight: 300, letterSpacing: -3, marginTop: 18, lineHeight: 1, display: "flex" }}>{person.name}</div>
          <div style={{ fontSize: 26, color: "#b8c0cc", marginTop: 22, lineHeight: 1.35, display: "flex" }}>
            {meta.description[lang].split(":")[0]}
          </div>
        </div>
      </div>
    ),
    size,
  );
}
