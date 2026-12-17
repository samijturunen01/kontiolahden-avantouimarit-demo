/**
 * Small shared building blocks: CTA links, price rows, FAQ, section heading, the subpage band.
 */
import { ArrowRight, ChevronDown } from 'lucide-react'
import type { ReactNode } from 'react'
import { Link } from 'react-router'
import { ctaClick } from '../core/media/links'
import { PageBand, type PageBandProps } from '../core/media/PageBand'
import type { PriceRow } from '../data/club'
import type { Faq } from '../data/faq'
import { Eyebrow, Gable } from './Gable'

type CtaProps = {
  to: string
  children: ReactNode
  variant?: 'primary' | 'glow' | 'ghost' | 'ghost-light'
  track?: [location: string, label: string]
  className?: string
  arrow?: boolean
}

/** Internal CTA link styled as a button. */
export function Cta({ to, children, variant = 'primary', track, className = '', arrow = true }: CtaProps) {
  return (
    <Link to={to} className={`btn btn-${variant} ${className}`} onClick={track ? ctaClick(track[0], track[1]) : undefined}>
      <span>{children}</span>
      {arrow && <ArrowRight className="size-[1.1em]" aria-hidden="true" />}
    </Link>
  )
}

export function SectionHeading({
  eyebrow,
  title,
  lead,
  id,
  tone = 'light',
  className = '',
}: {
  eyebrow?: ReactNode
  title: ReactNode
  lead?: ReactNode
  id?: string
  tone?: 'light' | 'dark'
  className?: string
}) {
  const dark = tone === 'dark'
  return (
    <div className={`max-w-3xl ${className}`}>
      {eyebrow && <Eyebrow className={dark ? 'text-glow-light [--eyebrow-mark:var(--color-glow)]' : 'text-pine-deep [--eyebrow-mark:var(--color-ember)]'}>{eyebrow}</Eyebrow>}
      <h2 id={id} className={`mt-3 text-[clamp(2.1rem,4.6vw,3.6rem)] ${dark ? 'text-paper' : 'text-ink'}`}>
        {title}
      </h2>
      {lead && <p className={`mt-4 text-lg sm:text-xl ${dark ? 'text-paper/85' : 'text-ink-soft'}`}>{lead}</p>}
    </div>
  )
}

export function PriceList({ rows, tone = 'light', className = '' }: { rows: readonly PriceRow[]; tone?: 'light' | 'dark'; className?: string }) {
  const dark = tone === 'dark'
  return (
    <dl className={`divide-y ${dark ? 'divide-white/15' : 'divide-ink/12'} ${className}`}>
      {rows.map((r) => (
        <div key={r.label + r.price} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-3.5">
          <dt className={dark ? 'text-paper' : 'text-ink'}>
            {r.label}
            {r.detail && <span className={`block text-sm ${dark ? 'text-paper/70' : 'text-ink-soft'}`}>{r.detail}</span>}
          </dt>
          <dd className={`font-display text-2xl font-bold whitespace-nowrap ${dark ? 'text-glow-light' : 'text-ember'}`}>{r.price}</dd>
        </div>
      ))}
    </dl>
  )
}

export function FaqList({ items, className = '' }: { items: readonly Faq[]; className?: string }) {
  return (
    <div className={`divide-y divide-ink/12 border-y border-ink/12 ${className}`}>
      {items.map((f) => (
        <details key={f.question} className="group py-1">
          <summary className="flex min-h-12 list-none items-center justify-between gap-4 py-3 font-display text-xl font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <span>{f.question}</span>
            <ChevronDown className="size-5 shrink-0 text-ember transition-transform group-open:rotate-180" aria-hidden="true" />
          </summary>
          <p className="max-w-3xl pb-4 text-ink-soft">{f.answer}</p>
        </details>
      ))}
    </div>
  )
}

/** Brand defaults for every subpage band: lake scrim, glow eyebrow, gable cut into the bottom edge. */
export function Band(props: PageBandProps) {
  return (
    <PageBand
      scrim="start"
      scrimStrength={0.78}
      motif={<BandMotif />}
      motifPlacement="bottom-edge"
      className="[--band-bg:var(--color-lake)] [--band-scrim-color:var(--color-lake)] [--band-motif-color:var(--color-paper)] [--band-content-max:76rem] [--band-pad-x:clamp(1.25rem,4vw,2.5rem)] [--band-pad-y:clamp(1.75rem,6svh,3.5rem)] [--band-text-max:44rem]"
      classNames={{
        eyebrow: 'eyebrow text-glow-light',
        title: 'text-[clamp(2.3rem,6vw,4.4rem)] text-paper',
        lead: 'max-w-2xl text-lg text-paper/90 sm:text-xl',
        actions: 'pt-1',
      }}
      breadcrumbs={{ className: 'text-sm text-paper/80', linkClassName: 'underline underline-offset-4 hover:text-paper' }}
      {...props}
    />
  )
}

/** Static band motif: the sauna's gable cut into the band's bottom edge, off-centre like the sign's Λ. */
function BandMotif() {
  return (
    <svg viewBox="0 0 1440 34" preserveAspectRatio="none" height="34" focusable="false">
      <path d="M0 34 L0 26 L1010 26 L1050 0 L1090 26 L1440 26 L1440 34 Z" fill="currentColor" />
    </svg>
  )
}

export function GableBullet() {
  return <Gable className="mt-[0.45em] h-[0.7em] w-[1em] shrink-0 text-ember" strokeWidth={4} />
}
