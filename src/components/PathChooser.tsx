/**
 * "Mikä tuo sinut rantaan?" – a situation selector (tabs). Content changes only on click, tap or
 * keyboard (no hover preview: this is not a service list). All panels share one grid cell, so the
 * area always has the height of the tallest panel and selecting never moves the page below.
 */
import { useId, useRef, useState, type KeyboardEvent } from 'react'
import { MEMBERSHIP, RENTAL, VISITOR } from '../data/club'
import { Cta } from './ui'
import { GableBullet } from './ui'
import { track } from '../core/analytics'

interface Path {
  id: string
  tab: string
  title: string
  text: string
  points: string[]
  price: { value: string; label: string }
  cta: { to: string; label: string }
}

const PATHS: Path[] = [
  {
    id: 'kokeile',
    tab: 'Haluan kokeilla avantoa',
    title: 'Tule yleiselle saunavuorolle',
    text: 'Ensimmäiselle kerralle et tarvitse jäsenyyttä. Tule yleisen saunavuoron aikana, maksa saunamaksu ja nauti löylyistä ja avannosta muiden uimareiden seurassa.',
    points: ['Vierailijan saunamaksu käteisellä tai tilille', 'Lapsi 5–15 v. aikuisen seurassa 1 €', 'Tulethan saunaan vain terveenä!'],
    price: { value: VISITOR[0].price, label: 'saunamaksu / kerta' },
    cta: { to: '/saunavuorot', label: 'Katso saunavuorot' },
  },
  {
    id: 'vuokraa',
    tab: 'Haluan vuokrata saunan',
    title: 'Oma ilta saunalla ja takkatuvassa',
    text: 'Vuokraa sauna ja takkatupa omalle porukalle yleisten vuorojen ulkopuolella: syntymäpäiville, työporukan saunailtaan tai perheen kanssa löylyihin.',
    points: [`Yksityishenkilöille ${RENTAL[1].price} / 5 tuntia`, `Yhteisöille ${RENTAL[2].price} / 5 tuntia`, 'Takka, keittiönurkkaus ja nuotiopaikka'],
    price: { value: RENTAL[0].price, label: 'jäsenen privaattivuoro / 5 h' },
    cta: { to: '/saunan-vuokraus', label: 'Vuokraushinnat ja varaus' },
  },
  {
    id: 'liity',
    tab: 'Haluan liittyä jäseneksi',
    title: 'Mukaan seuran toimintaan',
    text: 'Seuramme toiminta on vilkasta ja uudet ihmiset ovat tervetulleita mukaan. Jäsenenä saunot yleisillä vuoroilla ja voit vuokrata saunan jäsenhintaan.',
    points: [`Nuori 15–18 v. ja opiskelija ${MEMBERSHIP[1].price} / kausi`, `Lapsi alle 15 v. ${MEMBERSHIP[2].price} / kausi`, 'Kausi 1.9.–31.8.'],
    price: { value: MEMBERSHIP[0].price, label: 'aikuisen jäsenmaksu / kausi' },
    cta: { to: '/jasenyys', label: 'Näin liityt jäseneksi' },
  },
]

export function PathChooser() {
  const [active, setActive] = useState(0)
  const base = useId()
  const tabs = useRef<Array<HTMLButtonElement | null>>([])

  function select(i: number, focus = false) {
    setActive(i)
    track('service_interest', { service: PATHS[i].id })
    if (focus) tabs.current[i]?.focus()
  }

  function onKey(e: KeyboardEvent<HTMLButtonElement>) {
    const last = PATHS.length - 1
    const next = { ArrowRight: active + 1, ArrowDown: active + 1, ArrowLeft: active - 1, ArrowUp: active - 1, Home: 0, End: last }[e.key]
    if (next === undefined) return
    e.preventDefault()
    select((next + PATHS.length) % PATHS.length, true)
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,22rem)_minmax(0,1fr)] lg:gap-10" data-path-chooser="">
      <div role="tablist" aria-label="Mikä tuo sinut rantaan?" aria-orientation="vertical" className="grid gap-2.5">
        {PATHS.map((p, i) => (
          <button
            key={p.id}
            ref={(el) => {
              tabs.current[i] = el
            }}
            id={`${base}-tab-${p.id}`}
            role="tab"
            type="button"
            aria-selected={active === i}
            aria-controls={`${base}-panel-${p.id}`}
            tabIndex={active === i ? 0 : -1}
            onClick={() => select(i)}
            onKeyDown={onKey}
            className={`group flex min-h-14 items-center justify-between gap-3 rounded-md border px-5 py-3.5 text-left font-display text-xl font-semibold transition-colors ${
              active === i ? 'border-ember bg-ember text-white' : 'border-ink/15 bg-white/60 text-ink hover:border-ink/40 hover:bg-white'
            }`}
          >
            <span>{p.tab}</span>
            <span
              aria-hidden="true"
              className={`text-2xl leading-none transition-transform ${active === i ? 'translate-x-0 text-glow-light' : 'text-ink/30 group-hover:translate-x-1'}`}
            >
              →
            </span>
          </button>
        ))}
      </div>
      <div className="grid grid-cols-[minmax(0,1fr)]" data-path-panels="">
        {PATHS.map((p, i) => (
          <div
            key={p.id}
            id={`${base}-panel-${p.id}`}
            role="tabpanel"
            aria-labelledby={`${base}-tab-${p.id}`}
            tabIndex={0}
            inert={active !== i}
            className={`[grid-area:1/1] flex flex-col rounded-md bg-lake p-6 text-paper sm:p-9 ${active === i ? 'visible' : 'invisible'}`}
          >
            <div className="flex flex-wrap items-start justify-between gap-x-8 gap-y-4">
              <h3 className="text-[clamp(1.9rem,3.4vw,2.6rem)] text-paper">{p.title}</h3>
              <p className="text-right">
                <span className="block font-display text-5xl leading-none font-bold text-glow-light">{p.price.value}</span>
                <span className="mt-1 block text-sm text-paper/75">{p.price.label}</span>
              </p>
            </div>
            <p className="mt-4 max-w-2xl text-lg text-paper/90">{p.text}</p>
            <ul className="mt-5 grid gap-2 text-paper/90 sm:grid-cols-2">
              {p.points.map((pt) => (
                <li key={pt} className="flex gap-2.5 [&_svg]:text-glow">
                  <GableBullet />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-7">
              <Cta to={p.cta.to} variant="glow" track={['path_chooser', p.id]}>
                {p.cta.label}
              </Cta>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
