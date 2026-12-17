import { Band, Cta, PriceList, SectionHeading } from '../components/ui'
import { MEMBERSHIP, MEMBERSHIP_HALF, PRICE_PERIOD, RENTAL, RENTAL_OTHER, VISITOR } from '../data/club'

function PriceCard({ title, note, children, id }: { title: string; note?: string; children: React.ReactNode; id: string }) {
  return (
    <section aria-labelledby={id} className="rounded-md border border-ink/12 bg-white p-6 sm:p-8">
      <h2 id={id} className="text-3xl text-ink">
        {title}
      </h2>
      {note && <p className="mt-1 text-ink-soft">{note}</p>}
      <div className="mt-3">{children}</div>
    </section>
  )
}

export function Hinnasto() {
  return (
    <>
      <Band
        image="band-hinnasto"
        phoneImage="band-hinnasto-phone"
        alt="Aurinko laskee Höytiäisen ylle ja heijastuu oranssina järven pintaan."
        focus={{ desktop: '50% 55%', phone: '50% 55%' }}
        eyebrow={`Kausi ${PRICE_PERIOD}`}
        title="Hinnasto"
        lead="Jäsenmaksut, vierailijan saunamaksut ja saunan vuokrahinnat yhdellä silmäyksellä."
        actions={
          <Cta to="/yhteystiedot?aihe=vuokraus#lomake" variant="glow" track={['band_hinnasto', 'varaa_sauna']}>
            Varaa sauna
          </Cta>
        }
      />
      <div className="container-x py-16 sm:py-24">
        <SectionHeading eyebrow="Hinnat sisältävät" title="Selkeät hinnat ilman yllätyksiä" lead="Kaikki vuokrahinnat sisältävät siivousvelvoitteen. Juhlat ja muut erikoistapaukset hinnoitellaan erikseen." />
        <div className="mt-10 grid gap-5 lg:grid-cols-2">
          <PriceCard id="jasenmaksut" title="Jäsenmaksut" note={`Kausi ${PRICE_PERIOD}`}>
            <PriceList rows={MEMBERSHIP} />
            <h3 className="mt-6 text-xl text-ink">Ajalla 1.3.–31.8.2027</h3>
            <PriceList rows={MEMBERSHIP_HALF} />
            <div className="mt-6">
              <Cta to="/jasenyys" variant="ghost" track={['hinnasto', 'jasenyys']}>
                Näin liityt jäseneksi
              </Cta>
            </div>
          </PriceCard>
          <PriceCard id="kavijamaksut" title="Kävijämaksut" note="Yleisillä saunavuoroilla">
            <PriceList rows={VISITOR} />
            <p className="mt-4 text-sm text-ink-soft">Yksittäismaksut käteisellä saunalla tai suoraan tilille. Tilinumero on saunan eteisen seinällä.</p>
            <div className="mt-6">
              <Cta to="/saunavuorot" variant="ghost" track={['hinnasto', 'saunavuorot']}>
                Katso saunavuorot
              </Cta>
            </div>
          </PriceCard>
          <PriceCard id="vuokrahinnat" title="Saunan vuokraus" note="5 tuntia yleisten vuorojen ulkopuolella">
            <PriceList rows={RENTAL.map((r) => ({ label: r.title, price: r.price, detail: `${r.base}. ${r.extra}.` }))} />
          </PriceCard>
          <PriceCard id="muut" title="Muu käyttö">
            <PriceList rows={RENTAL_OTHER} />
            <div className="mt-6">
              <Cta to="/yhteystiedot?aihe=vuokraus#lomake" variant="primary" track={['hinnasto', 'varaa_sauna']}>
                Kysy vapaata aikaa
              </Cta>
            </div>
          </PriceCard>
        </div>
      </div>
    </>
  )
}
