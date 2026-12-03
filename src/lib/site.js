// Dane gabinetu – jedno miejsce do edycji (używane w schema.org, stopce i meta)
export const SITE = {
  url: 'https://apdentpiaseczno.pl',
  name: 'AP Dent na Pelikanów',
  brand: 'AP Dent',
  legalName: 'A.P Dent na Pelikanów',
  phone: '+48227025470',
  phoneDisplay: '22 702 54 70',
  phone2: '+48883119737',
  email: 'kontakt@apdentpiaseczno.pl',
  street: 'ul. Pelikanów 2D',
  postalCode: '05-500',
  city: 'Piaseczno',
  region: 'mazowieckie',
  country: 'PL',
  geo: { lat: 52.07684, lng: 21.00951 },
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=AP%20Dent%20na%20Pelikan%C3%B3w%20Piaseczno',
  logo: '/wp-content/uploads/2024/06/logo_apdent_nowe_kolory.png',
  defaultOgImage: '/wp-content/uploads/2023/03/gab2.png',
  sameAs: ['https://www.facebook.com/profile.php?id=61560966843623'],
  hours: [
    { days: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'], opens: '08:00', closes: '20:00' },
    { days: ['Saturday'], opens: '08:00', closes: '14:00' },
  ],
  gtm: 'GTM-NDGJNKJX',
  hotjar: 5066395,
  postsPerPage: 10,
};

const MONTHS = ['stycznia', 'lutego', 'marca', 'kwietnia', 'maja', 'czerwca', 'lipca', 'sierpnia', 'września', 'października', 'listopada', 'grudnia'];
export function datePL(iso) {
  const [y, m, d] = iso.slice(0, 10).split('-').map(Number);
  return `${d} ${MONTHS[m - 1]} ${y}`;
}

export const abs = (p) => (p && p.startsWith('http') ? p : SITE.url + (p || '/'));
