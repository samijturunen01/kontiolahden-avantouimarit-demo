/**
 * PROJECT ROUTE REGISTRY – Kontiolahden Avantouimarit ry (Apollo).
 * Pure data: also read by Playwright and the Node build scripts.
 */
import { site } from '../site.config'
import { defineRoutes, type RouteDef } from './core/routing/routes'
import { faqJsonLd, serviceJsonLd } from './core/seo/jsonld'
import { absoluteUrl } from './core/urls'
import { RENTAL_FAQ, VISIT_FAQ } from './data/faq'

const routeList: RouteDef[] = [
  {
    id: 'home',
    path: '/',
    title: 'Avantosauna Höytiäisen rannalla Kontiolahdella',
    description:
      'Kontiolahden Avantouimarit ry: avantouintia ja löylyjä Höytiäisen rannalla vuodesta 1998. Saunavuorot, saunan vuokraus ja jäsenyys Kontioniemessä.',
    nav: { label: 'Etusivu', order: 0 },
  },
  {
    id: 'saunavuorot',
    path: '/saunavuorot',
    title: 'Saunavuorot ja avantouinti',
    description:
      'Avantosaunan yleiset saunavuorot kausittain, kävijämaksut ja ohjeet ensikertalaiselle. Sauna lämmin talvella kolmena iltana viikossa Kontioniemessä.',
    nav: { label: 'Saunavuorot', order: 10 },
    jsonLd: () => [faqJsonLd(VISIT_FAQ)],
  },
  {
    id: 'vuokraus',
    path: '/saunan-vuokraus',
    title: 'Saunan ja takkatuvan vuokraus',
    description:
      'Vuokraa Höytiäisen rannan avantosauna ja takkatupa omaan käyttöön: jäsenille 40 €, yksityishenkilöille 90 € ja yhteisöille 170 € / 5 tuntia.',
    nav: { label: 'Saunan vuokraus', order: 20 },
    breadcrumbLabel: 'Saunan vuokraus',
    jsonLd: ({ siteUrl }) => [
      serviceJsonLd({
        name: 'Avantosaunan ja takkatuvan vuokraus',
        description: 'Höytiäisen rannalla sijaitsevan avantosaunan ja takkatuvan vuokraus yksityiskäyttöön yleisten saunavuorojen ulkopuolella.',
        url: absoluteUrl('/saunan-vuokraus', siteUrl),
        siteUrl,
      }),
      faqJsonLd(RENTAL_FAQ),
    ],
  },
  {
    id: 'jasenyys',
    path: '/jasenyys',
    title: 'Liity jäseneksi',
    description:
      'Liity Kontiolahden Avantouimareihin: jäsenmaksu 80 € / kausi aikuiselta, 40 € nuorelta ja opiskelijalta, 10 € lapselta. Näin haet jäsenyyttä.',
    nav: { label: 'Jäsenyys', order: 30 },
    breadcrumbLabel: 'Jäsenyys',
  },
  {
    id: 'hinnasto',
    path: '/hinnasto',
    title: 'Hinnasto 2026–2027',
    description:
      'Kontiolahden Avantouimarien hinnasto kaudelle 1.9.2026–31.8.2027: jäsenmaksut, vierailijan saunamaksu, saunan ja takkatuvan vuokrahinnat.',
    nav: { label: 'Hinnasto', order: 40 },
    breadcrumbLabel: 'Hinnasto',
  },
  {
    id: 'yhdistys',
    path: '/yhdistys',
    title: 'Yhdistys, hallitus ja säännöt',
    description:
      'Kontiolahden Avantouimarit ry on ylläpitänyt avantouintipaikkaa Höytiäisen rannalla vuodesta 1998. Hallitus 2026–2027 ja yhdistyksen säännöt.',
    nav: { label: 'Yhdistys', order: 50 },
    breadcrumbLabel: 'Yhdistys',
  },
  {
    id: 'contact',
    path: '/yhteystiedot',
    title: 'Yhteystiedot ja saunan varaus',
    description:
      'Ota yhteyttä Kontiolahden Avantouimareihin: saunan varaus, jäsenhakemus ja kysymykset. Avantosauna Järvenlaskuntie 3, 80780 Kontioniemi.',
    nav: { label: 'Yhteystiedot', order: 60 },
    breadcrumbLabel: 'Yhteystiedot',
  },
  {
    id: 'privacy',
    path: '/tietosuojaseloste',
    translationKey: 'privacy',
    title: 'Tietosuojaseloste',
    description: 'Miten Kontiolahden Avantouimarien verkkosivusto käsittelee henkilötietoja: rekisterinpitäjä, tiedot, palveluntarjoajat ja oikeutesi.',
  },
  {
    id: 'notFound',
    path: '/404',
    kind: 'notFound',
    title: 'Sivua ei löytynyt',
    description: 'Hakemaasi sivua ei löytynyt. Palaa etusivulle tai katso saunavuorot ja yhteystiedot.',
  },
]

export const routes = defineRoutes(routeList, site)
