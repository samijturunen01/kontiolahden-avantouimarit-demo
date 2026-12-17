/**
 * Image pipeline configuration (npm run images → scripts/process-images.mjs).
 *
 * Every photo is the club's own (Kontiolahden Avantouimarit ry: Facebook page and the old blog),
 * see docs/ASSET_PROVENANCE.md. Crops ([left, top, width, height]) are art-directed phone or
 * thumbnail versions of the same photo.
 */
const O = 'source-assets/original/facebook/'
const wide = [480, 720, 960, 1280, 1600, 2048, 2560, 3051]
const band = [480, 720, 960, 1280, 1600, 2048, 2560, 3051]
const phone = [400, 600, 800, 1000]
const thumb = [320, 480, 640, 900]
const card = [480, 720, 960, 1280, 1600]

export default {
  outDir: 'public/images',
  manifest: 'src/data/images.generated.json',
  /** WebP quality: phone photos taken in low light deserve a higher value. */
  quality: 82,
  images: {
    // Home hero (full-bleed hybrid) and its thumbnails
    'hero-sauna-kuutamo': { file: O + 'sauna-kuutamolla.jpg', widths: wide },
    'hero-sauna-kuutamo-phone': { file: O + 'sauna-kuutamolla.jpg', widths: phone, crop: [1050, 250, 1300, 1123] },
    'thumb-avanto': { file: O + 'avanto-pakkasaamuna.jpg', widths: thumb, crop: [850, 250, 1500, 1123] },
    'thumb-kesa': { file: O + 'kesaranta-laituri.jpg', widths: thumb, crop: [250, 0, 1195, 896] },
    'thumb-talvisauna': { file: O + 'sauna-talvipaivana.jpg', widths: thumb },

    // Subpage header bands (one photo per page, never the hero photo)
    'band-saunavuorot': { file: O + 'talvilaituri-jaa.jpg', widths: band },
    'band-saunavuorot-phone': { file: O + 'talvilaituri-jaa.jpg', widths: phone, crop: [560, 0, 1300, 1373] },
    'band-vuokraus': { file: O + 'sauna-lumimetsassa.jpg', widths: band },
    'band-vuokraus-phone': { file: O + 'sauna-lumimetsassa.jpg', widths: phone, crop: [520, 0, 880, 922] },
    'band-jasenyys': { file: O + 'polku-laiturille-talvi.jpg', widths: band },
    'band-jasenyys-phone': { file: O + 'polku-laiturille-talvi.jpg', widths: phone, crop: [1060, 0, 880, 896] },
    'band-hinnasto': { file: O + 'auringonlasku-hoytiainen.jpg', widths: band },
    'band-hinnasto-phone': { file: O + 'auringonlasku-hoytiainen.jpg', widths: phone, crop: [980, 0, 1300, 1373] },
    'band-yhdistys': { file: O + 'kevattalkoot-ranta.jpg', widths: band },
    'band-yhdistys-phone': { file: O + 'kevattalkoot-ranta.jpg', widths: phone, crop: [480, 0, 880, 922] },

    // Content photos
    avanto: { file: O + 'avanto-pakkasaamuna.jpg', widths: card },
    'avantoportaat': { file: O + 'avantoportaat-joulu.jpg', widths: card },
    'kyltti': { file: O + 'kyltti-ja-pelastusrengas.jpg', widths: [480, 720, 960, 1440] },
    'revontulet': { file: O + 'revontulet-rannalla.jpg', widths: [480, 720, 1024] },
    'sauna-kesa': { file: O + 'sauna-kesalla.jpg', widths: [480, 720, 858] },
    'tyyni-jarvi': { file: O + 'tyyni-jarvi-aallonmurtajat.jpg', widths: card },
    'takkatupa': { file: O + 'takkatupa-kahvit.jpg', widths: card },
    'terassi': { file: O + 'terassi-penkit.jpg', widths: [400, 600, 896] },
    'sauna-ilta': { file: O + 'sauna-illalla.jpg', widths: card },
    'aallonmurtaja': { file: O + 'aallonmurtaja-kevat.jpg', widths: card },
    'laituri-huurre': { file: O + 'laituri-huurteessa.jpg', widths: [400, 600, 900, 1200] },
    'iltarusko': { file: O + 'iltarusko-rannalla.jpg', widths: card },
    'ilta-aurinko': { file: O + 'ilta-aurinko-mannikko.jpg', widths: card },
    'jaavallit': { file: O + 'jaavallit-rannalla.jpg', widths: card },
    'kesaranta': { file: O + 'kesaranta-laituri.jpg', widths: card },
    'talvisauna': { file: O + 'sauna-talvipaivana.jpg', widths: [480, 720, 960] },
    'laituri-lasku': { file: 'source-assets/original/blog/laituri-auringonlasku.jpg', widths: card },
  },
}
