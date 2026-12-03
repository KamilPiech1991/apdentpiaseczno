import { SITE, abs } from './site.js';

const ORG_ID = SITE.url + '/#dentist';
const WEBSITE_ID = SITE.url + '/#website';

export function orgNode() {
  return {
    '@type': ['Dentist', 'MedicalClinic', 'LocalBusiness'],
    '@id': ORG_ID,
    name: SITE.name,
    alternateName: 'AP Dent Piaseczno',
    url: SITE.url + '/',
    logo: abs(SITE.logo),
    image: abs(SITE.defaultOgImage),
    telephone: SITE.phone,
    email: SITE.email,
    priceRange: '$$',
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.street,
      postalCode: SITE.postalCode,
      addressLocality: SITE.city,
      addressRegion: SITE.region,
      addressCountry: SITE.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapsUrl,
    openingHoursSpecification: SITE.hours.map((h) => ({
      '@type': 'OpeningHoursSpecification', dayOfWeek: h.days, opens: h.opens, closes: h.closes,
    })),
    areaServed: ['Piaseczno', 'Józefosław', 'Julianów', 'Konstancin-Jeziorna', 'Lesznowola'].map((n) => ({ '@type': 'City', name: n })),
    medicalSpecialty: ['Dentistry'],
    sameAs: SITE.sameAs,
  };
}

export function websiteNode() {
  return { '@type': 'WebSite', '@id': WEBSITE_ID, url: SITE.url + '/', name: 'AP Dent Piaseczno', inLanguage: 'pl-PL', publisher: { '@id': ORG_ID } };
}

export function breadcrumbNode(url, crumbs) {
  return {
    '@type': 'BreadcrumbList',
    '@id': abs(url) + '#breadcrumb',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: abs(c.url) })),
  };
}

const strip = (s) => s.replace(/<[^>]+>/g, ' ').replace(/&nbsp;|&#160;/g, ' ').replace(/&#8211;/g, '–').replace(/&amp;/g, '&').replace(/\s+/g, ' ').trim();

/** FAQ z akordeonów (Kadence) i z sekcji „FAQ” zbudowanych jako h3 + p */
export function faqNode(url, html) {
  const qa = [];
  const re = /<span class="kt-blocks-accordion-title">([\s\S]*?)<\/span>[\s\S]*?<div class="kt-accordion-panel-inner">([\s\S]*?)<\/div><\/div><\/div>/g;
  let m;
  while ((m = re.exec(html))) {
    const q = strip(m[1]); const a = strip(m[2]);
    if (q && a) qa.push({ q, a });
  }
  if (qa.length < 2) return null;
  return {
    '@type': 'FAQPage',
    '@id': abs(url) + '#faq',
    mainEntity: qa.map(({ q, a }) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  };
}

export function pageNode({ url, title, description, type = 'WebPage', published, modified, image, extra = {} }) {
  const node = {
    '@type': type,
    '@id': abs(url) + '#webpage',
    url: abs(url),
    name: title,
    description,
    inLanguage: 'pl-PL',
    isPartOf: { '@id': WEBSITE_ID },
    about: { '@id': ORG_ID },
    breadcrumb: url === '/' ? undefined : { '@id': abs(url) + '#breadcrumb' },
    ...extra,
  };
  if (published) node.datePublished = published;
  if (modified) node.dateModified = modified;
  if (image) node.primaryImageOfPage = { '@type': 'ImageObject', url: abs(image) };
  return node;
}

export function articleNode({ url, headline, description, published, modified, image }) {
  return {
    '@type': 'BlogPosting',
    '@id': abs(url) + '#article',
    headline,
    description,
    mainEntityOfPage: { '@id': abs(url) + '#webpage' },
    datePublished: published,
    dateModified: modified || published,
    image: image ? [abs(image)] : undefined,
    inLanguage: 'pl-PL',
    author: { '@type': 'Organization', '@id': ORG_ID, name: SITE.name },
    publisher: { '@id': ORG_ID },
  };
}

export function serviceNode({ url, name, description, image }) {
  return {
    '@type': 'MedicalProcedure',
    '@id': abs(url) + '#service',
    name,
    description,
    image: image ? abs(image) : undefined,
    url: abs(url),
    provider: { '@id': ORG_ID },
  };
}

export const graph = (nodes) => JSON.stringify({ '@context': 'https://schema.org', '@graph': nodes.filter(Boolean) });
