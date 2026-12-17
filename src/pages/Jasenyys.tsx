import { ClipboardList, Mail, PenLine } from 'lucide-react'
import { Band, Cta, GableBullet, PriceList, SectionHeading } from '../components/ui'
import { EmailLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { MEMBERSHIP, MEMBERSHIP_HALF, PRICE_PERIOD, RENTAL } from '../data/club'

const APPLY = '/yhteystiedot?aihe=jasenyys#lomake'

export function Jasenyys() {
  return (
    <>
      <Band
        image="band-jasenyys"
        phoneImage="band-jasenyys-phone"
        alt="Lumen reunustama polku köysikaiteineen johtaa laiturille, taivaalla iltarusko."
        focus={{ desktop: '70% 55%', phone: '50% 55%' }}
        eyebrow="Jäsenyys"
        title="Liity jäseneksi"
        lead="Seuramme toiminta on vilkasta ja uudet ihmiset ovat tervetulleita mukaan. Jäsenmaksu aikuiselta 80 € kaudelta."
        actions={
          <Cta to={APPLY} variant="glow" track={['band_jasenyys', 'jasenhakemus']}>
            Lähetä jäsenhakemus
          </Cta>
        }
      />

      <section aria-labelledby="miksi" className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:gap-16">
          <div>
            <SectionHeading id="miksi" eyebrow="Miksi jäseneksi" title="Avanto osaksi viikkoa" />
            <ul className="mt-8 space-y-5 text-lg">
              {[
                ['Saunot yleisillä vuoroilla', 'Talvella sauna on lämmin kolmena iltana viikossa ja kesälläkin tiistaisin. Vierailijan saunamaksu on 6 € kerralta.'],
                ['Oma vuoro jäsenhintaan', `Jäsenen privaattivuoro maksaa ${RENTAL[0].price} viideltä tunnilta, kun ulkopuoliselta yksityishenkilöltä hinta on ${RENTAL[1].price}.`],
                ['Mukana yhteisössä', 'Saunaa ja rantaa hoidetaan yhdessä, ja jäsenillä on ääni yhdistyksen kokouksissa.'],
              ].map(([t, d]) => (
                <li key={t} className="flex gap-3">
                  <GableBullet />
                  <div>
                    <p className="font-display text-2xl font-semibold text-ink">{t}</p>
                    <p className="mt-1 text-ink-soft">{d}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-md bg-lake p-7 text-paper sm:p-9">
            <h2 className="text-3xl text-paper">Jäsenmaksut</h2>
            <p className="mt-1 text-paper/75">Kausi {PRICE_PERIOD}</p>
            <PriceList rows={MEMBERSHIP} tone="dark" className="mt-4" />
            <h3 className="mt-8 text-2xl text-paper">Puolen kauden jäsenmaksu</h3>
            <p className="mt-1 text-sm text-paper/75">Kun liityt 1.3.2027 jälkeen</p>
            <PriceList rows={MEMBERSHIP_HALF} tone="dark" className="mt-2" />
          </div>
        </div>
      </section>

      <section aria-labelledby="hakeminen" className="bg-ice-50 py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading id="hakeminen" eyebrow="Hakeminen" title="Näin haet jäsenyyttä" />
            <ol className="mt-8 space-y-6">
              {[
                { icon: PenLine, title: 'Lähetä jäsenhakemus', text: 'Hakemukseen tarvitaan nimi, osoite ja sähköpostiosoite. Voit käyttää lomaketta tai lähettää vapaamuotoisen hakemuksen sähköpostilla.' },
                { icon: ClipboardList, title: 'Tai täytä kaavake saunalla', text: 'Avantosaunalla on myös kaavakkeita, joilla hakemuksen voi tehdä paikan päällä.' },
                { icon: Mail, title: 'Hallitus hyväksyy jäsenet', text: 'Yhdistyksen sääntöjen mukaan jäsenet hyväksyy hakemuksesta yhdistyksen hallitus. Toimintakausi on 1.9.–31.8.' },
              ].map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-lake font-display text-xl font-bold text-glow-light">{i + 1}</span>
                  <div>
                    <h3 className="flex items-center gap-2 text-2xl text-ink">
                      <s.icon className="size-5 text-ice-deep" aria-hidden="true" />
                      {s.title}
                    </h3>
                    <p className="mt-1 text-ink-soft">{s.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <Cta to={APPLY} variant="primary" track={['jasenyys_steps', 'jasenhakemus']}>
                Täytä jäsenhakemus
              </Cta>
              <EmailLink email={site.business.email} location="jasenyys" className="link break-all font-medium">
                {site.business.email}
              </EmailLink>
            </div>
          </div>
          <div className="reveal-img relative aspect-[4/3] overflow-hidden rounded-md">
            <ResponsiveImage name="aallonmurtaja" alt="Kivetty aallonmurtaja ja rantakoivut keväisellä Höytiäisellä, rannalla ihmisiä." fill sizes="(min-width: 1024px) 36rem, calc(100vw - 2.5rem)" imgClassName="size-full object-cover" />
          </div>
        </div>
      </section>

      <section aria-labelledby="kannattava" className="py-16 sm:py-24">
        <div className="container-x grid gap-8 lg:grid-cols-2 lg:gap-16">
          <SectionHeading id="kannattava" eyebrow="Tue toimintaa" title="Kannattava jäsenyys ja tukimaksu" />
          <div className="space-y-4 text-lg text-ink-soft">
            <p>
              Kannattavaksi jäseneksi voidaan hyväksyä yksityinen henkilö tai yhteisö, joka haluaa tukea seuran toimintaa. Kannattavan jäsenen maksusta päättää
              vuosikokous – kysy ajantasainen hinta meiltä.
            </p>
            <p>
              Sääntöjen mukaan vapaaehtoisen tukimaksun maksaneet jäsenet saavat alennusta maksuista: tukimaksu 500 € tuo 50 %:n ja tukimaksu 250 € 25 %:n
              alennuksen.
            </p>
            <Cta to="/yhteystiedot?aihe=muu#lomake" variant="ghost" track={['jasenyys', 'kannattava']}>
              Kysy kannattavasta jäsenyydestä
            </Cta>
          </div>
        </div>
      </section>
    </>
  )
}
