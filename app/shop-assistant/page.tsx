import type { Metadata } from "next"
import Link from "next/link"
import {
  ArrowRight,
  BellRing,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  MessageCircle,
  MessageSquareWarning,
  PackageSearch,
  ShieldCheck,
  ShoppingBag,
  Store,
  UserCheck,
} from "lucide-react"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { Reveal } from "@/components/reveal"
import { Button } from "@/components/ui/button"
import { LeadFormDialog } from "@/components/lead-form-dialog"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { ShopAssistantDemo } from "@/components/shop-assistant-demo"

export const metadata: Metadata = {
  title: "AICore Shop Assistant | WhatsApp assistant for small shops | AICore Digital",
  description:
    "An AI assistant on WhatsApp for convenience stores and phone shops. It answers stock, price, hours and deals questions, takes pickup orders for your approval, saves leads, and sends you a daily summary. Every decision is logged.",
}

const WHATSAPP_URL = `https://wa.me/18044853384?text=${encodeURIComponent(
  "Hi AICore, I'd like a demo of the Shop Assistant for my store.",
)}`

const problems = [
  {
    stat: "46%",
    text: "of US consumers text a business always or most of the time when they contact it, now ahead of phone calls (43%).",
    source: { label: "EZ Texting 2026 report", href: "https://www.eztexting.com/report/2026-consumer-texting-behavior-report" },
  },
  {
    stat: "~70%",
    text: "expect a business to reply to a text within an hour. Behind the counter, you can't always look at your phone.",
    source: { label: "EZ Texting 2026 report", href: "https://www.eztexting.com/report/2026-consumer-texting-behavior-report" },
  },
  {
    stat: "53%",
    text: "of US adults say they have texted a business and never got a reply.",
    source: { label: "Textmagic survey via IntelliSMB", href: "https://intellismb.com/blog/small-business-phone-statistics" },
  },
  {
    stat: "56%",
    text: "of Hispanic US adults use WhatsApp (33% of all US adults), and it is the default app across Latin America, Africa and the Middle East.",
    source: { label: "Pew Research Center 2026", href: "https://www.pewresearch.org/internet/fact-sheet/social-media/" },
  },
]

const steps = [
  { icon: Store, title: "Send us your store info", body: "Hours, address, your price list or POS export, and this week's deals. We load it in a day." },
  { icon: MessageCircle, title: "We connect your WhatsApp", body: "Through Meta's official WhatsApp Business Platform, on your number. No unofficial bots or workarounds." },
  { icon: ShieldCheck, title: "It answers, or asks you", body: "Stock, prices, hours and deals come from your data. Anything it doesn't know goes to you. It never makes up a price." },
  { icon: ClipboardCheck, title: "You approve and review", body: "Pickup orders wait for your tap. Every reply is logged, and you get a summary every night at closing." },
]

const features = [
  { icon: PackageSearch, title: "Stock and price answers", body: "“Do you have Pepsi?” gets a real answer from your catalog, with the price, the size, and an alternative when it's out." },
  { icon: ShoppingBag, title: "Pickup orders", body: "Builds the order, takes the name, and sends it to you. The customer is confirmed only after you approve." },
  { icon: BellRing, title: "Leads and restock alerts", body: "Saves the customer's number when they want a text about a restock or deals, with opt-out on every message." },
  { icon: UserCheck, title: "Hand-off to you", body: "“Can I talk to the owner?”, complaints, refunds, and anything unclear stop the bot and land in your inbox." },
  { icon: MessageSquareWarning, title: "Policy guardrails", body: "Tobacco, vape and alcohol questions are declined politely and pointed to the counter, as Meta's policy requires." },
  { icon: Clock, title: "Daily summary", body: "Messages handled, orders, hand-offs, leads, and what people asked for that you didn't have." },
]

type Tier = {
  name: string
  price: string
  setup: string
  forWho: string
  features: string[]
  highlight?: boolean
}

const tiers: Tier[] = [
  {
    name: "Starter",
    price: "$49",
    setup: "No setup fee",
    forWho: "One store answering the same questions all day.",
    features: [
      "Up to 1,000 assistant replies a month",
      "Stock, price, hours and deals answers",
      "Hand-off to you, with full decision log",
      "Daily summary",
      "Meta message fees included",
    ],
  },
  {
    name: "Shop",
    price: "$99",
    setup: "$149 one-time setup (catalog import)",
    forWho: "A busy store that wants orders and leads, not just answers.",
    features: [
      "Up to 3,000 assistant replies a month",
      "Everything in Starter",
      "Pickup orders with owner approval",
      "Leads and restock alerts",
      "Weekly deals updates from you",
      "Meta message fees included",
    ],
    highlight: true,
  },
  {
    name: "Multi-store",
    price: "$199",
    setup: "$299 one-time setup",
    forWho: "Two or three locations, or a store plus a phone shop.",
    features: [
      "Up to 3 WhatsApp numbers",
      "Up to 8,000 assistant replies a month",
      "Everything in Shop",
      "One dashboard across locations",
      "Priority support",
      "Meta message fees included",
    ],
  },
]

const faqs = [
  {
    q: "Is this a real product or a demo?",
    a: "The page demo is a simulation that runs in your browser with sample data for a fictional store, so you can try it without signing up. The live version runs the same logic on your WhatsApp Business number, with a language model for free-form questions. We are looking for the first pilot stores now.",
  },
  {
    q: "Will it make up prices or say we have something we don't?",
    a: "No. Prices and stock come only from your catalog. If a question can't be answered from your data, the assistant says so and hands the chat to you instead of guessing. Every decision is logged so you can check it.",
  },
  {
    q: "Can it answer questions about tobacco, vapes or alcohol?",
    a: "No. Meta's WhatsApp Business Policy does not allow buying, selling or promoting tobacco, vapes or alcohol on WhatsApp, even for licensed stores. The assistant politely declines those questions and points the customer to the counter, so your number stays in good standing. It works for the rest of the store: drinks, snacks, groceries, phone accessories and repairs.",
  },
  {
    q: "Do I need a new phone number?",
    a: "Not necessarily. Many existing WhatsApp Business app numbers can be connected to the Business Platform and keep the app on your phone (Meta calls this coexistence). Otherwise we set up a dedicated number for the store.",
  },
  {
    q: "What does WhatsApp itself charge?",
    a: "Meta charges per message: replies to customers who wrote first are free up to 1,000 a month per number, then $0.0034 each in the US; order confirmations sent later are $0.0034. Your plan includes these fees up to its reply limit.",
  },
  {
    q: "What about customers who don't use WhatsApp?",
    a: "Text messages (SMS) can be added. US carriers require a one-time business registration (10DLC) and a small monthly carrier fee, which we pass through at cost.",
  },
  {
    q: "What languages does it speak?",
    a: "The live version replies in the customer's language, including English, Spanish, Arabic and French. This page demo answers in English.",
  },
  {
    q: "Can I take over a conversation?",
    a: "Yes, at any time. When the assistant hands a chat to you it stops replying in that chat until you're done.",
  },
]

export default function ShopAssistantPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative overflow-hidden px-6 pb-20 pt-32">
        <div className="pointer-events-none absolute left-1/2 top-24 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-primary/15 blur-[120px]" />
        <div className="relative mx-auto max-w-6xl">
          <Reveal className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">New product · Pilot</p>
            <h1 className="text-pretty font-mono text-4xl font-bold tracking-tight text-foreground sm:text-6xl shimmer">
              AICore Shop Assistant
            </h1>
            <p className="mt-5 text-xl leading-relaxed text-foreground">
              Your store answers WhatsApp in seconds, even when you're behind the counter.
            </p>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Built for convenience stores, corner shops and phone shops. It answers stock, price, hours and deals
              questions from your own data, takes pickup orders for your approval, saves leads, and sends you a summary
              every night. You stay in charge: every decision is logged.
            </p>
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
              <Button asChild size="lg" className="rounded-full px-8 font-semibold">
                <a href="#demo">
                  Try the live demo <ArrowRight />
                </a>
              </Button>
              <LeadFormDialog>
                <Button variant="outline" size="lg" className="rounded-full px-8 font-semibold">
                  Request a demo for my store
                </Button>
              </LeadFormDialog>
            </div>
            <p className="mt-6 flex items-center gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-4 w-4 text-accent" />
              The assistant drafts and answers; a human always decides, with an audit log.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Problem */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-10 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">The problem</p>
            <h2 className="text-pretty font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Customers message. The shop is busy. The sale walks.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Most of the messages a small shop gets are the same five questions: are you open, do you have it, how much,
              any deals, can you hold it. Each one is a sale if it's answered fast.
            </p>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {problems.map((p, i) => (
              <Reveal key={p.stat} delay={i * 0.05} className="flex h-full flex-col rounded-2xl glass p-6">
                <p className="font-mono text-4xl font-bold text-foreground">{p.stat}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted-foreground">{p.text}</p>
                <a
                  href={p.source.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
                >
                  Source: {p.source.label}
                </a>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-10 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">How it works</p>
            <h2 className="text-pretty font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Live in a few days. Supervised from day one.
            </h2>
          </Reveal>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <Reveal key={s.title} delay={i * 0.05} className="rounded-3xl border border-border/50 bg-card/50 p-6">
                <div className="mb-4 flex items-center gap-3">
                  <span className="flex h-11 w-11 items-center justify-center rounded-2xl bg-primary/10 text-primary">
                    <s.icon className="h-5 w-5" />
                  </span>
                  <span className="font-mono text-sm text-muted-foreground">0{i + 1}</span>
                </div>
                <h3 className="mb-2 text-lg font-bold text-foreground">{s.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{s.body}</p>
              </Reveal>
            ))}
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal key={f.title} delay={i * 0.04} className="rounded-2xl glass p-6">
                <f.icon className="mb-3 h-5 w-5 text-accent" />
                <h3 className="mb-1 font-semibold text-foreground">{f.title}</h3>
                <p className="text-sm leading-relaxed text-muted-foreground">{f.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Demo */}
      <section id="demo" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <div className="mb-10 max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">Interactive demo</p>
            <div className="mb-4">
              <span className="inline-flex items-center rounded-full border border-amber-400/70 bg-amber-400/15 px-4 py-1.5 text-sm font-bold tracking-wide text-amber-200">
                SIMULATION · sample data
              </span>
            </div>
            <h2 className="text-pretty font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Be the customer of Demo Corner Store
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Type anything on the left, the way a customer would. On the right is what the owner sees: what the
              assistant understood, what it decided, and the orders waiting for approval. Try ordering for pickup, then
              approve it. Runs in your browser; nothing is sent anywhere.
            </p>
          </div>
          <ShopAssistantDemo />
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <Reveal className="mb-10 max-w-2xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">Pricing</p>
            <h2 className="text-pretty font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              One monthly price. WhatsApp fees included.
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
              Prices in USD, billed monthly, cancel any time. Meta's per-message fees are included up to your plan's reply
              limit.
            </p>
          </Reveal>
          <div className="grid gap-6 lg:grid-cols-3">
            {tiers.map((t, i) => (
              <Reveal
                key={t.name}
                delay={i * 0.05}
                className={
                  t.highlight
                    ? "relative flex h-full flex-col rounded-3xl glass-strong p-8 ring-1 ring-primary/60 glow-purple"
                    : "flex h-full flex-col rounded-3xl glass p-8"
                }
              >
                {t.highlight && (
                  <span className="absolute -top-3 left-8 rounded-full bg-primary px-3 py-1 text-xs font-bold text-primary-foreground">
                    Most stores
                  </span>
                )}
                <h3 className="font-mono text-xl font-bold text-foreground">{t.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{t.forWho}</p>
                <p className="mt-6">
                  <span className="font-mono text-5xl font-bold text-foreground">{t.price}</span>
                  <span className="text-muted-foreground"> /month</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{t.setup}</p>
                <ul className="mt-6 flex-1 space-y-2">
                  {t.features.map((f) => (
                    <li key={f} className="flex items-start gap-2 text-sm text-foreground">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-accent" />
                      {f}
                    </li>
                  ))}
                </ul>
                <LeadFormDialog>
                  <Button
                    size="lg"
                    variant={t.highlight ? "default" : "outline"}
                    className="mt-8 w-full rounded-full font-semibold"
                  >
                    Start with {t.name}
                  </Button>
                </LeadFormDialog>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="px-6 py-20">
        <div className="mx-auto max-w-3xl">
          <Reveal className="mb-8">
            <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">FAQ</p>
            <h2 className="text-pretty font-mono text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Questions shop owners ask
            </h2>
          </Reveal>
          <Accordion type="single" collapsible className="rounded-2xl glass px-6">
            {faqs.map((f, i) => (
              <AccordionItem key={f.q} value={`faq-${i}`}>
                <AccordionTrigger className="text-start text-base font-semibold text-foreground">{f.q}</AccordionTrigger>
                <AccordionContent className="leading-relaxed text-muted-foreground">{f.a}</AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-24 pt-8">
        <div className="mx-auto max-w-4xl rounded-3xl border border-border/50 p-12 text-center">
          <h2 className="text-pretty font-mono text-3xl font-bold tracking-tight text-foreground">
            See it on your own store's questions
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-muted-foreground">
            Send us your hours and a few products. We'll set up a private demo with your real prices, and you decide if
            it's worth it. A human reads every request.
          </p>
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <LeadFormDialog>
              <Button size="lg" className="h-14 rounded-full px-10 text-lg font-bold">
                Request a demo
              </Button>
            </LeadFormDialog>
            <Button asChild variant="outline" size="lg" className="h-14 rounded-full px-8 font-semibold">
              <a href={WHATSAPP_URL} target="_blank" rel="noopener">
                <MessageCircle /> WhatsApp us
              </a>
            </Button>
          </div>
          <p className="mt-6 text-sm text-muted-foreground">
            Prefer a form?{" "}
            <Link href="/contact" className="underline underline-offset-4 hover:text-foreground">
              Use the contact page
            </Link>
            .
          </p>
        </div>
      </section>

      <Footer />
    </main>
  )
}
