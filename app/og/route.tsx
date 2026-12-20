import { ImageResponse } from "next/og";

export const runtime = "edge";

export function GET() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          background: "#0a0a0a",
          color: "#f4efe6",
          fontFamily: "sans-serif",
          textAlign: "center",
          padding: 60,
        }}
      >
        <div style={{ fontSize: 34, letterSpacing: 8, color: "#ff4d2e", fontWeight: 700 }}>
          SOFTWARE DIRECTOR-ELECT · NACOS OAU
        </div>
        <div style={{ fontSize: 140, fontWeight: 800, lineHeight: 1, marginTop: 24 }}>
          thank you.
        </div>
        <div style={{ fontSize: 40, color: "#b5afa3", marginTop: 28 }}>
          samkiel · 473 votes to 357 · now we build
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
