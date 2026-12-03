// Adresy stron spamowych wstrzykniętych do starego WordPressa (wrzesień 2026).
// Dla nich zwracamy 410 Gone (Google szybciej usuwa je z indeksu); wszystkie inne adresy idą dalej do strony.
const GONE = new Set([
  "9left1vziyputqm",
  "aag8rlrhjk47exn",
  "bloemenpatronen-op-fruitautomaten-waar-spelers-op-letten",
  "cd3lnc33m",
  "dgq9xt8slfbx",
  "discovering-realm-gambling-enterprise-online-a-comprehensive-overview",
  "guia-completo-de-roleta-americana-truques-dicas-e-estrategias",
  "high-roller-casino-2026-the-ultimate-guide",
  "htmv",
  "immersive-roulette-australia-a-complete-guide",
  "ktx",
  "ldaqxyqpf",
  "the-best-online-casino-european-roulette",
  "the-ultimate-guide-to-playing-roulette-casino",
  "trusted-casino-for-experts-a-comprehensive-guide",
  "upcjspndfo"
]);

export async function onRequest(context) {
  const slug = new URL(context.request.url).pathname.replace(/^\/+|\/+$/g, '');
  if (!GONE.has(slug)) return context.next();
  return new Response('<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>410 – strona usunięta</title><p>Ta strona została trwale usunięta. <a href="/">AP Dent Piaseczno</a></p>', {
    status: 410,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex', 'Cache-Control': 'no-store' },
  });
}
