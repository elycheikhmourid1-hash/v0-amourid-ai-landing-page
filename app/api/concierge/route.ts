import { NextResponse } from "next/server"
import { answerFromSite, conciergeLlmConfigured } from "@/lib/concierge"
import type { Locale } from "@/lib/i18n/config"

export async function POST(request: Request) {
  const body = (await request.json()) as { query?: string; locale?: Locale }
  const query = String(body.query ?? "").slice(0, 400)
  const locale: Locale = body.locale === "fr" || body.locale === "ar" ? body.locale : "en"

  if (conciergeLlmConfigured()) {
    try {
      const upstream = await fetch(process.env.CONCIERGE_API_URL as string, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${process.env.CONCIERGE_API_KEY}`,
        },
        body: JSON.stringify({ query, locale }),
      })
      if (upstream.ok) {
        const data = (await upstream.json()) as { text?: string }
        if (data.text) return NextResponse.json({ text: data.text, source: "llm" })
      }
    } catch {
      // Fall through to the on-site answers.
    }
  }

  const answer = answerFromSite(query, locale, "Ask about services, pricing, robotics, Sahel Intelligence, or contact.")
  return NextResponse.json({ ...answer, source: "site" })
}
