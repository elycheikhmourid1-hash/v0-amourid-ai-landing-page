import { ImageResponse } from "next/og"

export const alt = "Sahel Intelligence — West Africa Market Intelligence by AICore Digital LLC"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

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
          padding: "56px 64px",
          background:
            "radial-gradient(circle at 82% 16%, rgba(34,211,238,0.22), transparent 45%), radial-gradient(circle at 18% 85%, rgba(226,199,122,0.22), transparent 45%), linear-gradient(135deg, #05060f 0%, #120d26 55%, #091529 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 22, fontWeight: 800, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            Sahel Intelligence · AICore Digital LLC
          </span>
          <span
            style={{
              fontSize: 16,
              fontWeight: 700,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#e2c77a",
              border: "1px solid rgba(226,199,122,0.45)",
              padding: "8px 16px",
              borderRadius: 999,
            }}
          >
            5 Countries · Weekly · US FCPA
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 980 }}>
          <div style={{ fontSize: 64, fontWeight: 900, lineHeight: 1.05, letterSpacing: "-0.02em" }}>
            West Africa moves fast. Know first.
          </div>
          <div style={{ fontSize: 24, color: "#cbd5e1", lineHeight: 1.4 }}>
            AI-monitored market intelligence across Mauritania, Senegal, Mali, Guinea, and Côte d&apos;Ivoire for foreign private companies.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            borderTop: "1px solid rgba(255,255,255,0.14)",
            paddingTop: 24,
          }}
        >
          <div style={{ display: "flex", gap: 28, fontSize: 20, fontWeight: 700 }}>
            <span style={{ color: "#e2e8f0" }}>Free Digest</span>
            <span style={{ color: "#e2c77a" }}>Team $299/mo</span>
            <span style={{ color: "#67e8f9" }}>Enterprise $1,500/mo</span>
          </div>
          <div style={{ fontSize: 18, color: "#94a3b8" }}>aicoredigital.com/sahel-intelligence</div>
        </div>
      </div>
    ),
    { ...size }
  )
}
