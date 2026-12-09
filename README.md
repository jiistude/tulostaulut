# PuHu tulostaulut

Selaimessa toimivat koripallon tulostaulut osoitteessa https://tulostaulut.puhujuniorit.fi

| Osoite | Taulu |
|---|---|
| `/` | Valintasivu |
| `/turnaus/` | Turnausversio: 2 × 12 tai 2 × 15 min, puoliaikatauko 3 min, jatkoaika 3 min, joukkuevirheet puoliajoittain (raja 7), 1 aikalisä per puoliaika ja per jatkoaika |
| `/ohje/` | Käyttöohje ajanottajille |
| `/sarjapelit/` | Sarjapelit: 4 × 10 tai 4 × 8 min, tauot 2 / 5 / 2 min, joukkuevirheraja 4, aikalisät 2 + 3 + 1 per jatkoaika, ennakkolaskuri valinnaisena |

## Miten tämä toimii

- Jokainen taulu on yksi HTML-tiedosto. Palvelinta tai tietokantaa ei ole.
- Pelitilanne tallentuu sen laitteen selaimeen, jolla taulua käytetään. Toinen laite ei näe sitä.
- Offline-tuki (`docs/sw.js`): kun sivu on avattu kerran verkkoyhteyden kanssa, se aukeaa jatkossa myös ilman verkkoa.
- Päivitykset näkyvät laitteella vasta toisella avauskerralla julkaisun jälkeen. Ensimmäisellä kerralla näytetään tallennettu versio, ja uusi haetaan taustalla.

## Julkaisu

GitHub Pages, haara `main`, kansio `/docs`. Oma osoite tiedostossa `docs/CNAME`.
DNS: CNAME `tulostaulut` → `jiistude.github.io`.

Muutokset tehdään pull requestina. Kun `docs/`-kansioon lisätään uusia tiedostoja, lisää ne `sw.js`:n `CORE`-listaan ja nosta versionumeroa (esim. `tulostaulut-v2` → `v3`).
