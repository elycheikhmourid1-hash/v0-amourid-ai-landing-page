"use client"

import { useEffect, useState } from "react"
import { useLanguage } from "@/lib/i18n"

const labels = {
  en: { open: "See the robot in your room", ar: "View in your room", loading: "Loading the robot model…" },
  fr: { open: "Voir le robot dans votre pièce", ar: "Voir dans votre pièce", loading: "Chargement du modèle…" },
  ar: { open: "شاهد الروبوت في غرفتك", ar: "اعرضه في غرفتك", loading: "جارٍ تحميل النموذج…" },
}

export function RobotAr() {
  const { locale } = useLanguage()
  const text = labels[locale]
  const [ready, setReady] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    let cancelled = false
    import("@google/model-viewer").then(() => {
      if (!cancelled) setReady(true)
    })
    return () => {
      cancelled = true
    }
  }, [open])

  return (
    <div>
      <button type="button" className="btn-ghost" onClick={() => setOpen((value) => !value)}>
        {text.open}
      </button>
      {open ? (
        <div className="mt-4 overflow-hidden rounded-3xl border border-white/10 bg-black/40">
          {ready ? (
            // model-viewer is a custom element loaded on demand
            <model-viewer
              src="/models/aicore-robot.glb"
              ios-src="/models/aicore-robot.usdz"
              alt="AICore robot"
              ar
              ar-modes="webxr scene-viewer quick-look"
              camera-controls
              auto-rotate
              shadow-intensity="0.6"
              style={{ width: "100%", height: "280px", background: "transparent" }}
            >
              <button slot="ar-button" className="btn-primary m-3">
                {text.ar}
              </button>
            </model-viewer>
          ) : (
            <p className="p-4 text-sm text-muted-foreground">{text.loading}</p>
          )}
        </div>
      ) : null}
    </div>
  )
}
