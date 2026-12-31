import { ImageResponse } from "next/og"

export const alt = "Mauritania Market-Entry Briefs — AICore Digital LLC"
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
            "radial-gradient(circle at 85% 18%, rgba(34,211,238,0.22), transparent 45%), radial-gradient(circle at 18% 85%, rgba(212,175,55,0.22), transparent 45%), linear-gradient(135deg, #070812 0%, #120d26 55%, #0a1428 100%)",
          color: "#f8fafc",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
            <div
              style={{
                width: 14,
                height: 14,
                borderRadius: 999,
                background: "linear-gradient(135deg, #d946ef, #22d3ee)",
              }}
            />
            <span style={{ fontSize: 22, fontWeight: 700, letterSpacing: "0.14em", textTransform: "uppercase" }}>
              AICore Digital LLC
            </span>
          </div>
          <span
            style={{
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "0.16em",
              textTransform: "uppercase",
              color: "#e2c77a",
              border: "1px solid rgba(226,199,122,0.45)",
              padding: "8px 16px",
              borderRadius: 999,
            }}
          >
            Private Sector Only · US FCPA
          </span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 18, maxWidth: 980 }}>
          <div style={{ fontSize: 58, fontWeight: 800, lineHeight: 1.08, letterSpacing: "-0.02em" }}>
            Mauritania is opening. Know who buys before you land.
          </div>
          <div style={{ fontSize: 24, color: "#cbd5e1", lineHeight: 1.4 }}>
            Fixed-price market-entry briefs for foreign private companies: market size, named buyers, regulation &amp; risks.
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
            <span style={{ color: "#e2e8f0" }}>Snapshot $500</span>
            <span style={{ color: "#e2c77a" }}>Standard $1,500</span>
            <span style={{ color: "#67e8f9" }}>Premium $2,500</span>
          </div>
          <div style={{ fontSize: 18, color: "#94a3b8" }}>aicoredigital.com/mauritania-briefs</div>
        </div>
      </div>
    ),
    { ...size }
  )
}
