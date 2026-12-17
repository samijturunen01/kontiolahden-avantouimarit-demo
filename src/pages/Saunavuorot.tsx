import { HeartPulse, ShowerHead, Wallet, Waves } from 'lucide-react'
import { Announcement } from '../components/Announcement'
import { OpenStatusLine } from '../components/OpenStatus'
import { SeasonHours } from '../components/SeasonHours'
import { Band, Cta, FaqList, PriceList, SectionHeading } from '../components/ui'
import { ExternalLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { LINKS, VISITOR } from '../data/club'
import { VISIT_FAQ } from '../data/faq'

const STEPS = [
  {
    icon: Waves,
    title: 'Tule saunavuoron aikana',
    text: 'Yleisille vuoroille voi tulla ilman jäsenyyttä. Katso kauden ajat yltä ja tule rannalle Järvenlaskuntielle.',
  },
  {
    icon: Wallet,
    title: 'Maksa saunamaksu',
    text: 'Vierailija maksaa 6 €, lapsi 5–15 v. aikuisen seurassa 1 €. Maksu käteisellä saunalla tai tilille – tilinumero on eteisen seinällä.',
  },
  {
    icon: ShowerHead,
    title: 'Löylyt, avanto ja suihku',
    text: 'Vuorottele löylyjen ja uinnin välillä omaan tahtiisi. Suihku yleisillä vuoroilla maksaa 2 € henkilöltä, myös jäseniltä.',
  },
  {
    icon: HeartPulse,
    title: 'Tule vain terveenä',
    text: 'Tulethan saunaan vain terveenä! Näin pidämme huolta toisistamme ja yhteisestä saunasta.',
  },
]

export function Saunavuorot() {
  return (
    <>
      <Band
        image="band-saunavuorot"
        phoneImage="band-saunavuorot-phone"
        alt="Uimalaituri ja jäinen ranta Höytiäisellä talvella, koivun runko etualalla."
        focus={{ desktop: '50% 60%', phone: '50% 60%' }}
        eyebrow="Avantouinti"
        title="Saunavuorot"
        lead="Sauna lämmin talvella kolmena iltana viikossa ja kesälläkin tiistaisin. Vierailijat ovat tervetulleita."
        actions={
          <>
            <OpenStatusLine className="basis-full font-semibold text-paper" />
          </>
        }
      />

      <section aria-labelledby="kaudet" className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading id="kaudet" eyebrow="Yleiset saunavuorot" title="Saunavuorot kausittain" lead="Uintikausi on talvella loka–toukokuussa ja kesällä kesä–syyskuussa. Juhlapyhien poikkeuksista kerromme Facebookissa." />
          <div className="mt-10">
            <SeasonHours />
          </div>
          <div className="mt-6 grid gap-3 lg:grid-cols-2">
            <Announcement until="2026-12-24">
              <strong>Jouluaattona 24.12.</strong> sauna on lämmin klo 13–15. Muuten vuodenvaihteessa ovat normaalit saunavuorot.
            </Announcement>
            <p className="rounded-md bg-white/70 px-4 py-3 text-ink-soft">
              Poikkeukset ja ajankohtaiset kuulumiset:{' '}
              <ExternalLink href={LINKS.facebook} className="link font-medium">
                seuran Facebook-sivu
              </ExternalLink>
            </p>
          </div>
        </div>
      </section>

      <section aria-labelledby="ensikerta" className="bg-ice-50 py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <SectionHeading id="ensikerta" eyebrow="Ensimmäistä kertaa?" title="Näin pääset avantoon" />
            <ol className="mt-8 grid gap-4 sm:grid-cols-2">
              {STEPS.map((s, i) => (
                <li key={s.title} className="rounded-md bg-white p-6">
                  <div className="flex items-center gap-3">
                    <span className="grid size-10 place-items-center rounded-full bg-lake font-display text-lg font-bold text-glow-light">{i + 1}</span>
                    <s.icon className="size-5 text-ice-deep" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-2xl text-ink">{s.title}</h3>
                  <p className="mt-2 text-ink-soft">{s.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:pt-24">
            <div className="reveal-img relative aspect-[16/10] overflow-hidden rounded-md bg-lake-2">
              <ResponsiveImage name="avantoportaat" alt="Avannon portaat ja kaiteet, avannon reunalla tonttulakki joulun aikaan." fill sizes="(min-width: 1024px) 30rem, calc(100vw - 2.5rem)" imgClassName="size-full object-cover" />
            </div>
            <div className="mt-6 rounded-md bg-lake p-6 text-paper">
              <h3 className="text-2xl text-paper">Kävijämaksut</h3>
              <PriceList rows={VISITOR} tone="dark" className="mt-2" />
              <p className="mt-3 text-sm text-paper/75">Yksittäismaksut käteisellä saunalla tai suoraan tilille. Tilinumero on saunan eteisen seinällä.</p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="ukk" className="py-16 sm:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div>
            <SectionHeading id="ukk" eyebrow="Kysyttyä" title="Usein kysyttyä saunavuoroista" />
            <div className="mt-8 rounded-md bg-paper-2 p-6">
              <p className="font-display text-2xl font-bold text-ink">Käytkö avannossa usein?</p>
              <p className="mt-2 text-ink-soft">Jäsenenä saunot yleisillä vuoroilla ja saat saunan vuokralle jäsenhintaan. Aikuisen jäsenmaksu on 80 € kaudelta.</p>
              <div className="mt-5">
                <Cta to="/jasenyys" variant="primary" track={['saunavuorot', 'jasenyys']}>
                  Liity jäseneksi
                </Cta>
              </div>
            </div>
          </div>
          <FaqList items={VISIT_FAQ} />
        </div>
      </section>
    </>
  )
}
