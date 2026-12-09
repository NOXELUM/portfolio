import { useEffect, useMemo, useRef, useState } from 'react'
import PixelField from './PixelField'
import Eclipse from './Eclipse'
import Trace from './Trace'
import Keyboard from './Keyboard'
import { Split } from './Split'
import { gsap } from 'gsap'
import { initStory } from './story'
import { useMagnetic, useSpot, reduced, finePointer } from './hooks'
import { profile, marquee, stack, projects, education, ui } from './data'

function readLang() {
  try { const s = localStorage.getItem('lang'); if (s === 'vi' || s === 'en') return s } catch { /* ignore */ }
  return 'vi'
}

const Github = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .5A11.5 11.5 0 0 0 .5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2c-3.2.7-3.87-1.37-3.87-1.37-.52-1.34-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.76 2.69 1.25 3.35.96.1-.74.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z"/></svg>
)
const Linkedin = ({ size = 16 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.86 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.41v1.56h.05c.48-.9 1.64-1.85 3.37-1.85 3.6 0 4.27 2.37 4.27 5.46v6.28ZM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12ZM7.12 20.45H3.56V9h3.56v11.45ZM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0Z"/></svg>
)

const Svg = ({ size = 16, children }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{children}</svg>
)
const ArrowUpRight = ({ size }) => <Svg size={size}><path d="M7 17 17 7M8 7h9v9" /></Svg>
const Copy = ({ size }) => <Svg size={size}><rect x="9" y="9" width="12" height="12" rx="2" /><path d="M5 15H4a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v1" /></Svg>
const Check = ({ size }) => <Svg size={size}><path d="m4 12 5 5L20 6" /></Svg>
const Download = ({ size }) => <Svg size={size}><path d="M12 3v12m0 0-4-4m4 4 4-4M4 21h16" /></Svg>

/* ---------- boot ---------- */
function Boot({ lang, onDone }) {
  const lines = lang === 'vi' ? ui.boot : ui.bootEn
  const [n, setN] = useState(0)
  const [out, setOut] = useState(false)
  useEffect(() => {
    if (n < lines.length) { const t = setTimeout(() => setN(n + 1), 330); return () => clearTimeout(t) }
    const t = setTimeout(() => { setOut(true); setTimeout(onDone, 600) }, 380)
    return () => clearTimeout(t)
  }, [n, lines.length, onDone])
  const skip = () => { setOut(true); setTimeout(onDone, 300) }
  return (
    <div className={`boot${out ? ' out' : ''}`} role="status" aria-live="polite">
      <div className="boot-inner">
        {lines.slice(0, n).map((l, i) => <p key={i} className={i === n - 1 ? 'ok' : ''}>{l}</p>)}
        <div className="boot-bar"><i style={{ '--b': n / lines.length, transition: 'transform .35s' }} /></div>
        <button onClick={skip}>{ui.skip[lang]}</button>
      </div>
    </div>
  )
}

/* ---------- header ---------- */
function Header({ lang, setLang }) {
  const [s, setS] = useState(false)
  useEffect(() => {
    const f = () => setS(window.scrollY > 24)
    f(); window.addEventListener('scroll', f, { passive: true })
    return () => window.removeEventListener('scroll', f)
  }, [])
  return (
    <header className={`hdr${s ? ' scrolled' : ''}`}>
      <div className="shell">
        <a href="#top" className="logo" aria-label="NOXELUM">
          <span className="logo-mark"><i /><i /><i /><i /></span>NOXELUM
        </a>
        <nav className="nav" aria-label="Primary">
          <a href="#work">{ui.nav.work[lang]}</a>
          <a href="#stack">{ui.nav.stack[lang]}</a>
          <a href="#about">{ui.nav.about[lang]}</a>
          <a href="#contact">{ui.nav.contact[lang]}</a>
        </nav>
        <div className="lang" role="group" aria-label="Language">
          {['vi', 'en'].map(l => (
            <button key={l} aria-pressed={lang === l} onClick={() => setLang(l)}>{l.toUpperCase()}</button>
          ))}
        </div>
      </div>
    </header>
  )
}

/* ---------- hero ---------- */
function Hero({ lang, ready }) {
  const heroRef = useRef(null)
  const nameRef = useRef(null)
  const cta1 = useMagnetic()
  const cta2 = useMagnetic()
  const [pre, setPre] = useState(() => !reduced())
  const st = useRef({ tx: 0, ty: 0, intro: !reduced() })

  // light that follows the pointer across the name (and sweeps through it once on load)
  useEffect(() => {
    const hero = heroRef.current, name = nameRef.current
    if (reduced()) { name.style.setProperty('--mx', '50%'); name.style.setProperty('--my', '50%'); return }
    let x = -300, y = 0, raf = 0, visible = true
    const r0 = name.getBoundingClientRect(); st.current.tx = -300; st.current.ty = y = r0.height * 0.4
    const move = (e) => { if (st.current.intro) return; const r = name.getBoundingClientRect(); st.current.tx = e.clientX - r.left; st.current.ty = e.clientY - r.top }
    const loop = () => {
      raf = requestAnimationFrame(loop)
      if (!visible) return
      const dx = st.current.tx - x, dy = st.current.ty - y
      if (Math.abs(dx) < 0.1 && Math.abs(dy) < 0.1) return // đã tới nơi: không ghi style nữa
      x += dx * (st.current.intro ? 0.35 : 0.14); y += dy * 0.14
      name.style.setProperty('--mx', `${x.toFixed(1)}px`); name.style.setProperty('--my', `${y.toFixed(1)}px`)
    }
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting }); io.observe(hero)
    if (finePointer()) hero.addEventListener('pointermove', move, { passive: true })
    raf = requestAnimationFrame(loop)
    return () => { hero.removeEventListener('pointermove', move); cancelAnimationFrame(raf); io.disconnect() }
  }, [])

  // cinematic intro: the name is wiped in by a sweep of light, then the eclipse rises
  useEffect(() => {
    if (!ready || !pre) return
    const name = nameRef.current
    const w = name.getBoundingClientRect().width
    const tl = gsap.timeline({ delay: 0.25, onComplete: () => { st.current.intro = false; if (!finePointer()) { st.current.tx = w * 0.2; st.current.ty = name.getBoundingClientRect().height * 0.4 } setPre(false) } })
    tl.fromTo(name, { clipPath: 'inset(-20% 100% -20% 0)' }, { clipPath: 'inset(-20% -2% -20% 0)', duration: 1.9, ease: 'power2.inOut' }, 0)
      .to(st.current, { tx: w + 300, duration: 1.9, ease: 'power2.inOut' }, 0)
      .fromTo('.hero .status, .hero .hero-copy, .hero .ctas', { opacity: 0, y: 26 }, { opacity: 1, y: 0, duration: 1, stagger: 0.14, ease: 'power3.out', clearProps: 'transform' }, 1.0)
      .fromTo('.eclipse-wrap .eclipse', { opacity: 0, scale: 0.8 }, { opacity: 1, scale: 1, duration: 1.6, ease: 'power3.out' }, 0.5)
    return () => { tl.kill() }
  }, [ready, pre])

  const parts = profile.name.split(' ')
  const nameLines = [parts.slice(0, -1).join(' '), parts[parts.length - 1]]
  return (
    <section className="hero" id="top" ref={heroRef}>
      <PixelField />
      <div className="eclipse-wrap"><Eclipse lang={lang} /></div>
      <div className="shell">
        <div className="status" style={pre ? { opacity: 0 } : undefined}><i className="dot" />{profile.status[lang]}</div>
        <h1 className="name" ref={nameRef} aria-label={profile.name} style={pre ? { clipPath: 'inset(-20% 100% -20% 0)' } : undefined}>
          <div className="ghost" aria-hidden="true">{nameLines.map(l => <span key={l}>{l}</span>)}</div>
          <div className="lit" aria-hidden="true">{nameLines.map(l => <span key={l}>{l}</span>)}</div>
        </h1>
        <div className="hero-row">
          <div className="hero-copy" style={pre ? { opacity: 0 } : undefined}>
            <p className="role">{profile.role} <em>/ backend-focused</em></p>
            <p className="tagline">{profile.tagline[lang]}</p>
          </div>
          <div className="ctas" style={pre ? { opacity: 0 } : undefined}>
            <a ref={cta1} className="btn primary" href="#work">{ui.nav.work[lang]} <ArrowUpRight size={16} /></a>
            <a ref={cta2} className="btn" href="#contact">{ui.nav.contact[lang]}</a>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- marquee ---------- */
function Marquee() {
  const list = [...marquee, ...marquee]
  return (
    <div className="marquee" aria-hidden="true">
      <div className="track">
        {[0, 1].map(k => <div key={k} style={{ display: 'flex' }}>{list.map((t, i) => <span key={i}>{t}</span>)}</div>)}
      </div>
    </div>
  )
}

/* ---------- projects ---------- */
function ProjectCard({ p, lang, n }) {
  const ref = useSpot()
  return (
    <article className="proj" ref={ref} style={{ '--n': n }}>
      <i className="proj-dim" aria-hidden="true" />
      <div>
        <div className="proj-num">{p.id}</div>
        <h3 className="split" data-split aria-label={p.title}><Split text={p.title} /></h3>
        <div className="meta"><span><b>{p.period}</b></span>{p.team && <span>{p.team[lang]}</span>}{p.status && <span className="badge">{p.status[lang]}</span>}</div>
        <p className="proj-sum">{p.summary[lang]}</p>
        {p.stack.length > 0 && <div className="chips">{p.stack.map(s => <span className="chip" key={s}>{s}</span>)}</div>}
        {(p.demo || p.repo) && (
          <div className="links">
            {p.demo && <a href={p.demo} target="_blank" rel="noreferrer">{ui.demo[lang]} <ArrowUpRight size={15} /></a>}
            {p.repo && <a href={p.repo} target="_blank" rel="noreferrer">{ui.code[lang]} <Github size={15} /></a>}
          </div>
        )}
      </div>
      <div className="mine">
        {p.mine.length > 0 ? (
          <>
            <h4>{ui.myPart[lang]}</h4>
            <ul>{p.mine.map((m, i) => <li key={i}>{m[lang]}</li>)}</ul>
          </>
        ) : (
          <p className="solo">{lang === 'vi' ? 'Dự án đang làm, mình sẽ bổ sung sau.' : 'Work in progress, more to come.'}</p>
        )}
      </div>
    </article>
  )
}

function Work({ lang }) {
  return (
    <section className="sec" id="work">
      <div className="shell">
        <div className="sec-head" data-reveal>
          <span className="eyebrow">02 / {ui.nav.work[lang]}</span>
          <h2 className="split" data-split aria-label={ui.workTitle[lang]}><Split text={ui.workTitle[lang]} /></h2>
          <p>{ui.workLead[lang]}</p>
        </div>
        {projects.map((p, i) => <ProjectCard key={p.id} p={p} lang={lang} n={i} />)}
      </div>
    </section>
  )
}

/* ---------- stack ---------- */
/** which projects used this technology (matched against each project's own stack list) */
function usedIn(item) {
  const k = (item === 'Node.js' ? 'Express' : item).toLowerCase()
  return projects.filter(p => p.stack.some(s => { const t = s.toLowerCase(); return t.includes(k.split('/')[0]) || k.includes(t) }))
}
const SHORT = { 'REST API': 'REST', 'Java Servlet/JSP': 'JSP', 'HTML/CSS': 'CSS', 'Swagger/OpenAPI': 'OpenAPI', 'SQL Server': 'SQL Srv', 'Spring Boot': 'Spring' }
function Stack({ lang }) {
  const keys = useMemo(() => stack.flatMap((g, gi) => g.items.map(name => ({
    name, label: SHORT[name] ?? name, gi, learning: g.learning,
    used: usedIn(name).map(p => ({ id: p.id, title: p.title })),
  }))), [])
  return (
    <section className="sec" id="stack" style={{ paddingTop: 0 }}>
      <div className="shell">
        <div className="sec-head" data-reveal>
          <span className="eyebrow">03 / {ui.nav.stack[lang]}</span>
          <h2 className="split" data-split aria-label={ui.stackTitle[lang]}><Split text={ui.stackTitle[lang]} /></h2>
          <p>{ui.stackLead[lang]}</p>
        </div>
        <div data-reveal>
          <Keyboard keys={keys} hint={ui.kbHint[lang]} learningText={ui.kbLearning[lang]} usedText={ui.kbUsed[lang]} noneText={ui.kbNone[lang]} />
        </div>
        <p className="key-hint" data-reveal>{ui.keyHint[lang]}</p>
      </div>
    </section>
  )
}

/* ---------- about ---------- */
function About({ lang }) {
  return (
    <section className="sec" id="about" style={{ paddingTop: 0 }}>
      <div className="shell">
        <div className="sec-head" data-reveal>
          <span className="eyebrow">04 / {ui.nav.about[lang]}</span>
          <h2 className="split" data-split aria-label={ui.aboutTitle[lang]}><Split text={ui.aboutTitle[lang]} /></h2>
        </div>
        <div className="about" data-reveal>
          <div>{profile.about.map((p, i) => <p key={i}>{p[lang]}</p>)}</div>
          <div className="about-side">
            {profile.photo && (
              <figure className="portrait">
                <img src={profile.photo} alt={profile.name} width="400" height="500" loading="lazy" decoding="async" />
              </figure>
            )}
            <div className="edu">
              <small>{education.period}</small>
              <h3>{education.school}</h3>
              <p>{education.degree[lang]}</p>
              <div className="gpa"><strong>8.0</strong>/ 10 · {education.note[lang].split('·')[0].trim()}</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ---------- contact ---------- */
function Contact({ lang }) {
  const [copied, setCopied] = useState(false)
  const mail = useMagnetic(0.15)
  const copy = async () => {
    try { await navigator.clipboard.writeText(profile.email); setCopied(true); setTimeout(() => setCopied(false), 1800) } catch { /* ignore */ }
  }
  return (
    <section className="sec contact" id="contact">
      <div className="shell contact-grid">
        <div className="contact-info">
          <span className="eyebrow" data-reveal>05 / {ui.nav.contact[lang]}</span>
          <h2 data-reveal>{lang === 'vi' ? <>Làm việc <em>cùng nhau</em> nhé?</> : <>Let's <em>work</em> together?</>}</h2>
          <p data-reveal>{ui.contactLead[lang]}</p>
          <a ref={mail} className="mail" href={`mailto:${profile.email}`} data-reveal>{profile.email} <ArrowUpRight size={20} /></a>
          <div className="ctas" data-reveal>
            <button className="btn" onClick={copy}>{copied ? <Check size={16} /> : <Copy size={16} />}{copied ? ui.copied[lang] : ui.copy[lang]}</button>
            <a className="btn" href={profile.github} target="_blank" rel="noreferrer"><Github size={16} /> GitHub</a>
            <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={16} /> LinkedIn</a>
            {profile.cv && <a className="btn primary" href={profile.cv} download><Download size={16} /> {ui.cv[lang]}</a>}
          </div>
        </div>
        <aside className="avail" data-reveal>
          <h3>{ui.avail.title[lang]}</h3>
          <dl>
            {ui.avail.rows.map(r => <div key={r.k.en}><dt>{r.k[lang]}</dt><dd>{r.v[lang]}</dd></div>)}
          </dl>
          <a className="btn primary" href={`mailto:${profile.email}?subject=${encodeURIComponent(ui.avail.subject[lang])}`}>{ui.avail.cta[lang]} <ArrowUpRight size={16} /></a>
        </aside>
      </div>
    </section>
  )
}

const year = new Date().getFullYear()

/* ---------- app ---------- */
export default function App() {
  const [lang, setLangState] = useState(readLang)
  const [booted, setBooted] = useState(() => {
    try { return reduced() || sessionStorage.getItem('booted') === '1' } catch { return false }
  })

  const traceRef = useRef(null)
  const progressRef = useRef(null)
  const glowRef = useRef(null)

  const setLang = (l) => { setLangState(l); try { localStorage.setItem('lang', l) } catch { /* ignore */ } }
  useEffect(() => { document.documentElement.lang = lang }, [lang])

  // scroll progress + cursor glow
  useEffect(() => {
    // ghi thẳng vào 2 phần tử (không set biến CSS lên <html>, vì sẽ buộc trình duyệt tính lại style cả trang mỗi lần cuộn/rê chuột)
    const bar = progressRef.current, glow = glowRef.current
    let raf = 0, y = 0, mx = -999, my = -999, dirty = false
    const flush = () => {
      raf = 0; dirty = false
      const max = document.documentElement.scrollHeight - window.innerHeight
      bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`
      glow.style.transform = `translate3d(${mx}px, ${my}px, 0)`
    }
    const kick = () => { if (!raf) raf = requestAnimationFrame(flush) }
    const onScroll = () => { y = window.scrollY; kick() }
    const onMove = (e) => { mx = e.clientX; my = e.clientY; kick() }
    y = window.scrollY; flush()
    window.addEventListener('scroll', onScroll, { passive: true })
    if (finePointer()) window.addEventListener('pointermove', onMove, { passive: true })
    return () => { cancelAnimationFrame(raf); window.removeEventListener('scroll', onScroll); window.removeEventListener('pointermove', onMove) }
  }, [])

  // reveal on scroll (re-run when boot ends so above-the-fold items animate in)
  useEffect(() => {
    const els = document.querySelectorAll('[data-reveal]')
    if (reduced() || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target) } }), { threshold: 0.12 })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [booted])

  // split headings: letters rise when the heading scrolls into view
  useEffect(() => {
    const els = document.querySelectorAll('[data-split]')
    if (reduced() || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('done')); return }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('done'); io.unobserve(e.target) } }), { threshold: 0.4 })
    els.forEach(e => io.observe(e))
    return () => io.disconnect()
  }, [])

  // smooth scroll + scroll-driven chapters (skipped entirely for reduced motion)
  useEffect(() => {
    if (reduced()) return
    return initStory(() => traceRef.current?.start())
  }, [])

  const done = () => { try { sessionStorage.setItem('booted', '1') } catch { /* ignore */ } setBooted(true) }

  return (
    <>
      <div className="progress" ref={progressRef} aria-hidden="true" />
      <div className="cursor-glow" ref={glowRef} aria-hidden="true" />
      {!booted && <Boot lang={lang} onDone={done} />}
      <Header lang={lang} setLang={setLang} />
      <main>
        <Hero lang={lang} ready={booted} />
        <Marquee />
        <Trace ref={traceRef} lang={lang} />
        <Work lang={lang} />
        <Stack lang={lang} />
        <About lang={lang} />
        <Contact lang={lang} />
      </main>
      <footer className="foot">
        <span>© {year} {profile.name} · {profile.handle}</span>
        <span>{ui.built[lang]}</span>
      </footer>
    </>
  )
}
