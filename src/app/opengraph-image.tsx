import { ImageResponse } from "next/og";

export const alt = "Tasif Hossain Emon, Lead Game Designer & Level Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Social share card for the homepage (project pages use their own key art).
export default function Image() {
  const gold = "#D4AF37";
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "80px",
          background: "#0D0F12",
          backgroundImage:
            "linear-gradient(rgba(212,175,55,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(212,175,55,0.07) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          color: "#F1F5F9",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 26, letterSpacing: 6, color: gold, marginBottom: 24 }}>
          PLAYER 01 · CO-FOUNDER @ GRANDFLEET
        </div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, lineHeight: 1 }}>TASIF</div>
        <div style={{ display: "flex", fontSize: 96, fontWeight: 800, lineHeight: 1.05, color: gold }}>HOSSAIN EMON</div>
        <div style={{ display: "flex", fontSize: 38, marginTop: 32, color: "#CBD5E1" }}>
          Lead Game Designer · Level Designer · Unity
        </div>
        <div style={{ display: "flex", marginTop: 40, height: 8, width: 420, background: "rgba(212,175,55,0.2)" }}>
          <div style={{ display: "flex", width: "72%", background: gold }} />
        </div>
      </div>
    ),
    size
  );
}
