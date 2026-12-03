# apdentpiaseczno.pl

Strona gabinetu stomatologicznego **AP Dent na Pelikanów** (Piaseczno). Zbudowana w [Astro](https://astro.build) jako statyczna strona, hostowana na **Cloudflare Pages**. Każdy push na gałąź `main` automatycznie publikuje stronę (ok. 1 min).

Strona powstała w grudniu 2026 przez przeniesienie treści ze starego WordPressa: adresy URL, treści i wygląd zostały zachowane 1:1.

## Jak edytować treści (bezpośrednio na GitHubie)

Wszystkie treści to pliki `.html` z nagłówkiem (frontmatter) między liniami `---`.

| Co | Gdzie | Adres na stronie |
|---|---|---|
| Artykuły poradnika | `src/content/wpisy/<adres>.html` | `/<adres>/` |
| Usługi | `src/content/uslugi/<adres>.html` | `/uslugi/<adres>/` |
| Strony (cennik, kontakt, o nas, promocje…) | `src/content/strony/<adres>.html` | `/<adres>/` |
| Strona główna | `src/content/strony/index.html` | `/` |
| Menu i nagłówek | `src/chrome/header.html` | – |
| Stopka (godziny, kontakt) | `src/chrome/footer.html` | – |
| Dane gabinetu do schema.org (NAP, godziny, GTM) | `src/lib/site.js` | – |

### Nowy artykuł
1. Skopiuj dowolny plik z `src/content/wpisy/`, nadaj nazwę = adres URL (np. `implant-zeba-krok-po-kroku.html`).
2. Uzupełnij nagłówek:
```yaml
---
seoTitle: "Tytuł w Google (do ~60 znaków) - AP Dent"
description: "Opis w Google (do ~155 znaków)."
title: "Nagłówek H1 artykułu"
lead: "Krótki wstęp pod tytułem."
date: "2026-12-10T10:00:00"
category: "poradnik"
image: "/wp-content/uploads/2026/12/zdjecie.webp"
imageAlt: "Opis zdjęcia"
ogImage: "/wp-content/uploads/2026/12/zdjecie.jpg"
---
<p>Treść artykułu w HTML…</p>
<h2>Śródtytuł</h2>
```
3. Zdjęcia wrzuć do `public/wp-content/uploads/<rok>/<miesiąc>/` (najlepiej `.webp`, szer. do 1600 px).
4. Zatwierdź zmiany (Commit) – artykuł sam pojawi się w poradniku, mapie strony, sitemap.xml i RSS.

Pole `draft: true` ukrywa wpis. Pole `robots: "noindex, follow"` wyłącza indeksowanie.

## SEO wbudowane w stronę
- te same adresy URL co w WordPressie + przekierowania 301 (`public/_redirects`),
- title, description, canonical, Open Graph, Twitter Card na każdej podstronie,
- schema.org: `Dentist`/`LocalBusiness` (NAP, godziny, geo), `WebSite`, `BreadcrumbList`, `BlogPosting`, `MedicalWebPage` + `MedicalProcedure` dla usług, `FAQPage` z akordeonów,
- `sitemap-index.xml` z datami modyfikacji, `robots.txt`, RSS `/feed.xml`,
- obrazy WebP, lazy-loading, preload zdjęcia hero i fontów, brak zbędnego JS z wtyczek WP,
- strony spamowe po włamaniu na stary WordPress zwracają **410 Gone** (`functions/[[path]].js`, lista w `public/_routes.json`).

## Cookies
Baner zgód (RODO + Google Consent Mode v2) jest w `src/components/CookieConsent.astro`. Do czasu zgody GTM działa w trybie „denied”, a Hotjar nie jest ładowany. Link „Ustawienia cookies” jest w stopce.

## Lokalnie
```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # wynik w dist/
```

## Cloudflare Pages – ustawienia
- Framework preset: **Astro**
- Build command: `npm run build`
- Build output directory: `dist`
- Zmienna środowiskowa: `NODE_VERSION=22`
