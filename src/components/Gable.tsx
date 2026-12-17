/**
 * The brand motif: the crossbarless "Λ" of the hand-painted club sign, which is also the gable of
 * the log sauna. Decorative only (aria-hidden).
 */
export function Gable({ className = '', strokeWidth = 3 }: { className?: string; strokeWidth?: number }) {
  return (
    <svg viewBox="0 0 32 22" className={className} aria-hidden="true" focusable="false" fill="none">
      <path d="M2.5 20L16 2.5L29.5 20" stroke="currentColor" strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}

/** Gable + water line: the club mark (also the favicon). */
export function GableWater({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true" focusable="false" fill="none">
      <path d="M13 40L32 13L51 40" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M12 51c4-3.5 8-3.5 12 0s8 3.5 12 0 8-3.5 12 0" stroke="currentColor" strokeOpacity="0.6" strokeWidth="5" strokeLinecap="round" />
    </svg>
  )
}

/**
 * Section divider: a calm line with one gable peak, like the sauna roof against the lake horizon.
 * `tone` sets the colour via currentColor.
 */
export function GableDivider({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 1200 40" preserveAspectRatio="none" className={`block h-6 w-full sm:h-8 ${className}`} aria-hidden="true" focusable="false">
      <path d="M0 40 L540 40 L600 2 L660 40 L1200 40 Z" fill="currentColor" />
    </svg>
  )
}

export function Eyebrow({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`}>
      <Gable className="h-[0.9em] w-[1.3em] text-[color:var(--eyebrow-mark,currentColor)]" strokeWidth={3.5} />
      <span>{children}</span>
    </p>
  )
}
