import { ImageResponse } from "next/og"

export const alt = "Institutions — AICore Digital LLC"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 72, background: "#120f1c", color: "white" }}>
        <div style={{ fontSize: 28, color: "#67e8f9" }}>Institutions</div>
        <div style={{ fontSize: 56, marginTop: 16 }}>Sovereign, supervised systems</div>
      </div>
    ),
    size,
  )
}
