import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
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
} from "lucide-react"

// Stripe Payment Links (live mode), one per tier. Same pattern as components/checkout-offer.tsx.
const TIERS = [
  {
    name: "Snapshot",
    price: "$500",
    delivery: "5 business days",
    summary: "A concise first read of the market before you commit time or travel.",
    items: [
      "5-page brief",
      "Market size",
      "Key buyers and importers",
      "Regulation",
      "Main risks",
    ],
    url: "https://buy.stripe.com/cNieV65Ft2kcbzL0fU5AQ03",
    featured: false,
  },
  {
    name: "Standard",
    price: "$1,500",
    delivery: "10 business days",
    summary: "A full brief plus a named list of the private companies to approach.",
    items: [
      "15–20 page brief",
      "Everything in Snapshot, in depth",
      "Named list of 20 target private buyers and distributors, with roles",
    ],
    url: "https://buy.stripe.com/8x2bIUgk79MEcDP6Ei5AQ04",
    featured: true,
  },
  {
    name: "Premium",
    price: "$2,500",
    delivery: "15 business days",
    summary: "The Standard brief, a call to discuss it, and a plan for entering the market.",
    items: [
      "Everything in Standard",
      "30-minute call",
      "Route-to-market plan",
      "Partner shortlist",
    ],
    url: "https://buy.stripe.com/8x2dR24BpbUM47j4wa5AQ05",
    featured: false,
  },
]

const SAMPLE_PDF = "/mauritania-briefs/sample"

const audiences = [
  { icon: Pickaxe, label: "Mining suppliers" },
  { icon: Fuel, label: "Energy and oil & gas services" },
  { icon: Plane, label: "Aviation" },
  { icon: Fish, label: "Fisheries" },
  { icon: Wheat, label: "Agri-food import" },
]

const steps = [
  { n: "1", t: "Order and pay securely", d: "Choose a tier and pay through Stripe. At checkout, give your name, company, and sector or product." },
  { n: "2", t: "We confirm the scope", d: "We email you to confirm the sector, the product, and the questions the brief must answer." },
  { n: "3", t: "You receive the brief", d: "Your brief is delivered by email within the delivery time of your tier, counted in business days from scope confirmation." },
]

export default function MauritaniaBriefsPage() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero */}
      <section className="relative px-6 pt-36 pb-16">
        <div className="mx-auto max-w-5xl text-center">
          <p className="mb-4 text-sm font-semibold uppercase tracking-widest text-accent">
            Mauritania Market-Entry Briefs · Private Sector Only
          </p>
          <h1 className="text-balance font-mono text-4xl font-bold tracking-tight sm:text-5xl">
            Know the market before you enter Mauritania
          </h1>
          <p className="mx-auto mt-6 max-w-3xl text-pretty text-lg leading-relaxed text-muted-foreground">
            Fixed-price research briefs for foreign private companies entering Mauritania and the Sahel:
            market size, key buyers and importers, regulation, and risks, prepared from verified sources
            and delivered in days, not months.
          </p>
          <p className="mx-auto mt-3 max-w-3xl text-base text-muted-foreground" lang="fr">
            Notes d&apos;entrée sur le marché mauritanien pour les entreprises privées étrangères : acheteurs,
            réglementation et risques, à prix fixe.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <a
              href="#tiers"
              className="tactile inline-flex h-12 items-center justify-center rounded-full px-8 text-base font-bold text-white bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 hover:from-fuchsia-500 hover:via-purple-500 hover:to-cyan-400 shadow-2xl shadow-purple-600/40"
            >
              See the three tiers
            </a>
            <a
              href={SAMPLE_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-8 text-base font-semibold text-foreground hover:bg-secondary"
            >
              <FileDown className="h-5 w-5" />
              Download the free sample (PDF)
            </a>
          </div>
          <p className="mt-5 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
            <Lock className="h-3.5 w-3.5" />
            Secure checkout by Stripe · Payment upfront · One-time payment
          </p>
        </div>
      </section>

      {/* Who it's for */}
      <section className="px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-mono text-2xl font-bold sm:text-3xl">Who it&apos;s for</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            Foreign private companies evaluating or preparing entry into Mauritania and the Sahel, including:
          </p>
          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {audiences.map(({ icon: Icon, label }) => (
              <div key={label} className="flex flex-col items-center rounded-2xl border border-border bg-card/60 p-5 text-center">
                <Icon className="h-7 w-7 text-accent-secondary" />
                <p className="mt-3 text-sm font-medium">{label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section id="tiers" className="px-6 py-14">
        <div className="mx-auto max-w-6xl">
          <h2 className="text-center font-mono text-2xl font-bold sm:text-3xl">Three fixed-price tiers</h2>
          <p className="mx-auto mt-3 max-w-2xl text-center text-muted-foreground">
            Each brief is prepared for your sector and product. Payment is collected upfront through Stripe.
          </p>
          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {TIERS.map((tier) => (
              <div
                key={tier.name}
                className={`relative flex flex-col rounded-2xl border bg-card/60 p-7 ${
                  tier.featured ? "border-primary/60 ring-1 ring-primary/40 shadow-2xl shadow-primary/10" : "border-border"
                }`}
              >
                {tier.featured ? (
                  <span className="absolute -top-3 left-7 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                    Named buyer list included
                  </span>
                ) : null}
                <h3 className="font-mono text-xl font-bold">{tier.name}</h3>
                <p className="mt-3 font-mono text-4xl font-black tracking-tight">{tier.price}</p>
                <p className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4" /> Delivered in {tier.delivery}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{tier.summary}</p>
                <ul className="mt-5 flex flex-1 flex-col gap-2">
                  {tier.items.map((item) => (
                    <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href={tier.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="tactile mt-7 inline-flex h-12 w-full items-center justify-center rounded-full px-6 text-base font-bold text-white bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 hover:from-fuchsia-500 hover:via-purple-500 hover:to-cyan-400 shadow-xl shadow-purple-600/30"
                >
                  Order {tier.name} — {tier.price}
                </a>
                <p className="mt-3 flex items-center justify-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" /> Secure checkout by Stripe
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sample */}
      <section className="px-6 py-14">
        <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card/60 p-8 sm:p-10">
          <div className="grid gap-8 md:grid-cols-[1.5fr_1fr] md:items-center">
            <div>
              <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">Free sample</p>
              <h2 className="font-mono text-2xl font-bold">
                Mauritania 2027: Offshore Gas &amp; Mining Supply-Chain Opportunities for Private Suppliers
              </h2>
              <p className="mt-4 text-muted-foreground">
                A 4-page sample brief built only from cited public sources: market snapshot, key operators,
                regulation, and risks. It shows the format and sourcing standard of our paid briefs.
              </p>
            </div>
            <a
              href={SAMPLE_PDF}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-border px-6 text-base font-semibold hover:bg-secondary"
            >
              <FileDown className="h-5 w-5" />
              Download sample PDF
            </a>
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-14">
        <div className="mx-auto max-w-5xl">
          <h2 className="text-center font-mono text-2xl font-bold sm:text-3xl">How it works</h2>
          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n} className="rounded-2xl border border-border bg-card/60 p-6">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/20 font-mono font-bold text-foreground ring-1 ring-primary/40">
                  {s.n}
                </div>
                <h3 className="mt-4 font-semibold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{s.d}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founder */}
      <section className="px-6 py-14">
        <div className="mx-auto max-w-4xl">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-accent">Prepared by</p>
          <h2 className="font-mono text-2xl font-bold sm:text-3xl">Ely Cheikh Mourid — Founder, AICore Digital LLC</h2>
          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            <div className="rounded-2xl border border-border bg-card/60 p-5">
              <ShieldCheck className="h-6 w-6 text-accent-secondary" />
              <p className="mt-3 text-sm text-muted-foreground">
                Mauritanian. Former Mauritanian army information-systems and telecom officer (2017 – March 2023), trained at COMSIC, Rennes, France.
              </p>
            </div>
            <div className="rounded-2xl border border-border bg-card/60 p-5">
              <Languages className="h-6 w-6 text-accent-secondary" />
              <p className="mt-3 text-sm text-muted-foreground">Works in Arabic, French, and English, including local sources and documents.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card/60 p-5">
              <BadgeCheck className="h-6 w-6 text-accent-secondary" />
              <p className="mt-3 text-sm text-muted-foreground">AICore Digital LLC is a member of NVIDIA Inception.</p>
            </div>
          </div>
          <p className="mt-4 text-sm">
            <Link href="/founder" className="text-accent-secondary hover:underline">Read the founder profile</Link>
          </p>
        </div>
      </section>

      {/* Compliance + contact */}
      <section className="px-6 py-14 pb-24">
        <div className="mx-auto max-w-4xl rounded-2xl border border-border bg-card/60 p-8">
          <div className="flex items-start gap-3">
            <ShieldCheck className="mt-1 h-6 w-6 shrink-0 text-accent-secondary" />
            <div>
              <h2 className="font-semibold">Compliance</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Private-sector research only, with no government intermediation. Our briefs support commercial
                decisions by private companies and are prepared in line with the US Foreign Corrupt Practices Act (FCPA).
              </p>
            </div>
          </div>
          <div className="mt-6 flex items-start gap-3 border-t border-border pt-6">
            <Mail className="mt-1 h-6 w-6 shrink-0 text-accent-secondary" />
            <div>
              <h2 className="font-semibold">Questions before ordering?</h2>
              <p className="mt-2 text-sm text-muted-foreground">
                Write to{" "}
                <a href="mailto:elycheikh@aicoredigital.com" className="text-accent-secondary hover:underline">
                  elycheikh@aicoredigital.com
                </a>
                .
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </main>
  )
}
