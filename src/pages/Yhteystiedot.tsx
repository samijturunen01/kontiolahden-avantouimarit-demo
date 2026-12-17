import { Mail, MapPin, MessageSquareText } from 'lucide-react'
import { Breadcrumbs } from '../core/routing/Breadcrumbs'
import { EmailLink, ExternalLink, PhoneLink } from '../core/media/links'
import { site } from '../core/runtime'
import { ContactForm } from '../components/ContactForm'
import { Eyebrow } from '../components/Gable'
import { MapCard } from '../components/MapCard'
import { OpenStatusLine } from '../components/OpenStatus'
import { SeasonHours } from '../components/SeasonHours'
import { LINKS, SMS_CONTACTS } from '../data/club'

export function Yhteystiedot() {
  const a = site.business.address
  return (
    <>
      <header className="border-b border-ink/10 bg-paper-2">
        <div className="container-x py-10 sm:py-14">
          <Breadcrumbs className="text-sm text-ink-soft" linkClassName="underline underline-offset-4 hover:text-ink" />
          <Eyebrow className="mt-5 text-pine-deep [--eyebrow-mark:var(--color-ember)]">Saunan varaus ja yhteydenotot</Eyebrow>
          <h1 className="mt-3 text-[clamp(2.4rem,6vw,4.4rem)] text-ink">Yhteystiedot</h1>
          <p className="mt-3 max-w-2xl text-lg text-ink-soft sm:text-xl">Varaa sauna, lähetä jäsenhakemus tai kysy meiltä. Vastaamme sähköpostiin mahdollisimman nopeasti.</p>
          <OpenStatusLine tone="dark" className="mt-4 font-semibold text-ink" />
        </div>
      </header>

      <section id="lomake" aria-labelledby="lomake-otsikko" className="scroll-mt-[calc(var(--header-offset)+1rem)] py-14 sm:py-20">
        <div className="container-x grid gap-12 lg:grid-cols-[minmax(0,1.45fr)_minmax(0,0.85fr)] lg:gap-16">
          <div>
            <h2 id="lomake-otsikko" className="text-[clamp(2rem,4vw,3rem)] text-ink">
              Lähetä viesti seuralle
            </h2>
            <p className="mt-2 mb-8 text-ink-soft">Valitse aihe, niin lomake kysyy vain tarvittavat tiedot.</p>
            <ContactForm />
          </div>
          <aside aria-label="Muut yhteystavat" className="space-y-5 lg:pt-16">
            <div className="rounded-md bg-lake p-6 text-paper">
              <h2 className="flex items-center gap-2 text-2xl text-paper">
                <Mail className="size-5 text-glow" aria-hidden="true" />
                Sähköposti
              </h2>
              <p className="mt-2 text-paper/85">Saunavaraukset ja jäsenhakemukset:</p>
              <EmailLink email={site.business.email} location="contact" className="mt-1 block font-semibold break-all text-glow-light underline underline-offset-4">
                {site.business.email}
              </EmailLink>
            </div>
            <div className="rounded-md border border-ink/12 bg-white p-6">
              <h2 className="flex items-center gap-2 text-2xl text-ink">
                <MessageSquareText className="size-5 text-ice-deep" aria-hidden="true" />
                Kiireelliset varausasiat
              </h2>
              <p className="mt-2 text-ink-soft">Tekstiviestillä seuran yhteyshenkilöille:</p>
              <ul className="mt-3 grid gap-2">
                {SMS_CONTACTS.map((c) => (
                  <li key={c.phone}>
                    <span className="font-semibold text-ink">{c.name}</span>
                    <span className="text-sm text-ink-soft"> · {c.role}</span>
                    <br />
                    <PhoneLink phone={c.phone} location="contact_sms" className="link nowrap" />
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-md border border-ink/12 bg-white p-6">
              <h2 className="flex items-center gap-2 text-2xl text-ink">
                <MapPin className="size-5 text-ember" aria-hidden="true" />
                Avantosauna
              </h2>
              <address className="mt-2 not-italic text-ink">
                {a.street}
                <br />
                {a.postalCode} {a.city}
              </address>
              <p className="mt-3 flex gap-4">
                <ExternalLink href={LINKS.facebook} className="link font-medium">
                  Facebook
                </ExternalLink>
                <ExternalLink href={LINKS.instagram} className="link font-medium">
                  Instagram
                </ExternalLink>
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="sijainti" className="bg-ice-50 py-14 sm:py-20">
        <div className="container-x grid gap-10 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:gap-14">
          <div>
            <h2 id="sijainti" className="text-[clamp(2rem,4vw,3rem)] text-ink">
              Sijainti
            </h2>
            <p className="mt-2 mb-6 text-ink-soft">Avantosauna on Höytiäisen rannalla Kontioniemessä, osoitteessa {a.street}.</p>
            <MapCard />
          </div>
          <div>
            <h2 className="text-[clamp(2rem,4vw,3rem)] text-ink">Saunavuorot</h2>
            <p className="mt-2 mb-6 text-ink-soft">Juhlapyhien vuorot voivat poiketa – muutoksista kerrotaan Facebookissa.</p>
            <SeasonHours compact />
          </div>
        </div>
      </section>

      <section aria-labelledby="laskutus" className="py-12">
        <div className="container-x">
          <h2 id="laskutus" className="text-2xl text-ink">
            Yhdistyksen tiedot
          </h2>
          <p className="mt-2 text-ink-soft">
            {site.business.legalName}, kotipaikka Kontiolahti. Yksittäiset maksut maksetaan käteisellä saunalla tai seuran tilille – tilinumero on saunan eteisen seinällä.
          </p>
        </div>
      </section>
    </>
  )
}
