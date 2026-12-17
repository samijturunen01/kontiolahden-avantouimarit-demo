/**
 * Click-to-load Google Maps of the sauna (nothing is requested from Google before the click) and a
 * plain directions link. Coordinates from the club's Google Business Profile.
 */
import { MapPin, Navigation } from 'lucide-react'
import { ClickToLoadEmbed } from '../core/media/ClickToLoadEmbed'
import { ExternalLink } from '../core/media/links'
import { track } from '../core/analytics'
import { site } from '../core/runtime'
import { LINKS } from '../data/club'

export function MapCard() {
  const a = site.business.address
  return (
    <div className="overflow-hidden rounded-md border border-ink/12 bg-white">
      <ClickToLoadEmbed
        title={`Kartta: Kontiolahden Avantouimarien avantosauna, ${a.street}, ${a.postalCode} ${a.city}`}
        src={LINKS.mapsEmbed}
        buttonLabel="Näytä kartta"
        className="relative grid aspect-[4/3] place-content-center justify-items-center gap-4 bg-[radial-gradient(circle_at_60%_40%,var(--color-ice-50),var(--color-paper-2))] px-6 text-center sm:aspect-[16/9]"
        frameClassName="absolute inset-0 size-full border-0"
        buttonClassName="btn btn-primary"
      >
        <div>
          <MapPin className="mx-auto size-9 text-ember" aria-hidden="true" />
          <p className="mt-2 font-display text-2xl font-bold text-ink">Höytiäisen ranta, Kontioniemi</p>
          <p className="mx-auto mt-1 max-w-sm text-sm text-ink-soft">Kartta ladataan Google Mapsista vasta, kun avaat sen.</p>
        </div>
      </ClickToLoadEmbed>
      <div className="flex flex-wrap items-center justify-between gap-4 p-5">
        <address className="not-italic">
          <span className="font-semibold">Avantosauna</span>
          <br />
          {a.street}, {a.postalCode} {a.city}
        </address>
        <ExternalLink href={LINKS.directions} className="btn btn-ghost" onClick={() => track('directions_click', { location: 'map' })}>
          <Navigation className="size-[1.05em]" aria-hidden="true" />
          Katso reittiohjeet
        </ExternalLink>
      </div>
    </div>
  )
}
