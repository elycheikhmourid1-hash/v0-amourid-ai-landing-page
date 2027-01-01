export function RobotPoster({ className = "" }: { className?: string }) {
  return (
    <div className={`relative flex h-full w-full items-center justify-center ${className}`} aria-hidden="true">
      <div className="absolute h-40 w-40 rounded-full bg-fuchsia-500/25 blur-3xl md:h-56 md:w-56" />
      <svg viewBox="0 0 280 360" className="relative h-[90%] w-auto drop-shadow-[0_0_28px_rgba(168,85,247,0.45)]">
        <defs>
          <linearGradient id="rb-armor" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3a3350" />
            <stop offset="100%" stopColor="#14111d" />
          </linearGradient>
          <linearGradient id="rb-visor" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#22d3ee" />
            <stop offset="100%" stopColor="#e879f9" />
          </linearGradient>
        </defs>
        <ellipse cx="140" cy="338" rx="70" ry="10" fill="rgba(168,85,247,0.2)" />
        <rect x="108" y="292" width="22" height="38" rx="8" fill="#1a1626" />
        <rect x="150" y="292" width="22" height="38" rx="8" fill="#1a1626" />
        <rect x="112" y="248" width="18" height="48" rx="8" fill="url(#rb-armor)" />
        <rect x="150" y="248" width="18" height="48" rx="8" fill="url(#rb-armor)" />
        <rect x="96" y="168" width="88" height="86" rx="22" fill="url(#rb-armor)" stroke="#a855f7" strokeOpacity="0.4" />
        <circle cx="140" cy="208" r="12" fill="#22d3ee" />
        <circle cx="140" cy="208" r="18" fill="none" stroke="#e879f9" strokeOpacity="0.7" />
        <rect x="104" y="78" width="72" height="78" rx="28" fill="url(#rb-armor)" stroke="#22d3ee" strokeOpacity="0.35" />
        <rect x="112" y="108" width="56" height="16" rx="6" fill="#07060c" />
        <rect x="118" y="113" width="8" height="6" rx="1" fill="url(#rb-visor)" />
        <rect x="130" y="113" width="8" height="6" rx="1" fill="#e879f9" />
        <rect x="142" y="113" width="8" height="6" rx="1" fill="#22d3ee" />
        <rect x="154" y="113" width="8" height="6" rx="1" fill="#e879f9" />
        <rect x="134" y="58" width="12" height="22" rx="6" fill="#1b1730" />
        <circle cx="140" cy="54" r="6" fill="#22d3ee" />
        <rect x="62" y="176" width="28" height="78" rx="14" fill="#1a1628" />
        <rect x="190" y="176" width="28" height="78" rx="14" fill="#1a1628" />
      </svg>
    </div>
  )
}
