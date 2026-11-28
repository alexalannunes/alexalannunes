import { ImageResponse } from "next/og";
import { readFile } from "node:fs/promises";
import { join } from "node:path";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Alex Alan Nunes — Gestor de Tráfego Pago";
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
          background: "#f5f5f7",
          padding: "72px 80px",
          fontFamily: "Space Grotesk",
          color: "#1d1d1f",
        }}
      >
        <div
          style={{
            position: "absolute",
            top: -220,
            right: -140,
            width: 660,
            height: 660,
            borderRadius: 9999,
            background:
              "radial-gradient(circle, rgba(0,102,204,0.16) 0%, rgba(0,102,204,0) 70%)",
          }}
        />

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <div style={{ display: "flex", fontSize: 28, fontWeight: 600 }}>
            Alex Alan Nunes
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              padding: "10px 20px",
              borderRadius: 9999,
              border: "1px solid #d2d2d7",
              background: "rgba(255,255,255,0.75)",
              color: "#0066cc",
              fontSize: 21,
              fontWeight: 500,
            }}
          >
            <div
              style={{
                display: "flex",
                width: 10,
                height: 10,
                borderRadius: 9999,
                background: "#0066cc",
              }}
            />
            Portfólio Profissional
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
          <div
            style={{
              display: "flex",
              color: "#0066cc",
              fontSize: 22,
              fontWeight: 600,
              letterSpacing: "0.12em",
            }}
          >
            PERFORMANCE MARKETING
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 1000,
              fontSize: 82,
              lineHeight: 1.02,
              fontWeight: 700,
              letterSpacing: "-0.03em",
            }}
          >
            Gestor de Tráfego Pago
          </div>
          <div
            style={{
              display: "flex",
              maxWidth: 900,
              fontSize: 29,
              lineHeight: 1.35,
              color: "#6e6e73",
            }}
          >
            Aquisição, performance e tecnologia aplicadas a operações digitais.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 56,
            paddingTop: 28,
            borderTop: "1px solid #d2d2d7",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", fontSize: 38, fontWeight: 700 }}>127</div>
            <div style={{ display: "flex", fontSize: 19, color: "#6e6e73" }}>
              compras reportadas pelo Meta
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", fontSize: 38, fontWeight: 700 }}>
              R$ 1.060,37
            </div>
            <div style={{ display: "flex", fontSize: 19, color: "#6e6e73" }}>
              investimento em mídia
            </div>
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <div style={{ display: "flex", fontSize: 38, fontWeight: 700 }}>
              77.960
            </div>
            <div style={{ display: "flex", fontSize: 19, color: "#6e6e73" }}>
              impressões reportadas
            </div>
          </div>
          <div
            style={{
              display: "flex",
              marginLeft: "auto",
              alignItems: "center",
              gap: 10,
              fontSize: 20,
              color: "#6e6e73",
            }}
          >
            <div
              style={{
                display: "flex",
                width: 8,
                height: 8,
                borderRadius: 9999,
                background: "#0066cc",
              }}
            />
            alexalannunes.com
          </div>
        </div>
      </div>
    ),
    { ...size, fonts: [regular, medium, bold] }
  );
}
