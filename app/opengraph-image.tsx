import { ImageResponse } from "next/og";
import profile from "@/data/profile.json";

export const alt = `${profile.name} — ${profile.roles}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: "linear-gradient(135deg, #0b1020 0%, #1a1f3a 60%, #0b1020 100%)",
          color: "#f8fafc",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 72,
              height: 72,
              borderRadius: 16,
              background: "#6366f1",
              fontSize: 32,
              fontWeight: 800,
            }}
          >
            LF
          </div>
          <div style={{ fontSize: 22, color: "#a5b4fc", letterSpacing: "0.08em" }}>
            {profile.location.toUpperCase()}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 20, maxWidth: 1000 }}>
          <div style={{ fontSize: 76, fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.03em" }}>
            {profile.name}
          </div>
          <div style={{ fontSize: 34, color: "#c7d2fe", lineHeight: 1.3 }}>{profile.roles}</div>
          <div style={{ fontSize: 26, color: "#94a3b8", lineHeight: 1.4 }}>{profile.tagline}</div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(148, 163, 184, 0.25)",
            paddingTop: 28,
            fontSize: 22,
            color: "#cbd5e1",
          }}
        >
          <span>{profile.brandTitle}</span>
          <span style={{ color: "#a5b4fc" }}>foleide.com</span>
        </div>
      </div>
    ),
    { ...size },
  );
}
