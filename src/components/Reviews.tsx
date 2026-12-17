/**
 * Google reviews, quoted word for word in their original language, with the true overall rating,
 * the review count and the date the listing was checked (Prompt §6 "Google reviews").
 */
import { Star } from 'lucide-react'
import { ExternalLink } from '../core/media/links'
import { GOOGLE, LINKS } from '../data/club'
import { SectionHeading } from './ui'

function Stars({ n }: { n: number }) {
  return (
    <span className="flex gap-0.5" role="img" aria-label={`${n} / 5 tähteä`}>
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className={`size-4 ${i <= n ? 'fill-glow text-glow' : 'text-ink/25'}`} aria-hidden="true" />
      ))}
    </span>
  )
}

export function Reviews() {
  return (
    <section aria-labelledby="arvostelut" className="bg-paper-2 py-20 sm:py-28">
      <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.4fr)] lg:gap-16">
        <div>
          <SectionHeading id="arvostelut" eyebrow="Kävijöiden sanoin" title="Viihtyisä paikka avantouinnille" />
          <div className="mt-8 flex items-end gap-4">
            <p className="font-display text-7xl leading-none font-bold text-ink">{GOOGLE.rating}</p>
            <div className="pb-1.5">
              <Stars n={4} />
              <p className="mt-1 text-sm text-ink-soft">
                Google-arvio, {GOOGLE.count} arvostelua
                <br />
                tarkistettu {GOOGLE.checked}
              </p>
            </div>
          </div>
          <p className="mt-6 max-w-md text-sm text-ink-soft">
            Arvostelut on poimittu sellaisinaan seuran Google-profiilista, alkuperäisellä kielellään. Mukana ovat kaikki tekstin sisältävät arvostelut.
          </p>
          <p className="mt-4">
            <ExternalLink href={LINKS.googleReviews} className="link font-medium">
              Lue kaikki arvostelut Googlessa
            </ExternalLink>
          </p>
        </div>
        <ul className="grid gap-5">
          {GOOGLE.reviews.map((r) => (
            <li key={r.author} className="relative rounded-md bg-paper p-6 shadow-[0_18px_40px_-30px_rgb(27_18_12/0.55)] sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <Stars n={r.stars} />
                <span className="text-sm font-medium text-ink-soft">Google-arvostelu</span>
              </div>
              <blockquote lang={r.lang} className="mt-4 text-lg leading-relaxed text-ink">
                <p>”{r.text}”</p>
              </blockquote>
              <p className="mt-4 font-display text-lg font-semibold text-pine-deep">{r.author}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
