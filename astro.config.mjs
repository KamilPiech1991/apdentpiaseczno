import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import matter from 'gray-matter';

const SITE = 'https://apdentpiaseczno.pl';
const NOINDEX = ['/stary-cennik/', '/rodo/', '/regulamin/', '/polityka-prywatnosci/', '/bez-kategorii/'];

// data ostatniej zmiany każdej podstrony (do sitemap.xml)
const lastmod = {};
for (const [dir, prefix] of [['wpisy', '/'], ['uslugi', '/uslugi/'], ['strony', '/']]) {
  for (const f of fs.readdirSync(`./src/content/${dir}`)) {
    if (!f.endsWith('.html')) continue;
    const { data } = matter(fs.readFileSync(`./src/content/${dir}/${f}`, 'utf8'));
    const slug = f.replace(/\.html$/, '');
    const url = slug === 'index' ? `${SITE}/` : `${SITE}${prefix}${slug}/`;
    const d = data.modified || data.updated || data.date;
    if (d) lastmod[url] = new Date(d).toISOString();
  }
}

export default defineConfig({
  site: SITE,
  trailingSlash: 'always',
  build: { format: 'directory', inlineStylesheets: 'auto' },
  compressHTML: true,
  integrations: [
    sitemap({
      filter: (page) => !NOINDEX.some((p) => page.endsWith(p)) && !/\/page\/\d+\/$/.test(page),
      serialize(item) {
        if (lastmod[item.url]) item.lastmod = lastmod[item.url];
        return item;
      },
    }),
  ],
});
