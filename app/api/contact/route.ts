import { NextResponse } from "next/server"
import { Resend } from "resend"
import { insertLead } from "@/lib/db"

const TO_EMAIL = "elycheikhmourid1@gmail.com"

const ORG_TYPES: Record<string, string> = {
  company: "Company",
  government: "Government or public institution",
  ngo: "NGO",
  other: "Other",
}

const BUDGETS: Record<string, string> = {
  "under-5k": "Under $5k",
  "5k-25k": "$5k–$25k",
  "25k-100k": "$25k–$100k",
  "100k-plus": "$100k+",
  "not-sure": "Not sure",
}

const SOURCES = new Set(["homepage", "lead-form", "contact", "services", "contracting", "solutions"])

function getResend(): Resend | null {
  const key = process.env.RESEND_API_KEY
  if (!key) return null
  return new Resend(key)
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
}

function oneLine(value: string): string {
  return value.replace(/[\r\n]+/g, " ").trim()
}

function textField(value: unknown, max: number): string {
  if (typeof value !== "string") return ""
  return value.trim().slice(0, max)
}

export async function POST(request: Request) {
  try {
    const body = await request.json()
    if (body?._trap) {
      return NextResponse.json({ success: true })
    }

    const name = oneLine(textField(body?.name, 120) || textField(body?.firstName, 120))
    const email = oneLine(textField(body?.email, 160)).toLowerCase()
    const organisation = oneLine(textField(body?.organisation, 160) || textField(body?.company, 160))
    const organisationType = textField(body?.organisationType, 40)
    const country = oneLine(textField(body?.country, 80))
    const budgetRange = textField(body?.budgetRange, 40)
    const project = textField(body?.message, 4000)
    const lang = textField(body?.lang, 8) || "en"
    const sourceRaw = textField(body?.source, 40)
    const source = SOURCES.has(sourceRaw) ? sourceRaw : "contact"

    const orgLabel = ORG_TYPES[organisationType]
    const budgetLabel = BUDGETS[budgetRange]
    const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)

    if (!name || !organisation || !country || project.length < 5 || !orgLabel || !budgetLabel) {
      return NextResponse.json({ error: "missing_fields" }, { status: 400 })
    }
    if (!emailOk) {
      return NextResponse.json({ error: "invalid_email" }, { status: 400 })
    }

    const message = [
      `Organisation type: ${orgLabel}`,
      `Country: ${country}`,
      `Estimated budget range: ${budgetLabel}`,
      `Language: ${lang}`,
      "",
      project,
    ].join("\n")

    let storedLead = false
    try {
      await insertLead({
        name,
        email,
        phone: null,
        company: organisation,
        message,
        source,
      })
      storedLead = true
    } catch (dbErr) {
      console.error("[v0] DB insert error:", dbErr)
    }

    const subject = `Quote request from ${name} — ${organisation}`
    const rows: [string, string][] = [
      ["Name", name],
      ["Work email", email],
      ["Organisation", organisation],
      ["Organisation type", orgLabel],
      ["Country", country],
      ["Estimated budget range", budgetLabel],
      ["Language", lang],
      ["Source", source],
    ]

    const html = `
      <div style="font-family: ui-sans-serif, system-ui, sans-serif; max-width: 560px; margin: 0 auto;">
        <h2 style="color: #7c3aed;">${escapeHtml(subject)}</h2>
        <table style="width: 100%; border-collapse: collapse; margin: 16px 0;">
          ${rows
            .map(
              ([label, value]) =>
                `<tr><td style="padding: 8px 0; font-weight: 600; width: 180px; color: #475569;">${escapeHtml(label)}</td><td style="padding: 8px 0; color: #0f172a;">${escapeHtml(value)}</td></tr>`,
            )
            .join("")}
        </table>
        <div style="padding: 16px; background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0;">
          <p style="margin: 0 0 8px; font-weight: 600; color: #475569;">Project</p>
          <p style="margin: 0; white-space: pre-wrap; color: #0f172a;">${escapeHtml(project)}</p>
        </div>
      </div>
    `

    let emailSent = false
    const resend = getResend()
    if (resend) {
      try {
        const { error } = await resend.emails.send({
          from: "AICore Digital <onboarding@resend.dev>",
          to: TO_EMAIL,
          replyTo: email,
          subject,
          html,
        })
        if (error) {
          console.error("[v0] Resend error:", error)
        } else {
          emailSent = true
          await resend.emails.send({
            from: "AICore Digital <noreply@aicoredigital.com>",
            to: email,
            subject: "We received your quote request — AICore Digital",
            html: `
              <div style="font-family: ui-sans-serif, system-ui, sans-serif; max-width: 560px; margin: 0 auto;">
                <div style="text-align:center; margin-bottom:24px; padding:16px; background:#0a0a0a;"><img src="https://aicoredigital.com/logo.png" alt="AICore Digital" style="height:70px; width:auto;" /></div>
                <h2 style="color: #7c3aed;">Thank you, ${escapeHtml(name)}.</h2>
                <p style="color: #0f172a;">We received the quote request for ${escapeHtml(organisation)}. A person will reply within one business day.</p>
                <p style="color: #0f172a;">The offers are at <a href="https://aicoredigital.com/services" style="color: #7c3aed;">aicoredigital.com/services</a>.</p>
                <br/>
                <p style="color: #475569;">— Ely Cheikh Mourid<br/>Founder & CEO, AICore Digital</p>
              </div>
            `,
          })
        }
      } catch (mailErr) {
        console.error("[v0] Resend threw:", mailErr)
      }
    } else {
      console.warn("[v0] RESEND_API_KEY not set — skipping email, lead is still saved to DB when Postgres is configured.")
    }

    if (storedLead || emailSent) {
      return NextResponse.json({ success: true })
    }

    return NextResponse.json({ error: "failed" }, { status: 500 })
  } catch (err) {
    console.error("[v0] Contact route error:", err)
    return NextResponse.json({ error: "failed" }, { status: 500 })
  }
}
