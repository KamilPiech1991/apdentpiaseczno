// Kanał RSS poradnika: /feed/
import { posts } from '../lib/content.js';
import { SITE } from '../lib/site.js';
const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
export function GET() {
  const items = posts.slice(0, 20).map((p) => `<item><title>${esc(p.data.title)}</title><link>${SITE.url}/${p.slug}/</link><guid>${SITE.url}/${p.slug}/</guid><pubDate>${new Date(p.data.published || p.data.date).toUTCString()}</pubDate><description>${esc(p.data.description || p.data.lead)}</description></item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>AP Dent – Poradnik</title><link>${SITE.url}/poradnik/</link><description>Porady stomatologów AP Dent Piaseczno</description><language>pl</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
