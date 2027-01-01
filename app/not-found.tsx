import Link from "next/link"
import { Navbar } from "@/components/navbar"
import { Footer } from "@/components/footer"

export default function NotFound() {
  return (
    <main>
      <Navbar />
      <section className="site-shell pb-20 pt-10">
        <p className="eyebrow">404</p>
        <h1 className="display-title mt-3 text-4xl">This page is not here.</h1>
        <p className="mt-4 max-w-md text-sm text-muted-foreground">The address may have changed. The main desks are still open.</p>
        <Link href="/" className="btn-primary mt-8">
          Back to home
        </Link>
      </section>
      <Footer />
    </main>
  )
}
