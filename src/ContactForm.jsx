import { useState } from 'react'
import { profile, ui } from './data'

const Svg = ({ size = 16, className, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>{children}</svg>
)
const ArrowUpRight = ({ size }) => <Svg size={size}><path d="M7 17 17 7M8 7h9v9" /></Svg>
const Loader2 = ({ size, className }) => <Svg size={size} className={className}><path d="M21 12a9 9 0 1 1-6.22-8.56" /></Svg>

export default function ContactForm({ lang }) {
  const [v, setV] = useState({ name: '', email: '', message: '', website: '' })
  const [errs, setErrs] = useState({})
  const [status, setStatus] = useState('idle')
  const f = ui.form
  const set = (k) => (e) => { setV(p => ({ ...p, [k]: e.target.value })); setErrs(p => ({ ...p, [k]: '' })) }

  const mailto = `mailto:${profile.email}?subject=${encodeURIComponent('Portfolio – ' + (v.name || ''))}&body=${encodeURIComponent(v.message + '\n\n— ' + v.name + ' (' + v.email + ')')}`

  const submit = async (e) => {
    e.preventDefault()
    const next = {}
    if (v.name.trim().length < 2) next.name = f.errName[lang]
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.email.trim())) next.email = f.errEmail[lang]
    if (v.message.trim().length < 10) next.message = f.errMessage[lang]
    setErrs(next)
    if (Object.keys(next).length) return
    setStatus('sending')
    try {
      const r = await fetch('/api/send', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(v) })
      if (!r.ok) throw new Error(String(r.status))
      setStatus('ok')
      setV({ name: '', email: '', message: '', website: '' })
    } catch { setStatus('err') }
  }

  return (
    <form className={`cform ${status}`} onSubmit={submit} noValidate aria-busy={status === 'sending'}>
      <div className="row">
        <label><span>{f.name[lang]}</span><input value={v.name} onChange={set('name')} autoComplete="name" placeholder={f.namePh[lang]} aria-invalid={!!errs.name} />{errs.name && <small>{errs.name}</small>}</label>
        <label><span>Email</span><input type="email" value={v.email} onChange={set('email')} autoComplete="email" placeholder="you@example.com" aria-invalid={!!errs.email} />{errs.email && <small>{errs.email}</small>}</label>
      </div>
      <label><span>{f.message[lang]}</span><textarea rows={5} value={v.message} onChange={set('message')} placeholder={f.messagePh[lang]} aria-invalid={!!errs.message} />{errs.message && <small>{errs.message}</small>}</label>
      <input className="hp" tabIndex={-1} autoComplete="off" aria-hidden="true" value={v.website} onChange={set('website')} name="website" />
      <button className="btn primary send" type="submit" disabled={status === 'sending'}>
        {status === 'sending' ? <><Loader2 size={16} className="spin" /> {f.sending[lang]}</> : <>{f.send[lang]} <ArrowUpRight size={16} /></>}
        <i className="wire" aria-hidden="true" />
      </button>
      <p className="fstat" aria-live="polite">
        {status === 'ok' && <span className="ok">&gt; POST /contact 200 OK · {f.ok[lang]}</span>}
        {status === 'err' && <span className="bad">&gt; POST /contact failed · {f.err[lang]} <a href={mailto}>{f.viaMail[lang]}</a></span>}
        {status === 'idle' && <span className="dim">{f.note[lang]}</span>}
      </p>
    </form>
  )
}
