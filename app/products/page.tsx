import type { Metadata } from "next"
import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"
import { ROBOTICS_2D_URL, ROBOTICS_3D_URL } from "@/components/robotics-ops"

export const metadata: Metadata = {
  title: "Products",
  description:
    "AICore Digital is a software product company. Robotics Ops, Mawid, Marchés Monitor, Tadqiq, and Smart Contact. The system flags and drafts; a human always decides, with an audit log.",
}

type ProductStatus = "Demo" | "Early stage"

type ProductLink = {
  href: string
  label: string
  external?: boolean
}

type Product = {
  name: string
  description: string
  status: ProductStatus
  links: ProductLink[]
}

const products: Product[] = [
  {
    name: "AICore Robotics Ops",
    description: "Human-supervised robot operations console for telecom and satellite stations.",
    status: "Demo",
    links: [
      { href: "/robotics", label: "View demo" },
      { href: ROBOTICS_2D_URL, label: "View demo · 2D", external: true },
      { href: ROBOTICS_3D_URL, label: "View demo · 3D", external: true },
    ],
  },
  {
    name: "Mawid",
    description: "Clinic appointment system.",
    status: "Early stage",
    links: [],
  },
  {
    name: "Marchés Monitor",
    description: "Procurement-notice monitor for marchespublics.gov.mr.",
    status: "Demo",
    links: [
      {
        href: "https://elycheikhmourid1-hash.github.io/marches/",
        label: "View demo",
        external: true,
      },
    ],
  },
  {
    name: "Tadqiq",
    description: "Supervised loan-file and KYC review.",
    status: "Demo",
    links: [
      {
        href: "https://elycheikhmourid1-hash.github.io/tadqiq/",
        label: "View demo",
        external: true,
      },
    ],
  },
  {
    name: "Smart Contact",
    description: "Lead intake with human review.",
    status: "Demo",
    links: [{ href: "/contact", label: "View demo" }],
  },
]

function StatusBadge({ status }: { status: ProductStatus }) {
  const demo = status === "Demo"
  return (
    <span
      className={
        demo
          ? "inline-flex shrink-0 items-center rounded-full border border-cyan-400/60 bg-cyan-400/10 px-3 py-1 text-xs font-bold tracking-wide text-cyan-200"
          : "inline-flex shrink-0 items-center rounded-full border border-amber-400/70 bg-amber-400/15 px-3 py-1 text-xs font-bold tracking-wide text-amber-200"
      }
    >
      {status}
    </span>
  )
}

function ProductLinkItem({ link }: { link: ProductLink }) {
  const className =
    "text-sm font-medium text-foreground underline underline-offset-4 hover:text-primary"
  if (link.external) {
    return (
      <a href={link.href} target="_blank" rel="noopener noreferrer" className={className}>
        {link.label}
      </a>
    )
  }
  return (
    <Link href={link.href} className={className}>
      {link.label}
    </Link>
  )
}

export default function ProductsPage() {
  return (
    <main>
      <Navbar />
      <section className="px-5 pb-20 pt-8">
        <div className="site-shell">
          <div className="mb-10 max-w-2xl">
            <p className="eyebrow">Products</p>
            <h1 className="display-title mt-3 text-4xl">Tools a person reviews.</h1>
            <p className="mt-4 text-base leading-relaxed text-muted-foreground">
              Each product flags and drafts. A human decides.
            </p>
          </div>

          <div className="mb-10 grid gap-4 md:grid-cols-2">
            {[
              ["ProofLayer", "https://prooflayer.apps.grok.bot", "/products/prooflayer.png"],
              ["Nouakchott Direct", "https://nouakchott-direct.apps.grok.bot", "/products/nouakchott.png"],
              ["ShelfCheck", "https://shelfcheck-va.vercel.app", "/products/shelfcheck.png"],
              ["ConsensusGuard", "https://consensusguard.vercel.app", "/products/consensusguard.png"],
              ["BioNeMo lab planner", "https://bionemo-lab-planner.vercel.app", "/products/bionemo.png"],
            ].map(([name, href, image]) => (
              <a key={href} href={href} target="_blank" rel="noopener noreferrer" className="overflow-hidden rounded-2xl border border-slate-300 bg-white">
                <img src={image} alt="" className="h-40 w-full object-cover object-top" />
                <span className="block p-4 font-medium">{name}</span>
              </a>
            ))}
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {products.map((product) => (
              <article key={product.name} className="flex h-full flex-col rounded-2xl glass p-8">
                <div className="mb-4 flex items-start justify-between gap-4">
                  <h2 className="font-mono text-xl font-bold text-foreground">{product.name}</h2>
                  <StatusBadge status={product.status} />
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{product.description}</p>
                {product.links.length > 0 && (
                  <div className="mt-6 flex flex-col items-start gap-2">
                    {product.links.map((link) => (
                      <ProductLinkItem key={link.href} link={link} />
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>
        </div>
      </section>
      <Footer />
    </main>
  )
}
