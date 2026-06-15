import { ImageResponse } from "next/og";

import { personalInfo } from "@/data/portfolio";

export const runtime = "edge";

export const alt = `${personalInfo.name} — Portfolio`;
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = "image/png";

// A simple deterministic "waveform" — echoes the signal-trace motif used
// throughout the site, rendered with plain divs (Satori-safe).
const bars = [
  18, 34, 22, 48, 30, 60, 26, 42, 20, 56, 32, 46, 24, 38, 18, 52, 28, 44, 22,
  36, 16, 50, 30, 40, 20, 34, 24, 46, 18, 32, 26, 42, 20, 38, 16, 30,
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0b0e14",
          backgroundImage:
            "linear-gradient(135deg, rgba(235,144,72,0.16) 0%, rgba(11,14,20,0) 45%), linear-gradient(315deg, rgba(74,212,196,0.14) 0%, rgba(11,14,20,0) 45%)",
          padding: "72px 80px",
          fontFamily: "sans-serif",
          color: "#f4f1ea",
        }}
      >
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 12,
              fontSize: 24,
              letterSpacing: 6,
              color: "#eb9048",
              textTransform: "uppercase",
            }}
          >
            <span>KNSR — Portfolio</span>
          </div>
          <div
            style={{
              marginTop: 28,
              fontSize: 72,
              fontWeight: 700,
              lineHeight: 1.1,
              maxWidth: 980,
            }}
          >
            {personalInfo.name}
          </div>
          <div
            style={{
              marginTop: 20,
              fontSize: 30,
              color: "#aab2c5",
              maxWidth: 880,
            }}
          >
            CS Undergraduate &middot; AI/ML Engineer &middot; Published IEEE Researcher
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "flex-end",
            gap: 8,
            height: 64,
          }}
        >
          {bars.map((h, i) => (
            <div
              key={i}
              style={{
                width: 10,
                height: h,
                borderRadius: 4,
                backgroundColor: i % 3 === 0 ? "#4ad4c4" : "#eb9048",
                opacity: 0.85,
              }}
            />
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
