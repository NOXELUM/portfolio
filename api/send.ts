// Vercel Function: POST /api/send  ->  emails the message to you via Resend.
// Env vars (Vercel -> Settings -> Environment Variables):
//   RESEND_API_KEY  (required)
//   CONTACT_TO      (optional, defaults to the address below; with the free onboarding@resend.dev
//                    sender, Resend only delivers to the email you registered your Resend account with)
const TO = process.env.CONTACT_TO || 'danghaibui6@gmail.com'

const hits = new Map<string, { n: number; reset: number }>()
const limited = (ip: string) => {
  const now = Date.now()
  const h = hits.get(ip)
  if (!h || now > h.reset) { hits.set(ip, { n: 1, reset: now + 60_000 }); return false }
  h.n += 1
  return h.n > 3
}
const esc = (s: string) => s.replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!)
const json = (body: unknown, status = 200) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } })

export async function POST(request: Request): Promise<Response> {
  const key = process.env.RESEND_API_KEY
  if (!key) return json({ error: 'not_configured' }, 503)

  const ip = (request.headers.get('x-forwarded-for') || 'unknown').split(',')[0].trim()
  if (limited(ip)) return json({ error: 'rate_limited' }, 429)

  let body: Record<string, unknown>
  try { body = await request.json() } catch { return json({ error: 'bad_json' }, 400) }

  if (typeof body.website === 'string' && body.website) return json({ ok: true }) // honeypot: pretend success

  const name = String(body.name ?? '').trim()
  const email = String(body.email ?? '').trim()
  const message = String(body.message ?? '').trim()
  if (name.length < 2 || name.length > 100) return json({ error: 'invalid_name' }, 400)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 200) return json({ error: 'invalid_email' }, 400)
  if (message.length < 10 || message.length > 4000) return json({ error: 'invalid_message' }, 400)

  const res = await fetch('https://api.resend.com/emails', {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'content-type': 'application/json' },
    body: JSON.stringify({
      from: 'Portfolio <onboarding@resend.dev>',
      to: [TO],
      reply_to: email,
      subject: `Portfolio: ${name.replace(/[\r\n]/g, ' ').slice(0, 80)}`,
      html: `<p><b>${esc(name)}</b> &lt;${esc(email)}&gt;</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    }),
  })
  if (!res.ok) return json({ error: 'send_failed' }, 502)
  return json({ ok: true })
}
