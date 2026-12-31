import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { TiltCard } from "@/components/tilt-card"
import { StatStrip } from "@/components/mauritania-briefs/stat-strip"
import { MauritaniaMap } from "@/components/mauritania-briefs/mauritania-map"
import { BriefConfigurator } from "@/components/mauritania-briefs/brief-configurator"
import { SampleStack } from "@/components/mauritania-briefs/sample-stack"
import {
  Check,
  Lock,
  FileDown,
  Mail,
  ShieldCheck,
  Pickaxe,
  Fuel,
  Plane,
  Fish,
  Wheat,
  Clock,
  Languages,
  BadgeCheck,
  ArrowRight,
  Compass,
} from "lucide-react"

// Stripe Payment Links (live mode), one per tier. Same pattern as components/checkout-offer.tsx.
const TIERS = [
  {
    name: "Snapshot",
    price: "$500",
    delivery: "5 business days",
    summary: "A concise first read of the market before you commit budget or travel.",
    items: [
      "5-page brief",
      "Market size",
      "Key buyers and importers",
      "Regulation",
      "Main risks",
    ],
    url: "https://buy.stripe.com/cNieV65Ft2kcbzL0fU5AQ03",
    recommended: false,
  },
  {
    name: "Standard",
    price: "$1,500",
    delivery: "10 business days",
    summary: "A full sector brief plus a named list of the private companies to approach.",
    items: [
      "15–20 page brief",
      "Everything in Snapshot, in depth",
      "Named list of 20 target private buyers and distributors, with roles",
    ],
    url: "https://buy.stripe.com/8x2bIUgk79MEcDP6Ei5AQ04",
    recommended: true,
  },
  {
    name: "Premium",
    price: "$2,500",
    delivery: "15 business days",
    summary: "The Standard brief, a direct call to walk through it, and an entry plan.",
    items: [
      "Everything in Standard",
      "30-minute call",
      "Route-to-market plan",
      "Partner shortlist",
    ],
    url: "https://buy.stripe.com/8x2dR24BpbUM47j4wa5AQ05",
    recommended: false,
  },
]

const SAMPLE_PDF = "/mauritania-briefs/sample"

const audiences = [
  { icon: Pickaxe, label: "Mining suppliers", sub: "Iron ore, gold & copper corridors" },
  { icon: Fuel, label: "Energy & oil/gas", sub: "Offshore LNG & power services" },
  { icon: Plane, label: "Aviation", sub: "Executive & industrial charters" },
  { icon: Fish, label: "Fisheries", sub: "Nouadhibou cold-chain & processing" },
  { icon: Wheat, label: "Agri-food import", sub: "Private distributors & importers" },
]

const steps = [
  {
    n: "01",
    t: "Order and pay securely",
    d: "Choose a tier and pay upfront through Stripe. At checkout, enter your name, company, email, and sector or product.",
  },
  {
    n: "02",
    t: "Scope confirmation",
    d: "We email you directly to confirm your product, target corridor, and the specific questions the brief must answer.",
  },
  {
    n: "03",
    t: "Delivered in days",
    d: "Receive your sourced PDF brief by email within your tier's delivery window (5, 10, or 15 business days from confirmation).",
  },
]

export default function MauritaniaBriefsPage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#05060f] text-foreground">
      {/* Subtle film-grain texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 opacity-[0.04]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        }}
      />

      <Navbar />

      {/* ================= CINEMATIC HERO ================= */}
      <section className="relative z-10 overflow-hidden px-6 pt-36 pb-20 sm:pt-44 sm:pb-24">
        {/* Animated mesh / aurora backdrop */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[560px] w-[960px] -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-600/25 via-purple-600/20 to-cyan-500/25 blur-[130px] motion-reduce:animate-none animate-pulse" />
          <div className="absolute right-[8%] top-[28%] h-[340px] w-[420px] rounded-full bg-[#e2c77a]/15 blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.12]"
            style={{
              backgroundImage:
                "linear-gradient(to right, rgba(255,255,255,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.08) 1px, transparent 1px)",
              backgroundSize: "56px 56px",
              maskImage: "radial-gradient(ellipse at 50% 30%, black 25%, transparent 75%)",
            }}
          />
        </div>

        <div className="mx-auto max-w-5xl text-center">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#e2c77a]/35 bg-[#e2c77a]/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.2em] text-[#f3dfb0]">
            <Compass className="h-3.5 w-3.5" />
            Mauritania Market-Entry Briefs · Private Sector Only
          </div>

          <h1 className="text-balance font-mono text-4xl font-black tracking-tight sm:text-6xl lg:text-[4.25rem] lg:leading-[1.06]">
            Mauritania is opening.{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 via-[#e2c77a] to-cyan-300 bg-clip-text text-transparent">
              Know who buys before you land.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-pretty text-lg leading-relaxed text-slate-300 sm:text-xl">
            Fixed-price market-entry briefs for foreign private companies entering Mauritania and
            the Sahel: market size, named private buyers and importers, local-content regulation,
            and entry risks—delivered in days, not months.
          </p>

          <p className="mx-auto mt-3 max-w-2xl text-sm text-slate-400 sm:text-base" lang="fr">
            Notes d&apos;entrée sur le marché mauritanien pour les entreprises privées étrangères :
            acheteurs, réglementation et risques, à prix fixe.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href="#tiers"
              className="tactile inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 px-8 text-base font-bold text-white shadow-2xl shadow-purple-600/40 hover:from-fuchsia-500 hover:via-purple-500 hover:to-cyan-400"
            >
              See the three tiers
              <ArrowRight className="h-4 w-4" />
            </a>
            <a
              href={SAMPLE_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[#e2c77a]/45 bg-white/[0.03] px-8 text-base font-semibold text-[#f5e3b5] backdrop-blur-md transition-colors hover:bg-[#e2c77a]/15"
            >
              <FileDown className="h-5 w-5" />
              Download free sample (PDF)
            </a>
          </div>

          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-cyan-300" />
              Secure upfront checkout by Stripe
            </span>
            <span aria-hidden="true">·</span>
            <span>One-time payment</span>
            <span aria-hidden="true">·</span>
            <span>US LLC · Full FCPA compliance</span>
          </p>
        </div>
      </section>

      {/* ================= SOURCED STAT STRIP ================= */}
      <div className="relative z-10">
        <StatStrip />
      </div>

      {/* ================= INTERACTIVE MAP ================= */}
      <div className="relative z-10">
        <Reveal>
          <MauritaniaMap />
        </Reveal>
      </div>

      {/* ================= WHO IT'S FOR ================= */}
      <section className="relative z-10 px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-fuchsia-300">
                Target Industries
              </p>
              <h2 className="mt-2 font-mono text-2xl font-bold sm:text-3xl">
                Built for foreign private companies entering Mauritania &amp; the Sahel
              </h2>
            </div>
            <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {audiences.map(({ icon: Icon, label, sub }) => (
                <div
                  key={label}
                  className="group rounded-2xl border border-white/10 bg-white/[0.03] p-5 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/40"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 ring-1 ring-white/10">
                    <Icon className="h-5 w-5 text-cyan-300" />
                  </div>
                  <p className="mt-4 font-mono text-sm font-bold text-foreground">{label}</p>
                  <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{sub}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= INTERACTIVE CONFIGURATOR ================= */}
      <div className="relative z-10">
        <Reveal>
          <BriefConfigurator />
        </Reveal>
      </div>

      {/* ================= THREE TIER CARDS ================= */}
      <section id="tiers" className="relative z-10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e2c77a]">
                Fixed-Price Offers
              </p>
              <h2 className="mt-2 font-mono text-3xl font-bold sm:text-4xl">
                Three clear tiers, paid upfront
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                Prepared specifically for your sector and product. No subscriptions, no vague
                retainers.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {TIERS.map((tier, idx) => (
              <Reveal key={tier.name} delay={idx * 0.08}>
                <TiltCard
                  intensity={6}
                  className={`relative flex h-full flex-col rounded-3xl border p-7 backdrop-blur-xl sm:p-8 ${
                    tier.recommended
                      ? "border-[#e2c77a]/70 bg-gradient-to-b from-[#161331]/95 via-[#0e1024]/95 to-[#0a1324]/95 ring-1 ring-[#e2c77a]/40 shadow-2xl shadow-purple-900/35"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  {tier.recommended ? (
                    <span className="mb-4 inline-flex w-fit items-center rounded-full bg-gradient-to-r from-[#e2c77a] to-amber-300 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b1224]">
                      Recommended
                    </span>
                  ) : (
                    <span className="mb-4 inline-flex w-fit items-center rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-muted-foreground">
                      Fixed price
                    </span>
                  )}

                  <h3 className="font-mono text-2xl font-bold text-foreground">{tier.name}</h3>
                  <p className="mt-3 font-mono text-5xl font-black tracking-tight text-foreground">
                    {tier.price}
                  </p>
                  <p className="mt-2 flex items-center gap-1.5 text-sm text-cyan-300">
                    <Clock className="h-4 w-4" />
                    Delivered in {tier.delivery}
                  </p>
                  <p className="mt-4 text-sm leading-relaxed text-slate-300">{tier.summary}</p>

                  <ul className="mt-6 flex flex-1 flex-col gap-2.5">
                    {tier.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-sm text-slate-200">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <a
                    href={tier.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`tactile mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full px-6 text-base font-bold transition-all ${
                      tier.recommended
                        ? "bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 text-white shadow-xl shadow-purple-600/35 hover:from-fuchsia-500 hover:via-purple-500 hover:to-cyan-400"
                        : "border border-white/15 bg-white/[0.06] text-white hover:border-cyan-400/50 hover:bg-white/[0.11]"
                    }`}
                  >
                    Order {tier.name} — {tier.price}
                    <ArrowRight className="h-4 w-4" />
                  </a>
                  <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                    <Lock className="h-3.5 w-3.5" />
                    Secure checkout by Stripe
                  </p>
                </TiltCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ================= 3D SAMPLE STACK ================= */}
      <div className="relative z-10">
        <Reveal>
          <SampleStack />
        </Reveal>
      </div>

      {/* ================= HOW IT WORKS ================= */}
      <section className="relative z-10 px-6 py-16">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <h2 className="text-center font-mono text-2xl font-bold sm:text-3xl">How it works</h2>
            <div className="mt-9 grid gap-5 md:grid-cols-3">
              {steps.map((s) => (
                <div
                  key={s.n}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
                >
                  <span className="font-mono text-2xl font-black text-[#e2c77a]">{s.n}</span>
                  <h3 className="mt-3 font-mono text-base font-bold text-foreground">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FOUNDER BLOCK WITH REAL PORTRAIT ================= */}
      <section className="relative z-10 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.015] p-7 backdrop-blur-xl sm:p-10">
              <div className="grid gap-8 md:grid-cols-[240px_1fr] md:items-center">
                {/* Unaltered real portrait */}
                <div className="mx-auto w-52 overflow-hidden rounded-2xl border border-[#e2c77a]/50 bg-[#0b0e1d] shadow-2xl shadow-black/60 md:mx-0 md:w-60">
                  <img
                    src="/mauritania-briefs/assets/ely-portrait.jpg"
                    alt="Ely Cheikh Mourid — Founder, AICore Digital LLC"
                    width={560}
                    height={700}
                    loading="lazy"
                    decoding="async"
                    className="block aspect-[4/5] w-full object-cover object-top"
                  />
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e2c77a]">
                    Prepared Directly By
                  </p>
                  <h2 className="mt-2 font-mono text-2xl font-bold sm:text-3xl">
                    Ely Cheikh Mourid — Founder, AICore Digital LLC
                  </h2>

                  <div className="mt-5 grid gap-3.5 sm:grid-cols-3">
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                      <ShieldCheck className="h-5 w-5 text-[#e2c77a]" />
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                        Mauritanian. Former Mauritanian army information-systems &amp; telecom
                        officer (2017 – March 2023), trained at COMSIC, Rennes, France.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                      <Languages className="h-5 w-5 text-cyan-300" />
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                        Works in Arabic, French, and English across primary local documents and
                        public records.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                      <BadgeCheck className="h-5 w-5 text-fuchsia-300" />
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                        AICore Digital LLC is a member of NVIDIA Inception.
                      </p>
                    </div>
                  </div>

                  <p className="mt-5 text-sm">
                    <Link
                      href="/founder"
                      className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 hover:underline"
                    >
                      Read the founder profile
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </p>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= COMPLIANCE & CONTACT ================= */}
      <section className="relative z-10 px-6 pt-4 pb-24">
        <div className="mx-auto max-w-5xl rounded-3xl border border-white/10 bg-white/[0.03] p-8 backdrop-blur-md">
          <div className="grid gap-8 md:grid-cols-2">
            <div className="flex items-start gap-3.5">
              <ShieldCheck className="mt-0.5 h-6 w-6 shrink-0 text-[#e2c77a]" />
              <div>
                <h2 className="font-mono text-base font-bold text-foreground">
                  Compliance &amp; Scope
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Private-sector research only, with no government intermediation. Briefs support
                  commercial decisions by private companies and are prepared in compliance with the
                  US Foreign Corrupt Practices Act (FCPA).
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 md:border-l md:border-white/10 md:pl-8">
              <Mail className="mt-0.5 h-6 w-6 shrink-0 text-cyan-300" />
              <div>
                <h2 className="font-mono text-base font-bold text-foreground">
                  Questions before ordering?
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Write directly to{" "}
                  <a
                    href="mailto:elycheikh@aicoredigital.com"
                    className="font-semibold text-cyan-300 hover:underline"
                  >
                    elycheikh@aicoredigital.com
                  </a>{" "}
                  with your target sector or product.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
