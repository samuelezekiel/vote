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
          NACOS OAU ELECTIONS
        </div>
        <div style={{ fontSize: 140, fontWeight: 800, lineHeight: 1, marginTop: 24 }}>
          come vote.
        </div>
        <div style={{ fontSize: 40, color: "#b5afa3", marginTop: 28 }}>
          Friday 18 December 2026 · at the faculty · bring your ID
        </div>
      </div>
    ),
    { width: 1200, height: 630 },
  );
}
