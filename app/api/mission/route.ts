import { NextResponse } from "next/server"
import type { Locale } from "@/lib/i18n/config"
import { sanitizeMission, templateMission } from "@/lib/mission"
import { LISTED_PRICES } from "@/lib/offers"

const hits = new Map<string, number[]>()

function limited(ip: string) {
  const now = Date.now()
  const recent = (hits.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000)
  if (recent.length >= 8) return true
  recent.push(now)
  hits.set(ip, recent)
  return false
}

async function askGemini(organization: string, problem: string, locale: Locale) {
  const key = process.env.GEMINI_API_KEY
  if (!key) return null
  const prompt = [
    "You draft an illustrative supervised-AI mission for AICore Digital LLC.",
    "Respond in the visitor language code: " + locale + ".",
    "Return JSON only with keys: sector, summary, architecture.",
    "sector must be one of telecom, ports, ministry, retail, mining, general.",
    "architecture is an array of 5 short labels.",
    "Do not invent clients, guarantees, or prices.",
    "The only prices that exist are: " + LISTED_PRICES.join("; "),
    "Organization: " + organization,
    "Problem: " + problem,
  ].join("\n")

  const response = await fetch("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent", {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-goog-api-key": key },
    body: JSON.stringify({
      contents: [{ role: "user", parts: [{ text: prompt }] }],
      generationConfig: { responseMimeType: "application/json", temperature: 0.3 },
    }),
  })
  if (!response.ok) return null
  const data = (await response.json()) as { candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }> }
  const text = data.candidates?.[0]?.content?.parts?.[0]?.text
  if (!text) return null
  return JSON.parse(text) as unknown
}

export async function POST(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local"
  if (limited(ip)) return NextResponse.json({ error: "Too many requests." }, { status: 429 })

  const body = (await request.json()) as { organization?: string; problem?: string; locale?: Locale }
  const organization = String(body.organization ?? "").trim().slice(0, 120)
  const problem = String(body.problem ?? "").trim().slice(0, 600)
  const locale: Locale = body.locale === "fr" || body.locale === "ar" ? body.locale : "en"
  if (problem.length < 8) return NextResponse.json({ error: "Describe the problem in a little more detail." }, { status: 400 })

  const fallback = templateMission(organization, problem, locale)
  try {
    const remote = await askGemini(organization, problem, locale)
    if (remote) return NextResponse.json(sanitizeMission(remote, locale, fallback))
  } catch {
    // Template remains the answer. The request body is not logged.
  }
  return NextResponse.json(fallback)
}
