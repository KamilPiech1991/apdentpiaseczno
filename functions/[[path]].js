// Adresy stron spamowych wstrzykniętych do starego WordPressa (wrzesień 2026).
// Zwracamy 410 Gone, żeby Google szybciej usunął je z indeksu.
// Lista adresów, dla których ta funkcja działa: public/_routes.json
export async function onRequest() {
  return new Response('<!doctype html><meta charset="utf-8"><meta name="robots" content="noindex"><title>410 – strona usunięta</title><p>Ta strona została trwale usunięta. <a href="/">AP Dent Piaseczno</a></p>', {
    status: 410,
    headers: { 'Content-Type': 'text/html; charset=utf-8', 'X-Robots-Tag': 'noindex' },
  });
}
