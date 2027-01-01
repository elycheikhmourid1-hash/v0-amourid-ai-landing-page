import { ImageResponse } from "next/og"

export const alt = "Listed offers — AICore Digital LLC"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 72, background: "#120f1c", color: "white" }}>
        <div style={{ fontSize: 28, color: "#67e8f9" }}>Listed offers</div>
        <div style={{ fontSize: 56, marginTop: 16 }}>Sahel Team $299/mo</div>
        <div style={{ fontSize: 28, marginTop: 20, color: "#e9d5ff" }}>Snapshot $500 · Standard $1,500 · Premium $2,500</div>
      </div>
    ),
    size,
  )
}
