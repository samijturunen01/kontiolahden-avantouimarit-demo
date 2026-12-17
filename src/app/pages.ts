/**
 * PROJECT WIRING: layout, 404 page and route id → page component (src/routes.ts).
 */
import type { ComponentType } from 'react'
import { Layout as SiteLayout } from '../layout/Layout'
import { Hinnasto } from '../pages/Hinnasto'
import { Home } from '../pages/Home'
import { Jasenyys } from '../pages/Jasenyys'
import { Saunavuorot } from '../pages/Saunavuorot'
import { NotFound, Privacy } from '../pages/Utility'
import { Vuokraus } from '../pages/Vuokraus'
import { Yhdistys } from '../pages/Yhdistys'
import { Yhteystiedot } from '../pages/Yhteystiedot'

export const Layout: ComponentType = SiteLayout
export const NotFoundPage: ComponentType = NotFound
export const pages: Record<string, ComponentType> = {
  home: Home,
  saunavuorot: Saunavuorot,
  vuokraus: Vuokraus,
  jasenyys: Jasenyys,
  hinnasto: Hinnasto,
  yhdistys: Yhdistys,
  contact: Yhteystiedot,
  privacy: Privacy,
}
