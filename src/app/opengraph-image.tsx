import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Alex Alan Nunes — Desenvolvedor Web";
export const runtime = "nodejs";

const [regular, medium, bold] = await Promise.all(
  [400, 500, 700].map(async (weight) => ({
    name: "Space Grotesk",
    data: await readFile(
      join(
        process.cwd(),
        "src/app/fonts",
        `SpaceGrotesk-${
          weight === 400 ? "Regular" : weight === 500 ? "Medium" : "Bold"
        }.ttf`
      )
    ),
    style: "normal" as const,
    weight: weight as 400 | 500 | 700,
  }))
);

export default async function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#0a0a0b",
          padding: "72px 80px",
          fontFamily: "Space Grotesk",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -180,
            right: -120,
            width: 620,
            height: 620,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(75,107,255,0.32) 0%, rgba(75,107,255,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: -240,
            left: -100,
            width: 560,
            height: 560,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(51,80,230,0.24) 0%, rgba(51,80,230,0) 70%)",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 48,
              height: 48,
              borderRadius: 14,
              background: "#3350e6",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#ffffff",
              fontSize: 26,
              fontWeight: 700,
            }}
          >
            A
          </div>
          <div style={{ display: "flex", fontSize: 26, color: "#ededf0" }}>
            Alex Alan Nunes
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 24 }}>
          <div
            style={{
              display: "flex",
              alignSelf: "flex-start",
              padding: "10px 22px",
              borderRadius: 9999,
              border: "1px solid rgba(75,107,255,0.45)",
              background: "rgba(75,107,255,0.12)",
              color: "#8aa1ff",
              fontSize: 24,
            }}
          >
            Desenvolvedor Web
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 900,
              fontSize: 74,
              lineHeight: 1.05,
              fontWeight: 700,
              color: "#ededf0",
              letterSpacing: "-0.02em",
            }}
          >
            Transformo ideias em experiências digitais.
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 820,
              fontSize: 30,
              lineHeight: 1.35,
              color: "#97979f",
            }}
          >
            Sites profissionais, landing pages e presença digital para
            negócios que querem crescer.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 24,
            color: "#97979f",
          }}
        >
          <div style={{ display: "flex", color: "#ededf0" }}>alexalannunes.com</div>
          <div style={{ display: "flex", width: 6, height: 6, borderRadius: 9999, background: "#3350e6" }} />
          <div style={{ display: "flex" }}>Disponível para novos projetos</div>
        </div>
      </div>
    ),
    { ...size, fonts: [regular, medium, bold] }
  );
}
