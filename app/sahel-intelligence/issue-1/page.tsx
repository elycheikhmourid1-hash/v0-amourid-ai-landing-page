import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ISSUE_ITEMS, ISSUE_META, REGIONAL_OUTLOOK } from "@/lib/sahel-issue-1-data"
import { ArrowLeft, ArrowRight, ExternalLink, FileDown, ShieldCheck } from "lucide-react"

const COUNTRIES = ["Mauritania", "Senegal", "Mali", "Guinea", "Côte d'Ivoire"] as const

export default function SahelIssue1Page() {
  return (
    <main className="min-h-screen bg-[#05060f] text-foreground">
      <Navbar />

      <div className="mx-auto max-w-5xl px-6 pt-32 pb-24">
        <Link
          href="/sahel-intelligence"
          className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-cyan-300 hover:underline"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          Back to Sahel Intelligence
        </Link>

        {/* Header */}
        <header className="mt-6 rounded-3xl border border-white/10 bg-gradient-to-br from-[#121630] via-[#0b0e1e] to-[#0a1828] p-7 sm:p-10">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e2c77a]">
            {ISSUE_META.title} · {ISSUE_META.weekOf}
          </p>
          <h1 className="mt-3 font-mono text-3xl font-black tracking-tight sm:text-5xl">
            West Africa &amp; Sahel Weekly Briefing
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-300">
            15 verified December 2026 developments across Mauritania, Senegal, Mali, Guinea, and
            Côte d&apos;Ivoire — curated for foreign private suppliers in mining, energy,
            construction/ports, telecom, and agri-food.
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href="/sahel-intelligence/issue-1/pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="tactile inline-flex h-11 items-center gap-2 rounded-full bg-[#e2c77a] px-6 text-sm font-bold text-[#0b1224] hover:bg-[#ecd490]"
            >
              <FileDown className="h-4 w-4" />
              Download 7-page PDF
            </a>
            <Link
              href="/sahel-intelligence#tiers"
              className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-semibold text-foreground hover:bg-white/10"
            >
              Subscribe for weekly issues
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </header>

        {/* Country jump links */}
        <nav aria-label="Jump to country" className="mt-8 flex flex-wrap gap-2">
          {COUNTRIES.map((c) => (
            <a
              key={c}
              href={`#${c.toLowerCase().replace(/[^a-z]/g, "")}`}
              className="rounded-full border border-white/10 bg-white/[0.03] px-4 py-1.5 text-xs font-semibold text-slate-200 hover:border-[#e2c77a]/50 hover:text-[#f3dfb0]"
            >
              {c}
            </a>
          ))}
          <a
            href="#outlook"
            className="rounded-full border border-cyan-400/30 bg-cyan-400/10 px-4 py-1.5 text-xs font-semibold text-cyan-200"
          >
            Q1 2027 Outlook
          </a>
        </nav>

        {/* Country sections */}
        <div className="mt-10 space-y-14">
          {COUNTRIES.map((country) => {
            const list = ISSUE_ITEMS.filter((i) => i.country === country)
            return (
              <section
                key={country}
                id={country.toLowerCase().replace(/[^a-z]/g, "")}
                className="scroll-mt-28"
              >
                <div className="border-b border-[#e2c77a]/40 pb-3">
                  <h2 className="font-mono text-2xl font-bold text-foreground sm:text-3xl">
                    {country}
                  </h2>
                </div>
                <div className="mt-6 space-y-5">
                  {list.map((it) => (
                    <article
                      key={it.id}
                      className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="rounded-full border border-cyan-400/35 bg-cyan-400/10 px-3 py-0.5 font-semibold text-cyan-200">
                          {it.sector}
                        </span>
                        <span className="text-muted-foreground">{it.date}</span>
                      </div>
                      <h3 className="mt-3 font-mono text-lg font-bold text-foreground">
                        {it.headline}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">{it.summary}</p>
                      <div className="mt-4 rounded-xl border border-[#e2c77a]/25 bg-[#e2c77a]/8 p-4 text-sm text-slate-200">
                        <span className="font-semibold text-[#e2c77a]">
                          Why it matters for private suppliers:
                        </span>{" "}
                        {it.whyItMatters}
                      </div>
                      <div className="mt-3 text-xs">
                        <a
                          href={it.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 font-medium text-cyan-300 hover:underline"
                        >
                          Source: {it.sourceName}
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )
          })}
        </div>

        {/* Outlook */}
        <section id="outlook" className="mt-16 scroll-mt-28">
          <div className="border-b border-cyan-400/40 pb-3">
            <h2 className="font-mono text-2xl font-bold sm:text-3xl">
              Q1 2027 Regional Outlook for Private Suppliers
            </h2>
          </div>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {REGIONAL_OUTLOOK.map((o) => (
              <div
                key={o.title}
                className="rounded-2xl border border-white/10 bg-white/[0.03] p-6"
              >
                <h3 className="font-mono text-base font-bold text-[#e2c77a]">{o.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">{o.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Compliance footer */}
        <div className="mt-14 flex items-start gap-3 rounded-2xl border border-white/10 bg-white/[0.03] p-6 text-xs text-muted-foreground">
          <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-[#e2c77a]" />
          <p>
            Private-sector research only, with no government intermediation, prepared by AICore
            Digital LLC in compliance with the US Foreign Corrupt Practices Act (FCPA). Questions:{" "}
            <a href="mailto:elycheikh@aicoredigital.com" className="text-cyan-300 hover:underline">
              elycheikh@aicoredigital.com
            </a>
            .
          </p>
        </div>
      </div>

      <Footer />
    </main>
  )
}
