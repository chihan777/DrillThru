import { ImageResponse } from "next/og"

// Default social-share image for every page that doesn't set its own.
export const alt = "DrillThru — Web Design, Development & Digital Marketing Agency in Nepal"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpengraphImage() {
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
          background: "linear-gradient(135deg, #0a0a14 0%, #111827 60%, #1a2e05 100%)",
          color: "#ffffff",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 48 }}>
          <div
            style={{
              width: 72,
              height: 72,
              borderRadius: 16,
              background: "#84cc16",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 44,
              fontWeight: 800,
              color: "#0a0a0a",
            }}
          >
            D
          </div>
          <div style={{ fontSize: 44, fontWeight: 800 }}>DrillThru</div>
        </div>
        <div style={{ fontSize: 64, fontWeight: 800, lineHeight: 1.1, maxWidth: 980 }}>
          Web design, development &amp; digital marketing in Nepal
        </div>
        <div style={{ marginTop: 32, fontSize: 30, color: "#a3e635" }}>
          Websites · SEO · Google Ads · Meta Ads · Branding
        </div>
        <div style={{ marginTop: "auto", fontSize: 26, color: "#9ca3af" }}>www.drillthru.tech</div>
      </div>
    ),
    size,
  )
}
