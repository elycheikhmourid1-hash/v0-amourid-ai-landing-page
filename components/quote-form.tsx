"use client"

import { useState } from "react"
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, Mail, MessageCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { useLanguage } from "@/lib/i18n"
import { pickLocale, quoteCopy } from "@/lib/copy/site"
import { buildQuoteMailto, buildQuoteWhatsApp, type QuoteRequest } from "@/lib/leads"

const selectClass =
  "border-input h-9 w-full rounded-md border bg-transparent px-3 text-sm text-foreground shadow-xs outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50"

export function QuoteForm({ source, heading = false }: { source: string; heading?: boolean }) {
  const { locale, dir } = useLanguage()
  const text = pickLocale(locale, quoteCopy)
  const [sending, setSending] = useState(false)
  const [done, setDone] = useState(false)
  const [error, setError] = useState("")
  const [fallback, setFallback] = useState<QuoteRequest | null>(null)

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const data = new FormData(form)
    if (String(data.get("_trap") ?? "").trim()) return

    const organisationType = String(data.get("organisationType") ?? "")
    const budgetRange = String(data.get("budgetRange") ?? "")
    const quote: QuoteRequest = {
      name: String(data.get("name") ?? "").trim(),
      email: String(data.get("email") ?? "").trim(),
      organisation: String(data.get("organisation") ?? "").trim(),
      organisationType: text.orgTypes.find((item) => item.value === organisationType)?.label ?? organisationType,
      country: String(data.get("country") ?? "").trim(),
      budgetRange: text.budgets.find((item) => item.value === budgetRange)?.label ?? budgetRange,
      message: String(data.get("message") ?? "").trim(),
      locale,
    }

    setSending(true)
    setError("")
    setFallback(quote)

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: quote.name,
          email: quote.email,
          organisation: quote.organisation,
          organisationType,
          country: quote.country,
          budgetRange,
          message: quote.message,
          source,
          lang: locale,
          _trap: String(data.get("_trap") ?? ""),
        }),
      })
      const result = await res.json().catch(() => ({}))
      if (!res.ok) {
        const code = result?.error
        setError(code === "invalid_email" ? text.errorEmail : code === "missing_fields" ? text.errorMissing : text.errorGeneric)
        return
      }
      setDone(true)
      setFallback(null)
    } catch {
      setError(text.errorGeneric)
    } finally {
      setSending(false)
    }
  }

  if (done) {
    return (
      <div dir={dir} className="flex flex-col items-center gap-4 py-6 text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/10">
          <CheckCircle2 className="h-7 w-7 text-accent" />
        </div>
        <h3 className="font-mono text-xl font-bold text-foreground">{text.successTitle}</h3>
        <p className="max-w-sm text-sm leading-relaxed text-muted-foreground">{text.successBody}</p>
      </div>
    )
  }

  return (
    <form dir={dir} onSubmit={handleSubmit} className="grid gap-4 text-start" noValidate={false}>
      {heading && (
        <div className="mb-1">
          <h2 className="font-mono text-lg font-bold text-foreground">{text.title}</h2>
          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{text.description}</p>
        </div>
      )}
      <input type="text" name="_trap" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={`${source}-name`}>
            {text.name} <span className="text-destructive">*</span>
          </Label>
          <Input id={`${source}-name`} name="name" autoComplete="name" required maxLength={120} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${source}-email`}>
            {text.email} <span className="text-destructive">*</span>
          </Label>
          <Input id={`${source}-email`} name="email" type="email" autoComplete="email" required maxLength={160} placeholder="you@organisation.com" />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={`${source}-org`}>
            {text.organisation} <span className="text-destructive">*</span>
          </Label>
          <Input id={`${source}-org`} name="organisation" autoComplete="organization" required maxLength={160} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${source}-type`}>
            {text.organisationType} <span className="text-destructive">*</span>
          </Label>
          <select id={`${source}-type`} name="organisationType" required defaultValue="" className={selectClass}>
            <option value="" disabled>
              {text.organisationTypePlaceholder}
            </option>
            {text.orgTypes.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="grid gap-2">
          <Label htmlFor={`${source}-country`}>
            {text.country} <span className="text-destructive">*</span>
          </Label>
          <Input id={`${source}-country`} name="country" autoComplete="country-name" required maxLength={80} />
        </div>
        <div className="grid gap-2">
          <Label htmlFor={`${source}-budget`}>
            {text.budget} <span className="text-destructive">*</span>
          </Label>
          <select id={`${source}-budget`} name="budgetRange" required defaultValue="" className={selectClass}>
            <option value="" disabled>
              {text.budgetPlaceholder}
            </option>
            {text.budgets.map((item) => (
              <option key={item.value} value={item.value}>
                {item.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="grid gap-2">
        <Label htmlFor={`${source}-message`}>
          {text.project} <span className="text-destructive">*</span>
        </Label>
        <Textarea
          id={`${source}-message`}
          name="message"
          required
          minLength={5}
          maxLength={4000}
          rows={4}
          placeholder={text.projectPlaceholder}
          className="resize-y"
        />
      </div>

      {error && (
        <div role="alert" className="rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-3 text-sm text-foreground">
          <p className="flex items-start gap-2">
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-destructive" />
            <span>{error}</span>
          </p>
          {fallback && (
            <div className="mt-3 flex flex-col gap-2 sm:flex-row">
              <p className="text-xs text-muted-foreground sm:self-center">{text.fallback}</p>
              <Button asChild size="sm" variant="outline" className="rounded-full">
                <a href={buildQuoteWhatsApp(fallback)} target="_blank" rel="noopener noreferrer">
                  <MessageCircle />
                  {text.whatsapp}
                </a>
              </Button>
              <Button asChild size="sm" variant="outline" className="rounded-full">
                <a href={buildQuoteMailto(fallback)}>
                  <Mail />
                  {text.emailLink}
                </a>
              </Button>
            </div>
          )}
        </div>
      )}

      <Button type="submit" size="lg" disabled={sending} className="rounded-full font-semibold">
        {sending ? (
          <>
            <Loader2 className="animate-spin" />
            {text.sending}
          </>
        ) : (
          <>
            {text.submit}
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </Button>
    </form>
  )
}
