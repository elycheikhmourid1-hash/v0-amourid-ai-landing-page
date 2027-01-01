"use client"

import { useState } from "react"
import Link from "next/link"
import { CheckCircle2, Loader2, Mail, ArrowRight } from "lucide-react"

const SECTORS = ["Mining", "Energy / Oil & Gas", "Construction & Ports", "Telecom", "Agri-Food", "Other"]

export function DigestForm() {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [company, setCompany] = useState("")
  const [country, setCountry] = useState("")
  const [sector, setSector] = useState("Mining")
  const [trap, setTrap] = useState("")
  const [status, setStatus] = useState<"idle" | "submitting" | "done" | "error">("idle")
  const [errorMsg, setErrorMsg] = useState("")

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault()
    setStatus("submitting")
    setErrorMsg("")
    try {
      const res = await fetch("/api/sahel-digest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, company, country, sector, _trap: trap }),
      })
      const data = await res.json()
      if (!res.ok) {
        setStatus("error")
        setErrorMsg(data.error ?? "Unable to subscribe. Please try again.")
        return
      }
      setStatus("done")
    } catch {
      setStatus("error")
      setErrorMsg("Network error. Please try again or email elycheikh@aicoredigital.com.")
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-3xl border border-cyan-400/40 bg-cyan-950/25 p-8 text-center backdrop-blur-md">
        <CheckCircle2 className="mx-auto h-10 w-10 text-cyan-300" />
        <h3 className="mt-4 font-mono text-2xl font-bold text-foreground">
          You&apos;re on the Free Weekly Digest
        </h3>
        <p className="mx-auto mt-2 max-w-md text-sm text-slate-300">
          Your signup has been recorded. You can read or download Issue #1 right now.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/sahel-intelligence/issue-1"
            className="inline-flex h-11 items-center gap-2 rounded-full bg-[#e2c77a] px-6 text-sm font-bold text-[#0b1224] hover:bg-[#ecd490]"
          >
            Read Issue #1 online
            <ArrowRight className="h-4 w-4" />
          </Link>
          <a
            href="/sahel-intelligence/issue-1/pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-semibold text-foreground hover:bg-white/10"
          >
            Download Issue #1 PDF
          </a>
        </div>
      </div>
    )
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-white/12 bg-gradient-to-br from-white/[0.05] to-white/[0.02] p-6 backdrop-blur-xl sm:p-8"
    >
      <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#e2c77a]">
        <Mail className="h-4 w-4" />
        Free Weekly Digest
      </div>
      <h3 className="mt-2 font-mono text-2xl font-bold text-foreground">
        Get the Monday headline digest — free
      </h3>
      <p className="mt-2 text-sm text-muted-foreground">
        Top 5 sourced developments across Mauritania, Senegal, Mali, Guinea, and Côte d&apos;Ivoire every week. No spam.
      </p>

      {/* Honeypot */}
      <input
        type="text"
        tabIndex={-1}
        autoComplete="off"
        value={trap}
        onChange={(e) => setTrap(e.target.value)}
        className="hidden"
        aria-hidden="true"
      />

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="digest-name" className="block text-xs font-semibold text-slate-300">
            Full name *
          </label>
          <input
            id="digest-name"
            required
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-4 py-2.5 text-sm text-foreground placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="digest-email" className="block text-xs font-semibold text-slate-300">
            Work email *
          </label>
          <input
            id="digest-email"
            required
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@company.com"
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-4 py-2.5 text-sm text-foreground placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="digest-company" className="block text-xs font-semibold text-slate-300">
            Company
          </label>
          <input
            id="digest-company"
            type="text"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            placeholder="Company name"
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-4 py-2.5 text-sm text-foreground placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
        <div>
          <label htmlFor="digest-country" className="block text-xs font-semibold text-slate-300">
            Country
          </label>
          <input
            id="digest-country"
            type="text"
            value={country}
            onChange={(e) => setCountry(e.target.value)}
            placeholder="e.g. UAE, Turkey, France, China"
            className="mt-1.5 w-full rounded-xl border border-white/12 bg-black/40 px-4 py-2.5 text-sm text-foreground placeholder:text-slate-500 focus:border-cyan-400 focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-4">
        <label htmlFor="digest-sector" className="block text-xs font-semibold text-slate-300">
          Primary sector
        </label>
        <select
          id="digest-sector"
          value={sector}
          onChange={(e) => setSector(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-white/12 bg-[#0b0e1c] px-4 py-2.5 text-sm text-foreground focus:border-cyan-400 focus:outline-none"
        >
          {SECTORS.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>

      {status === "error" && (
        <p className="mt-3 text-xs font-medium text-rose-400">{errorMsg}</p>
      )}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="tactile mt-6 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 px-6 text-sm font-bold text-white shadow-xl shadow-purple-600/30 hover:from-fuchsia-500 hover:via-purple-500 hover:to-cyan-400 disabled:opacity-60"
      >
        {status === "submitting" ? (
          <>
            <Loader2 className="h-4 w-4 animate-spin" />
            Subscribing…
          </>
        ) : (
          <>
            Join the Free Weekly Digest
            <ArrowRight className="h-4 w-4" />
          </>
        )}
      </button>
    </form>
  )
}
