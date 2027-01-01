import { LATEST_SIGNALS } from "@/lib/signals"

export function LatestSignals() {
  return (
    <section data-light="signals" data-guide="signals" className="border-y border-white/10 bg-white/[0.03] py-8">
      <div className="site-shell">
        <p className="eyebrow">Latest signals</p>
        <h2 className="display-title mt-3 text-2xl md:text-3xl">From Sahel Intelligence, Issue #1.</h2>
        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {LATEST_SIGNALS.map((item) => (
            <article key={item.text} className="rounded-2xl border border-white/10 bg-background/40 p-5">
              <p className="font-mono text-xs text-cyan-200">{item.date}</p>
              <p className="mt-3 text-base font-medium leading-snug">{item.text}</p>
              <p className="mt-3 text-xs text-muted-foreground">
                Source:{" "}
                <a href={item.href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">
                  {item.source}
                </a>
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
