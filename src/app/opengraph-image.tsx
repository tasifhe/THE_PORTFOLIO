import { ImageResponse } from "next/og";

export const alt = "Tasif Hossain Emon — Lead Game Designer & Level Designer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// Minimal editorial share card matching the live site palette (#0E0E0D / #ECEAE4 / #D6B25E).
export default function Image() {
  const gold = "#D6B25E";
  const bone = "#ECEAE4";
  const muted = "#A9A69F";

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "76px 84px",
          background: "#0E0E0D",
          backgroundImage:
            "linear-gradient(rgba(214,178,94,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(214,178,94,0.045) 1px, transparent 1px)",
          backgroundSize: "50px 50px",
          color: bone,
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", fontSize: 24, color: muted }}>
          Lead Game Designer · Co-founder @ GRANDFLEET
        </div>

        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              fontSize: 88,
              fontWeight: 700,
              lineHeight: 0.96,
              letterSpacing: -3,
            }}
          >
            Tasif Hossain Emon
          </div>
          <div
            style={{
              display: "flex",
              fontSize: 32,
              marginTop: 26,
              color: muted,
            }}
          >
            Levels, systems &amp; progression built in Unity.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(236,234,228,0.14)",
            paddingTop: 26,
            fontSize: 22,
            color: gold,
          }}
        >
          <span>tasifhe.grandfleet.studio</span>
          <span style={{ color: muted }}>Dhaka, Bangladesh</span>
        </div>
      </div>
    ),
    size
  );
}
