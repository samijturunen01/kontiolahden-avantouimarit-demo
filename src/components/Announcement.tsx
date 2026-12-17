/**
 * A dated announcement from the club (e.g. holiday hours). Hidden in the browser after its last
 * valid day (Finnish time); the prerendered page shows it, so it must be removed from the data
 * once it has expired.
 */
import { CalendarDays } from 'lucide-react'
import { useSyncExternalStore } from 'react'
import { helsinkiParts } from '../data/open-status'

const noop = () => () => {}

export function Announcement({ until, children, className = '' }: { until: string; children: React.ReactNode; className?: string }) {
  const expired = useSyncExternalStore(
    noop,
    () => {
      const p = helsinkiParts(new Date())
      const today = `${p.year}-${String(p.month).padStart(2, '0')}-${String(p.day).padStart(2, '0')}`
      return today > until
    },
    () => false,
  )
  if (expired) return null
  return (
    <p className={`flex items-start gap-3 rounded-md border-l-4 border-glow bg-white/70 px-4 py-3 text-ink ${className}`} data-announcement={until}>
      <CalendarDays className="mt-0.5 size-5 shrink-0 text-ember" aria-hidden="true" />
      <span>{children}</span>
    </p>
  )
}
