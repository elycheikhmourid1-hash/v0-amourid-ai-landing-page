import { NextResponse } from "next/server"
import { Resend } from "resend"
import { insertLead } from "@/lib/db"
import { saveLead } from "@/lib/leads"
import { clientIp, rateLimited } from "@/lib/rate-limit"

const NOTIFY_EMAIL = "elycheikhmourid1@gmail.com"

function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY
  if (!key) return null
  return new Resend(key)
}

export async function POST(request: Request) {
  try {
    if (rateLimited(`digest:${clientIp(request)}`, 6, 10 * 60 * 1000)) {
      return NextResponse.json({ error: "Too many requests." }, { status: 429 })
    }
    const body = await request.json()
    const name = String(body.name ?? "").trim()
    const email = String(body.email ?? "").trim()
    const company = String(body.company ?? "").trim()
    const country = String(body.country ?? "").trim()
    const sector = String(body.sector ?? "General").trim()
    const trap = String(body._trap ?? "").trim()

    if (trap) {
      return NextResponse.json({ success: true })
    }

    if (!name || !email || !email.includes("@")) {
      return NextResponse.json(
        { error: "Please provide your name and a valid work email." },
        { status: 400 }
      )
    }

    const summary = [
      "Sahel Intelligence — Free Weekly Digest Signup",
      company ? `Company: ${company}` : null,
      country ? `Country: ${country}` : null,
      `Sector: ${sector}`,
    ]
      .filter(Boolean)
      .join(" | ")

    // 1) Primary zero-cost store already active on aicoredigital.com: Supabase public.leads
    const savedSupabase = await saveLead({
      name: name.slice(0, 120),
      contact: email.slice(0, 160),
      business_type: sector.slice(0, 80),
      need: summary.slice(0, 4000),
      lang: "en",
      source: "sahel-intel-digest",
      page: "/sahel-intelligence",
    })

    // 2) Secondary store if Postgres DATABASE_URL is configured (visible in /admin)
    let savedPg = false
    if (process.env.DATABASE_URL) {
      try {
        await insertLead({
          name,
          email,
          company: company || null,
          message: summary,
          source: "sahel-intel-digest",
        })
        savedPg = true
      } catch (dbErr) {
        console.error("[sahel-digest] PG insert error:", dbErr)
      }
    }

    // 3) Optional email alert if RESEND_API_KEY is configured
    let emailed = false
    const resend = getResend()
    if (resend) {
      try {
        const { error } = await resend.emails.send({
          from: "AICore Digital <onboarding@resend.dev>",
          to: NOTIFY_EMAIL,
          replyTo: email,
          subject: `New Sahel Intelligence Free Digest signup: ${name}`,
          html: `<p><strong>Name:</strong> ${name}</p><p><strong>Email:</strong> ${email}</p><p><strong>Company:</strong> ${company || "—"}</p><p><strong>Country:</strong> ${country || "—"}</p><p><strong>Sector:</strong> ${sector}</p>`,
        })
        if (!error) emailed = true
      } catch (mailErr) {
        console.error("[sahel-digest] Resend error:", mailErr)
      }
    }

    if (savedSupabase || savedPg || emailed) {
      return NextResponse.json({
        success: true,
        stored: { supabase: savedSupabase, postgres: savedPg, emailed },
      })
    }

    return NextResponse.json(
      { error: "Unable to record your signup right now. Please email elycheikh@aicoredigital.com." },
      { status: 500 }
    )
  } catch (err) {
    console.error("[sahel-digest] Route error:", err)
    return NextResponse.json({ error: "Invalid request." }, { status: 400 })
  }
}
