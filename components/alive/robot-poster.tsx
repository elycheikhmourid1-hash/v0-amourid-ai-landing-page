export function RobotPoster({ className = "" }: { className?: string }) {
  return (
    <div
      className={`relative flex h-full w-full items-center justify-center ${className}`}
      aria-hidden="true"
    >
      <div className="absolute h-48 w-48 rounded-full bg-fuchsia-500/20 blur-3xl md:h-64 md:w-64" />
      <svg viewBox="0 0 280 340" className="relative h-[86%] w-auto drop-shadow-[0_0_28px_rgba(168,85,247,0.45)]">
        <defs>
          <linearGradient id="rb-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#2a2140" />
            <stop offset="100%" stopColor="#12101c" />
          </linearGradient>
          <linearGradient id="rb-eye" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#a855f7" />
          </linearGradient>
        </defs>
        <ellipse cx="140" cy="318" rx="62" ry="10" fill="rgba(168,85,247,0.18)" />
        <rect x="78" y="168" width="124" height="118" rx="28" fill="url(#rb-body)" stroke="#a855f7" strokeOpacity="0.45" />
        <rect x="104" y="196" width="72" height="10" rx="5" fill="#22d3ee" fillOpacity="0.55" />
        <rect x="104" y="216" width="48" height="8" rx="4" fill="#a855f7" fillOpacity="0.45" />
        <rect x="92" y="78" width="96" height="82" rx="26" fill="url(#rb-body)" stroke="#22d3ee" strokeOpacity="0.4" />
        <circle cx="118" cy="118" r="9" fill="url(#rb-eye)" />
        <circle cx="162" cy="118" r="9" fill="url(#rb-eye)" />
        <circle cx="118" cy="118" r="16" fill="#22d3ee" fillOpacity="0.18" />
        <circle cx="162" cy="118" r="16" fill="#a855f7" fillOpacity="0.18" />
        <rect x="132" y="52" width="16" height="28" rx="8" fill="#1b1730" stroke="#a855f7" strokeOpacity="0.5" />
        <circle cx="140" cy="48" r="7" fill="#22d3ee" />
        <rect x="48" y="184" width="28" height="78" rx="14" fill="#1a1628" stroke="#a855f7" strokeOpacity="0.35" />
        <rect x="204" y="184" width="28" height="78" rx="14" fill="#1a1628" stroke="#22d3ee" strokeOpacity="0.35" />
        <rect x="102" y="282" width="28" height="28" rx="10" fill="#161222" />
        <rect x="150" y="282" width="28" height="28" rx="10" fill="#161222" />
      </svg>
    </div>
  )
}
