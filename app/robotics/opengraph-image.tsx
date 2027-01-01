import { ImageResponse } from "next/og"

export const alt = "Robotics Ops simulation — AICore Digital LLC"
export const size = { width: 1200, height: 630 }
export const contentType = "image/png"

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "center", padding: 72, background: "#120f1c", color: "white" }}>
        <div style={{ fontSize: 28, color: "#67e8f9" }}>Simulation</div>
        <div style={{ fontSize: 64, marginTop: 16 }}>Robotics Ops</div>
        <div style={{ fontSize: 28, marginTop: 20, color: "#e9d5ff" }}>The robot proposes. A person approves.</div>
      </div>
    ),
    size,
  )
}
