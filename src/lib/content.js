// Treści strony trzymane są jako pliki .html z nagłówkiem YAML (frontmatter):
//   src/content/wpisy/<adres>.html   – artykuły poradnika  -> /<adres>/
//   src/content/uslugi/<adres>.html  – usługi              -> /uslugi/<adres>/
//   src/content/strony/<adres>.html  – strony              -> /<adres>/  (index = strona główna)
import matter from 'gray-matter';

function load(files, kind) {
  return Object.entries(files)
    .map(([path, raw]) => {
      const slug = path.split('/').pop().replace(/\.html$/, '');
      const { data, content } = matter(raw);
      return { slug, kind, data, html: content };
    })
    .filter((e) => !e.data.draft);
}

const byDateDesc = (a, b) => String(b.data.date).localeCompare(String(a.data.date));

export const posts = load(import.meta.glob('/src/content/wpisy/*.html', { query: '?raw', import: 'default', eager: true }), 'wpis').sort(byDateDesc);
export const services = load(import.meta.glob('/src/content/uslugi/*.html', { query: '?raw', import: 'default', eager: true }), 'usluga').sort(byDateDesc);
export const pages = load(import.meta.glob('/src/content/strony/*.html', { query: '?raw', import: 'default', eager: true }), 'strona');

export const servicesAlpha = [...services].sort((a, b) =>
  (a.data.navLabel || a.data.title).localeCompare(b.data.navLabel || b.data.title, 'pl'));

export const CATEGORIES = { poradnik: 'Poradnik', 'bez-kategorii': 'Bez kategorii' };
export const postsIn = (cat) => posts.filter((p) => (p.data.category || 'poradnik') === cat);

export const urlOf = (e) =>
  e.kind === 'usluga' ? `/uslugi/${e.slug}/` : e.slug === 'index' ? '/' : `/${e.slug}/`;

export const isIndexable = (e) => !String(e.data.robots || '').includes('noindex');
