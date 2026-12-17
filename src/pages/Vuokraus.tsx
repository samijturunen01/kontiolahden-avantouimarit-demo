import { Mail, MessageSquareText, Send } from 'lucide-react'
import { Band, Cta, FaqList, GableBullet, PriceList, SectionHeading } from '../components/ui'
import { EmailLink, PhoneLink } from '../core/media/links'
import { ResponsiveImage } from '../core/media/ResponsiveImage'
import { site } from '../core/runtime'
import { RENTAL, RENTAL_OTHER, SMS_CONTACTS, TAKKATUPA } from '../data/club'
import { RENTAL_FAQ } from '../data/faq'

const BOOK = '/yhteystiedot?aihe=vuokraus#lomake'

export function Vuokraus() {
  return (
    <>
      <Band
        image="band-vuokraus"
        phoneImage="band-vuokraus-phone"
        alt="Seuran hirsisauna lumisen männikön keskellä aurinkoisena talvipäivänä."
        focus={{ desktop: '45% 55%', phone: '50% 55%' }}
        eyebrow="Saunan vuokraus"
        title="Vuokraa sauna ja takkatupa"
        lead="Oma ilta Höytiäisen rannalla: löylyt, avanto tai järviuinti ja takkatuvan lämpö koko porukalle."
        actions={
          <Cta to={BOOK} variant="glow" track={['band_vuokraus', 'varaa_sauna']}>
            Kysy vapaata aikaa
          </Cta>
        }
      />

      <section aria-labelledby="hinnat" className="py-16 sm:py-24">
        <div className="container-x">
          <SectionHeading
            id="hinnat"
            eyebrow="Vuokrahinnat 2026–2027"
            title="Viisi tuntia saunaa omalle porukalle"
            lead="Saunaa voi vuokrata yksityiskäyttöön yleisten saunavuorojen ulkopuolella. Kaikki hinnat sisältävät siivousvelvoitteen."
          />
          <ul className="mt-10 grid gap-4 lg:grid-cols-3">
            {RENTAL.map((r, i) => (
              <li key={r.id} className={`flex flex-col rounded-md p-7 ${i === 1 ? 'bg-lake text-paper' : 'border border-ink/12 bg-white'}`} data-rental={r.id}>
                <p className={`text-sm font-semibold tracking-wide uppercase ${i === 1 ? 'text-glow-light' : 'text-pine-deep'}`}>{r.who}</p>
                <h3 className={`mt-2 text-3xl ${i === 1 ? 'text-paper' : 'text-ink'}`}>{r.title}</h3>
                <p className={`mt-5 font-display text-6xl leading-none font-bold ${i === 1 ? 'text-glow-light' : 'text-ember'}`}>{r.price}</p>
                <p className={`mt-2 ${i === 1 ? 'text-paper/85' : 'text-ink'}`}>{r.base}</p>
                <p className={`mt-3 text-sm ${i === 1 ? 'text-paper/70' : 'text-ink-soft'}`}>{r.extra}</p>
                <div className="mt-auto pt-6">
                  <Cta to={`${BOOK.replace('#lomake', '')}&vuokraaja=${r.id}#lomake`} variant={i === 1 ? 'glow' : 'ghost'} track={['rental_card', r.id]}>
                    Kysy tätä vuoroa
                  </Cta>
                </div>
              </li>
            ))}
          </ul>
          <div className="mt-8 max-w-3xl">
            <h3 className="text-2xl text-ink">Muu käyttö ja lisäpalvelut</h3>
            <PriceList rows={RENTAL_OTHER} className="mt-2" />
          </div>
        </div>
      </section>

      <section aria-labelledby="tupa" className="bg-paper-2 py-16 sm:py-24">
        <div className="container-x grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div className="grid grid-cols-2 gap-3">
            <div className="reveal-img relative col-span-2 aspect-[16/9] overflow-hidden rounded-md">
              <ResponsiveImage name="takkatupa" alt="Takkatuvan hirsiseinät, pöytä ja keittiönurkkaus." fill sizes="(min-width: 1024px) 36rem, calc(100vw - 2.5rem)" imgClassName="size-full object-cover" />
            </div>
            <div className="reveal-img relative aspect-[4/5] overflow-hidden rounded-md">
              <ResponsiveImage name="terassi" alt="Saunan katettu terassi ja hirsipenkit." fill sizes="(min-width: 1024px) 18rem, 50vw" imgClassName="size-full object-cover" />
            </div>
            <div className="reveal-img relative aspect-[4/5] overflow-hidden rounded-md">
              <ResponsiveImage name="talvisauna" alt="Lumen peittämä hirsisauna ja kuisti aurinkoisena talvipäivänä." fill sizes="(min-width: 1024px) 18rem, 50vw" imgClassName="size-full object-cover" />
            </div>
          </div>
          <div>
            <SectionHeading id="tupa" eyebrow="Takkatupa" title="Kaikki tarvittava löylyjen väliin" lead="Takkatuvassa on tilaa istua iltaa ja keittää kahvit. Varustus:" />
            <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
              {TAKKATUPA.map((t) => (
                <li key={t} className="flex gap-2.5 text-ink">
                  <GableBullet />
                  {t}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-ink-soft">Polttopuut ovat pihavarastossa, avain takkatuvan seinällä.</p>
          </div>
        </div>
      </section>

      <section aria-labelledby="varaus" className="py-16 sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-16">
          <div>
            <SectionHeading id="varaus" eyebrow="Varaaminen" title="Näin varaat saunan" />
            <ol className="mt-8 space-y-6">
              {[
                { icon: Send, title: 'Lähetä varauskysely', text: 'Kerro toivottu päivä, kellonaika ja henkilömäärä lomakkeella tai sähköpostilla.' },
                { icon: Mail, title: 'Saat vastauksen sähköpostiin', text: 'Seura hoitaa saunavaraukset sähköpostitse. Vastaamme sähköpostiin mahdollisimman nopeasti.' },
                { icon: MessageSquareText, title: 'Kiireellisissä asioissa tekstiviesti', text: 'Jos varaukseen liittyvä asia on kiireellinen, laita tekstiviesti seuran yhteyshenkilölle.' },
              ].map((s, i) => (
                <li key={s.title} className="flex gap-4">
                  <span className="grid size-11 shrink-0 place-items-center rounded-full bg-ember font-display text-xl font-bold text-white">{i + 1}</span>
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
              <Cta to={BOOK} variant="primary" track={['vuokraus_steps', 'varaa_sauna']}>
                Täytä varauskysely
              </Cta>
              <EmailLink email={site.business.email} location="vuokraus" className="link break-all font-medium">
                {site.business.email}
              </EmailLink>
            </div>
            <div className="mt-8 rounded-md bg-ice-50 p-5">
              <p className="font-semibold text-ink">Kiireelliset varausasiat tekstiviestillä:</p>
              <ul className="mt-2 grid gap-1">
                {SMS_CONTACTS.map((c) => (
                  <li key={c.phone}>
                    {c.name}, <PhoneLink phone={c.phone} location="vuokraus_sms" className="link nowrap" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div>
            <h2 className="text-[clamp(1.9rem,3.6vw,2.6rem)] text-ink">Kysyttyä vuokrauksesta</h2>
            <FaqList items={RENTAL_FAQ} className="mt-6" />
          </div>
        </div>
      </section>
    </>
  )
}
