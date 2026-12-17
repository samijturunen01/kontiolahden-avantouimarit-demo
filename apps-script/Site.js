/**
 * Site-specific settings for the contact form backend (Code.js).
 * Nothing secret here: TURNSTILE_SECRET and TO_EMAIL live only in the Apps Script project's
 * Script properties.
 *
 * Kontiolahden Avantouimarit ry: mirrors the inquiry form in src/forms.ts (formId "contact").
 * The unit test apps-script/site-sync.test.ts fails if these fields drift from the frontend form.
 */
var SITE = {
  /** Frontend form this backend serves (src/forms.ts). */
  formId: 'contact',
  name: 'Kontiolahden Avantouimarit ry',
  senderName: 'Verkkosivujen yhteydenottolomake',
  subjectPrefix: 'Uusi yhteydenotto verkkosivuilta',
  /** Turnstile action. Must match site.config.ts → forms.captchaAction. */
  captchaAction: 'contact',
  /**
   * Hostnames a Turnstile token may come from (subdomains included). Keep the list identical to
   * the Turnstile widget's domains (`npm run turnstile -- show`): the customer's production
   * domain and, while testing, the GitHub Pages host. An empty list would accept any hostname:
   * never deploy that.
   */
  allowedHostnames: ['localhost'],
  /** Accent colour of the long-text blocks in the notification email. */
  accentColor: '#682E25',
  /**
   * Form fields in email order – the same keys and limits as the frontend form.
   * type: 'email' | 'phone' | 'long' (multi-line) | omitted (one line)
   * options: { value: 'Label', ... } limits the value to a fixed list.
   */
  fields: [
    { key: 'aihe', label: 'Aihe', required: true, max: 200, options: { vuokraus: 'Saunan vuokraus', jasenyys: 'Jäsenhakemus', muu: 'Muu kysymys' } },
    { key: 'vuokraaja', label: 'Vuokraaja', max: 200, options: { jasen: 'Seuran jäsen', yksityinen: 'Yksityishenkilö tai perhe', yhteiso: 'Yritys tai yhteisö' } },
    { key: 'ajankohta', label: 'Toivottu päivä ja kellonaika', max: 120 },
    { key: 'henkilomaara', label: 'Arvioitu henkilömäärä', max: 40 },
    { key: 'jasenlaji', label: 'Jäsenyys', max: 200, options: { aikuinen: 'Aikuinen', nuori: 'Nuori 15–18 v. tai opiskelija', lapsi: 'Lapsi alle 15 v.', kannattava: 'Kannattava jäsen' } },
    { key: 'osoite', label: 'Postiosoite', max: 200 },
    { key: 'nimi', label: 'Nimi', required: true, min: 2, max: 80 },
    { key: 'email', label: 'Sähköposti', required: true, max: 120, type: 'email' },
    { key: 'puhelin', label: 'Puhelinnumero', max: 30, type: 'phone' },
    { key: 'kysymys', label: 'Kysymys', min: 5, max: 2000, type: 'long' },
    { key: 'lisatiedot', label: 'Lisätiedot', max: 2000, type: 'long' },
  ],
}
