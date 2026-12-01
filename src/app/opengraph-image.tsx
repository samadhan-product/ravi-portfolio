import { ImageResponse } from "next/og";
import { profile } from "@/lib/content";

export const dynamic = "force-static";
export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OG() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: 80,
          background: "radial-gradient(circle at 85% 15%, #1a1840 0%, #06070d 60%)",
          color: "#eef0fb",
        }}
      >
        <div style={{ fontSize: 26, letterSpacing: 6, color: "#22d3ee", textTransform: "uppercase" }}>{profile.focus}</div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -4 }}>{profile.name}</div>
          <div style={{ fontSize: 44, color: "#9a9cb8" }}>Building the rails money moves on.</div>
        </div>
        <div style={{ display: "flex", gap: 40, fontSize: 28, color: "#f5b942" }}>
          <span>12+ yrs</span>
          <span>99.5% recon accuracy</span>
          <span>PhonePe · PayU · Paytm</span>
        </div>
      </div>
    ),
    size,
  );
}
