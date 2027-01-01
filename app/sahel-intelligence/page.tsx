import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { TiltCard } from "@/components/tilt-card"
import { IntelFeed } from "@/components/sahel-intelligence/intel-feed"
import { CoverageMap } from "@/components/sahel-intelligence/coverage-map"
import { DigestForm } from "@/components/sahel-intelligence/digest-form"
import {
  ArrowRight,
  BadgeCheck,
  Bot,
  Check,
  FileDown,
  FileText,
  Globe2,
  Languages,
  Lock,
  Mail,
  Radar,
  Scale,
  ShieldCheck,
} from "lucide-react"

// Stripe Payment Links (live mode, recurring monthly)
const TEAM_STRIPE_URL = "https://buy.stripe.com/14A4gs2th3og5bn4wa5AQ06"
const ENTERPRISE_STRIPE_URL = "https://buy.stripe.com/3cIdR26Jxgb20V79Qu5AQ07"

const DELIVERABLES = [
  {
    icon: FileText,
    badge: "Every Monday",
    title: "Weekly 5-Country Briefing",
    body: "Structured PDF + web edition covering Mauritania, Senegal, Mali, Guinea, and Côte d'Ivoire — written in English from primary French, Arabic, and English sources.",
  },
  {
    icon: Radar,
    badge: "Private Sector",
    title: "Private-Tender & Project Radar",
    body: "Tracking EPC awards, mine expansions, port concessions, offshore oil/gas phases, and industrial supply-chain milestones where private subcontractors buy.",
  },
  {
    icon: Scale,
    badge: "Risk & Rules",
    title: "Regulatory & Local-Content Watch",
    body: "Monitoring mining codes, local-content reporting portals, customs changes, and investment-code incentives before they affect your bids or contracts.",
  },
  {
    icon: Bot,
    badge: "Coming Soon",
    title: "AI Analyst Q&A",
    body: "Query our verified West Africa source archive in plain English to pull cited operator histories, project dates, and regulatory clauses on demand.",
    comingSoon: true,
  },
]

const FAQS = [
  {
    q: "Where do your facts and figures come from?",
    a: "Every item is monitored across French, Arabic, and English public sources — including official gazettes, operator releases, multilateral banks, and specialist regional press — and verified with direct source URLs before publication.",
  },
  {
    q: "Do you broker government contracts or act as a local agent?",
    a: "No. Sahel Intelligence provides private-sector market research only, with no government intermediation, prepared in compliance with the US Foreign Corrupt Practices Act (FCPA).",
  },
  {
    q: "Who is Sahel Intelligence built for?",
    a: "Foreign private companies — from the Gulf, Turkey, China, Europe, and North America — selling into or evaluating mining, energy, construction/ports, telecom, and agri-food supply chains in West Africa.",
  },
  {
    q: "How do Team and Enterprise subscriptions work?",
    a: "Both are monthly subscriptions billed through Stripe and can be cancelled any time. Team ($299/mo) delivers the full weekly briefing for up to 5 seats. Enterprise ($1,500/mo) adds up to 20 seats, sector-specific alert tagging, and one monthly 30-minute analyst briefing call.",
  },
  {
    q: "What if we only need a deep-dive on one product in Mauritania?",
    a: "You can order a one-off fixed-price brief ($500, $1,500, or $2,500) on our Mauritania Market-Entry Briefs page without a subscription.",
  },
]

export default function SahelIntelligencePage() {
  return (
    <main className="relative min-h-screen overflow-x-clip bg-[#05060f] text-foreground">
      {/* Subtle grain texture */}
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
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
          <div className="absolute left-1/2 top-0 h-[560px] w-[980px] -translate-x-1/2 rounded-full bg-gradient-to-r from-fuchsia-600/25 via-purple-600/20 to-cyan-500/25 blur-[130px] motion-reduce:animate-none animate-pulse" />
          <div className="absolute right-[10%] top-[24%] h-[320px] w-[400px] rounded-full bg-[#e2c77a]/15 blur-[120px]" />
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
            <Globe2 className="h-3.5 w-3.5" />
            Sahel Intelligence · 5 Countries · Private Sector Only
          </div>

          <h1 className="text-balance font-mono text-4xl font-black tracking-tight sm:text-6xl lg:text-[4.5rem] lg:leading-[1.04]">
            West Africa moves fast.{" "}
            <span className="bg-gradient-to-r from-fuchsia-400 via-[#e2c77a] to-cyan-300 bg-clip-text text-transparent">
              Know first.
            </span>
          </h1>

          <p className="mx-auto mt-7 max-w-3xl text-pretty text-lg leading-relaxed text-slate-300 sm:text-xl">
            AI-monitored, analyst-verified weekly market intelligence covering{" "}
            <strong className="font-semibold text-foreground">
              Mauritania, Senegal, Mali, Guinea, and Côte d&apos;Ivoire
            </strong>{" "}
            — built in English for foreign private companies in mining, energy, construction,
            telecom, and agri-food.
          </p>

          <div className="mt-10 flex flex-col items-center justify-center gap-3.5 sm:flex-row">
            <a
              href="#tiers"
              className="tactile inline-flex h-13 items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 px-8 text-base font-bold text-white shadow-2xl shadow-purple-600/40 hover:from-fuchsia-500 hover:via-purple-500 hover:to-cyan-400"
            >
              See subscription plans
              <ArrowRight className="h-4 w-4" />
            </a>
            <Link
              href="/sahel-intelligence/issue-1"
              className="inline-flex h-13 items-center justify-center gap-2 rounded-full border border-[#e2c77a]/45 bg-white/[0.03] px-8 text-base font-semibold text-[#f5e3b5] backdrop-blur-md transition-colors hover:bg-[#e2c77a]/15"
            >
              <FileDown className="h-5 w-5" />
              Read Issue #1 (Free)
            </Link>
          </div>

          <p className="mt-6 flex flex-wrap items-center justify-center gap-x-4 gap-y-1 text-xs text-slate-400">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 text-cyan-300" />
              Secure billing via Stripe
            </span>
            <span aria-hidden="true">·</span>
            <span>French, Arabic &amp; English primary sources</span>
            <span aria-hidden="true">·</span>
            <span>US LLC · Full FCPA compliance</span>
          </p>
        </div>
      </section>

      {/* ================= LIVE INTELLIGENCE FEED ================= */}
      <div className="relative z-10">
        <Reveal>
          <IntelFeed />
        </Reveal>
      </div>

      {/* ================= 5-COUNTRY COVERAGE MAP ================= */}
      <div className="relative z-10">
        <Reveal>
          <CoverageMap />
        </Reveal>
      </div>

      {/* ================= WHAT SUBSCRIBERS GET ================= */}
      <section className="relative z-10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-fuchsia-300">
                What Subscribers Get
              </p>
              <h2 className="mt-3 font-mono text-3xl font-bold tracking-tight sm:text-4xl">
                Signal without the noise
              </h2>
            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {DELIVERABLES.map(({ icon: Icon, badge, title, body, comingSoon }) => (
                <div
                  key={title}
                  className={`flex flex-col rounded-2xl border p-6 backdrop-blur-md ${
                    comingSoon
                      ? "border-dashed border-cyan-400/35 bg-cyan-950/10"
                      : "border-white/10 bg-white/[0.03]"
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-fuchsia-500/20 to-cyan-500/20 ring-1 ring-white/10">
                      <Icon className="h-5 w-5 text-cyan-300" />
                    </div>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        comingSoon
                          ? "border border-cyan-400/40 bg-cyan-400/15 text-cyan-200"
                          : "border border-[#e2c77a]/30 bg-[#e2c77a]/10 text-[#f3dfb0]"
                      }`}
                    >
                      {badge}
                    </span>
                  </div>
                  <h3 className="mt-4 font-mono text-lg font-bold text-foreground">{title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= SUBSCRIPTION TIERS ================= */}
      <section id="tiers" className="relative z-10 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal>
            <div className="text-center">
              <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#e2c77a]">
                Pricing
              </p>
              <h2 className="mt-2 font-mono text-3xl font-bold sm:text-4xl">
                Start free or subscribe your team
              </h2>
              <p className="mx-auto mt-3 max-w-2xl text-muted-foreground">
                Cancel anytime. Subscriptions are billed monthly in USD via Stripe.
              </p>
            </div>
          </Reveal>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {/* Free Digest */}
            <Reveal delay={0}>
              <TiltCard
                intensity={5}
                className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl sm:p-8"
              >
                <span className="mb-4 inline-flex w-fit rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-muted-foreground">
                  Starter
                </span>
                <h3 className="font-mono text-2xl font-bold">Free Digest</h3>
                <p className="mt-3 font-mono text-5xl font-black tracking-tight">$0</p>
                <p className="mt-1 text-sm text-muted-foreground">Weekly email summary</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    Top 5 sourced headlines each Monday
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    Full access to Issue #1 (PDF &amp; web)
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    No credit card required
                  </li>
                </ul>
                <a
                  href="#free-digest"
                  className="tactile mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-6 text-base font-bold text-white hover:border-cyan-400/50 hover:bg-white/[0.11]"
                >
                  Join Free Digest
                  <ArrowRight className="h-4 w-4" />
                </a>
              </TiltCard>
            </Reveal>

            {/* Team $299/mo */}
            <Reveal delay={0.08}>
              <TiltCard
                intensity={6}
                className="flex h-full flex-col rounded-3xl border border-[#e2c77a]/70 bg-gradient-to-b from-[#161331]/95 via-[#0e1024]/95 to-[#0a1324]/95 p-7 ring-1 ring-[#e2c77a]/40 shadow-2xl shadow-purple-900/35 backdrop-blur-xl sm:p-8"
              >
                <span className="mb-4 inline-flex w-fit rounded-full bg-gradient-to-r from-[#e2c77a] to-amber-300 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0b1224]">
                  Recommended
                </span>
                <h3 className="font-mono text-2xl font-bold">Team</h3>
                <p className="mt-3 font-mono text-5xl font-black tracking-tight">
                  $299<span className="text-lg font-medium text-muted-foreground">/mo</span>
                </p>
                <p className="mt-1 text-sm text-cyan-300">Up to 5 team seats</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    Full weekly 5-country PDF + web briefing (15–25 sourced items)
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    Private-tender, EPC &amp; project radar
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    Regulatory &amp; local-content watch
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    AI Analyst Q&amp;A access when launched (coming soon)
                  </li>
                </ul>
                <a
                  href={TEAM_STRIPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 px-6 text-base font-bold text-white shadow-xl shadow-purple-600/35 hover:from-fuchsia-500 hover:via-purple-500 hover:to-cyan-400"
                >
                  Subscribe Team — $299/mo
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" />
                  Secure checkout by Stripe
                </p>
              </TiltCard>
            </Reveal>

            {/* Enterprise $1,500/mo */}
            <Reveal delay={0.16}>
              <TiltCard
                intensity={5}
                className="flex h-full flex-col rounded-3xl border border-white/10 bg-white/[0.03] p-7 backdrop-blur-xl sm:p-8"
              >
                <span className="mb-4 inline-flex w-fit rounded-full border border-cyan-400/30 bg-cyan-400/10 px-3 py-1 text-xs font-semibold text-cyan-200">
                  Corporate Desk
                </span>
                <h3 className="font-mono text-2xl font-bold">Enterprise</h3>
                <p className="mt-3 font-mono text-5xl font-black tracking-tight">
                  $1,500<span className="text-lg font-medium text-muted-foreground">/mo</span>
                </p>
                <p className="mt-1 text-sm text-cyan-300">Up to 20 seats + custom alerts</p>
                <ul className="mt-6 flex flex-1 flex-col gap-2.5 text-sm text-slate-200">
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    Everything in Team for up to 20 seats
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    Custom sector &amp; counterparty alert tagging
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    Monthly 30-minute analyst briefing call
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-[#e2c77a]" />
                    Priority access to AI Analyst Q&amp;A (coming soon)
                  </li>
                </ul>
                <a
                  href={ENTERPRISE_STRIPE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile mt-8 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full border border-cyan-400/40 bg-cyan-500/15 px-6 text-base font-bold text-cyan-100 hover:bg-cyan-500/25"
                >
                  Subscribe Enterprise — $1,500/mo
                  <ArrowRight className="h-4 w-4" />
                </a>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" />
                  Secure checkout by Stripe
                </p>
              </TiltCard>
            </Reveal>
          </div>
        </div>
      </section>

      {/* ================= FREE DIGEST FORM + ISSUE #1 ================= */}
      <section id="free-digest" className="relative z-10 px-6 py-16">
        <div className="mx-auto grid max-w-6xl gap-8 lg:grid-cols-[1.25fr_1fr] lg:items-center">
          <Reveal>
            <DigestForm />
          </Reveal>
          <Reveal delay={0.08}>
            <div className="rounded-3xl border border-[#e2c77a]/35 bg-gradient-to-br from-[#12162e] to-[#090c1a] p-7 sm:p-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#e2c77a]">
                Inspect Issue #1 Now
              </p>
              <h3 className="mt-2 font-mono text-2xl font-bold">
                Week of January 4, 2027 (7-Page Briefing)
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-slate-300">
                15 verified December 2026 developments across Mauritania, Senegal, Mali, Guinea, and
                Côte d&apos;Ivoire — each with a private-supplier angle and direct source URL, plus a
                Q1 2027 regional outlook.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href="/sahel-intelligence/issue-1"
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-[#e2c77a] px-6 text-sm font-bold text-[#0b1224] hover:bg-[#ecd490]"
                >
                  Read online
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href="/sahel-intelligence/issue-1/pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-full border border-white/15 px-6 text-sm font-semibold text-foreground hover:bg-white/10"
                >
                  <FileDown className="h-4 w-4" />
                  Download PDF
                </a>
              </div>

              <div className="mt-7 border-t border-white/10 pt-5">
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  Need a one-off Mauritania deep dive?
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  Order a fixed-price brief ($500 / $1,500 / $2,500) tailored to your product, with a
                  named buyer list.
                </p>
                <Link
                  href="/mauritania-briefs"
                  className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-cyan-300 hover:underline"
                >
                  Explore Mauritania Market-Entry Briefs
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FOUNDER BLOCK ================= */}
      <section className="relative z-10 px-6 py-20">
        <div className="mx-auto max-w-5xl">
          <Reveal>
            <div className="overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.05] to-white/[0.015] p-7 backdrop-blur-xl sm:p-10">
              <div className="grid gap-8 md:grid-cols-[240px_1fr] md:items-center">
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
                    Principal &amp; Publisher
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
                        Monitors and verifies primary sources across Arabic, French, and English.
                      </p>
                    </div>
                    <div className="rounded-2xl border border-white/10 bg-black/25 p-4">
                      <BadgeCheck className="h-5 w-5 text-fuchsia-300" />
                      <p className="mt-2.5 text-xs leading-relaxed text-slate-300">
                        AICore Digital LLC is a member of NVIDIA Inception.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* ================= FAQ ================= */}
      <section className="relative z-10 px-6 py-16">
        <div className="mx-auto max-w-4xl">
          <Reveal>
            <h2 className="text-center font-mono text-2xl font-bold sm:text-3xl">
              Frequently asked questions
            </h2>
            <div className="mt-8 space-y-4">
              {FAQS.map((f) => (
                <div
                  key={f.q}
                  className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 backdrop-blur-md"
                >
                  <h3 className="font-mono text-base font-bold text-foreground">{f.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{f.a}</p>
                </div>
              ))}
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
                <h2 className="font-mono text-base font-bold">Compliance &amp; Scope</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Private-sector research only, with no government intermediation. Sahel Intelligence
                  supports commercial decisions by private companies and is operated in compliance
                  with the US Foreign Corrupt Practices Act (FCPA).
                </p>
              </div>
            </div>
            <div className="flex items-start gap-3.5 md:border-l md:border-white/10 md:pl-8">
              <Mail className="mt-0.5 h-6 w-6 shrink-0 text-cyan-300" />
              <div>
                <h2 className="font-mono text-base font-bold">Enterprise &amp; Press Inquiries</h2>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Write directly to{" "}
                  <a
                    href="mailto:elycheikh@aicoredigital.com"
                    className="font-semibold text-cyan-300 hover:underline"
                  >
                    elycheikh@aicoredigital.com
                  </a>
                  .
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
