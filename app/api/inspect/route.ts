import { NextResponse } from "next/server"

const hits = new Map<string, number[]>()

function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000)
  if (recent.length >= 6) return true
  recent.push(now)
  hits.set(ip, recent)
  return false
}

const SAMPLE = {
  source: "sample" as const,
  label: "Sample analysis",
  finding: "The sample shows a closed cabinet with no visible alarm lamp. This is a labeled example, not a reading of the uploaded photo.",
  action: "Ask a named technician to confirm the cabinet seal and the alarm state before any field visit.",
  risk: "medium" as const,
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  if (limited(ip)) return NextResponse.json({ error: "Too many requests." }, { status: 429 })

  const form = await request.formData()
  const file = form.get("image")
  if (!(file instanceof File) || !file.type.startsWith("image/") || file.size > 4_000_000) {
    return NextResponse.json({ error: "Send one image under 4 MB." }, { status: 400 })
  }

  const key = process.env.GEMINI_API_KEY
  if (!key) return NextResponse.json(SAMPLE)

  try {
    const buffer = Buffer.from(await file.arrayBuffer())
    const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent", {
      method: "POST",
      headers: { "Content-Type": "application/json", "x-goog-api-key": key },
      body: JSON.stringify({
        contents: [
          {
            role: "user",
            parts: [
              {
                text: "Inspect this equipment photo for a supervised field desk. Return JSON only: finding, action, risk (low|medium|high). Do not invent a site name, client, or guarantee. A person will approve or reject the action.",
              },
              { inline_data: { mime_type: file.type, data: buffer.toString("base64") } },
            ],
          },
        ],
        generationConfig: { responseMimeType: "application/json", temperature: 0.2 },
      }),
    })
    buffer.fill(0)
    if (!response.ok) return NextResponse.json(SAMPLE)
    const data = (await response.json()) as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }
    const text = data.candidates?.[0]?.content?.parts?.[0]?.text
    if (!text) return NextResponse.json(SAMPLE)
    const parsed = JSON.parse(text) as { finding?: string; action?: string; risk?: string }
    const risk = parsed.risk === "low" || parsed.risk === "high" ? parsed.risk : "medium"
    return NextResponse.json({
      source: "gemini",
      label: "Server analysis",
      finding: String(parsed.finding ?? SAMPLE.finding).slice(0, 400),
      action: String(parsed.action ?? SAMPLE.action).slice(0, 280),
      risk,
    })
  } catch {
    return NextResponse.json(SAMPLE)
  }
}
