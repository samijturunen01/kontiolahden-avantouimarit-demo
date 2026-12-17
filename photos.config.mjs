/**
 * Photos to prepare (npm run photos:prepare): the chosen raw photos from the club's own Facebook page
 * (git-ignored source-assets/facebook-raw/) copied to source-assets/original/ with descriptive names.
 * Sources of every photo: docs/ASSET_PROVENANCE.md. No licence plates or other personal data needed blurring.
 */
export default {
  from: 'source-assets/facebook-raw',
  to: 'source-assets/original',
  photos: [
    { from: 'kav-fb-016.jpg', to: 'facebook/sauna-kuutamolla.jpg' },
    { from: 'kav-fb-028.jpg', to: 'facebook/avanto-pakkasaamuna.jpg' },
    { from: 'kav-fb-004.jpg', to: 'facebook/kesaranta-laituri.jpg' },
    { from: 'kav-fb-113.jpg', to: 'facebook/sauna-talvipaivana.jpg' },
    { from: 'kav-fb-024.jpg', to: 'facebook/talvilaituri-jaa.jpg' },
    { from: 'kav-fb-051.jpg', to: 'facebook/sauna-lumimetsassa.jpg' },
    { from: 'kav-fb-012.jpg', to: 'facebook/polku-laiturille-talvi.jpg' },
    { from: 'kav-fb-019.jpg', to: 'facebook/auringonlasku-hoytiainen.jpg' },
    { from: 'kav-fb-034.jpg', to: 'facebook/kevattalkoot-ranta.jpg' },
    { from: 'kav-fb-093.jpg', to: 'facebook/kyltti-ja-pelastusrengas.jpg' },
    { from: 'kav-fb-055.jpg', to: 'facebook/avantoportaat-joulu.jpg' },
    { from: 'kav-fb-044.jpg', to: 'facebook/revontulet-rannalla.jpg' },
    { from: 'kav-fb-046.jpg', to: 'facebook/sauna-kesalla.jpg' },
    { from: 'kav-fb-021.jpg', to: 'facebook/tyyni-jarvi-aallonmurtajat.jpg' },
    { from: 'kav-fb-039.jpg', to: 'facebook/takkatupa-kahvit.jpg' },
    { from: 'kav-fb-007.jpg', to: 'facebook/terassi-penkit.jpg' },
    { from: 'kav-fb-002.jpg', to: 'facebook/sauna-illalla.jpg' },
    { from: 'kav-fb-035.jpg', to: 'facebook/aallonmurtaja-kevat.jpg' },
    { from: 'kav-fb-056.jpg', to: 'facebook/laituri-huurteessa.jpg' },
    { from: 'kav-fb-029.jpg', to: 'facebook/iltarusko-rannalla.jpg' },
    { from: 'kav-fb-003.jpg', to: 'facebook/ilta-aurinko-mannikko.jpg' },
    { from: 'kav-fb-025.jpg', to: 'facebook/jaavallit-rannalla.jpg' },
  ],
}
