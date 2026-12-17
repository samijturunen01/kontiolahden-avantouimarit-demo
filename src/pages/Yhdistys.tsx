import { ChevronDown } from 'lucide-react'
import { Band, Cta, SectionHeading } from '../components/ui'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { BOARD, FOUNDED, RULES } from '../data/club'

export function Yhdistys() {
  return (
    <>
      <Band
        image="band-yhdistys"
        phoneImage="band-yhdistys-phone"
        alt="Keväinen ranta portaineen ja köysikaiteineen, rannalla ihmisiä."
        focus={{ desktop: '50% 60%', phone: '45% 60%' }}
        eyebrow={`Vuodesta ${FOUNDED}`}
        title="Yhdistys"
        lead="Kontiolahden Avantouimarit ry edistää ja ylläpitää avantouintiharrastusta Kontiolahdella ja lähiympäristössä."
        actions={
          <Cta to="/jasenyys" variant="glow" track={['band_yhdistys', 'jasenyys']}>
            Liity jäseneksi
          </Cta>
        }
      />

      <section aria-labelledby="historia" className="py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="historia" eyebrow="Seura" title="Avantouintia Höytiäisen rannalla" />
            <div className="prose-club mt-6 text-lg text-ink-soft">
              <p>
                Kontiolahden Avantouimarit ry on aloittanut toimintansa vuonna {FOUNDED}. Avantosaunamme sijaitsee Höytiäisen luonnonkauniissa maisemissa
                Kontioniemessä, Järvenlaskuntien varrella.
              </p>
              <p>
                Sääntöjensä mukaan yhdistys ylläpitää avantouintipaikkaa, järjestää avantouintitilaisuuksia sekä esitelmä-, opetus- ja kerhotilaisuuksia.
                Saunalla järjestetään erilaisia tapahtumia, joista ilmoitetaan erikseen.
              </p>
              <p>
                Saunaa ja rantaa pidetään kunnossa yhdessä: keväisin talkoillaan sauna kesäkuntoon. Meillä kotona -lehti listasi saunamme viiden parhaan joukkoon
                Saunamimmien saunakierroksesta kertoneessa jutussaan.
              </p>
            </div>
          </div>
          <figure>
            <div className="reveal-img relative aspect-[4/3] overflow-hidden rounded-md">
              <ResponsiveImage name="kyltti" alt="Seuran käsin maalattu puukyltti Kontiolahden Avantouimarit ry saunan hirsiseinällä, alla pelastusrengas." fill sizes="(min-width: 1024px) 36rem, calc(100vw - 2.5rem)" imgClassName="size-full object-cover" />
            </div>
            <figcaption className="mt-2 text-sm text-ink-soft">Seuran kyltti avantosaunan seinällä.</figcaption>
          </figure>
        </div>
      </section>

      <section aria-labelledby="hallitus" className="bg-paper-2 py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading id="hallitus" eyebrow={`Kausi ${BOARD.term}`} title="Hallitus" lead="Yhdistyksen asioita hoitaa vuosikokouksen valitsema hallitus." />
          <div className="mt-10 grid gap-5 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)_minmax(0,1fr)]">
            <div className="rounded-md bg-lake p-6 text-paper">
              <p className="text-sm font-semibold tracking-wide text-glow-light uppercase">{BOARD.chair.role}</p>
              <p className="mt-2 font-display text-3xl font-bold">{BOARD.chair.name}</p>
            </div>
            <div className="rounded-md bg-white p-6">
              <h3 className="text-2xl text-ink">Varsinaiset jäsenet</h3>
              <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
                {BOARD.members.map((m) => (
                  <li key={m.name}>
                    <span className="font-semibold text-ink">{m.name}</span>
                    {m.role && <span className="block text-sm text-ink-soft">{m.role}</span>}
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md bg-white p-6">
              <h3 className="text-2xl text-ink">Varajäsenet</h3>
              <ul className="mt-3 grid gap-1.5">
                {BOARD.deputies.map((m) => (
                  <li key={m.name}>
                    <span className="font-semibold text-ink">{m.name}</span>
                    {m.role && <span className="text-sm text-ink-soft"> · {m.role}</span>}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="saannot" className="py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] lg:gap-16">
          <div>
            <SectionHeading id="saannot" eyebrow="Patentti- ja rekisterihallitus, yhdistysrekisteri" title="Yhdistyksen säännöt" lead="Säännöt kokonaisuudessaan. Avaa kohta lukeaksesi." />
          </div>
          <div className="divide-y divide-ink/12 border-y border-ink/12">
            {RULES.map((r) => (
              <details key={r.n} className="group">
                <summary className="flex min-h-12 list-none items-center justify-between gap-4 py-3.5 font-display text-xl font-semibold text-ink [&::-webkit-details-marker]:hidden">
                  <span>
                    <span className="mr-2 text-ember">{r.n}.</span>
                    {r.title}
                  </span>
                  <ChevronDown className="size-5 shrink-0 text-ember transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <div className="prose-club max-w-3xl pb-5 text-ink-soft">
                  {r.body.map((p) => (
                    <p key={p.slice(0, 40)}>{p}</p>
                  ))}
                </div>
              </details>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
