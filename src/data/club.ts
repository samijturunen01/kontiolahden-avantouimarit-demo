/**
 * Verified club facts (docs/CONTENT_SOURCES.md). Contact facts that the whole site uses (name,
 * email, address) live in src/content/business.json via site.business.
 */

export const FOUNDED = 1998
export const LAKE = 'Höytiäinen'

/** Official channels (the club's old blog is replaced by this site and never linked). */
export const LINKS = {
  facebook: 'https://www.facebook.com/profile.php?id=100054377236736',
  instagram: 'https://www.instagram.com/kontiolahden_avantouimarit/',
  googleReviews: 'https://search.google.com/local/reviews?placeid=ChIJV1QPcQB_nEYRYCm4jXQpwCA',
  mapsPlace: 'https://www.google.com/maps/search/?api=1&query=Kontiolahden%20Avantouimarit%20sauna&query_place_id=ChIJV1QPcQB_nEYRYCm4jXQpwCA',
  directions: 'https://www.google.com/maps/dir/?api=1&destination=J%C3%A4rvenlaskuntie%203%2C%2080780%20Kontioniemi&destination_place_id=ChIJV1QPcQB_nEYRYCm4jXQpwCA',
  mapsEmbed: 'https://www.google.com/maps?q=62.7436022,29.8014502&z=14&hl=fi&output=embed',
} as const

/** Board members who answer urgent booking matters by text message (club website). */
export const SMS_CONTACTS = [
  { name: 'Anna-Maija Hakalin', role: 'puheenjohtaja', phone: '040 501 1890' },
  { name: 'Tuija Lautamatti', role: 'sihteeri', phone: '040 596 4911' },
  { name: 'Irja Suomalainen', role: 'rahastonhoitaja', phone: '050 305 3740' },
] as const

export const BOARD = {
  term: '2026–2027',
  chair: { name: 'Anna-Maija Hakalin', role: 'Puheenjohtaja' },
  members: [
    { name: 'Markku Hukka', role: 'Varapuheenjohtaja' },
    { name: 'Kimmo Karttunen', role: 'Saunatonttu' },
    { name: 'Tor Kosonen', role: 'Saunatonttu' },
    { name: 'Aaro Nikulainen', role: 'Saunatonttu' },
    { name: 'Tuula Parviainen', role: '' },
    { name: 'Irja Suomalainen', role: 'Rahastonhoitaja' },
  ],
  deputies: [
    { name: 'Tuija Lautamatti', role: 'Sihteeri' },
    { name: 'Heli Kuivalainen', role: '' },
    { name: 'Elisa Repo', role: '' },
    { name: 'Mika Solonen', role: '' },
  ],
} as const

export interface PriceRow {
  label: string
  price: string
  detail?: string
}

/** Price list 1.9.2026–31.8.2027 (club website "Hinnasto", updated 1.11.2026). */
export const PRICE_PERIOD = '1.9.2026–31.8.2027'

export const MEMBERSHIP: readonly PriceRow[] = [
  { label: 'Aikuinen', price: '80 €', detail: 'kausi' },
  { label: 'Nuori 15–18 v. ja opiskelija', price: '40 €', detail: 'kausi' },
  { label: 'Lapsi alle 15 v.', price: '10 €', detail: 'kausi' },
]

export const MEMBERSHIP_HALF: readonly PriceRow[] = [
  { label: 'Aikuinen', price: '40 €', detail: '1.3.–31.8.2027' },
  { label: 'Nuori ja opiskelija', price: '20 €', detail: '1.3.–31.8.2027' },
]

export const VISITOR: readonly PriceRow[] = [
  { label: 'Saunamaksu vierailijalta', price: '6 €', detail: 'yleisillä vuoroilla' },
  { label: 'Lapsi 5–15 v. aikuisen seurassa', price: '1 €' },
  { label: 'Suihku yleisillä vuoroilla', price: '2 €', detail: 'henkilö, myös jäsenet' },
  { label: 'Vain avannossa käynti saunavuorojen ulkopuolella', price: '40 €', detail: 'kausi' },
]

export interface RentalOption {
  id: 'jasen' | 'yksityinen' | 'yhteiso'
  title: string
  who: string
  price: string
  base: string
  extra: string
}

export const RENTAL: readonly RentalOption[] = [
  {
    id: 'jasen',
    title: 'Jäsenen privaattivuoro',
    who: 'Seuran jäsenille',
    price: '40 €',
    base: '5 tuntia, enintään 10 henkeä',
    extra: 'Yli 10 hengeltä 5 € / henkilö, lisätunnit 10 € / tunti',
  },
  {
    id: 'yksityinen',
    title: 'Ulkopuolinen yksityishenkilö',
    who: 'Perheille ja ystäväporukoille',
    price: '90 €',
    base: '5 tuntia, perhe tai enintään 8 henkeä',
    extra: 'Yli 8 hengeltä 5 € / henkilö, lisätunnit 10 € / tunti',
  },
  {
    id: 'yhteiso',
    title: 'Ulkopuolinen yhteisö',
    who: 'Yrityksille, työporukoille ja yhdistyksille',
    price: '170 €',
    base: '5 tuntia, enintään 15 henkeä',
    extra: 'Yli 15 hengeltä 5 € / henkilö, lisätunnit 10 € / tunti',
  },
]

export const RENTAL_OTHER: readonly PriceRow[] = [
  { label: 'Kokouskäyttö ilman saunaa', price: '50 €', detail: 'tapahtuma' },
  { label: 'Siivous ostettuna', price: '50 €', detail: 'vuokrauskerta' },
  { label: 'Juhlat ja muut erikoistapaukset', price: 'Hinnoitellaan erikseen' },
]

/** Fireplace room equipment (club website "Yhteystiedot / Sauna varaus"). */
export const TAKKATUPA = [
  'Takka ja polttopuut',
  'Nuotiopaikka ulkona, puut pihavarastossa',
  'Kaksilevyinen hella',
  'Jääkaappi ja mikroaaltouuni',
  'Kahvin- ja vedenkeitin',
  '3 litran kattila',
  'Kahvikupit noin 20 hengelle',
  'Lautasia, laseja ja aterimia jonkin verran',
] as const

/** Google Business Profile, checked 17.12.2026. Quoted word for word, original language only. */
export const GOOGLE = {
  rating: '4,3',
  count: 3,
  checked: '17.12.2026',
  reviews: [
    {
      author: 'Hannu M.',
      stars: 4,
      lang: 'fi',
      text: 'Viihtyisa paikka avantouinnille  ja ellei ole jäätä, niin silloin vain uinnille. Sauna lämpenee kesällä kerran viikkoon ja talvella 3 kertaa viikkoon.',
    },
    {
      author: 'Mike C.',
      stars: 4,
      lang: 'en',
      text: "This is a large log cabin sauna located near a lake, capable of being rented for either couples, or up to about 15-20 people. It's grounds are well cared for and the lake is tempting a swim for afterwards. …",
    },
  ],
} as const

/** The association's rules (yhdistyksen säännöt), migrated from the club website, abridged headings kept. */
export const RULES: ReadonlyArray<{ n: number; title: string; body: readonly string[] }> = [
  { n: 1, title: 'Yhdistyksen nimi ja kotipaikka', body: ['Yhdistyksen nimi on Kontiolahden Avantouimarit ry. ja sen kotipaikka on Kontiolahti.'] },
  {
    n: 2,
    title: 'Tarkoitus ja toiminnan laatu',
    body: [
      'Yhdistyksen tarkoituksena on edistää ja kehittää, sekä ylläpitää avantouintiharrastusta yhdistyksen kotipaikkakunnalla ja lähiympäristössä.',
      'Tarkoituksensa toteuttamiseksi yhdistys ylläpitää avantouintipaikkaa, järjestää avantouintitilaisuuksia, harjoittaa alaansa koskevaa julkaisutoimintaa, toimeenpanee näytöksiä ja juhlia, sekä esitelmä-, opetus-, ja kerhotilaisuuksia.',
      'Toimintansa tukemiseksi yhdistys kantaa jäseniltään jäsenmaksuja, voi ottaa vastaan lahjoituksia, avustuksia ja testamentteja, omistaa toimintaansa varten tarpeellista kiinteää tai irtainta omaisuutta sekä toimeenpanna asianomaisen luvan saatuaan arpajaisia, rahankeräyksiä, juhla- ja huvitilaisuuksia.',
    ],
  },
  {
    n: 3,
    title: 'Jäsenet',
    body: [
      'Yhdistyksen varsinaisiksi jäseniksi voidaan hyväksyä henkilö, joka hyväksyy yhdistyksen tarkoituksen.',
      'Kannattavaksi jäseneksi voidaan hyväksyä yksityinen henkilö tai oikeuskelpoinen yhteisö, joka haluaa tukea yhdistyksen tarkoitusta ja toimintaa.',
      'Varsinaiset jäsenet ja kannattavat jäsenet hyväksyy hakemuksesta yhdistyksen hallitus.',
      'Kunniapuheenjohtajaksi tai kunniajäseneksi voidaan hallituksen esityksestä yhdistyksen kokouksessa kutsua henkilö, joka on huomattavasti edistänyt ja tukenut yhdistyksen toimintaa.',
    ],
  },
  {
    n: 4,
    title: 'Jäsenen eroaminen ja erottaminen',
    body: [
      'Jäsenellä on oikeus erota yhdistyksestä ilmoittamalla siitä kirjallisesti hallitukselle tai sen puheenjohtajalle taikka ilmoittamalla erosta yhdistyksen kokouksessa merkittäväksi pöytäkirjaan.',
      'Hallitus voi erottaa jäsenen yhdistyksestä, jos jäsen on jättänyt erääntyneen jäsenmaksunsa maksamatta tai muuten jättänyt täyttämättä ne velvollisuudet, joihin hän on yhdistykseen liittymällä sitoutunut tai on menettelyllään yhdistyksessä tai sen ulkopuolella huomattavasti vahingoittanut yhdistystä tai ei enää täytä laissa taikka yhdistyksen säännöissä mainittuja jäsenyyden ehtoja.',
    ],
  },
  {
    n: 5,
    title: 'Liittymis- ja jäsenmaksu',
    body: [
      'Varsinaisilta jäseniltä ja kannattavilta jäseniltä perittävän liittymismaksun ja vuotuisen jäsenmaksun suuruudesta erikseen kummallekin jäsenryhmälle päättää vuosikokous. Vapaaehtoisen tukimaksun maksaneet jäsenet saavat alennusta em. maksuista maksamansa tukimaksun suhteessa. Maksettu tukimaksu 500 € = alennus 50 % ja maksettu tukimaksu 250 € = alennus 25 %.',
      'Kunniapuheenjohtaja ja kunniajäsenet eivät suorita jäsenmaksuja.',
    ],
  },
  {
    n: 6,
    title: 'Hallitus',
    body: [
      'Yhdistyksen asioita hoitaa hallitus, johon kuuluu vuosikokouksessa valitut puheenjohtaja ja 5 muuta varsinaista jäsentä sekä 5 varajäsentä.',
      'Varsinaisten jäsenten ja varajäsenten toimikausi on 2 vuotta. Heistä on vuosittain erovuorossa puolet tai lähinnä puolet.',
      'Hallitus valitsee keskuudestaan varapuheenjohtajan sekä ottaa keskuudestaan tai ulkopuoleltaan sihteerin, rahastonhoitajan ja muut tarvittavat toimihenkilöt.',
      'Hallitus kokoontuu puheenjohtajan tai hänen estyneenä ollessaan varapuheenjohtajan kutsusta, kun he katsovat siihen olevan aihetta tai kun vähintään puolet hallituksen jäsenistä sitä vaatii.',
      'Hallitus on päätösvaltainen, kun puolet sen jäsenistä ja lisäksi puheenjohtaja tai varapuheenjohtaja on läsnä. Äänestykset ratkaistaan ehdottomalla enemmistöllä. Äänten mennessä tasan ratkaisee puheenjohtajan ääni, vaaleissa kuitenkin arpa.',
    ],
  },
  { n: 7, title: 'Yhdistyksen nimen kirjoittaminen', body: ['Yhdistyksen nimen kirjoittaa hallituksen puheenjohtaja tai varapuheenjohtaja, jompikumpi yhdessä sihteerin tai rahastonhoitajan kanssa.'] },
  {
    n: 8,
    title: 'Tilikausi ja tilintarkastus',
    body: [
      'Yhdistyksen tilikausi on 1.9.–31.8.',
      'Tilinpäätös tarvittavine asiakirjoineen ja hallituksen vuosikertomus on annettava tilintarkastajille viimeistään kolme viikkoa ennen vuosikokousta. Tilintarkastajien tulee antaa kirjallinen lausuntonsa viimeistään kaksi viikkoa ennen vuosikokousta hallitukselle.',
    ],
  },
  {
    n: 9,
    title: 'Yhdistyksen kokoukset',
    body: [
      'Yhdistyksen vuosikokous pidetään vuosittain hallituksen määräämänä päivänä syys–marraskuussa.',
      'Ylimääräinen kokous pidetään, kun yhdistyksen kokous niin päättää, tai kun hallitus katsoo siihen olevan aihetta tai kun vähintään kymmenesosa (1/10) yhdistyksen äänioikeutetuista jäsenistä sitä hallitukselta erityisesti ilmoitettua asiaa varten kirjallisesti vaatii. Kokous on pidettävä kolmenkymmenen vuorokauden kuluessa siitä, kun vaatimus sen pitämisestä on esitetty hallitukselle.',
      'Yhdistyksen kokouksissa jokaisella varsinaisella jäsenellä on yksi ääni. Jäsenmaksun maksamisensa 3 kuukauden ajan erääntymisestä laiminlyönyt ei saa käyttää äänioikeuttaan. Kunniapuheenjohtajalla, kunniajäsenellä ja kannattavalla jäsenellä on kokouksessa läsnäolo- ja puheoikeus.',
      'Yhdistyksen kokouksen päätökseksi tulee, ellei säännöissä ole toisin määrätty, se mielipide, jota on kannattanut yli puolet annetuista äänistä. Äänten mennessä tasan ratkaisee kokouksen puheenjohtajan ääni, vaaleissa kuitenkin arpa.',
    ],
  },
  {
    n: 10,
    title: 'Yhdistyksen kokousten koollekutsuminen',
    body: [
      'Hallituksen on kutsuttava yhdistyksen kokoukset koolle vähintään seitsemän vuorokautta ennen kokousta jäsenille postitetuilla kirjeillä, tai julkaisemalla kokouskutsu yhdistyksen kotipaikkakunnalla ilmestyvässä sanomalehdessä ja esitettävä yhdistyksen ilmoitustaululla.',
    ],
  },
  {
    n: 11,
    title: 'Vuosikokous',
    body: [
      'Yhdistyksen vuosikokouksessa käsitellään seuraavat asiat: 1. Kokouksen avaus. 2. Valitaan kokouksen puheenjohtaja, sihteeri, kaksi pöytäkirjantarkastajaa ja kaksi ääntenlaskijaa. 3. Todetaan kokouksen laillisuus ja päätösvaltaisuus. 4. Hyväksytään kokouksen esityslista. 5. Esitetään tilinpäätös, toimintakertomus ja tilintarkastajien lausunto. 6. Päätetään tilinpäätöksen vahvistamisesta ja vastuuvapauden myöntämisestä hallitukselle ja muille vastuuvelvollisille. 7. Vahvistetaan toimintasuunnitelma, tulo- ja menoarvio sekä liittymis- ja jäsenmaksujen suuruudet. 8. Valitaan hallituksen puheenjohtaja ja muut jäsenet erovuoroisten tilalle. 9. Valitaan yksi tai kaksi tilintarkastajaa ja heille varatilintarkastajat. 10. Käsitellään muut kokouskutsussa mainitut asiat.',
      'Mikäli yhdistyksen jäsen haluaa jonkin asian yhdistyksen vuosikokouksen käsiteltäväksi, on hänen ilmoitettava siitä kirjallisesti hallitukselle niin hyvissä ajoin, että asia voidaan sisällyttää kokouskutsuun.',
    ],
  },
  { n: 12, title: 'Yhdistyksen omaisuudesta päättäminen', body: ['Yhdistyksen omaisuuden myymisestä, vaihtamisesta ja kiinnittämisestä päättää yhdistyksen kokous.'] },
  {
    n: 13,
    title: 'Sääntöjen muuttaminen ja yhdistyksen purkaminen',
    body: [
      'Päätös sääntöjen muuttamisesta ja yhdistyksen purkamisesta on tehtävä yhdistyksen kokouksessa vähintään kolmen neljäsosan (3/4) enemmistöllä annetuista äänistä. Kokouskutsussa on mainittava sääntöjen muuttamisesta tai yhdistyksen purkamisesta.',
      'Yhdistyksen purkautuessa käytetään yhdistyksen varat yhdistyksen tarkoituksen edistämiseen purkamisesta päättävän kokouksen määräämällä tavalla. Yhdistyksen tullessa lakkautetuksi käytetään sen varat samaan tarkoitukseen.',
    ],
  },
  { n: 14, title: 'Saavutetut jäsenoikeudet', body: ['Tällä sääntömuutoksella ei loukata saavutettuja jäsenoikeuksia.'] },
]
