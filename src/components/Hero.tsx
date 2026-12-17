/**
 * Home hero – full-bleed hybrid: the club's log sauna glowing under the moon (the club's own photo),
 * text in the calm dark area, and three work thumbnails (avanto, summer swim, rental) over the
 * lower edge. Signature moment "Sauna lämpiää": the blue night lifts, the window light blooms and
 * the Λ gable draws itself (CSS, html.intro only, ≤1.5 s). Text and CTAs never move or hide.
 */
import { useEffect } from 'react'
import { Link } from 'react-router'
import { ctaClick } from '../core/media/links'
import { fallbackSrcFor, imageEntry, ResponsiveImage, srcSetFor, type ImageName } from '../core/media/ResponsiveImage'
import { endIntro, hasIntro } from '../core/intro'
import { OpenStatusLine } from './OpenStatus'
import { Cta } from './ui'

const THUMBS: Array<{ name: ImageName; label: string; to: string; alt: string }> = [
  { name: 'thumb-avanto', label: 'Avanto', to: '/saunavuorot', alt: '' },
  { name: 'thumb-kesa', label: 'Kesäuinti', to: '/saunavuorot#kausi-kesa', alt: '' },
  { name: 'thumb-talvisauna', label: 'Saunan vuokraus', to: '/saunan-vuokraus', alt: '' },
]

function HeroPicture() {
  const desktop = imageEntry('hero-sauna-kuutamo')!
  return (
    <picture className="absolute inset-x-0 top-0 h-[60%] md:inset-0 md:h-auto">
      {/* Phone: an art-directed crop of the same photo in the top 60 % of the hero, drawn ~1.4× the screen width. */}
      <source media="(max-width: 47.99rem)" type="image/webp" srcSet={srcSetFor('hero-sauna-kuutamo-phone')} sizes="140vw" />
      <source type="image/webp" srcSet={srcSetFor('hero-sauna-kuutamo')} sizes="100vw" />
      <img
        src={fallbackSrcFor('hero-sauna-kuutamo')}
        alt="Kontiolahden Avantouimarien hirsinen avantosauna valaistuna kuutamoyönä männikön keskellä"
        width={desktop.width}
        height={desktop.height}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="size-full object-cover object-[50%_40%] md:object-[60%_55%]"
      />
    </picture>
  )
}

export function Hero() {
  useEffect(() => {
    if (!hasIntro()) return
    const t = window.setTimeout(endIntro, 1600)
    return () => window.clearTimeout(t)
  }, [])

  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-lake text-paper" data-hero="">
      <HeroPicture />
      {/* Decorative layers of the signature moment */}
      <div className="hero-night pointer-events-none absolute inset-x-0 top-0 h-[60%] md:inset-0 md:h-auto" aria-hidden="true" />
      <div
        className="hero-glow pointer-events-none absolute top-[6%] left-[12%] aspect-square w-[62%] md:top-[18%] md:left-[44%] md:w-[30%]"
        aria-hidden="true"
      />
      {/* Scrim: lake-blue from the text side (left on desktop, bottom on phones) */}
      <div
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(10_25_57)_0%,rgb(10_25_57)_40%,rgb(10_25_57/0.8)_52%,rgb(10_25_57/0.3)_68%,rgb(10_25_57/0.15)_100%)] md:bg-[linear-gradient(to_right,rgb(10_25_57/0.92)_0%,rgb(10_25_57/0.78)_34%,rgb(10_25_57/0.15)_62%,transparent_80%)]"
        aria-hidden="true"
      />
      <div className="container-x relative grid min-h-[calc(100svh-var(--header-offset))] content-end gap-5 pt-24 pb-5 sm:gap-7 sm:pb-6 md:min-h-[min(calc(100svh-var(--header-offset)),58rem)] md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:content-center md:items-end md:pt-14 md:pb-10">
        <div className="max-w-[40rem]">
          <svg viewBox="0 0 120 40" className="hero-gable mb-2 h-6 w-[4.5rem] sm:mb-3 sm:h-7 sm:w-[5.25rem] text-glow md:h-9 md:w-[6.75rem]" aria-hidden="true" focusable="false" fill="none">
            <path d="M4 37L60 4L116 37" pathLength={1} stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <p className="eyebrow text-[0.82rem] text-glow-light sm:text-base">Kontiolahden Avantouimarit ry · vuodesta 1998</p>
          <h1 id="hero-title" className="mt-3 text-[clamp(2.15rem,min(6.6vw,10.5svh),5.6rem)] leading-[0.98] text-paper">
            Avantouintia ja löylyjä Höytiäisen rannalla
          </h1>
          <p className="mt-4 max-w-[34rem] text-[1.06rem] leading-relaxed text-paper/90 sm:text-xl">
            Hirsinen avantosaunamme Kontioniemessä lämpiää talvella kolmena iltana viikossa ja kesälläkin tiistaisin. <span className="hidden sm:inline">Tule kokeilemaan, liity jäseneksi tai vuokraa sauna omalle porukalle.</span>
          </p>
          <div className="mt-5 flex flex-wrap gap-2.5 sm:mt-6 sm:gap-3 [&>a]:flex-1 [&>a]:px-3 sm:[&>a]:flex-none sm:[&>a]:px-5">
            <Cta to="/yhteystiedot?aihe=vuokraus#lomake" variant="glow" track={['hero', 'varaa_sauna']}>
              Varaa sauna
            </Cta>
            <Cta to="/saunavuorot" variant="ghost-light" arrow={false} track={['hero', 'saunavuorot']}>
              <span className="sm:hidden">Saunavuorot</span>
              <span className="hidden sm:inline">Katso saunavuorot</span>
            </Cta>
          </div>
          <OpenStatusLine className="mt-4 text-[1.02rem] sm:mt-5 font-medium text-paper" />
        </div>
        <ul className="grid grid-cols-3 gap-2.5 md:gap-3 md:self-end md:justify-self-end md:pl-6" aria-label="Tutustu">
          {THUMBS.map((t) => (
            <li key={t.name}>
              <Link
                to={t.to}
                onClick={ctaClick('hero_thumb', t.name)}
                className="group block overflow-hidden rounded-md bg-lake-2 ring-2 ring-paper/70 transition hover:ring-glow focus-visible:ring-glow"
              >
                <span className="relative block aspect-[16/10] overflow-hidden sm:aspect-[4/3]">
                  <ResponsiveImage
                    name={t.name}
                    alt={t.alt}
                    fill
                    sizes="(min-width: 1280px) 12rem, (min-width: 768px) 14vw, 30vw"
                    imgClassName="size-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </span>
                <span className="block bg-lake/90 px-2.5 py-1.5 font-display text-[0.95rem] font-semibold text-paper sm:text-base">{t.label}</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
