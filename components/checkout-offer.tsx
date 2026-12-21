import { Bot, Check, Lock } from "lucide-react"
import { Reveal } from "@/components/reveal"

// Stripe Payment Link (live mode) for the one-time $190 service.
// Set once the link is created in Stripe.
export const CHECKOUT_URL = "https://buy.stripe.com/9B68wId7V8IAfQ1aUy5AQ02"

const included = [
  "Custom automated replies to your customers",
  "Configured for your business and delivered by AICore Digital LLC",
  "One-time payment, no subscription",
]

export function CheckoutOffer() {
  const ready = CHECKOUT_URL.startsWith("https://buy.stripe.com/")
  return (
    <section id="checkout" className="relative px-6 py-24">
      <div className="mx-auto max-w-4xl">
        <Reveal>
          <div className="rounded-2xl glass p-8 sm:p-12 ring-1 ring-primary/30 shadow-2xl shadow-primary/10">
            <div className="grid gap-10 md:grid-cols-[1.4fr_1fr] md:items-center">
              <div>
                <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-accent">
                  Ready-to-order service
                </p>
                <div className="mb-6 flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-primary/30 to-accent-secondary/20 ring-1 ring-primary/30">
                  <Bot className="h-6 w-6 text-primary-foreground" />
                </div>
                <h2 className="text-pretty font-mono text-2xl font-bold tracking-tight text-foreground sm:text-3xl shimmer">
                  AI Customer Support Bot Setup &amp; Integration
                </h2>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
                  Custom automated customer-reply bot built, configured, and delivered by AICore Digital LLC.
                </p>
                <ul className="mt-6 flex flex-col gap-2">
                  {included.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Check className="h-4 w-4 shrink-0 text-accent-secondary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-col items-center rounded-2xl border border-border bg-background/40 p-6 text-center">
                <p className="font-mono text-5xl font-black tracking-tight text-foreground">$190</p>
                <p className="mt-2 text-sm font-medium text-muted-foreground">One-time payment</p>
                {ready ? (
                  <a
                    href={CHECKOUT_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="tactile mt-6 inline-flex h-14 w-full items-center justify-center rounded-full px-8 text-lg font-bold text-white bg-gradient-to-r from-fuchsia-600 via-purple-600 to-cyan-500 hover:from-fuchsia-500 hover:via-purple-500 hover:to-cyan-400 shadow-2xl shadow-purple-600/40"
                  >
                    Pay Now — $190
                  </a>
                ) : null}
                <p className="mt-4 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Lock className="h-3.5 w-3.5" />
                  Secure checkout by Stripe
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
