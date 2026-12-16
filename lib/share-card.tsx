import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import path from "node:path";

export const SHARE_CARD_SIZE = { width: 1200, height: 630 };

// Dark theme from app/globals.css, the site's default look
const C = {
  bg: "#111316",
  card: "#1a1d21",
  text: "#e8eaed",
  muted: "#b3b8bf",
  subtle: "#9ba1a9",
  lineStrong: "rgba(232, 234, 237, 0.26)",
  accent: "#b4c0da",
};

const HEADLINE = "Data Scientist · Python, Machine Learning · Energy & Climate";

/* The E mark from app/icon.svg */
function Mark({ unit }: { unit: number }) {
  const w = 24 * unit, h = 32 * unit, t = 7 * unit;
  const bar = (top: number, width: number) => (
    <div style={{ position: "absolute", left: 0, top, width, height: t, background: C.text }} />
  );
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        width: 64 * unit,
        height: 64 * unit,
        borderRadius: 14 * unit,
        background: C.card,
        border: `1px solid ${C.lineStrong}`,
      }}
    >
      <div style={{ display: "flex", position: "relative", width: w, height: h }}>
        <div style={{ position: "absolute", left: 0, top: 0, width: t, height: h, background: C.text }} />
        {bar(0, w)}
        {bar(12.5 * unit, 19 * unit)}
        {bar(25 * unit, w)}
      </div>
    </div>
  );
}

async function loadFont(file: string) {
  return readFile(path.join(process.cwd(), "assets", "fonts", file));
}

export async function renderShareCard(subline: string) {
  const [bold, sans, mono] = await Promise.all([
    loadFont("texgyreheros-bold.otf"),
    loadFont("texgyreheros-regular.otf"),
    loadFont("plex-mono-400.ttf"),
  ]);

  return new ImageResponse(
    (
      <div
        style={{
          height: "100%",
          width: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: C.bg,
          padding: "64px 72px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <Mark unit={1.25} />
          <div style={{ fontFamily: "IBM Plex Mono", fontSize: 18, letterSpacing: 3, color: C.subtle }}>
            ELLYESS.COM
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ display: "flex", fontFamily: "Heros", fontWeight: 700, fontSize: 84, letterSpacing: -2, color: C.text }}>
            Ellyess Benmoufok
          </div>
          <div style={{ display: "flex", fontFamily: "Heros", fontSize: 32, color: C.accent, marginTop: 18 }}>
            {HEADLINE}
          </div>
          <div style={{ display: "flex", fontFamily: "Heros", fontSize: 26, color: C.muted, marginTop: 16, maxWidth: 1000 }}>
            {subline}
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "baseline",
            borderTop: `1px solid ${C.lineStrong}`,
            paddingTop: 24,
          }}
        >
          <div style={{ fontFamily: "Heros", fontSize: 21, color: C.muted }}>
            PhD in Computational Science &amp; Data Science · Imperial College London
          </div>
          <div style={{ fontFamily: "IBM Plex Mono", fontSize: 17, letterSpacing: 3, color: C.subtle }}>
            AVAILABLE NOW · LONDON
          </div>
        </div>
      </div>
    ),
    {
      ...SHARE_CARD_SIZE,
      fonts: [
        { name: "Heros", data: sans, weight: 400 as const, style: "normal" as const },
        { name: "Heros", data: bold, weight: 700 as const, style: "normal" as const },
        { name: "IBM Plex Mono", data: mono, weight: 400 as const, style: "normal" as const },
      ],
    },
  );
}
