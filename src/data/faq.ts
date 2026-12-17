/**
 * Questions and answers built only from verified club facts (docs/CONTENT_SOURCES.md).
 * Pure data: also used for FAQ structured data in src/routes.ts.
 */
export interface Faq {
  question: string
  answer: string
}

export const VISIT_FAQ: readonly Faq[] = [
  {
    question: 'Pitääkö olla jäsen, jotta pääsee saunaan?',
    answer:
      'Ei tarvitse. Yleisille saunavuoroille ovat tervetulleita myös vierailijat. Vierailijan saunamaksu on 6 €, ja 5–15-vuotias lapsi aikuisen seurassa maksaa 1 €.',
  },
  {
    question: 'Miten saunamaksun voi maksaa?',
    answer: 'Yksittäiset maksut maksetaan käteisellä saunalla tai suoraan seuran tilille. Tilinumero löytyy saunan eteisen seinältä.',
  },
  {
    question: 'Onko suihku maksullinen?',
    answer: 'Suihku maksaa yleisillä vuoroilla 2 € henkilöltä. Maksu koskee myös jäseniä.',
  },
  {
    question: 'Voiko avannossa käydä saunavuorojen ulkopuolella?',
    answer: 'Voi. Avannossa käynti saunavuorojen ulkopuolella maksaa 40 € kaudelta.',
  },
  {
    question: 'Muuttuvatko saunavuorot pyhinä?',
    answer:
      'Juhlapyhien vuorot voivat poiketa tavallisesta. Seura kertoo muutoksista Facebook-sivullaan. Esimerkiksi jouluaattona 2026 sauna on lämmin klo 13–15.',
  },
]

export const RENTAL_FAQ: readonly Faq[] = [
  {
    question: 'Milloin saunan voi vuokrata?',
    answer: 'Saunaa voi vuokrata yksityiskäyttöön yleisten saunavuorojen ulkopuolella. Kysy vapaita aikoja sähköpostilla tai varauslomakkeella.',
  },
  {
    question: 'Mitä vuokraan sisältyy?',
    answer:
      'Vuokralla saat käyttöösi saunan ja takkatuvan varusteineen: takka ja puut, hella, jääkaappi, mikroaaltouuni, kahvin- ja vedenkeitin sekä astiat noin 20 hengelle. Ulkona on nuotiopaikka.',
  },
  {
    question: 'Pitääkö saunan siivota itse?',
    answer: 'Kaikki hinnat sisältävät siivousvelvoitteen. Siivouksen voi myös ostaa erikseen hintaan 50 € vuokrauskerralta.',
  },
  {
    question: 'Entä jos meitä on enemmän kuin hintaan sisältyy?',
    answer: 'Hinnan ylittävältä henkilömäärältä peritään 5 € henkilöltä, ja lisätunneilta 10 € tunnilta.',
  },
  {
    question: 'Voiko tilan vuokrata kokoukseen tai juhliin?',
    answer: 'Kokouskäyttö ilman saunaa maksaa 50 € tapahtumalta. Juhlat ja muut erikoistapaukset hinnoitellaan erikseen, joten kerro tilaisuudestasi varauskyselyssä.',
  },
]
