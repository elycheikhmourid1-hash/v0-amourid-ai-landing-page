export function FounderEmblem({ size = 168 }: { size?: number }) {
  return (
    <div
      className="relative mx-auto grid place-items-center"
      style={{ width: size, height: size }}
      aria-hidden="true"
    >
      <div className="absolute inset-3 rounded-full bg-fuchsia-500/25 blur-2xl" />
      <div className="absolute inset-8 rounded-full bg-cyan-400/20 blur-xl" />
      <svg viewBox="0 0 160 160" className="relative h-full w-full">
        <circle cx="80" cy="80" r="62" fill="none" stroke="rgba(232,121,249,0.55)" strokeWidth="1.2" />
        <circle cx="80" cy="80" r="46" fill="none" stroke="rgba(103,232,249,0.45)" strokeWidth="1" />
        <circle cx="80" cy="80" r="18" fill="rgba(34,211,238,0.85)" />
        <circle cx="80" cy="80" r="28" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="1" />
        <path d="M80 18v16M80 126v16M18 80h16M126 80h16" stroke="rgba(232,121,249,0.7)" strokeWidth="1.4" />
      </svg>
    </div>
  )
}
