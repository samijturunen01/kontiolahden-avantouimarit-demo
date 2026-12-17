import { Mail } from 'lucide-react'
import { Announcement } from '../components/Announcement'
import { GableDivider } from '../components/Gable'
import { Gallery, type GalleryItem } from '../components/Gallery'
import { Hero } from '../components/Hero'
import { OpenStatusLine } from '../components/OpenStatus'
import { PathChooser } from '../components/PathChooser'
import { Reviews } from '../components/Reviews'
import { SeasonHours } from '../components/SeasonHours'
import { Cta, GableBullet, SectionHeading } from '../components/ui'
import { EmailLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { FOUNDED, RENTAL, VISITOR } from '../data/club'

const GALLERY: GalleryItem[] = [
  { name: 'revontulet', alt: 'Vihreät revontulet loimuavat Höytiäisen yllä yöllä.', caption: 'Revontulet Höytiäisen yllä' },
  { name: 'laituri-huurre', alt: 'Huurteinen uimalaituri johtaa jäiselle järvelle.', caption: 'Huurteinen laituri' },
  { name: 'tyyni-jarvi', alt: 'Tyyni järvi ja kivetyt aallonmurtajat kirkkaana kesäpäivänä.', caption: 'Tyyni kesäpäivä' },
  { name: 'iltarusko', alt: 'Oranssi iltarusko värjää taivaan ja järven rannan puiden takana.', caption: 'Iltarusko rannalla' },
  { name: 'jaavallit', alt: 'Jäävallit kasautuneet rantakiville aurinkoisena talvipäivänä.', caption: 'Jäävallit rannalla' },
  { name: 'sauna-kesa', alt: 'Keltainen hirsisauna punaisella katolla kesällä mäntyjen keskellä.', caption: 'Sauna kesällä' },
  { name: 'ilta-aurinko', alt: 'Ilta-aurinko siivilöityy männikön läpi järvelle.', caption: 'Ilta-aurinko männikössä' },
  { name: 'kesaranta', alt: 'Uimalaiturin kaide ja kivetty aallonmurtaja kirkkaana kesäpäivänä, rannalla koivuja.', caption: 'Kesäranta ja laituri' },
]

export function Home() {
  return (
    <>
      <Hero />

      {/* 1. Choose your path */}
      <section aria-labelledby="polut" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading
            id="polut"
            eyebrow="Tervetuloa mukaan"
            title="Mikä tuo sinut rantaan?"
            lead="Uudet ihmiset ovat aina tervetulleita. Valitse, mitä olet tulossa tekemään, niin näet hinnan ja seuraavan askeleen."
          />
          <div className="mt-10">
            <PathChooser />
          </div>
        </div>
      </section>

      {/* 2. Hours */}
      <section aria-labelledby="vuorot" className="relative bg-ice-50 pt-20 pb-20 sm:pt-28 sm:pb-24">
        <GableDivider className="absolute inset-x-0 -top-px rotate-180 text-paper" />
        <div className="container-x">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="vuorot"
              eyebrow="Saunavuorot"
              title="Sauna lämmin ympäri vuoden"
              lead="Yleiset saunavuorot vaihtelevat vuodenajan mukaan. Talvella löylyt odottavat kolmena iltana viikossa, kesälläkin tiistaisin."
            />
            <OpenStatusLine tone="dark" className="rounded-full bg-white px-4 py-2 font-semibold text-ink shadow-sm" />
          </div>
          <div className="mt-10">
            <SeasonHours />
          </div>
          <div className="mt-6 grid gap-3 lg:grid-cols-2">
            <Announcement until="2026-12-24">
              <strong>Jouluaattona 24.12.</strong> sauna on lämmin klo 13–15. Muuten vuodenvaihteessa ovat normaalit saunavuorot.
            </Announcement>
            <p className="flex items-center rounded-md bg-ember px-4 py-3 font-display text-xl font-bold tracking-wide text-white">Tulethan saunaan vain terveenä!</p>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Cta to="/saunavuorot" variant="primary" track={['home_hours', 'saunavuorot']}>
              Saunavuorot ja ohjeet
            </Cta>
            <p className="text-ink-soft">
              Vierailijan saunamaksu <strong className="text-ink">{VISITOR[0].price}</strong>, lapsi aikuisen seurassa <strong className="text-ink">{VISITOR[1].price}</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* 3. Story */}
      <section aria-labelledby="tarina" className="py-20 sm:py-28">
        <div className="container-x grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-20">
          <div className="relative order-2 lg:order-1">
            <div className="reveal-img relative aspect-[4/3] overflow-hidden rounded-md bg-lake-2">
              <ResponsiveImage name="avanto" alt="Avanto auki jäätyneellä Höytiäisellä pakkasaamuna, taustalla lumiset aallonmurtajat." fill sizes="(min-width: 1024px) 38rem, calc(100vw - 2.5rem)" imgClassName="size-full object-cover" />
            </div>
            <figure className="absolute -right-2 -bottom-10 w-[46%] rotate-[2deg] rounded-md bg-paper p-2 shadow-[0_24px_50px_-24px_rgb(27_18_12/0.6)] sm:-right-6">
              <div className="relative aspect-[4/3] overflow-hidden rounded-sm">
                <ResponsiveImage name="kyltti" alt="Seuran käsin maalattu puukyltti Kontiolahden Avantouimarit ry saunan hirsiseinällä, alla pelastusrengas." fill sizes="(min-width: 1024px) 18rem, 46vw" imgClassName="size-full object-cover object-top" />
              </div>
              <figcaption className="px-1 pt-1.5 text-xs text-ink-soft">Seuran kyltti saunan seinällä</figcaption>
            </figure>
          </div>
          <div className="order-1 lg:order-2">
            <SectionHeading id="tarina" eyebrow={`Vuodesta ${FOUNDED}`} title="Seura, joka pitää avannon auki" />
            <div className="prose-club mt-6 text-lg text-ink-soft">
              <p>
                Kontiolahden Avantouimarit ry on aloittanut toimintansa vuonna {FOUNDED}. Avantosaunamme sijaitsee Höytiäisen luonnonkauniissa maisemissa
                Kontioniemessä, ja seura ylläpitää rannassa avantouintipaikkaa.
              </p>
              <p>
                Seuramme toiminta on vilkasta, ja saunaa ja rantaa hoidetaan yhdessä talkoilla. Uudet ihmiset ovat tervetulleita mukaan – niin ensimmäistä kertaa
                avantoon uskaltautuvat kuin konkarit.
              </p>
            </div>
            <dl className="mt-10 grid grid-cols-2 gap-6 border-t border-ink/12 pt-8 sm:grid-cols-3">
              <div>
                <dt className="text-sm text-ink-soft">Perustettu</dt>
                <dd className="font-display text-5xl font-bold text-ink">{FOUNDED}</dd>
              </div>
              <div>
                <dt className="text-sm text-ink-soft">Saunavuoroja talvella</dt>
                <dd className="font-display text-5xl font-bold text-ink">
                  3<span className="text-2xl"> iltaa / vko</span>
                </dd>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <dt className="text-sm text-ink-soft">Meillä kotona -lehti</dt>
                <dd className="font-display text-2xl leading-tight font-bold text-ink">Viiden parhaan joukossa saunakierroksella</dd>
              </div>
            </dl>
            <div className="mt-8">
              <Cta to="/yhdistys" variant="ghost" track={['home_story', 'yhdistys']}>
                Tutustu yhdistykseen
              </Cta>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Rental */}
      <section aria-labelledby="vuokraus" className="bg-lake py-20 text-paper sm:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:items-center lg:gap-16">
          <div>
            <SectionHeading
              id="vuokraus"
              tone="dark"
              eyebrow="Saunan vuokraus"
              title="Oma saunailta koko porukalle"
              lead="Vuokraa avantosauna ja takkatupa yleisten vuorojen ulkopuolella – perheen kanssa, ystäväporukalla tai työyhteisön saunailtaan."
            />
            <ul className="mt-8 divide-y divide-white/12 border-y border-white/12">
              {RENTAL.map((r) => (
                <li key={r.id} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 py-4">
                  <span>
                    <span className="block font-display text-xl font-semibold text-paper">{r.title}</span>
                    <span className="text-sm text-paper/70">{r.base}</span>
                  </span>
                  <span className="font-display text-3xl font-bold text-glow-light">{r.price}</span>
                </li>
              ))}
            </ul>
            <ul className="mt-6 grid gap-2 text-paper/85 sm:grid-cols-2">
              {['Takkatupa ja keittiönurkkaus', 'Nuotiopaikka ulkona', 'Siivousvelvoite sisältyy hintaan', 'Varaus sähköpostilla tai lomakkeella'].map((t) => (
                <li key={t} className="flex gap-2.5 [&_svg]:text-glow">
                  <GableBullet />
                  {t}
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Cta to="/yhteystiedot?aihe=vuokraus#lomake" variant="glow" track={['home_rental', 'varaa_sauna']}>
                Kysy vapaata aikaa
              </Cta>
              <Cta to="/saunan-vuokraus" variant="ghost-light" arrow={false} track={['home_rental', 'vuokraus']}>
                Vuokrauksen tiedot
              </Cta>
            </div>
          </div>
          <div className="grid grid-cols-[1.35fr_1fr] gap-3">
            <div className="reveal-img relative row-span-2 min-h-[22rem] overflow-hidden rounded-md">
              <ResponsiveImage name="sauna-ilta" alt="Valaistu hirsisauna ja sen kuisti iltapimeällä." fill sizes="(min-width: 1024px) 24rem, 55vw" imgClassName="size-full object-cover object-[40%_50%]" />
            </div>
            <div className="reveal-img relative aspect-[3/4] overflow-hidden rounded-md">
              <ResponsiveImage name="terassi" alt="Saunan katettu terassi hirsipenkkeineen." fill sizes="(min-width: 1024px) 16rem, 40vw" imgClassName="size-full object-cover" />
            </div>
            <div className="reveal-img relative aspect-[3/4] overflow-hidden rounded-md">
              <ResponsiveImage name="takkatupa" alt="Takkatuvan pöytä katettuna kahvia varten, taustalla keittiönurkkaus." fill sizes="(min-width: 1024px) 16rem, 40vw" imgClassName="size-full object-cover object-[30%_60%]" />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Reviews */}
      <Reviews />

      {/* 6. Gallery */}
      <section aria-labelledby="kuvat" className="py-20 sm:py-28">
        <div className="container-x">
          <SectionHeading id="kuvat" eyebrow="Ranta vuoden ympäri" title="Jokainen vuodenaika näyttää rannan eri puolen" lead="Kuvat ovat seuran omalta Facebook-sivulta." />
          <div className="mt-10">
            <Gallery items={GALLERY} label="Kuvia avantouintipaikalta eri vuodenaikoina" />
          </div>
        </div>
      </section>

      {/* 7. Closing CTA */}
      <section aria-labelledby="lopuksi" className="relative isolate overflow-hidden bg-lake py-24 text-paper sm:py-32">
        <ResponsiveImage name="laituri-lasku" alt="" fill sizes="100vw" className="-z-20" imgClassName="size-full object-cover object-[50%_60%]" />
        <div className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(10_25_57/0.92),rgb(10_25_57/0.72)_55%,rgb(10_25_57/0.4))]" aria-hidden="true" />
        <div className="container-x">
          <div className="max-w-2xl">
            <p className="eyebrow text-glow-light">Tervetuloa nauttimaan</p>
            <h2 id="lopuksi" className="mt-3 text-[clamp(2.3rem,5.5vw,4.4rem)] text-paper">
              Löylyt lämpiää ja avanto odottaa
            </h2>
            <p className="mt-4 text-lg text-paper/90 sm:text-xl">
              Varaa sauna omalle porukalle, hae jäsenyyttä tai kysy meiltä mitä tahansa. Vastaamme sähköpostiin mahdollisimman nopeasti.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <Cta to="/yhteystiedot?aihe=vuokraus#lomake" variant="glow" track={['home_closing', 'varaa_sauna']}>
                Varaa sauna
              </Cta>
              <Cta to="/yhteystiedot?aihe=jasenyys#lomake" variant="ghost-light" track={['home_closing', 'jasenhakemus']}>
                Liity jäseneksi
              </Cta>
            </div>
            <p className="mt-6 flex items-center gap-2 text-paper/85">
              <Mail className="size-4" aria-hidden="true" />
              <EmailLink email={site.business.email} location="home_closing" className="break-all underline underline-offset-4 hover:text-glow-light">
                {site.business.email}
              </EmailLink>
            </p>
          </div>
        </div>
      </section>
    </>
  )
}
