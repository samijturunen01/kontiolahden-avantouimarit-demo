/**
 * Site layout: sticky paper header with the club wordmark, main navigation (Etusivu first), the
 * "Varaa sauna" CTA, an accessible mobile menu, and the lake-dark footer with the demo notice.
 */
import { Mail, Menu, MessageSquareText, X } from 'lucide-react'
import { useEffect, useRef } from 'react'
import { Link, Outlet, useLocation } from 'react-router'
import { Main, SkipLink } from '../core/a11y/landmarks'
import { DemoNotice } from '../core/demo/DemoNotice'
import { EmailLink, ExternalLink, PhoneLink, ctaClick } from '../core/media/links'
import { PrivacyLink } from '../core/privacy/PrivacyNotice'
import { useMainNav } from '../core/routing/hooks'
import { HomeLink, NavItemLink } from '../core/routing/links'
import { useDisclosure } from '../core/routing/useDisclosure'
import { useStickyHeaderOffset } from '../core/routing/useStickyHeaderOffset'
import { asset, site } from '../core/runtime'
import { Gable } from '../components/Gable'
import { OpenStatusLine } from '../components/OpenStatus'
import { FOUNDED, LINKS, SMS_CONTACTS } from '../data/club'
import { useImageReveal } from './useImageReveal'

const BOOK = '/yhteystiedot?aihe=vuokraus#lomake'

const desktopLink = ({ isActive }: { isActive: boolean }) =>
  `relative block px-2.5 py-2 font-display text-[1.12rem] font-semibold tracking-[0.01em] transition-colors hover:text-ember ${
    isActive ? 'text-ember after:absolute after:inset-x-2.5 after:-bottom-0.5 after:h-[3px] after:rounded-full after:bg-ember' : 'text-ink'
  }`

const mobileLink = ({ isActive }: { isActive: boolean }) =>
  `flex min-h-12 items-center gap-3 border-b border-white/10 py-3 font-display text-2xl font-semibold ${isActive ? 'text-glow-light' : 'text-paper'}`

export function Layout() {
  const header = useRef<HTMLElement>(null)
  useStickyHeaderOffset(header)
  const nav = useMainNav()
  const menu = useDisclosure()
  const { pathname } = useLocation()
  useImageReveal(pathname)

  // Lock page scroll behind the open mobile menu.
  useEffect(() => {
    document.documentElement.style.overflow = menu.open ? 'hidden' : ''
    return () => {
      document.documentElement.style.overflow = ''
    }
  }, [menu.open])

  return (
    <div className="flex min-h-screen flex-col bg-paper text-ink">
      <SkipLink className="skip-link rounded-md font-semibold">Siirry sisältöön</SkipLink>
      <header ref={header} className="sticky top-0 z-40 border-b border-ink/10 bg-paper/95 backdrop-blur-md supports-[backdrop-filter]:bg-paper/85">
        <div className="container-x flex h-[4.5rem] items-center justify-between gap-4">
          <HomeLink className="-ml-1 flex shrink-0 items-center rounded-md p-1">
            <img src={asset('brand/wordmark.svg')} alt="" width="880" height="252" className="h-[2.55rem] w-auto sm:h-[2.75rem]" />
          </HomeLink>
          <nav aria-label="Päävalikko" data-nav="main" className="hidden xl:block">
            <ul className="flex items-center">
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={desktopLink} />
                </li>
              ))}
            </ul>
          </nav>
          <div className="flex items-center gap-2">
            <Link to={BOOK} className="btn btn-primary hidden min-h-11 px-4 text-[1.1rem] sm:inline-flex" onClick={ctaClick('header', 'varaa_sauna')}>
              Varaa sauna
            </Link>
            <button
              {...menu.buttonProps}
              className="inline-flex min-h-11 items-center gap-2 rounded-md border-2 border-ink px-3.5 font-display text-lg font-semibold xl:hidden"
            >
              {menu.open ? <X className="size-5" aria-hidden="true" /> : <Menu className="size-5" aria-hidden="true" />}
              {menu.open ? 'Sulje' : 'Valikko'}
            </button>
          </div>
        </div>
        <nav
          {...menu.panelProps}
          aria-label="Mobiilivalikko"
          data-nav="mobile"
          className="absolute inset-x-0 top-full h-[calc(100svh-var(--header-offset))] overflow-y-auto overscroll-contain bg-lake text-paper xl:hidden"
        >
          <div className="container-x flex min-h-full flex-col pt-4 pb-10">
            <ul>
              {nav.map((item) => (
                <li key={item.to}>
                  <NavItemLink item={item} className={mobileLink}>
                    <Gable className="h-3.5 w-5 text-glow" strokeWidth={4} />
                    {item.label}
                  </NavItemLink>
                </li>
              ))}
            </ul>
            <Link to={BOOK} className="btn btn-glow mt-8 w-full" onClick={ctaClick('mobile_menu', 'varaa_sauna')}>
              Varaa sauna
            </Link>
            <OpenStatusLine className="mt-6 text-paper/90" />
            <p className="mt-2 text-sm text-paper/70">
              <EmailLink email={site.business.email} location="mobile_menu" className="underline underline-offset-4">
                {site.business.email}
              </EmailLink>
            </p>
          </div>
        </nav>
      </header>

      <Main className="flex-1">
        <Outlet />
      </Main>

      <Footer />
    </div>
  )
}

function Footer() {
  const nav = useMainNav()
  const a = site.business.address
  return (
    <footer className="bg-lake text-paper">
      <div className="container-x grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <img src={asset('brand/wordmark-light.svg')} alt="Kontiolahden Avantouimarit" width="880" height="252" loading="lazy" className="h-14 w-auto" />
          <p className="mt-5 max-w-xs text-paper/80">Avantouintia ja löylyjä Höytiäisen rannalla vuodesta {FOUNDED}. Tervetuloa nauttimaan!</p>
          <OpenStatusLine className="mt-5 text-paper" />
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-glow-light">Avantosauna</h2>
          <address className="mt-3 not-italic text-paper/85">
            {site.business.legalName}
            <br />
            {a.street}
            <br />
            {a.postalCode} {a.city}
          </address>
          <ExternalLink href={LINKS.directions} className="mt-3 inline-block text-paper underline underline-offset-4 hover:text-glow-light">
            Reittiohjeet
          </ExternalLink>
        </div>
        <div>
          <h2 className="font-display text-xl font-bold text-glow-light">Varaukset</h2>
          <p className="mt-3 flex items-start gap-2 text-paper/85">
            <Mail className="mt-1 size-4 shrink-0" aria-hidden="true" />
            <EmailLink email={site.business.email} location="footer" className="break-all underline underline-offset-4 hover:text-glow-light">
              {site.business.email}
            </EmailLink>
          </p>
          <p className="mt-3 flex items-start gap-2 text-paper/85">
            <MessageSquareText className="mt-1 size-4 shrink-0" aria-hidden="true" />
            <span>
              Kiireelliset varausasiat tekstiviestillä:{' '}
              <PhoneLink phone={SMS_CONTACTS[0].phone} location="footer" className="nowrap underline underline-offset-4 hover:text-glow-light" />
            </span>
          </p>
          <p className="mt-4 flex gap-4">
            <ExternalLink href={LINKS.facebook} className="underline underline-offset-4 hover:text-glow-light">
              Facebook
            </ExternalLink>
            <ExternalLink href={LINKS.instagram} className="underline underline-offset-4 hover:text-glow-light">
              Instagram
            </ExternalLink>
          </p>
        </div>
        <nav aria-label="Alavalikko">
          <h2 className="font-display text-xl font-bold text-glow-light">Sivut</h2>
          <ul className="mt-3 grid gap-1.5">
            {nav.map((item) => (
              <li key={item.to}>
                <Link to={item.to} className="text-paper/85 hover:text-glow-light hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="border-t border-white/12">
        <div className="container-x flex flex-col gap-3 py-6 text-sm text-paper/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {site.business.legalName} · <PrivacyLink className="underline underline-offset-4 hover:text-paper" />
          </p>
          <DemoNotice className="text-paper/75 [&_strong]:text-paper">
            – ehdotus seuran uusiksi verkkosivuiksi, ei Kontiolahden Avantouimarien virallinen sivusto.
          </DemoNotice>
        </div>
      </div>
    </footer>
  )
}
