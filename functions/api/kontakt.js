// Formularz kontaktowy ze stopki -> e-mail do gabinetu.
// Wysyłka przez Resend (https://resend.com). Ustaw w Cloudflare Pages -> Settings -> Variables and Secrets:
//   RESEND_API_KEY  – klucz API Resend (secret)
//   MAIL_TO         – adres odbiorcy, np. info@apdent.pl
//   MAIL_FROM       – nadawca z domeny zweryfikowanej w Resend, np. "Formularz AP Dent <formularz@apdentpiaseczno.pl>"
const json = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json; charset=utf-8' } });
const esc = (s) => String(s || '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export async function onRequestPost({ request, env }) {
  let f;
  try { f = await request.formData(); } catch { return json(400, { message: 'Nieprawidłowe dane formularza.' }); }
  if (f.get('website')) return json(200, { message: 'Dziękujemy, wiadomość została wysłana.' }); // honeypot (bot)
  const name = (f.get('your-name') || '').toString().trim().slice(0, 200);
  const email = (f.get('your-email') || '').toString().trim().slice(0, 200);
  const message = (f.get('your-message') || '').toString().trim().slice(0, 4000);
  if (!name || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return json(422, { message: 'Podaj imię i poprawny adres e-mail.' });
  if (!env.RESEND_API_KEY || !env.MAIL_TO) return json(503, { message: 'Formularz chwilowo nie działa. Zadzwoń: 22 702 54 70.' });

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      from: env.MAIL_FROM || 'AP Dent – formularz <onboarding@resend.dev>',
      to: env.MAIL_TO.split(',').map((s) => s.trim()),
      reply_to: email,
      subject: `Wiadomość ze strony apdentpiaseczno.pl – ${name}`,
      html: `<p><b>Imię i nazwisko:</b> ${esc(name)}<br><b>E-mail:</b> ${esc(email)}</p><p>${esc(message).replace(/\n/g, '<br>')}</p>`,
    }),
  });
  if (!res.ok) return json(502, { message: 'Nie udało się wysłać wiadomości. Zadzwoń: 22 702 54 70.' });
  return json(200, { message: 'Dziękujemy, wiadomość została wysłana. Odpowiemy najszybciej, jak to możliwe.' });
}

export const onRequest = () => json(405, { message: 'Metoda niedozwolona.' });
