/**
 * PROJECT FORM REGISTRY – the one inquiry form of Kontiolahden Avantouimarit ry.
 * apps-script/Site.js mirrors it (formId "contact"); apps-script/site-sync.test.ts checks that.
 *
 * The form follows the club's actual processes: sauna bookings and membership applications are
 * handled by email (a membership application needs name, address and email).
 */
import type { FormSpec } from './core/forms/types'

export const TOPICS = [
  { value: 'vuokraus', label: 'Saunan vuokraus' },
  { value: 'jasenyys', label: 'Jäsenhakemus' },
  { value: 'muu', label: 'Muu kysymys' },
] as const

export type Topic = (typeof TOPICS)[number]['value']

export const contactSpec: FormSpec = {
  id: 'contact',
  fields: [
    { name: 'aihe', label: 'Mitä asiasi koskee?', type: 'radio', required: true, options: TOPICS },
    {
      name: 'vuokraaja',
      label: 'Kuka vuokraa?',
      type: 'radio',
      required: true,
      options: [
        { value: 'jasen', label: 'Seuran jäsen' },
        { value: 'yksityinen', label: 'Yksityishenkilö tai perhe' },
        { value: 'yhteiso', label: 'Yritys tai yhteisö' },
      ],
      showWhen: (v) => v.aihe === 'vuokraus',
    },
    {
      name: 'ajankohta',
      label: 'Toivottu päivä ja kellonaika',
      type: 'text',
      required: true,
      maxLength: 120,
      showWhen: (v) => v.aihe === 'vuokraus',
    },
    { name: 'henkilomaara', label: 'Arvioitu henkilömäärä', type: 'text', maxLength: 40, showWhen: (v) => v.aihe === 'vuokraus' },
    {
      name: 'jasenlaji',
      label: 'Jäsenyys',
      type: 'radio',
      required: true,
      options: [
        { value: 'aikuinen', label: 'Aikuinen' },
        { value: 'nuori', label: 'Nuori 15–18 v. tai opiskelija' },
        { value: 'lapsi', label: 'Lapsi alle 15 v.' },
        { value: 'kannattava', label: 'Kannattava jäsen' },
      ],
      showWhen: (v) => v.aihe === 'jasenyys',
    },
    {
      name: 'osoite',
      label: 'Postiosoite',
      type: 'text',
      required: true,
      maxLength: 200,
      autoComplete: 'street-address',
      showWhen: (v) => v.aihe === 'jasenyys',
    },
    { name: 'nimi', label: 'Nimi', type: 'text', required: true, minLength: 2, maxLength: 80, autoComplete: 'name' },
    { name: 'email', label: 'Sähköposti', type: 'email', required: true, maxLength: 120, autoComplete: 'email' },
    { name: 'puhelin', label: 'Puhelinnumero', type: 'tel', maxLength: 30, autoComplete: 'tel' },
    { name: 'kysymys', label: 'Kysymyksesi', type: 'textarea', required: true, minLength: 5, maxLength: 2000, showWhen: (v) => v.aihe === 'muu' },
    { name: 'lisatiedot', label: 'Lisätiedot', type: 'textarea', maxLength: 2000, showWhen: (v) => v.aihe !== 'muu' },
  ],
}

export const forms: Record<string, FormSpec> = {
  contact: contactSpec,
}
