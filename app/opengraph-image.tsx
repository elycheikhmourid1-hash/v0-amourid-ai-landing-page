import { ImageResponse } from 'next/og'

export const alt = 'AICore Digital LLC — AI that assists. Humans that decide.'
export const size = { width: 1200, height: 630 }
export const contentType = 'image/png'

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: 'linear-gradient(135deg, #0b0912 0%, #1a1030 55%, #06202a 100%)',
          color: 'white',
        }}
      >
        <div style={{ display: 'flex', fontSize: 28, letterSpacing: 4, color: '#67e8f9' }}>AICORE DIGITAL LLC</div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, lineHeight: 1.05 }}>AI that assists.</div>
          <div style={{ display: 'flex', fontSize: 72, fontWeight: 700, lineHeight: 1.05, color: '#e9d5ff' }}>
            Humans that decide.
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 28, color: '#cbd5e1' }}>
          Supervised automation · Richmond, Virginia
        </div>
      </div>
    ),
    size,
  )
}
